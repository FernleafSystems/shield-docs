import { check, compare, read, revision, type GitHub } from './github.server.ts'

const staging = 'https://shield-docs-stg-fbbbd993-5d47.fernleaf-systems-limited.workers.dev'
type State = 'Verified on staging' | 'Publishing' | 'Failed' | 'Unknown'
type Job = { name: string; conclusion: string | null; status: string; steps: Job[] }
type Run = { id: number; run_attempt: number; head_branch: string; status: string; conclusion: string | null }

async function marker() {
  const response = await read(staging + '/release.json?check=' + crypto.randomUUID())
  const data = await response.json()
  check(/\bno-store\b/i.test(response.headers.get('cache-control') ?? '') && revision(data?.revision))
  return data.revision as string
}

function failed(result: Run | Job) {
  return result.status === 'completed' && ['failure', 'timed_out', 'cancelled'].includes(result.conclusion ?? '')
}

function succeeded(result: Run | Job) {
  return result.status === 'completed' && result.conclusion === 'success'
}

async function evidence(api: GitHub, run: Run) {
  check(Number.isSafeInteger(run.id) && run.id > 0 && run.run_attempt === 1 && run.head_branch === 'main')
  const data = await api('/actions/runs/' + run.id + '/jobs')
  const jobs: Job[] = data.jobs
  check(Array.isArray(jobs) && jobs.length === data.total_count && jobs.length <= 2)
  const build = jobs.find(j => j.name === 'build')
  const steps = build?.steps.filter(s => s.name.startsWith('Build staging '))
  check(build && steps?.length === 1)
  // Checkout happens after queueing. The triggering event's head_sha can differ.
  const step = steps[0]
  const sha = step.name.slice('Build staging '.length)
  check(revision(sha) && step.conclusion !== 'skipped')
  const deploy = jobs.find(j => j !== build)
  const inactive = deploy?.status === 'completed' &&
    (deploy.conclusion === 'skipped' || deploy.conclusion === 'cancelled')
  // A skipped or cancelled dependency may never interpolate the build output.
  if (deploy && deploy.name !== 'Deploy staging ' + sha) {
    check(inactive && (failed(build) || deploy.conclusion === 'skipped') &&
      (deploy.name.trimEnd() === 'Deploy staging' || deploy.name === 'Deploy staging ${{ needs.build.outputs.revision }}'))
  }
  const built = succeeded(build) && succeeded(step)
  const deployed = succeeded(run) && built && deploy && succeeded(deploy)
  const failure = failed(run) && (
    (failed(build) && (failed(step) || succeeded(step)) && (!deploy || inactive)) ||
    (built && deploy && failed(deploy))
  )
  return { sha, build, built, deploy, deployed, failure }
}

const nonBuild = new Set(['README.md', 'DEPLOYMENT.md', '.pages.yml', 'migration/README.md',
  '.github/workflows/editor-staging.yml'])

function unrelated(path: string) {
  return nonBuild.has(path) || /^editor\/.+/.test(path)
}

async function current(api: GitHub, sha: string, main: string) {
  if (sha === main) return true
  const diff = await compare(api, sha, main)
  return diff.status === 'ahead' && diff.merge_base_commit.sha === sha && diff.behind_by === 0 &&
    diff.ahead_by > 0 && diff.files.length > 0 &&
    diff.files.every((f: { status: string; filename: string; previous_filename?: string }) =>
      unrelated(f.filename) && (f.status === 'renamed'
        ? !!f.previous_filename && unrelated(f.previous_filename)
        : ['added', 'removed', 'modified'].includes(f.status) && f.previous_filename === undefined))
}

export async function status(api: GitHub, main: string) {
  let confirmed: string | null = null
  const report = (state: State, detail: string) => ({ state, detail, confirmed })
  try {
    const [live, data] = await Promise.all([
      marker().catch(() => null),
      api('/actions/workflows/docs-staging.yml/runs?branch=main&per_page=10'),
    ])
    const runs: Run[] = data.workflow_runs
    check(Array.isArray(runs) && runs.length && runs.length === Math.min(10, data.total_count))
    const latest = runs[0]
    // Historical confirmation is optional. Its absence must never hide a known current failure.
    const last = await evidence(api, latest).catch(() => null)
    if (live) {
      const prior = !last?.deployed && runs.slice(1).find(succeeded)
      const success = prior ? await evidence(api, prior).catch(() => null) : last
      if (success?.deployed && success.sha === live) confirmed = live
    }
    check(last)
    if (last.deploy?.conclusion === 'skipped' && last.built)
      return report('Unknown', 'Deployment was skipped. Check whether staging is enabled.')
    if (!await current(api, last.sha, main))
      return report('Unknown', 'No matching build for current main yet. Refresh shortly.')
    if (latest.status === 'in_progress' && !latest.conclusion &&
      (last.build.status === 'in_progress' || last.built && last.deploy?.status === 'in_progress'))
      return report('Publishing', 'A staging build or deployment is running. Refresh to check again.')
    if (last.failure)
      return report('Failed', 'The run did not finish successfully. This revision may already be live but unverified. Retry rebuilds all of current main.')
    if (last.deployed && last.sha === confirmed)
      return report('Verified on staging', 'Staging and the successful deployment agree.')
  } catch {
    // Never infer success or offer retry without a matching workflow result.
  }
  return report('Unknown', 'Waiting for matching workflow and staging evidence. Refresh before continuing.')
}

export type Status = Awaited<ReturnType<typeof status>>
