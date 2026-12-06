import { describe, expect, it, vi } from 'vitest'
import app from '../../src/index.js'
import { Hono } from 'hono'
import { requestLogger } from '../../src/middleware/logger.js'

describe('shared data protections', () => {
  it('logs the route template without the link identifier or query', async () => {
    const fixture = new Hono()
    fixture.use('*', requestLogger)
    fixture.get('/share/:id', c => c.text('ok'))
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    try {
      await fixture.request('/share/sensitive-id?key=secret')
      expect(JSON.parse(log.mock.calls[0][0]).path).toBe('/share/:id')
      expect(JSON.stringify(log.mock.calls)).not.toContain('sensitive-id')
      expect(JSON.stringify(log.mock.calls)).not.toContain('secret')
    } finally {
      log.mockRestore()
    }
  })

  it.each(['/capsule/unknown/extra', '/v1/auth/unknown', '/dev/unknown'])('protects even error responses at %s', async path => {
    const res = await app.request(path)
    expect(res.status).toBe(404)
    expect(res.headers.get('cache-control')).toContain('no-store')
    expect(res.headers.get('referrer-policy')).toBe('no-referrer')
    expect(res.headers.get('x-robots-tag')).toContain('noindex')
    expect(res.headers.get('vary')).toContain('Accept')
  })

  it('bounds incoming bytes even when the declared length is too small', async () => {
    const res = await app.request('/v1/auth/signup', {
      method: 'POST', headers: { 'Content-Length': '1' }, body: 'x'.repeat(49152 + 1),
    })
    expect(res.status).toBe(413)
    expect((await res.json()).error).toBe('payload_too_large')
  })
})

it('links to the hosted privacy and retention information', async () => {
  for (const url of ['/', '/docs', '/sitemap.xml', '/.well-known/ai-plugin.json']) {
    expect(await (await app.request(url)).text()).toContain('/privacy')
  }
  const res = await app.request('/privacy')
  expect(res.status).toBe(200)
  const html = await res.text()
  expect(html).toContain('Anyone with a capsule URL')
  expect(html).toContain('24 hours')
  expect(html).toContain('hello@z13labs.com')
})
