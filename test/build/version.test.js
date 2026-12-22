'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { test } = require('node:test')
const fastify = require('../../fastify')()

// Plugins check fastify.version against a range such as 5.x, which no prerelease version satisfies.
test('should be the upstream version package.json is built on', t => {
  t.plan(1)

  const json = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'package.json')).toString('utf8'))
  const upstream = json.version.replace(/(\d+)-backpatch-\d+$/, (_, patch) => patch - 1)

  t.assert.strictEqual(fastify.version, upstream)
})

test('should register a plugin that asks for 5.x', async t => {
  const plugin = async () => {}
  plugin[Symbol.for('plugin-meta')] = { name: 'plugin', fastify: '5.x' }

  await t.assert.doesNotReject(async () => { await fastify.register(plugin).ready() })
})
