import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('企業確認状況と未確認表示がある', () => {
  assert.match(main, /企業自己申告/);
  assert.match(main, /未確認/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /mhlw\.go\.jp/);
  assert.match(main, /hellowork/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('追加実データ（stats2・最低賃金）がある', () => {
  const stats2 = JSON.parse(readFileSync(new URL('../public/data/stats2.json', import.meta.url), 'utf8'));
  assert.equal(stats2.fetchedAt, '2026-12-20');
  assert.ok(stats2.indicators.length >= 40);
  const wage = JSON.parse(readFileSync(new URL('../public/data/minimum-wage.json', import.meta.url), 'utf8'));
  assert.equal(wage.records.length, 47);
  assert.match(wage.source, /厚生労働省/);
  assert.match(main, /stats2\.json/);
  assert.match(main, /minimum-wage\.json/);
});
