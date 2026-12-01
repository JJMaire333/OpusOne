import { useState } from 'react'
import { Link, NavLink, Routes, Route, Navigate } from 'react-router-dom'
import { db, useDB, slugify } from '../lib/store.js'

const tabs = ['tracks', 'gates', 'pitches', 'campaigns', 'fans', 'settings']

export default function Admin() {
  return (
    <div className="wrap">
      <div className="bar"><Link to="/">← Site</Link><h2>Admin</h2></div>
      <nav className="tabs">
        {tabs.map((t) => <NavLink key={t} to={`/admin/${t}`}>{t}</NavLink>)}
      </nav>
      <Routes>
        <Route index element={<Navigate to="tracks" replace />} />
        <Route path="tracks" element={<Tracks />} />
        <Route path="gates" element={<Gates />} />
        <Route path="pitches" element={<Pitches />} />
        <Route path="campaigns" element={<Campaigns />} />
        <Route path="fans" element={<Fans />} />
        <Route path="settings" element={<Settings />} />
      </Routes>
    </div>
  )
}

const val = (f, k) => f.get(k)?.toString().trim() ?? ''
const submit = (fn) => (e) => { e.preventDefault(); fn(new FormData(e.target)); e.target.reset() }
const money = (n) => (Number.isFinite(n) ? `$${n.toFixed(2)}` : '—')
const pct = (n) => (Number.isFinite(n) ? `${(n * 100).toFixed(1)}%` : '—')

