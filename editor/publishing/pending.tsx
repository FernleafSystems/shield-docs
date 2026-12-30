import { useEffect, useRef, useState } from 'react'
import type { RepositoryPageProps } from 'pagescms/plugins/client'
import type { Batch } from './batch.server'
import { drafts } from './navigation'
import './pending.css'

type Review = { canPublish: boolean; batch: Batch }
type Action = 'publish' | 'sync'

export default function Pending({ accountId, repoId, branch }: RepositoryPageProps) {
  if (branch !== 'drafts') return <a href={drafts + '/pending'}>Open pending changes in drafts</a>
  return <SharedBatch key={accountId} accountId={accountId} repoId={repoId} />
}

function SharedBatch({ accountId, repoId }: Pick<RepositoryPageProps, 'accountId' | 'repoId'>) {
  const [review, setReview] = useState<Review>()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [previews, setPreviews] = useState(new Set<string>())
  const [busy, setBusy] = useState(false)
  const working = useRef(false)
  const batch = review?.batch
  const count = batch ? batch.articles.length + batch.uploads.length : 0

  async function send(path: 'review' | Action, body?: object) {
    const query = new URLSearchParams({ owner: 'FernleafSystems', repo: 'shield-docs', branch: 'drafts' })
    if (repoId) query.set('repoId', repoId)
    const response = await fetch('/api/plugins/publishing/' + path + '?' + query, {
      method: body ? 'POST' : 'GET', cache: 'no-store', body: JSON.stringify(body),
      headers: { 'x-pagescms-account': accountId, 'Content-Type': 'application/json' },
    })
    const data = await response.json().catch(() => null)
    if (!response.ok || !data) throw new Error(data?.error || 'Refresh or sign in again to check this batch.')
    return data
  }

  async function refresh(action?: Action) {
    if (working.current) return
    if (action && !window.confirm(action === 'publish'
      ? 'Publish this whole batch to main, including everyone’s saved edits and uploads?'
      : 'Merge main into shared drafts without publishing? Review the batch again afterwards.')) return
    working.current = true
    setBusy(true)
    setError('')
    setMessage('')
    setReview(undefined)
    setPreviews(new Set())
    try {
      if (action && batch) {
        const result = await send(action, { main: batch.main, drafts: batch.drafts, confirm: action })
        if (!result.accepted) throw new Error('Could not confirm the result. Refresh before trying again.')
        setMessage(action === 'publish'
          ? 'GitHub accepted the batch on main. Website deployment is separate. Later saves stay in drafts.'
          : 'Drafts updated from main. Review the new batch before publishing.')
      }
      setReview(await send('review'))
    } catch (e) {
      setError(e instanceof Error && !(e instanceof TypeError) ? e.message
        : 'Connection lost. Refresh to check the batch before trying again.')
    } finally {
      working.current = false
      setBusy(false)
    }
  }

  useEffect(() => { void refresh() }, [])
  return <div className="docs-batch" aria-busy={busy}>
    <header>
      <h2>Shared drafts</h2>
      <button className="refresh" disabled={busy} onClick={() => refresh()}>{busy ? 'Checking…' : 'Refresh'}</button>
    </header>
    {message && <p role="status">{message}</p>}
    {error && <p role="alert">{error}</p>}
    {batch && (batch.sync ? <>
      <p>Main has changed. A publisher needs to bring those changes into drafts before review.</p>
      {review?.canPublish && <button disabled={busy} onClick={() => refresh('sync')}>Update drafts from main</button>}
    </> : count === 0 ? <p>No pending changes.</p> : <>
      <p>One batch includes everyone’s saved edits and all new images, even unused uploads.</p>
      <p>{batch.articles.length} article{batch.articles.length !== 1 && 's'} · {batch.uploads.length} new image{batch.uploads.length !== 1 && 's'}</p>
      {!review?.canPublish && <p>Only an authorised publisher can publish this batch.</p>}
      {batch.articles.map(item => <section key={item.path}>
        <header>
          <h2>{item.title}</h2>
          <a href={drafts + '/collection/docs/entry/' + item.path}>Edit article</a>
        </header>
        <p>{item.path}</p>
        <pre>{item.patch.split('\n').map((line, index) =>
          <span key={index} data-change={line[0]}>{line + '\n'}</span>)}</pre>
      </section>)}
      {batch.uploads.map(path => <section key={path}>
        <h2>{path.slice('public/downloads/'.length)}</h2>
        <img src={'https://raw.githubusercontent.com/FernleafSystems/shield-docs/' + batch.drafts + '/' + path}
          alt={'New upload ' + path}
          onLoad={() => setPreviews(loaded => new Set(loaded).add(path))}
          onError={() => setError('An image preview failed. Refresh to review every upload before publishing.')} />
      </section>)}
      {review?.canPublish && <button disabled={busy || !batch.uploads.every(path => previews.has(path))}
        onClick={() => refresh('publish')}>Publish whole batch to main</button>}
    </>)}
  </div>
}
