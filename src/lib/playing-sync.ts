import { getSupabase } from '@/lib/supabase'
import { playingPlan } from './playing-plan'

const failure = 'No s’ha pogut sincronitzar Jugant amb el log. Torna-ho a provar.'

export async function syncPlaying(owner: string, game: string, mode: 'on' | 'off' | 'repair') {
  const run = async () => {
    const db = getSupabase()
    const year = new Date().getFullYear()
    const { data, error } = await db.from('experiencies').select('*')
      .eq('user_id', owner).eq('joc_id', game).order('id')
    if (error || !data) throw new Error(failure)
    const active = data.filter(e => e.jugant)
    if (mode === 'repair' && !active.length) return false
    const { current, clear, write } = playingPlan(data, year)
    if (mode !== 'off' && write) {
      if (current) {
        const result = await db.from('experiencies').update({ jugant: true, any_jugat: year })
          .eq('user_id', owner).eq('id', current.id).select('id').single()
        if (result.error) throw new Error(failure)
      } else {
        const info = await db.from('fitxes_joc').select('*').eq('id', game).eq('user_id', owner).single()
        if (info.error || !info.data) throw new Error(failure)
        const result = await db.from('experiencies').insert({
          joc_id: game, user_id: owner, jugant: true, any_jugat: year,
          valoracio: info.data.valoracio ?? null, completat: null, notes: null,
        })
        if (result.error) throw new Error(failure)
      }
    }
    const ids = mode === 'off' ? active.map(e => e.id) : clear
    if (ids.length) {
      const result = await db.from('experiencies').update({ jugant: false })
        .eq('user_id', owner).eq('joc_id', game).in('id', ids)
      if (result.error) throw new Error(failure)
    }
    return ids.length > 0 || (mode !== 'off' && write)
  }
  return globalThis.navigator?.locks
    ? navigator.locks.request('tsumige-playing-' + owner + '-' + game, run)
    : run()
}

export async function repairPlaying(owner: string, refresh: () => Promise<void>) {
  const { data, error } = await getSupabase().from('experiencies').select('*')
    .eq('user_id', owner).eq('jugant', true)
  if (error || !data) throw new Error(failure)
  const year = new Date().getFullYear()
  const pending = new Set(data.filter(e => e.any_jugat !== year).map(e => e.joc_id))
  try {
    for (const game of pending) await syncPlaying(owner, game, 'repair')
  } finally {
    if (pending.size) await refresh()
  }
  return true
}
