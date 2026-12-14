import assert from 'node:assert/strict'
import { playingPlan } from '../src/lib/playing-plan.ts'

const marker = { id: 'm', any_jugat: null, jugant: true }
const past = { ...marker, id: 'p', any_jugat: 2025 }
const current = { ...marker, id: 'c', any_jugat: 2026, jugant: false }
const plan = rows => playingPlan(rows, 2026)
assert.equal(plan([]).write, true)
assert.equal(plan([marker]).current, marker)
assert.equal(plan([past]).current, undefined)
assert.deepEqual(plan([past]).clear, ['p'])
assert.deepEqual(plan([marker, current]), { current, clear: ['m'], write: true })
assert.equal(plan([{ ...current, jugant: true }]).write, false)
