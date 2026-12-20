import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const EMPLOYMENT_TYPES = ['正社員','契約社員','パート・アルバイト','業務委託','短期・単発','季節雇用','在宅勤務','フルリモート','ハイブリッド勤務','時短勤務','副業・兼業','プロジェクト単位','インターンシップ','新卒採用','中途採用','地域限定勤務','住み込み・寮付き'];

const SOURCES = [
  { name: '厚生労働省', url: 'https://www.mhlw.go.jp/', note: '雇用・労働・職業訓練の公式情報' },
  { name: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/', note: '公開求人・職業紹介関連情報' },
  { name: 'e-Stat（政府統計）', url: 'https://www.e-stat.go.jp/', note: '労働力・雇用統計' },
  { name: 'gBizINFO', url: 'https://info.gbiz.go.jp/', note: '企業情報' },
];

interface Job { title: string; company: string; region: string; type: string; salary: string; description: string; website: string; status: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN WORK NETWORK</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/search">全国求人検索</a>
        <a href="#/types">働き方</a>
        <a href="#/regions">地域別</a>
        <a href="#/register">求人登録</a>
        <a href="#/mypage">マイページ</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN WORK NETWORK — 全国雇用・仕事マッチングネットワーク</p>
    <p>開発・運用は完全無料です。求人の出典・更新日・企業確認状況を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '求人情報の重要項目が未入力の場合は未確認と明示します。応募は企業の公式応募ページへの誘導を基本とし、選別や雇用成立への仲介は行いません。');
}

