// Replays the passive route inlined in index.html. Usage: node tools/check-tree.mjs
import fs from 'node:fs'
import assert from 'node:assert/strict'

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const D = JSON.parse(html.match(/id="treedata">([\s\S]*?)<\/script>/)[1])
const links = {}
for (const [a, b] of D.edges) { (links[a] ??= []).push(b); (links[b] ??= []).push(a) }

// tree: node -> 0 (normal point), 1 or 2 (weapon set). A normal node needs a normal link, a set node a normal link or one of its own set.
const cutOff = tree => {
  const seen = new Set([D.start]), todo = [D.start]
  while (todo.length) {
    const c = todo.shift(), kind = tree.get(c) ?? 0
    for (const n of links[c] ?? []) if (tree.has(n) && !seen.has(n) && (kind === 0 || tree.get(n) === kind)) { seen.add(n); todo.push(n) }
  }
  return [...tree.keys()].filter(n => !seen.has(n)).map(n => D.nodes[n][3])
}
const size = (tree, kind) => [...tree.values()].filter(k => k === kind).length
const points = tree => size(tree, 0) + Math.max(size(tree, 1), size(tree, 2))

const tree = new Map()
for (const s of D.stages) {
  const kind = n => s.sets[0].includes(n) ? 1 : s.sets[1].includes(n) ? 2 : 0
  const place = path => { for (const n of path) { assert(!tree.has(n), `${s.n}: ${D.nodes[n][3]} placed twice`); tree.set(n, kind(n)); assert.deepEqual(cutOff(tree), [], `${s.n}: no link when placed`) } }
  const refund = (list, what) => { for (const n of list) assert(tree.delete(n), `${s.n}: refund of a node never taken`); assert.deepEqual(cutOff(tree), [], `${s.n}: refunding ${what} cuts nodes from the start`) }
  const before = points(tree), fromSet = s.refund.filter(n => tree.get(n)), normal = s.refund.filter(n => !tree.get(n))
  refund(fromSet, 'weapon set nodes')
  const steps = [...s.steps]
  if (s.bridge) place(steps.shift())
  assert(points(tree) <= Math.max(before, 1) || !s.bridge, `${s.n}: step 1 needs more points than the refund gives`)
  refund(normal, 'normal nodes')
  steps.forEach(place)
  s.rest.forEach(n => tree.set(n, kind(n)))
  assert.deepEqual(cutOff(tree), [], `${s.n}: nodes without a link`)
  assert.deepEqual([...tree.keys()].sort(), [...s.all].sort(), `${s.n}: the steps do not add up to the stage`)
  assert(Math.max(size(tree, 1), size(tree, 2)) <= s.quest, `${s.n}: more weapon set points than the quests give`)
  assert.equal(points(tree), s.level - 1 + s.quest, `${s.n}: level and points disagree`)
  console.log(`${s.n}: ${points(tree)} points at level ${s.level}, ${size(tree, 0)} normal, ${size(tree, 1)} on set 1, ${size(tree, 2)} on set 2, ok`)
}
