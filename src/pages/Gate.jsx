import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { db, useDB } from '../lib/store.js'

const LABEL = { email: 'Join the mailing list', click: 'Follow', spotify: 'Follow on Spotify', youtube: 'Subscribe on YouTube' }
const progressKey = (id) => `gate-progress:${id}`
const readProgress = (id) => { try { return JSON.parse(localStorage.getItem(progressKey(id)) || '[]') } catch { return [] } }

export default function Gate() {
  const { slug } = useParams()
  const { gates, tracks, fans } = useDB()
  const gate = gates.find((g) => g.slug === slug && g.active)
  const track = gate && tracks.find((t) => t.id === gate.track_id)
  const [done, setDone] = useState(() => (gate ? readProgress(gate.id) : []))
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [pending, setPending] = useState({})

  if (!gate || !track) return <div className="wrap"><p>This gate is not available. <Link to="/">Home</Link></p></div>

  const mark = (i) => {
    const next = [...new Set([...done, i])]
    setDone(next)
    try { localStorage.setItem(progressKey(gate.id), JSON.stringify(next)) } catch { /* ignore */ }
  }

  // Link steps cannot be verified without platform OAuth, so they unlock after a short delay.
  const openLink = (step, i) => {
    window.open(step.url, '_blank', 'noopener')
    setPending((p) => ({ ...p, [i]: true }))
    setTimeout(() => { mark(i); setPending((p) => ({ ...p, [i]: false })) }, 4000)
  }

  const submitEmail = (i) => {
    if (!email.includes('@') || !consent) return
    if (!fans.some((f) => f.email === email && f.gate_id === gate.id)) {
      db.insert('fans', { email, gate_id: gate.id, consent: true, source: gate.slug })
    }
    mark(i)
  }

  const unlocked = gate.steps.every((_, i) => done.includes(i))

  return (
    <div className="wrap narrow">
      <Link to="/" className="muted">← Back</Link>
      <div className="card gate">
        {track.artwork_url && <img src={track.artwork_url} alt="" className="cover" />}
        <h2>{track.title}</h2>
        <p className="muted">Complete the steps to unlock the free download.</p>
        <ol className="steps">
          {gate.steps.map((s, i) => (
            <li key={i} className={done.includes(i) ? 'ok' : ''}>
              <div><strong>{s.label || LABEL[s.type]}</strong></div>
              {done.includes(i) ? <span>Done ✓</span>
                : s.type === 'email' ? (
                  <div className="stack">
                    <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <label className="check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> I agree to receive emails about new music. Unsubscribe any time.</label>
                    <button onClick={() => submitEmail(i)} disabled={!email.includes('@') || !consent}>Submit</button>
                  </div>
                ) : <button onClick={() => openLink(s, i)} disabled={pending[i]}>{pending[i] ? 'Checking…' : 'Open'}</button>}
            </li>
          ))}
        </ol>
        {unlocked
          ? <a className="btn big" href={track.download_url} target="_blank" rel="noreferrer" download>Download</a>
          : <button className="big" disabled>Locked</button>}
        <p className="tiny muted">Demo build: unlock is enforced in the browser. See README to move it server-side.</p>
      </div>
    </div>
  )
}
