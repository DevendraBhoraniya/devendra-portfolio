import { describe, it, expect } from 'vitest'
import { projects, getProject, getNextProject } from '../content/projects'
import { lab } from '../content/lab'
import { site } from '../content/site'

describe('projects content', () => {
  it('has at least one project', () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  it('each project has required fields', () => {
    for (const p of projects) {
      expect(p.slug).toBeTruthy()
      expect(p.title).toBeTruthy()
      expect(p.type).toBeTruthy()
      expect(p.status).toBeTruthy()
      expect(p.summary).toBeTruthy()
      expect(p.intro).toBeTruthy()
      expect(Array.isArray(p.built)).toBe(true)
      expect(Array.isArray(p.works)).toBe(true)
      expect(Array.isArray(p.notes)).toBe(true)
      expect(Array.isArray(p.gallery)).toBe(true)
      expect(Array.isArray(p.links)).toBe(true)
      expect(p.next).toBeTruthy()
    }
  })

  it('getProject returns the right project', () => {
    const p = getProject('avero-cafe')
    expect(p).toBeDefined()
    expect(p.title).toBe('Avero Café')
  })

  it('getProject returns undefined for unknown slug', () => {
    expect(getProject('nonexistent')).toBeUndefined()
  })

  it('getNextProject cycles correctly', () => {
    const p = getProject('avero-cafe')
    const next = getNextProject(p)
    expect(next.slug).toBe('gita-gpt')
  })

  it('next chain loops back to first', () => {
    let p = getProject('voxen')
    const next = getNextProject(p)
    expect(next.slug).toBe('avero-cafe')
  })
})

describe('lab content', () => {
  it('has at least one item', () => {
    expect(lab.length).toBeGreaterThan(0)
  })

  it('each lab item has required fields', () => {
    for (const item of lab) {
      expect(item.title).toBeTruthy()
      expect(item.status).toBeTruthy()
      expect(item.summary).toBeTruthy()
      expect(item.body).toBeTruthy()
      expect(Array.isArray(item.tags)).toBe(true)
    }
  })
})

describe('site content', () => {
  it('has a name and role', () => {
    expect(site.name).toBeTruthy()
    expect(site.role).toBeTruthy()
  })

  it('has email set', () => {
    expect(site.email).toBe('bhoraniyadevendra@gmail.com')
  })

  it('has links set', () => {
    expect(site.links.github).toBe('https://github.com/DevendraBhoraniya')
    expect(site.links.linkedin).toBe('https://www.linkedin.com/in/devendra-bhoraniya/')
    expect(site.links.resume).toBe('')
  })
})