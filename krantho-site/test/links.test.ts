import { describe, expect, it } from 'vitest'
import { isExternalLink } from '../lib/links'

describe('isExternalLink', () => {
  it('keeps krantho.com links internal, over http and https', () => {
    expect(isExternalLink('https://krantho.com/docs')).toBe(false)
    expect(isExternalLink('http://krantho.com')).toBe(false)
  })

  it('treats a host that only starts with krantho.com as external', () => {
    expect(isExternalLink('https://krantho.com.example.net/x')).toBe(true)
  })

  it('treats other hosts, subdomains included, as external', () => {
    expect(isExternalLink('https://descoped.io')).toBe(true)
    expect(isExternalLink('https://www.krantho.com')).toBe(true)
  })

  it('keeps relative links and anchors internal', () => {
    expect(isExternalLink('/docs/installation')).toBe(false)
    expect(isExternalLink('#setup')).toBe(false)
  })
})
