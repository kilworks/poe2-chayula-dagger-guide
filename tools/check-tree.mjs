// Checks the passive route inlined in index.html. Usage: node tools/check-tree.mjs
import fs from 'node:fs'
import assert from 'node:assert/strict'

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const D = JSON.parse(html.match(/id="treedata">([\s\S]*?)<\/script>/)[1])
const links = {}
for (const [a, b] of D.edges) { (links[a] ??= []).push(b); (links[b] ??= []).push(a) }
const reached = set => {
  const seen = new Set([D.start]), todo = [D.start]
  while (todo.length) for (const n of links[todo.shift()] ?? []) if (set.has(n) && !seen.has(n)) { seen.add(n); todo.push(n) }
  return seen
}
const cutOff = set => { const r = reached(set); return [...set].filter(n => !r.has(n)).map(n => D.nodes[n][3]) }

let before = new Set()
for (const s of D.stages) {
  const now = new Set(before)
  const place = path => { for (const n of path) { assert(!now.has(n), `${s.n}: ${D.nodes[n][3]} placed twice`); now.add(n); assert(reached(now).has(n), `${s.n}: ${D.nodes[n][3]} has no link when placed`) } }
  const [first, rest] = s.bridge ? [s.steps.slice(0, 1), s.steps.slice(1)] : [[], s.steps]
  first.forEach(place)
  for (const n of s.refund) { assert(now.has(n), `${s.n}: refund of a node never taken`); now.delete(n) }
  assert.deepEqual(cutOff(now), [], `${s.n}: the refund cuts nodes from the start`)
  rest.forEach(place)
  s.rest.forEach(n => now.add(n))
  assert.deepEqual(cutOff(now), [], `${s.n}: nodes without a link`)
  assert.deepEqual([...now].sort(), [...s.all].sort(), `${s.n}: the steps do not add up to the stage`)
  console.log(`${s.n}: ${now.size} points, refund ${s.refund.length}, ok`)
  before = now
}
