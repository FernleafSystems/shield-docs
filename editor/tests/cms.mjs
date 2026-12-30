import { build } from 'esbuild'
import { generateKeyPairSync } from 'node:crypto'
import plugin from '../publishing/server.ts'

// Exercise the pinned CMS router, service authorization and policy composition.
// Replace storage below the write services. Never start OAuth or contact GitHub.
const bundle = await build({
  stdin: { resolveDir: process.cwd(), contents: `
    export { composeServerPlugins } from '#/plugins/compose.server'
    export { handlePluginRequest } from '#/server/routes/plugin-request'
    export { createAccessPolicyGateway, AccessDeniedError } from '#/server/access/policy'
    export { saveRawEntry, saveStructuredEntry, deleteEntry } from '#/server/services/content'
    export { uploadMediaFile, initiateMediaUpload, deleteMediaFile } from '#/server/services/media'
    export { createRepositoryBranch, listRepositoryBranches } from '#/server/services/repository'
    export { writeConfiguration } from '#/server/services/configuration'
  ` },
  alias: { '#': './node_modules/pagescms/src' },
  format: 'esm', platform: 'node', bundle: true, write: false,
  plugins: [{
    name: 'memory-storage',
    setup(build) {
      build.onResolve({ filter: /^#\/server\/(content\/(collection|entry-editor)|cache\/configuration|media\/media|repository\/branches|services\/configuration-editor|auth\/sign-in-allowlist)$/ },
        args => ({ path: args.path, namespace: 'memory' }))
      build.onLoad({ filter: /.*/, namespace: 'memory' }, () => ({
        contents: `for (const key of ['saveStructuredEntry', 'saveRawEntry', 'uploadMedia', 'prepareMediaUpload'])
          exports[key] = input => input.user.save(key, input)`,
      }))
    },
  }],
})
export const cms = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text + '\n//# sourceURL=pagescms-test.mjs').toString('base64'))

const githubApp = {
  appId: '1',
  privateKey: generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey.export({ type: 'pkcs1', format: 'pem' }).toString(),
}
export const project = { owner: 'FernleafSystems', repo: 'shield-docs', branch: 'drafts' }
export const article = 'src/content/docs/guides/one.md'
export const origin = 'http://localhost'

export function session(id, ids, save, manager = false) {
  const { pluginRoutes, accessPolicy } = cms.composeServerPlugins([plugin()], { DOCS_PUBLISHERS: ids })
  const user = { id, emailVerified: true, githubUsername: manager ? 'synthetic' : null, save }
  const services = {
    configuration: { auth: { baseUrl: origin }, githubApp },
    getSession: async () => id ? { user } : null,
    access: cms.createAccessPolicyGateway({ policy: accessPolicy }),
    repositoryAccess: {
      resolve: async () => ({
        tokenSource: manager ? 'user' : 'installation',
        identity: { source: 'github', externalId: '2' }, repository: { ownerId: 3, defaultBranch: 'main' },
        api: { listBranches: async () => ['main', 'drafts'] },
      }),
      executeMutation: (_user, _data, _kind, operation) => operation(),
    },
  }
  async function route(path, body, options = {}) {
    const params = new URLSearchParams({ ...project, ...options.project })
    const request = new Request(origin + '/api/plugins/publishing/' + path + '?' + params, {
      method: path === 'review' ? 'GET' : 'POST',
      headers: { origin, 'x-pagescms-account': id ?? '', ...options.headers },
      body: body && JSON.stringify(body),
    })
    return cms.handlePluginRequest(pluginRoutes, 'publishing', path, request, services)
  }
  return { services, user, route }
}
