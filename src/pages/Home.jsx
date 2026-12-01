import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDB } from '../lib/store.js'

export default function Home() {
  const { settings, tracks, gates } = useDB()
  const audio = useRef(null)
  const [playing, setPlaying] = useState(null)
  const published = tracks.filter((t) => t.published)

  const toggle = (t) => {
    if (!t.audio_url) return
    if (playing === t.id) { audio.current.pause(); setPlaying(null); return }
    audio.current.src = t.audio_url
    audio.current.play().then(() => setPlaying(t.id)).catch(() => setPlaying(null))
  }

  return (
    <div className="wrap">
      <header className="hero">
        <h1>{settings.artist}</h1>
        {settings.bio && <p className="muted">{settings.bio}</p>}
        <nav className="links">
          {settings.spotify && <a href={settings.spotify} target="_blank" rel="noreferrer">Spotify</a>}
          {settings.instagram && <a href={settings.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          {settings.youtube && <a href={settings.youtube} target="_blank" rel="noreferrer">YouTube</a>}
          <Link to="/admin">Admin</Link>
        </nav>
      </header>

      <audio ref={audio} onEnded={() => setPlaying(null)} />
      {published.length === 0 && <p className="muted">No tracks yet. Add one in <Link to="/admin">Admin</Link>.</p>}
      <ul className="tracks">
        {published.map((t) => {
          const gate = gates.find((g) => g.track_id === t.id && g.active)
          return (
            <li key={t.id} className="card track">
              {t.artwork_url ? <img src={t.artwork_url} alt="" /> : <div className="art" />}
              <div className="grow">
                <strong>{t.title}</strong>
                <div className="muted">{t.genre}</div>
              </div>
              <button onClick={() => toggle(t)} disabled={!t.audio_url}>{playing === t.id ? 'Pause' : 'Play'}</button>
              {gate && <Link className="btn" to={`/g/${gate.slug}`}>Free download</Link>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