function loadJobs(): Job[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-work-network:jobs') ?? '[]') as Job[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本全国の求人・企業・スキル情報'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['全国求人検索', '職種・地域・雇用形態で検索', '#/search'],
    ['多様な働き方', 'リモート・副業・短期など', '#/types'],
    ['地域別雇用情報', '47都道府県の求人情報', '#/regions'],
    ['求人登録', '企業が求人を登録（このブラウザ内）', '#/register'],
    ['求職者マイページ', '希望条件・スキルを保存（このブラウザ内・非公開）', '#/mypage'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderSearch(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国求人検索'), notice(),
    el('p', '', '公的データの自動取得は利用条件確認後に段階実装します。現在はこのブラウザに登録した求人を検索できます。'));
  const search = el('input', 'input');
  search.placeholder = '求人タイトル・企業名・地域で検索';
  search.setAttribute('aria-label', '求人タイトル・企業名・地域で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    const found = loadJobs().filter((j) => !q || j.title.includes(q) || j.company.includes(q) || j.region.includes(q) || j.type.includes(q) || j.description.includes(q));
    for (const job of found) {
      const card = el('article', 'card');
      card.append(el('h3', '', job.title),
        el('p', '', `企業名：${job.company || '未確認'}／勤務地：${job.region || '未確認'}`),
        el('p', '', `雇用形態：${job.type}／給与・報酬：${job.salary || '未確認'}`),
        el('p', '', job.description || '仕事内容：未確認'),
        el('p', 'meta', `企業確認状況：${job.status}／出典：企業自己申告（このブラウザ内）`));
      if (job.website) {
        const link = el('a', 'button secondary', '公式応募ページ');
        link.href = job.website; link.target = '_blank'; link.rel = 'noopener noreferrer';
        card.append(link);
      }
      list.append(card);
    }
    if (!found.length) list.append(el('p', '', '該当する求人がありません。求人登録から登録できます。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderTypes(): void {
  const page = el('section', '');
  page.append(el('h1', '', '多様な働き方の検索'), notice(),
    el('p', '', '派遣・職業紹介・業務委託などの情報は、契約形態や事業者の法的立場を明確に表示します。'));
  const grid = el('div', 'card-grid');
  const jobs = loadJobs();
  for (const type of EMPLOYMENT_TYPES) {
    const card = el('article', 'card');
    const count = jobs.filter((j) => j.type === type).length;
    card.append(el('h3', '', type), el('p', '', `登録求人：${count}件（このブラウザ内）`));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別雇用情報'), notice(),
    el('p', '', '公的統計とシステム内の求人件数は別の指標として表示します。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const jobs = loadJobs();
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      const count = jobs.filter((j) => j.region.includes(pref)).length;
      card.append(el('h3', '', pref), el('p', '', `登録求人：${count}件（このブラウザ内）／雇用統計：未取得`));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderRegister(): void {
  const page = el('section', '');
  page.append(el('h1', '', '求人登録'), notice(),
    el('p', '', '登録情報はこのブラウザ内に保存され、企業確認状況は「企業自己申告・未確認」となります。給与・労働条件などの重要項目は正確に記載してください。金銭要求を含む求人は登録しないでください。'));
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '求人タイトル';
  const company = el('input', 'input'); company.required = true; company.placeholder = '企業名';
  const region = el('input', 'input'); region.placeholder = '勤務地';
  const type = el('select', 'input');
  for (const t of EMPLOYMENT_TYPES) { const opt = el('option', '', t); opt.value = t; type.append(opt); }
  const salary = el('input', 'input'); salary.placeholder = '給与・報酬';
  const description = el('input', 'input'); description.placeholder = '仕事内容・応募資格';
  const website = el('input', 'input'); website.type = 'url'; website.placeholder = '公式応募ページURL';
  const submit = el('button', 'button', '登録する'); submit.type = 'submit';
  const message = el('p', 'meta', '');
  form.append(title, company, region, type, salary, description, website, submit, message);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const jobs = loadJobs();
    jobs.unshift({ title: title.value.trim(), company: company.value.trim(), region: region.value.trim(), type: type.value, salary: salary.value.trim(), description: description.value.trim(), website: website.value.trim(), status: '企業自己申告・未確認' });
    localStorage.setItem('japan-work-network:jobs', JSON.stringify(jobs));
    message.textContent = '登録しました。全国求人検索で確認できます。';
    form.reset();
  });
  page.append(form);
  root.replaceChildren(page);
}

function renderMypage(): void {
  const page = el('section', '');
  page.append(el('h1', '', '求職者マイページ'), notice(),
    el('p', '', '希望条件とスキルはこのブラウザ内にのみ保存され、公開されません。個人情報は必要以上に登録しないでください。'));
  const key = 'japan-work-network:profile';
  let saved = { desired: '', skills: '' };
  try { saved = { ...saved, ...(JSON.parse(localStorage.getItem(key) ?? '{}') as typeof saved) }; } catch { /* ignore */ }
  const form = el('form', 'form');
  const desired = el('input', 'input'); desired.placeholder = '希望職種・勤務地・雇用形態'; desired.value = saved.desired;
  const skills = el('input', 'input'); skills.placeholder = 'スキル・資格'; skills.value = saved.skills;
  const submit = el('button', 'button', '保存する'); submit.type = 'submit';
  const message = el('p', 'meta', saved.desired || saved.skills ? '保存済みの希望条件を表示しています。' : '');
  form.append(desired, skills, submit, message);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    localStorage.setItem(key, JSON.stringify({ desired: desired.value.trim(), skills: skills.value.trim() }));
    message.textContent = '保存しました（このブラウザ内・非公開）。';
  });
  page.append(form);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '厚生労働省、ハローワーク、e-Stat、gBizINFO、国税庁、経済産業省、自治体の雇用・就職支援情報、公共職業訓練機関を優先して調査します。無許可の求人サイトスクレイピングは行いません。利用条件が確認できないデータは本番公開に使用しません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージ・クレジットカード登録が必要な構成は採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'AIは情報整理・文章作成・検索支援に限定します。自動採用・不採用決定や不公平な選別は行わず、存在しない求人や根拠のない給与情報を生成しません。'),
    el('p', '', '個人プロフィールは初期設定で非公開です。求人掲載と仲介を区別し、法的確認が必要な機能は確認完了まで実装しません。'));
  root.replaceChildren(page);
}

// ---- 実データ（統計ダッシュボード e-Stat） ----
interface StatsIndicator { code: string; name: string; unit: string; stat: string; years: number[]; rows: Array<Array<number | null>> }
interface StatsData { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; prefectures: string[]; indicators: StatsIndicator[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ（公式統計）'), el('p', 'lead', '公式統計の実データを都道府県別・年次で表示します。値がない年・地域は「データなし」と表示し、0とは扱いません。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: StatsData;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.indicators.length}指標・${total.toLocaleString()}件。${data.note}`;
  const indSelect = el('select', 'input');
  indSelect.setAttribute('aria-label', '指標を選択');
  data.indicators.forEach((ind, i) => {
    const opt = el('option', '', `${ind.name}（${ind.unit}）`);
    opt.value = String(i);
    indSelect.append(opt);
  });
  const prefSelect = el('select', 'input');
  prefSelect.setAttribute('aria-label', '都道府県を選択');
  data.prefectures.forEach((pref, i) => {
    const opt = el('option', '', pref);
    opt.value = String(i);
    prefSelect.append(opt);
  });
  const search = el('input', 'input');
  search.placeholder = '都道府県名で絞り込み';
  search.setAttribute('aria-label', '都道府県名で絞り込み');
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search);
  const meta = el('p', 'meta');
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? '未確認'}〜${ind.years[ind.years.length - 1] ?? '未確認'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year };
    }).filter((r) => !q || r.pref.includes(q))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`));
    stable.append(shead);
    ind.years.forEach((year, j) => {
      const tr = el('tr', '');
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(ind.rows[pi]?.[j] ?? null)));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/types')) renderTypes();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/register')) renderRegister();
  else if (hash.startsWith('#/mypage')) renderMypage();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
