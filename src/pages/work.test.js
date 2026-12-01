import { describe, it, expect } from 'vitest'
import { projects } from '../content/projects'

describe('work filtering logic', () => {
  it('filters by status correctly', () => {
    const statuses = ['Concept', 'Prototype', 'In development']
    for (const status of statuses) {
      const filtered = projects.filter(p => p.status === status)
      expect(filtered.length).toBeGreaterThan(0)
      for (const p of filtered) {
        expect(p.status).toBe(status)
      }
    }
  })

  it('All returns all projects', () => {
    const all = [...projects]
    expect(all.length).toBe(projects.length)
  })

  it('empty filter returns empty', () => {
    const filtered = projects.filter(p => p.status === 'Nonexistent')
    expect(filtered.length).toBe(0)
  })
})

describe('scroll math', () => {
  it('scene index calculation is correct', () => {
    const slides = 8
    const progress = 0.5
    const index = Math.min(slides - 1, Math.floor(progress * slides))
    expect(index).toBe(4)
  })

  it('progress 0 gives scene 0', () => {
    const slides = 8
    const index = Math.min(slides - 1, Math.floor(0))
    expect(index).toBe(0)
  })

  it('progress 1 gives last scene', () => {
    const slides = 8
    const index = Math.min(slides - 1, Math.floor(1 * slides))
    expect(index).toBe(7)
  })

  it('progress 0.125 gives scene 1', () => {
    const slides = 8
    const index = Math.min(slides - 1, Math.floor(0.125 * slides))
    expect(index).toBe(1)
  })
})