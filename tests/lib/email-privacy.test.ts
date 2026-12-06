import { expect, it, vi } from 'vitest'
import { sendEmail } from '../../src/lib/email.js'

it('keeps recipient details and provider error bodies out of application logs', async () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.stubEnv('RESEND_API_KEY', 'synthetic-test-key')
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('private provider detail', { status: 502 })))
  try {
    const to = 'private-address@example.test'
    expect(await sendEmail({ to, subject: 'Test', html: 'test' })).toBe(false)
    const messages = JSON.stringify(log.mock.calls)
    expect(messages).toContain('502')
    expect(messages).not.toContain(to)
    expect(messages).not.toContain('private provider detail')
  } finally {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
    log.mockRestore()
  }
})
