import type { Experiencia } from './database.types'

type Entry = Pick<Experiencia, 'id' | 'any_jugat' | 'jugant'>

// One active entry per game. Never repurpose a dated entry from another year.
export function playingPlan(rows: Entry[], year: number) {
  const current = rows.find(e => e.any_jugat === year && e.jugant)
    ?? rows.find(e => e.any_jugat === year)
    ?? rows.find(e => e.any_jugat === null && e.jugant)
  return {
    current,
    clear: rows.filter(e => e.jugant && e.id !== current?.id).map(e => e.id),
    write: !current?.jugant || current.any_jugat !== year,
  }
}
