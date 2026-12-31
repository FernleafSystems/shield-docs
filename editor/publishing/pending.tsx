import { useEffect, useId, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import type { RepositoryPageProps } from 'pagescms/plugins/client'
import type { Action, Batch } from './batch.server'
import { drafts } from './navigation'
import './pending.css'

type Review = { canPublish: boolean; batch: Batch }

export default function Pending({ accountId, repoId, branch }: RepositoryPageProps) {
  if (branch !== 'drafts') return <Link to={drafts + '/pending'}>Open pending changes in drafts</Link>
  return <SharedBatch key={accountId} accountId={accountId} repoId={repoId} />
}

function SharedBatch({ accountId, repoId }: Pick<RepositoryPageProps, 'accountId' | 'repoId'>) {
  const queryClient = useQueryClient()
  const [review, setReview] = useState<Review>()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [previews, setPreviews] = useState(new Set<string>())
  const [confirming, setConfirming] = useState<{ action: Action; file?: string }>()
  const questionId = useId()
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

  async function refresh(action?: Action, file?: string) {
    if (working.current) return
    working.current = true
    setBusy(true)
    setConfirming(undefined)
    setError('')
    setMessage('')
    setReview(undefined)
    setPreviews(new Set())
    try {
      if (action && batch) {
        const result = await send(action, { main: batch.main, drafts: batch.drafts, confirm: action, file })
        if (!result.accepted) throw new Error('Could not confirm the result. Refresh before trying again.')
        setMessage({
          publish: 'GitHub accepted the batch on main. Website deployment is separate. Later saves stay in drafts.',
          sync: 'Drafts updated from main. Review the new batch before publishing.',
          discard: `Discarded ${file} from shared drafts. Its public history remains.`,
        }[action])
      }
      const fresh = await send('review')
      // Pages CMS loaders reuse even stale queries. Reopen docs against the latest reviewed drafts.
      const repository = JSON.stringify(['github.com', repoId])
      for (const kind of ['entries', 'collections']) {
        queryClient.removeQueries({
          queryKey: ['pagescms', 'repositories', repository, 'drafts', kind, 'docs'], type: 'inactive',
          fetchStatus: 'idle',
        })
      }
      setReview(fresh)
    } catch (e) {
      setError(e instanceof Error && !(e instanceof TypeError) ? e.message
        : 'Connection lost. Refresh to check the batch before trying again.')
    } finally {
      working.current = false
      setBusy(false)
    }
  }

  function actionButton(action: Action, label: string, file?: string) {
    const active = confirming?.action === action && confirming.file === file
    const disabled = busy || (action === 'publish' && (!batch ||
      batch.articles.some(item => item.reserved || item.missing.length) || !batch.uploads.every(path => previews.has(path))
    ))
    const prompts = {
      publish: 'Publish this whole batch to main, including everyone’s saved articles and uploads?',
      sync: 'Merge main into shared drafts without publishing? Review the batch again afterwards.',
      discard: `Discard only ${file} from shared drafts? This leaves the file in public history.`,
    }
    return <>
      {active && <p role="status" id={questionId}>{prompts[action]}</p>}
      <button type="button" className={active || action === 'discard' ? 'refresh' : undefined}
        disabled={disabled || (!!confirming && !active)} aria-describedby={active ? questionId : undefined}
        onClick={() => setConfirming(active ? undefined : { action, file })}>
        {active ? 'Cancel' : label}
      </button>
      {active && <> <button type="button" disabled={disabled} aria-describedby={questionId}
        onClick={() => refresh(action, file)}>Confirm {action}</button></>}
    </>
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
      {review?.canPublish && actionButton('sync', 'Update drafts from main')}
    </> : count === 0 ? <p>No pending changes.</p> : <>
      <p>One batch includes everyone’s saved articles and all new images, even unused uploads.</p>
      <p>{batch.articles.length} article{batch.articles.length !== 1 && 's'} · {batch.uploads.length} new image{batch.uploads.length !== 1 && 's'}</p>
      {!review?.canPublish && <p>Only an authorised publisher can publish this batch.</p>}
      {batch.articles.map(item => <section key={item.path}>
        <header>
          <h2>{item.title}</h2>
          <Link to={drafts + '/collection/docs/entry/' + item.path}>Edit article</Link>
        </header>
        {item.missing.length > 0 && <p role="alert">
          Missing images: {item.missing.join(', ')}. Remove or replace the images and their links, save and refresh before publishing.
        </p>}
        <p>{item.added && 'New article · '}{item.path}</p>
        {item.reserved && <p role="alert">
          This path is reserved. Save a new entry with a different title or folder, then discard this one.
        </p>}
        <pre>{item.patch.split('\n').map((line, index) =>
          <span key={index} data-change={line[0]}>{line + '\n'}</span>)}</pre>
        {item.added && review?.canPublish && actionButton('discard', 'Discard article', item.path)}
      </section>)}
      {batch.uploads.map(path => {
        const mentions = batch.articles.filter(item => item.uploads.includes(path))
        return <section key={path}>
          <h2>{path.slice('public/downloads/'.length)}</h2>
          <img src={'https://raw.githubusercontent.com/FernleafSystems/shield-docs/' + batch.drafts + '/' + path}
            alt={'New upload ' + path}
            onLoad={() => setPreviews(loaded => new Set(loaded).add(path))}
            onError={() => setError('An image preview failed. Refresh to retry. A publisher can still discard a mistaken upload.')} />
          {mentions.length > 0 ? <>
            <p>These changed articles mention this filename. Before discarding, remove or replace the image and any links, then save and refresh.</p>
            {mentions.map(item => <Link key={item.path} to={drafts + '/collection/docs/entry/' + item.path}>
              Edit {item.title}
            </Link>)}
          </> : review?.canPublish && actionButton('discard', 'Discard upload', path)}
        </section>
      })}
      {review?.canPublish && actionButton('publish', 'Publish whole batch to main')}
    </>)}
  </div>
}
