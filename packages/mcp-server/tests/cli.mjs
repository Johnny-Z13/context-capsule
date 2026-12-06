import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

test('built CLI advertises the hosted expiry and forwards ProofSlip references', async () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const requests = []
  const api = createServer(async (req, res) => {
    let body = ''
    for await (const chunk of req) body += chunk
    requests.push({ method: req.method, path: req.url, body: JSON.parse(body) })
    res.writeHead(201, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ capsule_id: 'cap_test' }))
  })
  api.listen(0, '127.0.0.1')
  await once(api, 'listening')
  const client = new Client({ name: 'package-check', version: '1.0.0' })
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [fileURLToPath(new URL('../' + pkg.bin['contextcapsule-mcp'], import.meta.url))],
      env: {
        CONTEXTCAPSULE_BASE_URL: `http://127.0.0.1:${api.address().port}`,
        CONTEXTCAPSULE_API_KEY: 'synthetic-test-key',
      },
    }))
    assert.equal(client.getServerVersion().version, pkg.version)
    const { tools } = await client.listTools()
    const create = tools.find(tool => tool.name === 'create_capsule')
    assert.match(create.description, /24 hours by default/)
    assert.match(create.inputSchema.properties.expires_in.description, /default 86400/)
    const body = {
      summary: 'Synthetic handoff',
      refs: { workflow_id: 'job-1', receipt_ids: ['rct_one', 'rct_two'] },
    }
    const result = await client.callTool({ name: create.name, arguments: body })
    assert.ok(!result.isError, JSON.stringify(result.content))
    assert.deepEqual(requests, [{ method: 'POST', path: '/v1/capsules', body }])
  } finally {
    await client.close()
    api.close()
  }
})
