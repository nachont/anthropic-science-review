const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const registry = JSON.parse(read('evidencia.json'));
const articles = ['articulos/conjeturas.md', 'articulos/vault.md', 'articulos/ia-ciencia.md'];

test('identificadores únicos y formato válido', () => {
  for (const [items, pattern] of [[registry.sources, /^S\d{2}$/], [registry.claims, /^C\d{2}$/]]) {
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    for (const item of items) assert.match(item.id, pattern);
  }
});

test('fuentes públicas declaradas mediante HTTPS', () => {
  for (const source of registry.sources) {
    assert.equal(new URL(source.url).protocol, 'https:');
    assert.ok(source.title);
  }
});

test('cada afirmación remite a una fuente y tiene estado reconocido', () => {
  const sources = new Set(registry.sources.map(source => source.id));
  const states = new Set(['comunicado', 'conjetura', 'resultado_reportado', 'candidato']);
  for (const claim of registry.claims) {
    assert.ok(sources.has(claim.source), claim.id);
    assert.ok(states.has(claim.status), claim.id);
    assert.ok(claim.summary);
  }
});

test('las citas de los artículos existen y el registro está cubierto', () => {
  const known = new Set(registry.claims.map(claim => claim.id));
  const cited = new Set();
  for (const article of articles) {
    const ids = [...read(article).matchAll(/\[(C\d{2})\]/g)].map(match => match[1]);
    assert.ok(ids.length, article);
    for (const id of ids) {
      assert.ok(known.has(id), article + ': ' + id);
      cited.add(id);
    }
  }
  assert.deepEqual([...cited].sort(), [...known].sort());
});

test('los enlaces internos de Markdown existen', () => {
  for (const file of ['README.md', 'CONTRIBUTING.md', 'EVIDENCIA.md', ...articles]) {
    const links = [...read(file).matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
    for (const link of links) {
      if (/^https?:/.test(link)) continue;
      const target = path.resolve(root, path.dirname(file), link);
      assert.ok(target.startsWith(root + path.sep), link);
      assert.ok(fs.existsSync(target), file + ': ' + link);
    }
  }
});
