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
  { name: '法人番号公表サイト（国税庁）', url: 'https://www.houjin-bangou.nta.go.jp/', note: '法人名・所在地・法人番号の公式確認' },
  { name: 'ハロートレーニング（厚生労働省）', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/hellotraining_top.html', note: '公共職業訓練・求職者支援訓練の公式案内' },
  { name: '職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/User/', note: '500を超える職業の仕事内容・スキル等の公式情報' },
];

const TRAINING_SOURCES = [
  { name: 'ハロートレーニング（厚生労働省）', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/hellotraining_top.html', target: '仕事を探している方', summary: '公共職業訓練と求職者支援訓練の総称で、希望する仕事に必要な職業スキルや知識を習得できる公的制度です。受講希望者はハローワークへ相談します。' },
  { name: 'ハロートレーニングについて知る（特設サイト）', url: 'https://www.mhlw.go.jp/hellotraining/about/', target: '離職者・求職者', summary: '雇用保険を受給している方向けの公共職業訓練と、受給していない方向けの求職者支援訓練の違いや受講までの流れを紹介しています。原則受講料無料で、テキスト代は自己負担になる場合があります。' },
  { name: '求職者支援制度のご案内（厚生労働省）', url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html', target: '雇用保険を受給できない求職者など', summary: '要件を満たす場合、月10万円の職業訓練受講給付金を受けながら無料の職業訓練を受講できる制度です。要件・給付額の最新条件は公式ページとハローワークで確認してください。' },
  { name: 'キャリア形成・リスキリング推進事業（ジョブ・カード）', url: 'https://carigaku.mhlw.go.jp/', target: 'キャリアプランを整理したい方', summary: 'ジョブ・カードは生涯を通じたキャリア・プランニングと職業能力証明のツールです。キャリアコンサルティング等の支援は公式サイトで申込方法を確認してください。' },
  { name: '職業情報提供サイト（job tag）', url: 'https://shigoto.mhlw.go.jp/User/', target: '職業・スキルを調べたい方', summary: '500を超える職業について、仕事内容・タスク・スキル等の観点から職業情報を提供する厚生労働省のサイトです。自己診断ツールも案内されています。' },
  { name: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/', target: '求人・訓練を相談したい方', summary: '公開求人の検索や職業紹介関連情報を確認できます。職業訓練の受講申込みは、原則として住所地を管轄するハローワークで行います。' },
];


const TYPE_INFO: Record<string, { summary: string; check: string; source: string; url: string }> = {
  '正社員': { summary: '期間の定めのない労働契約でフルタイム勤務する形態が一般的です。名称は法律上の定義ではなく事業主ごとに内容が異なります。', check: '契約期間・勤務地・転勤の有無を労働条件通知書で確認', source: '東京都労働相談情報センター「正社員、パート・アルバイト、派遣社員、契約社員」', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  '契約社員': { summary: '期間の定めのある労働契約（有期労働契約）で働く形態を指すことが多く、パートタイム・有期雇用労働法の対象です。', check: '契約期間・更新の有無と上限・無期転換の条件を確認', source: '東京都労働相談情報センター（同上）', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  'パート・アルバイト': { summary: '1週間の所定労働時間が通常の労働者より短い短時間労働者が中心で、パートタイム・有期雇用労働法で不合理な待遇差が禁止されています。', check: '所定労働時間・社会保険の加入条件・賞与等の待遇を確認', source: '東京都労働相談情報センター（同上）', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  '業務委託': { summary: '雇用契約ではなく、業務の委託・請負契約です。労働関係法令の適用は原則なく、フリーランス保護のための法令（取引適正化等）が関係します。', check: '契約書の報酬・支払期日・業務範囲・指揮命令の有無を確認', source: '厚生労働省', url: 'https://www.mhlw.go.jp/' },
  '短期・単発': { summary: '短時間・単発で働くスポットワーク等が含まれます。労働契約の場合は有期契約労働者としての扱いになります。', check: '雇用主が誰か・賃金支払日・労災保険の適用を確認', source: '東京都労働相談情報センター（同上）', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  '季節雇用': { summary: '季節労働者向けの求人区分がハローワークにあり、農林水産業や観光業など季節性のある仕事が対象です。', check: '就業期間・住み込み条件・社会保険の取扱いを確認', source: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/' },
  '在宅勤務': { summary: '自宅で情報通信機器を使って働くテレワークの一形態です。厚生労働省のテレワークガイドラインで労働時間管理等が示されています。', check: '労働時間の把握方法・通信費等の費用負担・出社条件を確認', source: '厚生労働省「テレワークの適切な導入及び実施の推進のためのガイドライン」', url: 'https://www.mhlw.go.jp/content/11201250/000944727.pdf' },
  'フルリモート': { summary: '原則として出社せずテレワークで勤務する形態で、企業ごとの制度設計によります。労働時間制度は通常の労働基準法の枠組みで扱われます。', check: '出社が必要な場合・勤務場所の制限・評価方法を確認', source: '厚生労働省テレワークガイドライン', url: 'https://www.mhlw.go.jp/content/11201250/000944727.pdf' },
  'ハイブリッド勤務': { summary: '出社とテレワークを組み合わせる形態で、出社頻度等は企業ごとの制度によります。', check: '出社日数・交通費・テレワーク時の労働時間管理を確認', source: '厚生労働省テレワークガイドライン', url: 'https://www.mhlw.go.jp/content/11201250/000944727.pdf' },
  '時短勤務': { summary: '所定労働時間を短くして働く形態です。育児・介護との両立支援として短時間勤務制度が法令・企業制度で設けられています。', check: '短縮できる時間・期間・賃金の取扱いを確認', source: '厚生労働省', url: 'https://www.mhlw.go.jp/' },
  '副業・兼業': { summary: '厚生労働省「副業・兼業の促進に関するガイドライン」があり、労働時間の通算管理や健康管理が示されています。', check: '本業の就業規則・労働時間の通算・秘密保持義務を確認', source: '厚生労働省「副業・兼業の促進に関するガイドライン」', url: 'https://www.mhlw.go.jp/content/11201250/000944727.pdf' },
  'プロジェクト単位': { summary: '法律上の雇用形態の名称ではなく、案件・期間を区切った募集の呼称です。実際は有期雇用か業務委託かで扱いが変わります。', check: '契約形態（雇用か委託か）・期間・終了後の扱いを確認', source: '東京都労働相談情報センター（名称は事業主ごとに異なる旨）', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  'インターンシップ': { summary: '学生が企業等で就業体験を行うもので、ハローワーク等でも新卒・既卒向け情報とあわせて案内されます。報酬の有無で労働者性が問題になる場合があります。', check: '報酬・期間・採用選考との関係を確認', source: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/' },
  '新卒採用': { summary: '新規学卒者向けの求人区分がハローワークにあり、求職登録なしでも条件検索ができます。', check: '応募資格（卒業年）・選考日程・入社時期を確認', source: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/' },
  '中途採用': { summary: '既卒・経験者向けの一般求人が中心で、ハローワークでは一般求人としてフルタイム／パートで絞り込めます。', check: '必要な経験・免許資格・賃金を確認', source: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/' },
  '地域限定勤務': { summary: '勤務地や転勤範囲を限定する企業ごとの制度上の呼称で、法律上の定義はありません。', check: '限定の範囲・転勤の可能性・待遇差の有無を確認', source: '東京都労働相談情報センター（名称は事業主ごとに異なる旨）', url: 'https://www.hataraku.metro.tokyo.lg.jp/sodan/sodan/r7dounaru5.pdf' },
  '住み込み・寮付き': { summary: '住居が付く勤務形態で、季節雇用や出稼ぎ求人でも見られます。住居費等の控除は労使協定等に基づく必要があります。', check: '寮費・食費の控除額・退職時の退去条件を確認', source: 'ハローワークインターネットサービス', url: 'https://www.hellowork.mhlw.go.jp/' },
};

interface Job { id: string; title: string; company: string; region: string; type: string; salary: string; description: string; website: string; status: string; createdAt: string; updatedAt: string }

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
        <a href="#/training">職業訓練・相談</a>
        <a href="#/mypage">マイページ</a>
        <a href="#/dashboard">雇用ダッシュボード</a>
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
  return el('p', 'lead', '求人情報の重要項目が未入力の場合はその旨を表示します。応募は企業の公式応募ページへの誘導を基本とし、選別や雇用成立への仲介は行いません。');
}

function loadJobs(): Job[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-work-network:jobs') ?? '[]') as Array<Partial<Job>>;
    if (!Array.isArray(parsed)) return [];
    return parsed.map((j, i) => ({
      id: j.id || `legacy-${i}-${(j.title ?? '').length}-${(j.company ?? '').length}`,
      title: j.title ?? '', company: j.company ?? '', region: j.region ?? '', type: j.type ?? '未入力',
      salary: j.salary ?? '', description: j.description ?? '', website: j.website ?? '',
      status: j.status ?? '企業自己申告・未確認', createdAt: j.createdAt ?? '未確認', updatedAt: j.updatedAt ?? j.createdAt ?? '未確認',
    }));
  } catch { return []; }
}
function saveJobs(jobs: Job[]): void { localStorage.setItem('japan-work-network:jobs', JSON.stringify(jobs)); }
function loadFavorites(): string[] {
  try { const v = JSON.parse(localStorage.getItem('japan-work-network:favorites') ?? '[]') as string[]; return Array.isArray(v) ? v : []; } catch { return []; }
}
function toggleFavorite(id: string): void {
  const favs = loadFavorites();
  localStorage.setItem('japan-work-network:favorites', JSON.stringify(favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id]));
}
interface ApplicationMemo { status: string; memo: string; updatedAt: string }
function loadApplications(): Record<string, ApplicationMemo> {
  try { const v = JSON.parse(localStorage.getItem('japan-work-network:applications') ?? '{}') as Record<string, ApplicationMemo>; return v && typeof v === 'object' ? v : {}; } catch { return {}; }
}
function saveApplication(id: string, memo: ApplicationMemo): void {
  const all = loadApplications(); all[id] = memo;
  localStorage.setItem('japan-work-network:applications', JSON.stringify(all));
}
function jobCard(job: Job, onChange?: () => void): HTMLElement {
  const card = el('article', 'card');
  const fav = loadFavorites().includes(job.id);
  card.append(el('h3', '', job.title || 'タイトル未入力'),
    el('p', '', `企業名：${job.company || '未入力'}／勤務地：${job.region || '未入力'}`),
    el('p', '', `雇用形態：${job.type}／給与・報酬：${job.salary || '未入力（未確認）'}`),
    el('p', '', job.description || '仕事内容：未入力（未確認）'),
    el('p', 'meta', `企業確認状況：${job.status}／出典：企業自己申告（このブラウザ内）／登録日：${job.createdAt}／更新日：${job.updatedAt}`));
  const row = el('div', 'row');
  const detail = el('a', 'button secondary', '求人詳細'); detail.href = `#/job/${encodeURIComponent(job.id)}`;
  const company = el('a', 'button secondary', '企業ページ'); company.href = `#/company/${encodeURIComponent(job.company)}`;
  const favBtn = el('button', 'button secondary', fav ? 'お気に入り解除' : 'お気に入りに保存'); favBtn.type = 'button';
  favBtn.addEventListener('click', () => { toggleFavorite(job.id); if (onChange) onChange(); else route(); });
  row.append(detail, company, favBtn);
  if (job.website) {
    const link = el('a', 'button secondary', '公式応募ページ');
    link.href = job.website; link.target = '_blank'; link.rel = 'noopener noreferrer';
    row.append(link);
  } else row.append(el('span', 'meta', '公式応募ページ：未入力（未確認）'));
  card.append(row);
  return card;
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '確認日：2026-12-20／確認状態：公式情報で確認（公式ページへのリンク。データの自動取得は利用条件を確認できたものから段階実装）'), link);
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
    ['企業一覧', '登録求人のある企業を件数・勤務地で確認', '#/companies'],
    ['求職者マイページ', '希望条件・スキルを保存（このブラウザ内・非公開）', '#/mypage'],
    ['職業訓練・相談', 'ハロートレーニング・ジョブ・カード等の公式案内', '#/training'],
    ['雇用ダッシュボード', '有効求人倍率・最低賃金ランキングと最低賃金チェック', '#/dashboard'],
    ['実データ', '雇用統計・最低賃金の公式データ', '#/data'],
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
    el('p', '', '公的データの自動取得は利用条件確認後に段階実装します。現在はこのブラウザに登録した求人を、キーワード・都道府県・雇用形態・お気に入りで絞り込めます。'));
  const search = el('input', 'input');
  search.placeholder = '求人タイトル・企業名・地域・仕事内容で検索';
  search.setAttribute('aria-label', '求人タイトル・企業名・地域・仕事内容で検索');
  const prefSelect = el('select', 'input'); prefSelect.setAttribute('aria-label', '都道府県で絞り込み');
  const allPref = el('option', '', 'すべての都道府県'); allPref.value = ''; prefSelect.append(allPref);
  for (const pref of PREFECTURES) { const opt = el('option', '', pref); opt.value = pref; prefSelect.append(opt); }
  const typeSelect = el('select', 'input'); typeSelect.setAttribute('aria-label', '雇用形態で絞り込み');
  const allType = el('option', '', 'すべての雇用形態'); allType.value = ''; typeSelect.append(allType);
  for (const t of EMPLOYMENT_TYPES) { const opt = el('option', '', t); opt.value = t; typeSelect.append(opt); }
  const favLabel = el('label', 'meta', ' お気に入りのみ表示');
  const favOnly = el('input', ''); favOnly.type = 'checkbox'; favOnly.setAttribute('aria-label', 'お気に入りのみ表示');
  favLabel.prepend(favOnly);
  const sortSelect = el('select', 'input'); sortSelect.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['new', '更新日が新しい順'], ['old', '更新日が古い順'], ['title', 'タイトル順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = v; sortSelect.append(opt);
  }
  const clear = el('button', 'button secondary', '絞り込みを解除'); clear.type = 'button';
  const controls = el('div', 'row'); controls.append(search, prefSelect, typeSelect, sortSelect, favLabel, clear);
  const count = el('p', 'meta', '');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    const favs = loadFavorites();
    const jobs = loadJobs();
    const found = jobs.filter((j) =>
      (!q || j.title.includes(q) || j.company.includes(q) || j.region.includes(q) || j.type.includes(q) || j.description.includes(q)) &&
      (!prefSelect.value || j.region.includes(prefSelect.value)) &&
      (!typeSelect.value || j.type === typeSelect.value) &&
      (!favOnly.checked || favs.includes(j.id)));
    found.sort((a, b) => sortSelect.value === 'title' ? a.title.localeCompare(b.title, 'ja')
      : sortSelect.value === 'old' ? a.updatedAt.localeCompare(b.updatedAt)
      : b.updatedAt.localeCompare(a.updatedAt));
    count.textContent = `登録求人 ${jobs.length}件中 ${found.length}件を表示（このブラウザ内・企業自己申告）`;
    for (const job of found) list.append(jobCard(job, draw));
    if (!found.length) list.append(el('p', '', '該当する求人がありません。絞り込みを解除するか、求人登録から登録できます。'));
  };
  search.addEventListener('input', draw);
  prefSelect.addEventListener('change', draw);
  typeSelect.addEventListener('change', draw);
  favOnly.addEventListener('change', draw);
  sortSelect.addEventListener('change', draw);
  clear.addEventListener('click', () => { search.value = ''; prefSelect.value = ''; typeSelect.value = ''; sortSelect.value = 'new'; favOnly.checked = false; draw(); });
  draw();
  page.append(controls, count, list);
  root.replaceChildren(page);
}

function renderJobDetail(id: string): void {
  const page = el('section', '');
  const job = loadJobs().find((j) => j.id === id);
  page.append(el('h1', '', '求人詳細'), notice());
  if (!job) {
    page.append(el('p', '', 'この求人は見つかりませんでした（このブラウザ内の登録のみ表示できます）。'));
    const back = el('a', 'button secondary', '求人検索へ戻る'); back.href = '#/search'; page.append(back);
    root.replaceChildren(page); return;
  }
  page.append(jobCard(job));
  const check = el('article', 'card');
  check.append(el('h2', '', '応募前の確認チェック'),
    el('p', '', `給与・報酬：${job.salary || '未入力（未確認）— 応募前に公式応募ページや労働条件通知書で確認してください'}`),
    el('p', '', `勤務地：${job.region || '未入力（未確認）'}`),
    el('p', '', `企業確認状況：${job.status}。企業自己申告のため、会社名・所在地・連絡先を公式情報でも確認してください。`),
    el('p', '', '応募にあたって保証金・研修費・物品購入などの金銭を要求された場合は、支払わずにハローワークや消費生活センター等へ相談してください。'));
  page.append(check);
  const appCard = el('article', 'card');
  const existingApp = loadApplications()[job.id];
  appCard.append(el('h2', '', '応募メモ（このブラウザ内・非公開）'),
    el('p', 'meta', '検討状況とメモはこのブラウザ内にのみ保存され、企業や運営者へ送信されません。応募そのものは公式応募ページから行ってください。'));
  const appStatus = el('select', 'input'); appStatus.setAttribute('aria-label', '検討状況');
  for (const st of ['検討中', '応募済み', '面接予定', '結果待ち', '見送り']) { const opt = el('option', '', st); opt.value = st; appStatus.append(opt); }
  if (existingApp) appStatus.value = existingApp.status;
  const appMemo = el('input', 'input'); appMemo.placeholder = 'メモ（任意・個人情報は書かない）'; appMemo.value = existingApp?.memo ?? '';
  const appSave = el('button', 'button secondary', '応募メモを保存'); appSave.type = 'button';
  const appMsg = el('p', 'meta', existingApp ? `保存済み：${existingApp.status}（更新日：${existingApp.updatedAt}）` : '');
  appSave.addEventListener('click', () => {
    saveApplication(job.id, { status: appStatus.value, memo: appMemo.value.trim(), updatedAt: new Date().toISOString().slice(0, 10) });
    appMsg.textContent = '応募メモを保存しました（このブラウザ内・非公開）。マイページで一覧できます。';
  });
  appCard.append(appStatus, appMemo, appSave, appMsg);
  page.append(appCard);
  const manageCard = el('article', 'card');
  manageCard.append(el('h2', '', 'この求人の管理（このブラウザ内）'),
    el('p', 'meta', '登録内容の修正・削除はこのブラウザ内のデータに対して行われます。削除するとお気に入り・応募メモもあわせて削除されます。'));
  const manageRow = el('div', 'row');
  const editLink = el('a', 'button secondary', '求人を編集'); editLink.href = `#/edit/${encodeURIComponent(job.id)}`;
  const deleteBtn = el('button', 'button secondary', '求人を削除'); deleteBtn.type = 'button';
  const deleteMsg = el('p', 'meta', '');
  deleteBtn.addEventListener('click', () => {
    if (!window.confirm(`「${job.title || 'タイトル未入力'}」を削除しますか？この操作は取り消せません。`)) return;
    saveJobs(loadJobs().filter((j) => j.id !== job.id));
    localStorage.setItem('japan-work-network:favorites', JSON.stringify(loadFavorites().filter((f) => f !== job.id)));
    const apps = loadApplications(); delete apps[job.id];
    localStorage.setItem('japan-work-network:applications', JSON.stringify(apps));
    deleteMsg.textContent = '求人を削除しました。全国求人検索で確認できます。';
    manageRow.replaceChildren();
    const back = el('a', 'button secondary', '求人検索へ戻る'); back.href = '#/search'; manageRow.append(back);
  });
  manageRow.append(editLink, deleteBtn);
  manageCard.append(manageRow, deleteMsg);
  page.append(manageCard);
  const reportCard = el('article', 'card');
  reportCard.append(el('h2', '', 'この求人を通報（このブラウザ内に記録）'),
    el('p', 'meta', '通報内容はこのブラウザ内にのみ記録され、運営者へ自動送信されません。緊急性のある被害は警察・消費生活センター・ハローワークへ直接相談してください。'));
  const reason = el('select', 'input'); reason.setAttribute('aria-label', '通報理由');
  for (const r of ['金銭要求がある', '企業情報が確認できない', '労働条件が実態と異なる疑い', 'その他']) { const opt = el('option', '', r); opt.value = r; reason.append(opt); }
  const detail = el('input', 'input'); detail.placeholder = '通報の詳細（任意・個人情報は書かない）';
  const submit = el('button', 'button secondary', '通報を記録する'); submit.type = 'button';
  const message = el('p', 'meta', '');
  submit.addEventListener('click', () => {
    let reports: unknown[] = [];
    try { const v = JSON.parse(localStorage.getItem('japan-work-network:reports') ?? '[]') as unknown[]; if (Array.isArray(v)) reports = v; } catch { reports = []; }
    reports.unshift({ jobId: job.id, title: job.title, company: job.company, reason: reason.value, detail: detail.value.trim(), reportedAt: new Date().toISOString().slice(0, 10), status: '未確認（このブラウザ内）' });
    localStorage.setItem('japan-work-network:reports', JSON.stringify(reports));
    message.textContent = '通報をこのブラウザ内に記録しました（運営者へは送信されていません）。';
  });
  reportCard.append(reason, detail, submit, message);
  page.append(reportCard);
  root.replaceChildren(page);
}

function renderCompany(name: string): void {
  const page = el('section', '');
  const jobs = loadJobs().filter((j) => j.company === name);
  page.append(el('h1', '', name || '企業名未入力'), notice(),
    el('p', '', `このブラウザ内に登録された求人：${jobs.length}件。企業確認状況は各求人の表示を確認してください（企業自己申告・未確認が基本です）。`),
    el('p', 'meta', '企業情報は gBizINFO 等の公式情報でも確認できます。データソースページから公式ページを開けます。'));
  const checklist = el('article', 'card');
  checklist.append(el('h2', '', '企業確認チェックリスト'),
    el('p', '', '□ 法人名・所在地が公式情報と一致するか'), el('p', '', '□ 公式応募ページのドメインが企業の公式サイトと一致するか'),
    el('p', '', '□ 給与・労働時間・休日などの労働条件が明示されているか'), el('p', '', '□ 応募時に保証金・研修費などの金銭要求がないか'),
    el('p', 'meta', '確認日：2026-12-22／確認状態：公式ページへのリンクで確認可能（企業ごとの確認結果は未確認のため各自で確認してください）'));
  const gbiz = el('a', 'button secondary', 'gBizINFOで企業情報を確認'); gbiz.href = 'https://info.gbiz.go.jp/'; gbiz.target = '_blank'; gbiz.rel = 'noopener noreferrer';
  const houjin = el('a', 'button secondary', '法人番号公表サイトで確認'); houjin.href = 'https://www.houjin-bangou.nta.go.jp/'; houjin.target = '_blank'; houjin.rel = 'noopener noreferrer';
  const linkRow = el('div', 'row'); linkRow.append(gbiz, houjin); checklist.append(linkRow);
  page.append(checklist);
  const list = el('div', 'card-grid');
  for (const job of jobs) list.append(jobCard(job, () => renderCompany(name)));
  if (!jobs.length) list.append(el('p', '', 'この企業の登録求人はありません。'));
  page.append(list);
  root.replaceChildren(page);
}

function renderCompanies(): void {
  const page = el('section', '');
  page.append(el('h1', '', '企業一覧'), notice(),
    el('p', '', 'このブラウザ内に登録された求人から企業を集計しています。企業確認状況は「企業自己申告・未確認」が基本のため、企業ページの確認チェックリストと公式情報で確認してください。'));
  const search = el('input', 'input');
  search.placeholder = '企業名・勤務地で検索';
  search.setAttribute('aria-label', '企業名・勤務地で検索');
  const sortSelect = el('select', 'input'); sortSelect.setAttribute('aria-label', '並び順');
  for (const [v, label] of [['count', '求人数が多い順'], ['name', '企業名順'], ['new', '更新日が新しい順']] as Array<[string, string]>) {
    const opt = el('option', '', label); opt.value = v; sortSelect.append(opt);
  }
  const controls = el('div', 'row'); controls.append(search, sortSelect);
  const count = el('p', 'meta', '');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    const byCompany = new Map<string, Job[]>();
    for (const job of loadJobs()) {
      const key = job.company || '企業名未入力';
      byCompany.set(key, [...(byCompany.get(key) ?? []), job]);
    }
    const companies = [...byCompany.entries()].map(([name, jobs]) => ({
      name, jobs,
      regions: [...new Set(jobs.map((j) => j.region || '勤務地未入力'))],
      types: [...new Set(jobs.map((j) => j.type))],
      latest: jobs.map((j) => j.updatedAt).sort().at(-1) ?? '未確認',
      needsCheck: jobs.some((j) => j.status.includes('要確認')),
    })).filter((c) => !q || c.name.includes(q) || c.regions.some((r) => r.includes(q)));
    companies.sort((a, b) => sortSelect.value === 'name' ? a.name.localeCompare(b.name, 'ja')
      : sortSelect.value === 'new' ? b.latest.localeCompare(a.latest)
      : b.jobs.length - a.jobs.length || a.name.localeCompare(b.name, 'ja'));
    count.textContent = `企業 ${companies.length}件を表示（このブラウザ内・企業自己申告）`;
    for (const c of companies) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '企業ページを開く');
      link.href = `#/company/${encodeURIComponent(c.name === '企業名未入力' ? '' : c.name)}`;
      card.append(el('h3', '', c.name),
        el('p', '', `登録求人：${c.jobs.length}件／勤務地：${c.regions.join('、')}`),
        el('p', '', `雇用形態：${c.types.join('、')}`),
        el('p', 'meta', `企業確認状況：企業自己申告・未確認${c.needsCheck ? '（金銭要求の疑い・要確認の求人あり）' : ''}／最終更新日：${c.latest}`),
        link);
      list.append(card);
    }
    if (!companies.length) list.append(el('p', '', '該当する企業がありません。求人登録から登録できます。'));
  };
  search.addEventListener('input', draw);
  sortSelect.addEventListener('change', draw);
  draw();
  page.append(controls, count, list);
  root.replaceChildren(page);
}

function renderTraining(): void {
  const page = el('section', '');
  page.append(el('h1', '', '職業訓練・キャリア相談'), notice(),
    el('p', 'lead', '公的職業訓練やキャリア相談の公式案内をまとめました。受講可否・給付金の要件・募集期間は制度ごとに異なるため、必ず公式ページとハローワークで最新条件を確認してください。本サイトは申込みの仲介を行いません。'));
  const grid = el('div', 'card-grid');
  for (const item of TRAINING_SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', item.name), el('p', '', `対象：${item.target}`), el('p', '', item.summary),
      el('p', 'meta', '確認日：2026-12-21／確認状態：公式情報で確認（公式ページへのリンク。コース情報の自動取得は利用条件を確認できたものから段階実装）'), link);
    grid.append(card);
  }
  page.append(grid);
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
    const info = TYPE_INFO[type];
    card.append(el('h3', '', type), el('p', '', `登録求人：${count}件（このブラウザ内）`));
    if (info) {
      const link = el('a', 'button secondary', '出典（公式ページ）');
      link.href = info.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('p', '', `概要：${info.summary}`), el('p', '', `確認ポイント：${info.check}`),
        el('p', 'meta', `出典：${info.source}／確認日：2026-12-20／確認状態：公式情報で確認`), link);
    }
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

async function renderRegions(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '地域別雇用情報'), notice(),
    el('p', '', '公的統計（有効求人倍率・就業者数）とシステム内の求人件数は別の指標として表示します。'));
  const status = el('p', 'meta', '公式統計を読み込んでいます…');
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  page.append(status, search, list);
  root.replaceChildren(page);
  const jobs = loadJobs();
  let stats: StatsData | null = null;
  let wages = new Map<string, { amount: number; effectiveDate: string }>();
  try {
    const [res, wageRes] = await Promise.all([fetch('data/stats.json'), fetch('data/minimum-wage.json')]);
    if (res.ok) stats = (await res.json()) as StatsData;
    if (wageRes.ok) {
      const wage = (await wageRes.json()) as { records: Array<{ prefecture: string; amount: number; effectiveDate: string }> };
      wages = new Map(wage.records.map((r) => [r.prefecture, r]));
    }
  } catch { stats = null; }
  const latestOf = (name: string, pref: string): string => {
    if (!stats) return '統計の読み込みに失敗しました';
    const ind = stats.indicators.find((i) => i.name === name);
    const pi = stats.prefectures.indexOf(pref);
    if (!ind || pi < 0) return 'データなし';
    let text = 'データなし';
    (ind.rows[pi] ?? []).forEach((v, j) => { if (v !== null) text = `${v.toLocaleString()}${ind.unit}（${ind.years[j]}年）`; });
    return text;
  };
  status.textContent = stats
    ? `出典：${stats.source}／取得日：${stats.fetchedAt}／利用条件：${stats.license}／確認状態：公式統計で確認。最低賃金は厚生労働省の令和8年度公表値です`
    : '公式統計の読み込みに失敗しました。実データページで再確認してください。';
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      const count = jobs.filter((j) => j.region.includes(pref)).length;
      card.append(el('h3', '', pref),
        el('p', '', `有効求人倍率：${latestOf('有効求人倍率', pref)}`),
        el('p', '', `就業者数（国勢調査）：${latestOf('就業者数（国勢調査）', pref)}`),
        el('p', '', wages.has(pref) ? `地域別最低賃金（令和8年度）：${wages.get(pref)!.amount.toLocaleString()}円（発効 ${wages.get(pref)!.effectiveDate}・厚生労働省）` : '地域別最低賃金：データなし'),
        el('p', '', `登録求人：${count}件（このブラウザ内）`));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
}

