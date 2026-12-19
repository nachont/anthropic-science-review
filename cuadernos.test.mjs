import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8')
const sessions = read('sesiones.md')
const diameter = read('diametro.md')
const decimal = (value, places) => value.toFixed(places).replace('.', ',')

test('C04: las proporciones usan exclusivamente la muestra principal', () => {
  const total = 207049
  assert.equal(128914 + 78135, total)
  for (const [label, n] of [['128.914', 128914], ['78.135', 78135], ['207.049', total]]) {
    assert.ok(sessions.includes('| ' + label + ' | ' + decimal(100 * n / total, 2) + ' % |'))
  }
})

test('C04: mismos totales por interfaz con distinta adopción', () => {
  for (const [chat, code, expected] of [
    [[2,2,2,2,1,1,1,1], [4,4], 20],
    [[6,6], [1,1,1,1,1,1,1,1], 80]
  ]) {
    const sum = xs => xs.reduce((a,b) => a + b, 0)
    assert.equal(sum(chat), 12)
    assert.equal(sum(code), 8)
    assert.equal(100 * code.length / (chat.length + code.length), expected)
    assert.ok(sessions.includes('| ' + expected + ' % |'))
  }
})

test('C05: a igual magnitud, el producto del albedo por el área es constante', () => {
  for (const d of [700,800,900]) {
    const ratio = (700 / d) ** 2
    assert.ok(Math.abs(d ** 2 * ratio - 700 ** 2) < 1e-8)
    assert.ok(diameter.includes('| ' + d + ' km | ' + decimal(ratio, 3) + ' |'))
  }
  assert.equal(900 ** 2 * 0.605, 490050)
})

test('cada cuaderno enlaza su fuente registrada y sus archivos locales', () => {
  const registry = JSON.parse(read('evidencia.json'))
  for (const [file,id] of [['sesiones.md','C04'],['diametro.md','C05']]) {
    const claim = registry.claims.find(c => c.id === id)
    const url = registry.sources.find(s => s.id === claim.source).url
    assert.ok(read(file).includes('(' + url + ')'))
    assert.ok(read('README.md').includes('(' + file + ')'))
    for (const [,link] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (!link.startsWith('https://')) assert.ok(existsSync(new URL(link, import.meta.url)))
    }
  }
})
