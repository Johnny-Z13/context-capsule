import { createMiddleware } from 'hono/factory'
import { nanoid } from 'nanoid'
import { errorResponse } from '../lib/errors.js'

export const cors = createMiddleware(async (c, next) => {
  c.header('Access-Control-Allow-Origin', '*')
  c.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  c.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept')
  c.header('Access-Control-Expose-Headers', 'X-Request-Id, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset')
  c.header('Access-Control-Max-Age', '86400')

  if (c.req.method === 'OPTIONS') {
    return c.body(null, 204)
  }

  await next()
})

export const requestId = createMiddleware(async (c, next) => {
  const id = c.req.header('x-request-id') || `req_${nanoid(16)}`
  c.set('requestId', id)
  c.header('X-Request-Id', id)
  await next()
})

export function bodyLimit(maxBytes: number) {
  return createMiddleware(async (c, next) => {
    const tooLarge = () => errorResponse(c, 413, 'payload_too_large',
      `Request body must be ${Math.floor(maxBytes / 1024)}KB or smaller.`)
    if (Number(c.req.header('content-length')) > maxBytes) return tooLarge()
    const stream = c.req.raw.body
    if (stream) {
      // Bound memory even when the sender omits or understates Content-Length.
      const reader = stream.getReader()
      const bytes = new Uint8Array(maxBytes)
      let size = 0
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          if (size + value.length > maxBytes) {
            void reader.cancel().catch(() => {})
            return tooLarge()
          }
          bytes.set(value, size)
          size += value.length
        }
      } finally {
        reader.releaseLock()
      }
      c.req.raw = new Request(c.req.raw, { body: bytes.subarray(0, size) })
    }
    await next()
  })
}

export const securityHeaders = createMiddleware(async (c, next) => {
  await next()
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('X-Frame-Options', 'DENY')
  if (['/v1/', '/dev/', '/cron/', '/capsule/'].some(prefix => c.req.path.startsWith(prefix))) {
    c.header('Cache-Control', 'private, no-store')
    c.header('Referrer-Policy', 'no-referrer')
    c.header('X-Robots-Tag', 'noindex, nofollow')
    c.header('Vary', 'Accept', { append: true })
  } else {
    c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  }
})