function renderRegister(editId?: string): void {
  const page = el('section', '');
  const editing = editId ? loadJobs().find((j) => j.id === editId) : undefined;
  page.append(el('h1', '', editing ? '求人編集' : '求人登録'), notice(),
    el('p', '', editing
      ? `登録日：${editing.createdAt}の求人を編集します。保存すると更新日が本日になり、企業確認状況は「企業自己申告・未確認」のままです。`
      : '登録情報はこのブラウザ内に保存され、企業確認状況は「企業自己申告・未確認」となります。給与・労働条件などの重要項目は正確に記載してください。金銭要求を含む求人は登録しないでください。'));
  if (editId && !editing) {
    page.append(el('p', '', '編集対象の求人が見つかりませんでした（このブラウザ内の登録のみ編集できます）。'));
    const back = el('a', 'button secondary', '求人検索へ戻る'); back.href = '#/search'; page.append(back);
    root.replaceChildren(page); return;
  }
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '求人タイトル';
  const company = el('input', 'input'); company.required = true; company.placeholder = '企業名';
  const region = el('input', 'input'); region.placeholder = '勤務地';
  const type = el('select', 'input');
  for (const t of EMPLOYMENT_TYPES) { const opt = el('option', '', t); opt.value = t; type.append(opt); }
  const salary = el('input', 'input'); salary.placeholder = '給与・報酬';
  const description = el('input', 'input'); description.placeholder = '仕事内容・応募資格';
  const website = el('input', 'input'); website.type = 'url'; website.placeholder = '公式応募ページURL';
  if (editing) {
    title.value = editing.title; company.value = editing.company; region.value = editing.region;
    type.value = EMPLOYMENT_TYPES.includes(editing.type) ? editing.type : EMPLOYMENT_TYPES[0]!;
    salary.value = editing.salary; description.value = editing.description; website.value = editing.website;
  }
  const submit = el('button', 'button', editing ? '変更を保存する' : '登録する'); submit.type = 'submit';
  const message = el('p', 'meta', '');
  form.append(title, company, region, type, salary, description, website, submit, message);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const jobs = loadJobs();
    const today = new Date().toISOString().slice(0, 10);
    const suspicious = /保証金|前払い|登録料|研修費を支払|物品購入/.test(`${title.value} ${description.value}`);
    const status = suspicious ? '企業自己申告・未確認（金銭要求の疑い・要確認）' : '企業自己申告・未確認';
    if (editing) {
      saveJobs(jobs.map((j) => j.id === editing.id
        ? { ...j, title: title.value.trim(), company: company.value.trim(), region: region.value.trim(), type: type.value, salary: salary.value.trim(), description: description.value.trim(), website: website.value.trim(), status, updatedAt: today }
        : j));
      message.textContent = suspicious
        ? '変更を保存しましたが、金銭要求を疑わせる表現があるため「要確認」として表示します。求人詳細で確認できます。'
        : '変更を保存しました。求人詳細で確認できます。';
    } else {
      jobs.unshift({ id: `job-${Date.now()}`, title: title.value.trim(), company: company.value.trim(), region: region.value.trim(), type: type.value, salary: salary.value.trim(), description: description.value.trim(), website: website.value.trim(), status, createdAt: today, updatedAt: today });
      saveJobs(jobs);
      message.textContent = suspicious
        ? '登録しましたが、金銭要求を疑わせる表現があるため「要確認」として表示します。全国求人検索で確認できます。'
        : '登録しました。全国求人検索で確認できます。';
      form.reset();
    }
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
  page.append(form, el('h2', '', 'お気に入りの求人'));
  const favs = loadFavorites();
  const favJobs = loadJobs().filter((j) => favs.includes(j.id));
  const list = el('div', 'card-grid');
  for (const job of favJobs) list.append(jobCard(job, renderMypage));
  if (!favJobs.length) list.append(el('p', '', 'お気に入りの求人はまだありません。求人検索で「お気に入りに保存」を押すとここに表示されます。'));
  page.append(list);
  page.append(el('h2', '', '希望条件に近い求人（キーワード一致の検索補助）'),
    el('p', 'meta', '保存した希望条件・スキルのキーワードが求人本文に含まれる件数順に表示する検索補助です。採用・不採用の判断や自動選別は行いません。希望条件は空白・読点で区切ると複数キーワードとして扱います。'));
  const keywords = `${saved.desired} ${saved.skills}`.split(/[\s、,／/]+/).map((k) => k.trim()).filter((k) => k.length >= 2);
  const matchList = el('div', 'card-grid');
  if (!keywords.length) matchList.append(el('p', '', '希望条件・スキルを保存すると、キーワードが一致する登録求人がここに表示されます。'));
  else {
    const scored = loadJobs().map((job) => {
      const text = `${job.title} ${job.company} ${job.region} ${job.type} ${job.description}`;
      const hit = keywords.filter((k) => text.includes(k));
      return { job, hit };
    }).filter((r) => r.hit.length > 0).sort((a, b) => b.hit.length - a.hit.length);
    for (const r of scored.slice(0, 10)) {
      const wrap = el('div', '');
      wrap.append(el('p', 'meta', `一致キーワード：${r.hit.join('、')}（${r.hit.length}件）`), jobCard(r.job, renderMypage));
      matchList.append(wrap);
    }
    if (!scored.length) matchList.append(el('p', '', 'キーワードが一致する登録求人はありませんでした（このブラウザ内の登録分のみ対象）。'));
  }
  page.append(matchList);
  page.append(el('h2', '', '応募メモ一覧（このブラウザ内・非公開）'));
  const apps = loadApplications();
  const appJobs = loadJobs().filter((j) => apps[j.id]);
  const appList = el('div', 'card-grid');
  for (const job of appJobs) {
    const a = apps[job.id]!;
    const wrap = el('div', '');
    wrap.append(el('p', 'meta', `検討状況：${a.status}／メモ：${a.memo || 'なし'}／更新日：${a.updatedAt}`), jobCard(job, renderMypage));
    appList.append(wrap);
  }
  if (!appJobs.length) appList.append(el('p', '', '応募メモはまだありません。求人詳細ページで検討状況を保存できます。'));
  page.append(appList);
  root.replaceChildren(page);
}

