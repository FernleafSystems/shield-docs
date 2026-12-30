import { useEffect, useRef, useState } from 'react'
import type { RepositoryPageProps } from 'pagescms/plugins/client'
import type { Batch } from './batch.server'
import type { Status } from './status.server'
import { drafts } from './navigation'
import './pending.css'

type Review = { deployment: Status; pending: Batch | { error: string }; canPublish: boolean; main: string }
const labels = {
  publish: 'Publish to staging',
  retry: 'Retry deployment',
  sync: 'Update drafts from main',
}

export default function Pending({ accountId, repoId, branch, HeaderActions }: RepositoryPageProps) {
  const [review, setReview] = useState<Review>()
  const [message, setMessage] = useState('')
  const [retryRequested, setRetryRequested] = useState(false)
  const [busy, setBusy] = useState(false)
  const working = useRef(false)
  const batch = review && !('error' in review.pending) ? review.pending : null
  const status = review?.deployment
  const count = batch ? batch.articles.length + batch.uploads.length : 0

  async function refresh(action?: keyof typeof labels) {
    if (working.current) return
    if (action && !window.confirm({
      publish: 'Publish ' + count + ' shared change' + (count === 1 ? '' : 's') + ' to documentation staging? This includes everyone’s saved work.',
      retry: 'Rebuild and deploy all of main at ' + review?.main + ' to documentation staging? No pending edits will be added.',
      sync: 'Bring current main into drafts without publishing? Review all changes again afterwards.',
    }[action])) return
    working.current = true
    setBusy(true)
    setMessage('')
    setRetryRequested(false)
    const query = new URLSearchParams({ owner: 'FernleafSystems', repo: 'shield-docs', branch: 'drafts' })
    if (repoId) query.set('repoId', repoId)
    async function send(path: string, body?: object) {
      const response = await fetch('/api/plugins/publishing/' + path + '?' + query, {
        method: body ? 'POST' : 'GET', cache: 'no-store', body: JSON.stringify(body),
        headers: { 'x-pagescms-account': accountId, 'Content-Type': 'application/json' },
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || !data) throw new Error(data?.error || 'Access or review unavailable. Refresh or sign in again.')
      return data
    }
    try {
      if (action) {
        await send(action, { main: review?.main, drafts: batch?.drafts, confirm: action })
        setRetryRequested(action === 'retry')
        setMessage({
          publish: 'Batch sent to main. Refresh to check deployment. Later saves stay in drafts.',
          retry: 'Retry requested. Refresh shortly to check deployment.',
          sync: 'Drafts updated. Review again before publishing.',
        }[action])
      }
      setReview(await send('review'))
    } catch (error) {
      setReview(undefined)
      setMessage(error instanceof Error ? error.message : 'Refresh to check the result.')
    } finally {
      working.current = false
      setBusy(false)
    }
  }

  useEffect(() => { if (branch === 'drafts') void refresh() }, [accountId, repoId, branch])
  if (branch !== 'drafts') return <a href={drafts + '/pending'}>Open pending changes in drafts</a>

  const action = (name: keyof typeof labels) => review?.canPublish &&
    <button disabled={busy} onClick={() => refresh(name)}>{labels[name]}</button>
  const refreshButton = <button className="refresh" disabled={busy} onClick={() => refresh()}>{busy ? 'Checking…' : 'Refresh'}</button>
  return <div className="docs-batch" aria-busy={busy}>
    {HeaderActions ? <HeaderActions><div className="docs-batch controls">{refreshButton}</div></HeaderActions>
      : <header><h1>Pending changes</h1>{refreshButton}</header>}
    <p role="status">{message}</p>
    {status && <section>
      <h2>Documentation staging · {status.state}</h2>
      <p>{status.detail}</p>
      <p>Last confirmed revision <code>{status.confirmed ?? 'unavailable'}</code></p>
      <p>Current main <code>{review?.main}</code></p>
      {status.state === 'Failed' && !retryRequested && action('retry')}
    </section>}
    {review && <>
      <h2>Shared drafts</h2>
      {!review.canPublish && <p>You can review this batch. Publishing requires separate approval.</p>}
      {'error' in review.pending && <p role="alert">{review.pending.error}</p>}
    </>}
    {batch && (batch.sync ? <>
      <p>Main changed. Update drafts before reviewing. Existing edits are preserved.</p>
      {action('sync')}
    </> : count === 0 ? <p>No pending changes.</p> : <>
      <p>Publishing releases every saved change together, including other people’s edits and unused uploads.</p>
      <p>{batch.articles.length} article{batch.articles.length !== 1 && 's'} · {batch.uploads.length} new image{batch.uploads.length !== 1 && 's'}</p>
      {batch.articles.map(item => <section key={item.path}>
        <header>
          <h2>{item.title}</h2>
          <a href={drafts + '/collection/docs/entry/' + item.path}>Edit article</a>
        </header>
        <p>{item.path}</p>
        <pre>{item.patch.split('\n').map((line, index) =>
          <span key={index} data-change={line[0]}>{line + '\n'}</span>)}</pre>
        {item.uploads.map(path => <a key={path} href={'#' + path}>{path.slice('public/downloads/'.length)}</a>)}
      </section>)}
      {batch.uploads.map(item => <section key={item.path} id={item.path}>
        <h2>{item.path.slice('public/downloads/'.length)}</h2>
        <p>{batch.articles.filter(a => a.uploads.includes(item.path)).map(a => a.title).join(', ') ||
          'No reference found in the changed articles. This image will still be published.'}</p>
        <img src={item.preview} alt={item.path} />
      </section>)}
      {action('publish')}
    </>)}
  </div>
}
