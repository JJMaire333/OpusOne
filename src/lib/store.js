import { useSyncExternalStore } from 'react'

// Local-first data layer (browser localStorage). Same shape as supabase/schema.sql,
// so it can be swapped for Supabase later without touching the pages.
const KEY = 'artist-platform:v1'
const empty = {
  settings: { artist: 'Your Artist Name', bio: '', spotify: '', instagram: '', youtube: '' },
  tracks: [], gates: [], fans: [], curators: [], pitches: [], campaigns: [],
}

function load() {
  try { return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') } }
  catch { return { ...empty } }
}

let state = load()
const listeners = new Set()
const commit = (next) => {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable */ }
  listeners.forEach((l) => l())
}

export const uid = () => crypto.randomUUID()
export const slugify = (s) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || uid().slice(0, 8)

export const db = {
  get: () => state,
  insert: (table, row) => { const r = { id: uid(), created_at: new Date().toISOString(), ...row }; commit({ ...state, [table]: [...state[table], r] }); return r },
  update: (table, id, patch) => commit({ ...state, [table]: state[table].map((r) => (r.id === id ? { ...r, ...patch } : r)) }),
  remove: (table, id) => commit({ ...state, [table]: state[table].filter((r) => r.id !== id) }),
  setSettings: (patch) => commit({ ...state, settings: { ...state.settings, ...patch } }),
  exportJSON: () => JSON.stringify(state, null, 2),
  importJSON: (text) => commit({ ...empty, ...JSON.parse(text) }),
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }
export const useDB = () => useSyncExternalStore(subscribe, () => state)