async function renderDashboard(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '雇用ダッシュボード'), notice(),
    el('p', '', '公式統計（有効求人倍率）と厚生労働省の地域別最低賃金（令和8年度）から、都道府県ランキングを表示します。求人倍率は景気や産業構造で変動し、最低賃金の発効日は都道府県ごとに異なります。最新値は出典の公式ページで確認してください。'));
  const status = el('p', 'meta', '公式データを読み込んでいます…');
  const body = el('div', '');
  page.append(status, body);
  root.replaceChildren(page);
  try {
    const [statsRes, wageRes] = await Promise.all([fetch('data/stats.json'), fetch('data/minimum-wage.json')]);
    if (!statsRes.ok || !wageRes.ok) throw new Error('fetch failed');
    const stats = (await statsRes.json()) as StatsData;
    const wage = (await wageRes.json()) as { source: string; sourceUrl: string; fetchedAt: string; records: Array<{ prefecture: string; amount: number; previousAmount: number | null; effectiveDate: string }> };
    const ind = stats.indicators.find((i) => i.name === '有効求人倍率');
    const rows = PREFECTURES.map((pref, pi) => {
      let ratio: number | null = null; let year: number | null = null; let prev: number | null = null;
      if (ind) (ind.rows[pi] ?? []).forEach((v, j) => { if (v !== null) { prev = ratio; ratio = v; year = ind.years[j] ?? null; } });
      const w = wage.records.find((r) => r.prefecture === pref);
      return { pref, ratio, year, prev, wage: w?.amount ?? null, wagePrev: w?.previousAmount ?? null, effective: w?.effectiveDate ?? '' };
    });
    status.textContent = `出典：${stats.source}（取得日：${stats.fetchedAt}）／${wage.source}（取得・確認日：${wage.fetchedAt}）／確認状態：公式統計・公式公表値で確認`;
    const rankCard = (title: string, sorted: typeof rows, fmt: (r: (typeof rows)[number]) => string) => {
      const card = el('article', 'card');
      card.append(el('h2', '', title));
      const list = el('ol', '');
      for (const r of sorted.slice(0, 10)) list.append(el('li', '', `${r.pref}：${fmt(r)}`));
      card.append(list);
      return card;
    };
    const byRatio = [...rows].filter((r) => r.ratio !== null).sort((a, b) => (b.ratio ?? 0) - (a.ratio ?? 0));
    const byWage = [...rows].filter((r) => r.wage !== null).sort((a, b) => (b.wage ?? 0) - (a.wage ?? 0));
    const grid = el('div', 'card-grid');
    grid.append(
      rankCard('有効求人倍率が高い都道府県（最新年）', byRatio, (r) => `${r.ratio}倍（${r.year}年${r.prev !== null && r.ratio !== null ? `・前年差 ${(r.ratio - r.prev >= 0 ? '+' : '') + (r.ratio - r.prev).toFixed(2)}` : ''}）`),
      rankCard('地域別最低賃金が高い都道府県（令和8年度）', byWage, (r) => `${r.wage?.toLocaleString()}円（発効 ${r.effective}${r.wagePrev !== null && r.wage !== null ? `・前年度比 +${r.wage - r.wagePrev}円` : ''}）`),
      rankCard('有効求人倍率が低い都道府県（最新年）', [...byRatio].reverse(), (r) => `${r.ratio}倍（${r.year}年）`),
      rankCard('地域別最低賃金が低い都道府県（令和8年度）', [...byWage].reverse(), (r) => `${r.wage?.toLocaleString()}円（発効 ${r.effective}）`),
    );
    body.append(grid);
    const csvBtn = el('button', 'button secondary', '47都道府県の雇用指標をCSVで保存'); csvBtn.type = 'button';
    csvBtn.addEventListener('click', () => {
      const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
      const lines = [['都道府県', '有効求人倍率', '対象年', '地域別最低賃金（円）', '発効日', '出典', '取得日'].map(esc).join(',')];
      for (const r of rows) lines.push([r.pref, r.ratio === null ? '' : String(r.ratio), r.year === null ? '' : String(r.year), r.wage === null ? '' : String(r.wage), r.effective, `${stats.source}／${wage.source}`, wage.fetchedAt].map(esc).join(','));
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'japan-work-dashboard.csv'; a.click(); URL.revokeObjectURL(a.href);
    });
    body.append(csvBtn, el('p', 'meta', '値がない都道府県はデータなしとして扱い、0とは表示しません。'));
    const wageCard = el('article', 'card');
    wageCard.append(el('h2', '', '最低賃金チェック（令和8年度・厚生労働省公表値）'),
      el('p', '', '勤務地の都道府県と時給を入力すると、地域別最低賃金と比較します。月給・日給の場合は所定労働時間で割って時給換算してください。特定（産業別）最低賃金が適用される業種では、そちらが高い場合は特定最低賃金が優先されます。最終確認は厚生労働省・都道府県労働局の公式情報で行ってください。'));
    const prefSelect = el('select', 'input'); prefSelect.setAttribute('aria-label', '勤務地の都道府県');
    for (const r of wage.records) { const opt = el('option', '', r.prefecture); opt.value = r.prefecture; prefSelect.append(opt); }
    prefSelect.value = '東京都';
    const hourly = el('input', 'input'); hourly.type = 'number'; hourly.min = '0'; hourly.placeholder = '時給（円）';
    hourly.setAttribute('aria-label', '時給（円）');
    const wageResult = el('p', 'meta', '');
    const checkWage = () => {
      const rec = wage.records.find((r) => r.prefecture === prefSelect.value);
      const value = Number(hourly.value);
      if (!rec) { wageResult.textContent = 'この都道府県の最低賃金データがありません（未確認）。'; return; }
      if (!hourly.value || !Number.isFinite(value) || value <= 0) {
        wageResult.textContent = `${rec.prefecture}の地域別最低賃金：${rec.amount.toLocaleString()}円（発効 ${rec.effectiveDate}）。時給を入力してください。`;
        return;
      }
      wageResult.textContent = value >= rec.amount
        ? `時給${value.toLocaleString()}円は${rec.prefecture}の地域別最低賃金${rec.amount.toLocaleString()}円（発効 ${rec.effectiveDate}）以上です。差額：+${(value - rec.amount).toLocaleString()}円。`
        : `時給${value.toLocaleString()}円は${rec.prefecture}の地域別最低賃金${rec.amount.toLocaleString()}円（発効 ${rec.effectiveDate}）を${(rec.amount - value).toLocaleString()}円下回っています。労働条件通知書と公式情報で確認し、疑問があれば都道府県労働局・労働基準監督署へ相談してください。`;
    };
    prefSelect.addEventListener('change', checkWage);
    hourly.addEventListener('input', checkWage);
    const wageRow = el('div', 'row'); wageRow.append(prefSelect, hourly);
    wageCard.append(wageRow, wageResult);
    body.append(wageCard);
    checkWage();
  } catch {
    status.textContent = '公式データの読み込みに失敗しました。実データページで再確認してください。';
  }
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
    const [res, res2] = await Promise.all([fetch('data/stats.json'), fetch('data/stats2.json')]);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
    if (res2.ok) {
      const extra = (await res2.json()) as StatsData;
      const codes = new Set(data.indicators.map((i) => i.code));
      data.indicators = [...data.indicators, ...extra.indicators.filter((i) => !codes.has(i.code))];
    }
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
  const csvButton = el('button', 'button secondary', '最新値をCSVで保存'); csvButton.type = 'button';
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search, csvButton);
  const meta = el('p', 'meta');
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const wageWrap = el('div', 'table-wrap');
  const wageStatus = el('p', 'meta', '地域別最低賃金を読み込んでいます…');
  page.append(el('h2', '', '地域別最低賃金（令和8年度・都道府県別）'), wageStatus, wageWrap);
  void (async () => {
    try {
      const res = await fetch('data/minimum-wage.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const wage = (await res.json()) as { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; records: Array<{ prefecture: string; amount: number; previousAmount: number | null; effectiveDate: string }> };
      wageStatus.textContent = `出典：${wage.source}（${wage.sourceUrl}）／取得日：${wage.fetchedAt}／利用条件：${wage.license}／収録：${wage.records.length}件。${wage.note}`;
      const table = el('table', 'data-table');
      const head = el('tr', '');
      ['都道府県', '最低賃金時間額（円）', '前年度額（円）', '発効年月日'].forEach((h) => head.append(el('th', '', h)));
      table.append(head);
      for (const r of [...wage.records].sort((a, b) => b.amount - a.amount)) {
        const tr = el('tr', '');
        tr.append(el('td', '', r.prefecture), el('td', '', r.amount.toLocaleString()), el('td', '', r.previousAmount === null ? 'データなし' : r.previousAmount.toLocaleString()), el('td', '', r.effectiveDate));
        table.append(tr);
      }
      wageWrap.replaceChildren(table);
    } catch {
      wageStatus.textContent = '地域別最低賃金の読み込みに失敗しました（未取得）。厚生労働省の公式ページで確認してください。';
    }
  })();
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? '未確認'}〜${ind.years[ind.years.length - 1] ?? '未確認'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      let prev: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { prev = value; value = v; year = ind.years[j] ?? null; } });
      const diff = value !== null && prev !== null ? value - prev : null;
      return { pref, value, year, prev, diff };
    }).filter((r) => !q || r.pref.includes(q))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年', `前回値との差（${ind.unit}）`].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`), el('td', '', r.diff === null ? 'データなし' : `${r.diff > 0 ? '+' : ''}${r.diff.toLocaleString()}`));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`), el('th', '', `前回値との差（${ind.unit}）`));
    stable.append(shead);
    let prevSeries: number | null = null;
    ind.years.forEach((year, j) => {
      const v = ind.rows[pi]?.[j] ?? null;
      const diff = v !== null && prevSeries !== null ? v - prevSeries : null;
      if (v !== null) prevSeries = v;
      const tr = el('tr', '');
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(v)), el('td', '', diff === null ? 'データなし' : `${diff > 0 ? '+' : ''}${diff.toLocaleString()}`));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  csvButton.addEventListener('click', () => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    const esc = (v: string): string => `"${v.replace(/"/g, '""')}"`;
    const lines = [['都道府県', '指標', '最新値', '単位', '対象年', '前回値との差', '出典', '取得日'].map(esc).join(',')];
    data.prefectures.forEach((pref, i) => {
      let value: number | null = null; let year: number | null = null; let prev: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { prev = value; value = v; year = ind.years[j] ?? null; } });
      const diff = value !== null && prev !== null ? value - prev : null;
      lines.push([pref, ind.name, value === null ? '' : String(value), ind.unit, year === null ? '' : String(year), diff === null ? '' : String(diff), data.source, data.fetchedAt].map(esc).join(','));
    });
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `japan-work-network-${ind.code}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/job/')) renderJobDetail(decodeURIComponent(hash.slice('#/job/'.length)));
  else if (hash.startsWith('#/company/')) renderCompany(decodeURIComponent(hash.slice('#/company/'.length)));
  else if (hash.startsWith('#/training')) renderTraining();
  else if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/types')) renderTypes();
  else if (hash.startsWith('#/regions')) void renderRegions();
  else if (hash.startsWith('#/edit/')) renderRegister(decodeURIComponent(hash.slice('#/edit/'.length)));
  else if (hash.startsWith('#/companies')) renderCompanies();
  else if (hash.startsWith('#/register')) renderRegister();
  else if (hash.startsWith('#/mypage')) renderMypage();
  else if (hash.startsWith('#/dashboard')) void renderDashboard();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
