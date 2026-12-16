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

// Strength, Dexterity, Intelligence on weapon set 1 without gear: Monk base, what nodes give, +5 for each attribute node
const attributes = (s, tree) => {
  const sum = [7, 11, 11]
  for (const [n, kind] of tree) {
    if (kind === 2) continue
    if (D.nodes[n][3] === 'Attribute') { sum[s.dex.includes(n) ? 1 : 2] += 5; continue }
    for (const l of (D.nodes[n][4] ?? '').split('\n')) {
      const add = +(l.match(/^\+(\d+) to /)?.[1] ?? 0)
      ;['Strength', 'Dexterity', 'Intelligence'].forEach((a, i) => { if (l.includes('to all Attributes') || l.includes(a)) sum[i] += add })
    }
  }
  return sum
}

let chosen = new Map()
const tree = new Map()
for (const s of D.stages) {
  const kind = n => s.sets[0].includes(n) ? 1 : s.sets[1].includes(n) ? 2 : 0
  const place = path => { for (const n of path) { assert(!tree.has(n), `${s.n}: ${D.nodes[n][3]} placed twice`); tree.set(n, kind(n)); assert.deepEqual(cutOff(tree), [], `${s.n}: no link when placed`) } }
  const refund = (list, what) => { for (const n of list) assert(tree.delete(n), `${s.n}: refund of a node never taken`); assert.deepEqual(cutOff(tree), [], `${s.n}: refunding ${what} cuts nodes from the start`) }
  const before = points(tree), fromSet = s.refund.filter(n => tree.get(n)), normal = s.refund.filter(n => !tree.get(n))
  refund(fromSet, 'weapon set nodes')
  const steps = [...s.steps]
  if (s.bridge) place(steps.shift())
  // step 1 is paid by the refunded weapon set points, or by the next levels when there are none
  assert(!s.bridge || points(tree) <= (fromSet.length ? before : s.level - 1 + s.quest), `${s.n}: step 1 needs more points than you have`)
  refund(normal, 'normal nodes')
  steps.forEach(place)
  s.rest.forEach(n => tree.set(n, kind(n)))
  assert.deepEqual(cutOff(tree), [], `${s.n}: nodes without a link`)
  assert.deepEqual([...tree.keys()].sort(), [...s.all].sort(), `${s.n}: the steps do not add up to the stage`)
  assert(Math.max(size(tree, 1), size(tree, 2)) <= s.quest, `${s.n}: more weapon set points than the quests give`)
  assert.equal(points(tree), s.level - 1 + s.quest, `${s.n}: level and points disagree`)
  const pick = new Map(s.all.filter(n => D.nodes[n][3] === 'Attribute').map(n => [n, s.dex.includes(n)]))
  assert(s.dex.every(n => pick.has(n)), `${s.n}: a Dexterity choice sits on a node that is not an attribute node`)
  for (const [n, dex] of pick) assert(!chosen.has(n) || s.refund.includes(n) || chosen.get(n) === dex, `${s.n}: an attribute node changes without a refund`)
  chosen = pick
  assert.deepEqual(attributes(s, tree), s.have, `${s.n}: the attribute totals are wrong`)
  assert(s.have[1] >= s.need[0] && s.have[2] >= s.need[2], `${s.n}: the tree gives less than the daggers and gems ask for`)
  assert(html.includes(`<b>${s.dex.length} Dex, ${pick.size - s.dex.length} Int</b></td><td>${s.have[1]} Dex, ${s.have[2]} Int</td>`), `${s.n}: the table and the tree disagree on attributes`)
  console.log(`${s.n}: ${points(tree)} points at level ${s.level}, ${size(tree, 0)} normal, ${size(tree, 1)} on set 1, ${size(tree, 2)} on set 2, ${s.dex.length} Dexterity and ${pick.size - s.dex.length} Intelligence nodes, ok`)
}