function Tracks() {
  const { tracks } = useDB()
  return (
    <section>
      <form className="card form" onSubmit={submit((f) => db.insert('tracks', {
        title: val(f, 'title'), genre: val(f, 'genre'), audio_url: val(f, 'audio_url'),
        artwork_url: val(f, 'artwork_url'), download_url: val(f, 'download_url'), published: true,
      }))}>
        <input name="title" placeholder="Title" required />
        <input name="genre" placeholder="Genre / tags" />
        <input name="audio_url" placeholder="Audio URL (mp3 / wav link)" />
        <input name="artwork_url" placeholder="Artwork URL" />
        <input name="download_url" placeholder="Download URL (shown after gate)" />
        <button>Add track</button>
      </form>
      <ul className="list">
        {tracks.map((t) => (
          <li key={t.id} className="card row">
            <span className="grow"><strong>{t.title}</strong> <span className="muted">{t.genre}</span></span>
            <label className="check"><input type="checkbox" checked={!!t.published} onChange={(e) => db.update('tracks', t.id, { published: e.target.checked })} /> published</label>
            <button className="danger" onClick={() => db.remove('tracks', t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Gates() {
  const { tracks, gates, fans } = useDB()
  const [steps, setSteps] = useState([{ type: 'email', label: '', url: '' }])
  const setStep = (i, p) => setSteps(steps.map((s, j) => (j === i ? { ...s, ...p } : s)))
  return (
    <section>
      <form className="card form" onSubmit={submit((f) => {
        const track = tracks.find((t) => t.id === val(f, 'track_id'))
        if (!track) return
        db.insert('gates', { track_id: track.id, slug: slugify(val(f, 'slug') || track.title), steps, active: true })
        setSteps([{ type: 'email', label: '', url: '' }])
      })}>
        <select name="track_id" required defaultValue="">
          <option value="" disabled>Choose track</option>
          {tracks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
        <input name="slug" placeholder="URL slug (optional)" />
        {steps.map((s, i) => (
          <div key={i} className="row">
            <select value={s.type} onChange={(e) => setStep(i, { type: e.target.value })}>
              <option value="email">Email capture</option>
              <option value="spotify">Spotify follow</option>
              <option value="youtube">YouTube subscribe</option>
              <option value="click">Other link</option>
            </select>
            <input placeholder="Label (optional)" value={s.label} onChange={(e) => setStep(i, { label: e.target.value })} />
            {s.type !== 'email' && <input placeholder="https://…" value={s.url} onChange={(e) => setStep(i, { url: e.target.value })} required />}
            <button type="button" onClick={() => setSteps(steps.filter((_, j) => j !== i))}>×</button>
          </div>
        ))}
        <button type="button" onClick={() => setSteps([...steps, { type: 'click', label: '', url: '' }])}>+ Step</button>
        <button>Create gate</button>
      </form>
      <ul className="list">
        {gates.map((g) => {
          const t = tracks.find((x) => x.id === g.track_id)
          return (
            <li key={g.id} className="card row">
              <span className="grow"><strong>{t?.title ?? '(deleted track)'}</strong><br />
                <Link to={`/g/${g.slug}`}>#/g/{g.slug}</Link> <span className="muted">· {g.steps.length} steps · {fans.filter((f) => f.gate_id === g.id).length} emails</span></span>
              <label className="check"><input type="checkbox" checked={g.active} onChange={(e) => db.update('gates', g.id, { active: e.target.checked })} /> active</label>
              <button className="danger" onClick={() => db.remove('gates', g.id)}>Delete</button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const STATUSES = ['draft', 'sent', 'responded', 'accepted', 'declined']
const daysSince = (iso) => Math.floor((Date.now() - new Date(iso).getTime()) / 864e5)

function draftPitch(settings, track, curator) {
  const name = curator?.name || 'there'
  const genre = track?.genre ? ` (${track.genre})` : ''
  return `Hi ${name},

I'm ${settings.artist}. I'm sharing a new track, "${track?.title ?? '[track]'}"${genre}, because I think it fits what you feature${curator?.genre ? ` in ${curator.genre}` : ''}.

${settings.bio ? settings.bio + '\n\n' : ''}Listen: ${track?.audio_url || settings.spotify || '[link]'}

Thanks for your time. Any feedback is appreciated.

${settings.artist}`
}

function Pitches() {
  const { curators, pitches, tracks, settings } = useDB()
  const [draft, setDraft] = useState('')
  return (
    <section>
      <h3>Curators</h3>
      <form className="card form" onSubmit={submit((f) => db.insert('curators', {
        name: val(f, 'name'), type: val(f, 'type'), genre: val(f, 'genre'),
        url: val(f, 'url'), contact: val(f, 'contact'), followers: Number(val(f, 'followers')) || 0,
      }))}>
        <input name="name" placeholder="Name (playlist / blog / radio)" required />
        <select name="type"><option>playlist</option><option>blog</option><option>radio</option><option>label</option><option>journalist</option></select>
        <input name="genre" placeholder="Genre" />
        <input name="url" placeholder="URL" />
        <input name="contact" placeholder="Official submission link or email" />
        <input name="followers" type="number" placeholder="Followers" />
        <button>Add curator</button>
      </form>
      <p className="tiny muted">Use official submission channels only. No scraping emails, no paid-for placements.</p>
      <ul className="list">
        {curators.map((c) => (
          <li key={c.id} className="card row">
            <span className="grow"><strong>{c.name}</strong> <span className="muted">{c.type} · {c.genre} · {c.followers.toLocaleString()}</span></span>
            <select defaultValue="" onChange={(e) => {
              const track = tracks.find((t) => t.id === e.target.value)
              if (!track) return
              db.insert('pitches', { curator_id: c.id, track_id: track.id, status: 'draft', sent_at: null, notes: '' })
              setDraft(draftPitch(settings, track, c)); e.target.value = ''
            }}>
              <option value="" disabled>Pitch a track…</option>
              {tracks.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
            <button className="danger" onClick={() => db.remove('curators', c.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {draft && <div className="card"><h4>Draft message</h4><textarea rows="10" value={draft} onChange={(e) => setDraft(e.target.value)} /><button onClick={() => navigator.clipboard?.writeText(draft)}>Copy</button></div>}

      <h3>Pitch tracker</h3>
      <ul className="list">
        {pitches.map((p) => {
          const c = curators.find((x) => x.id === p.curator_id)
          const t = tracks.find((x) => x.id === p.track_id)
          const overdue = p.status === 'sent' && p.sent_at && daysSince(p.sent_at) >= 7
          return (
            <li key={p.id} className="card row">
              <span className="grow"><strong>{t?.title}</strong> → {c?.name ?? '(deleted)'}
                {overdue && <span className="flag"> follow up ({daysSince(p.sent_at)}d)</span>}</span>
              <select value={p.status} onChange={(e) => db.update('pitches', p.id, { status: e.target.value, sent_at: e.target.value === 'sent' ? new Date().toISOString() : p.sent_at })}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="danger" onClick={() => db.remove('pitches', p.id)}>×</button>
            </li>
          )
        })}
      </ul>
      {pitches.length > 0 && <p className="muted">Accept rate: {pct(pitches.filter((p) => p.status === 'accepted').length / pitches.filter((p) => p.status !== 'draft').length)}</p>}
    </section>
  )
}

function Campaigns() {
  const { campaigns } = useDB()
  const rows = campaigns.map((c) => ({ ...c, cpl: c.spend / c.listeners, saveRate: c.saves / c.streams, cps: c.spend / c.streams }))
  return (
    <section>
      <form className="card form" onSubmit={submit((f) => db.insert('campaigns', {
        name: val(f, 'name'), platform: val(f, 'platform'), spend: Number(val(f, 'spend')) || 0,
        listeners: Number(val(f, 'listeners')) || 0, streams: Number(val(f, 'streams')) || 0, saves: Number(val(f, 'saves')) || 0,
      }))}>
        <input name="name" placeholder="Campaign / creative name" required />
        <select name="platform"><option>Meta</option><option>TikTok</option><option>YouTube</option><option>Other</option></select>
        <input name="spend" type="number" step="0.01" placeholder="Spend ($)" />
        <input name="listeners" type="number" placeholder="New listeners" />
        <input name="streams" type="number" placeholder="Streams" />
        <input name="saves" type="number" placeholder="Saves" />
        <button>Log campaign</button>
      </form>
      <table className="card table">
        <thead><tr><th>Campaign</th><th>Spend</th><th>Listeners</th><th>Cost / listener</th><th>Cost / stream</th><th>Save rate</th><th /></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}><td>{c.name} <span className="muted">{c.platform}</span></td><td>{money(c.spend)}</td><td>{c.listeners}</td>
              <td>{money(c.cpl)}</td><td>{money(c.cps)}</td><td>{pct(c.saveRate)}</td>
              <td><button className="danger" onClick={() => db.remove('campaigns', c.id)}>×</button></td></tr>
          ))}
        </tbody>
      </table>
      <p className="tiny muted">Scale what has a low cost per listener and a high save rate. Cut the rest.</p>
    </section>
  )
}

function Fans() {
  const { fans, gates, tracks } = useDB()
  const csv = () => {
    const body = ['email,source,date', ...fans.map((f) => `${f.email},${f.source},${f.created_at}`)].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([body], { type: 'text/csv' }))
    a.download = 'fans.csv'; a.click()
  }
  return (
    <section>
      <div className="row"><span className="grow">{fans.length} emails</span><button onClick={csv} disabled={!fans.length}>Export CSV</button></div>
      <ul className="list">
        {fans.map((f) => {
          const g = gates.find((x) => x.id === f.gate_id)
          const t = tracks.find((x) => x.id === g?.track_id)
          return <li key={f.id} className="card row"><span className="grow">{f.email}</span><span className="muted">{t?.title ?? f.source}</span><button className="danger" onClick={() => db.remove('fans', f.id)}>×</button></li>
        })}
      </ul>
    </section>
  )
}

function Settings() {
  const { settings } = useDB()
  const [msg, setMsg] = useState('')
  return (
    <section>
      <form className="card form" onSubmit={submit((f) => {
        db.setSettings(Object.fromEntries(['artist', 'bio', 'spotify', 'instagram', 'youtube'].map((k) => [k, val(f, k)])))
        setMsg('Saved')
      })} key={JSON.stringify(settings)}>
        <input name="artist" defaultValue={settings.artist} placeholder="Artist name" />
        <textarea name="bio" defaultValue={settings.bio} placeholder="Short bio" rows="3" />
        <input name="spotify" defaultValue={settings.spotify} placeholder="Spotify artist URL" />
        <input name="instagram" defaultValue={settings.instagram} placeholder="Instagram URL" />
        <input name="youtube" defaultValue={settings.youtube} placeholder="YouTube URL" />
        <button>Save</button> {msg}
      </form>
      <div className="card row">
        <button onClick={() => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([db.exportJSON()], { type: 'application/json' })); a.download = 'artist-platform-backup.json'; a.click() }}>Export backup</button>
        <label className="btn">Import backup<input type="file" accept="application/json" hidden onChange={async (e) => { const f = e.target.files[0]; if (f) { db.importJSON(await f.text()); setMsg('Imported') } }} /></label>
      </div>
    </section>
  )
}
