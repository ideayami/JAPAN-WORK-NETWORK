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
test('求人詳細・企業ページ・お気に入り・通報がある', () => {
  assert.match(main, /renderJobDetail/);
  assert.match(main, /renderCompany/);
  assert.match(main, /japan-work-network:favorites/);
  assert.match(main, /japan-work-network:reports/);
  assert.match(main, /金銭要求の疑い・要確認/);
});
test('職業訓練・相談ページに公式リンクがある', () => {
  assert.match(main, /hellotraining_top/);
  assert.match(main, /kyushokusha_shien/);
  assert.match(main, /shigoto\.mhlw\.go\.jp/);
  assert.match(main, /確認日：2026-12-21/);
});
test('地域別最低賃金と統計CSV・前回比較がある', () => {
  assert.match(main, /地域別最低賃金（令和8年度）/);
  assert.match(main, /最新値をCSVで保存/);
  assert.match(main, /前回値との差/);
});
test('雇用ダッシュボードと求人検索の並び替えがある', () => {
  assert.match(main, /renderDashboard/);
  assert.match(main, /有効求人倍率が高い都道府県/);
  assert.match(main, /47都道府県の雇用指標をCSVで保存/);
  assert.match(main, /更新日が新しい順/);
  const wage = JSON.parse(readFileSync(new URL('../public/data/minimum-wage.json', import.meta.url), 'utf8'));
  assert.equal(wage.fetchedAt, '2026-12-21');
  assert.equal(wage.records.length, 47);
});
test('応募メモ・希望条件マッチ補助・企業確認チェックリストがある', () => {
  assert.match(main, /japan-work-network:applications/);
  assert.match(main, /応募メモ一覧/);
  assert.match(main, /キーワード一致の検索補助/);
  assert.match(main, /自動選別は行いません/);
  assert.match(main, /企業確認チェックリスト/);
  assert.match(main, /houjin-bangou\.nta\.go\.jp/);
});
test('求人編集・削除、企業一覧、最低賃金チェックがある', () => {
  assert.match(main, /#\/edit\//);
  assert.match(main, /求人を削除/);
  assert.match(main, /renderCompanies/);
  assert.match(main, /最低賃金チェック（令和8年度/);
  assert.match(main, /特定最低賃金が優先/);
});
