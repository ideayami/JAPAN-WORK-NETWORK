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
