// ════════════════════════════════════════════════════════════
//  드림팀 구단주 · 규칙 파일
//  숫자·선수·상성·일정은 모두 여기서 바꿉니다. (화면 코드는 건드릴 필요 없음)
// ════════════════════════════════════════════════════════════

export const RULES = {
  title: '드림팀 구단주',
  budget: 1000,          // 구단별 시작 자금
  rosterMax: 5,          // 구단당 최대 선수 수 (부족하면 유스 선수로 자동 채움)
  timer: 10,             // 입찰 타이머(초) — 입찰할 때마다 다시 시작
  fastAfter: 10,         // 한 선수에 입찰이 이 횟수 이상 쌓이면
  fastTimer: 5,          //   타이머를 이 초로 줄임
  youth: { name: '유스 선수', ab: 40 },

  // 경기 결과에 따른 수입(다음 드래프트 자금)과 승점
  income: { win: 150, draw: 80, loss: 50 },
  points: { win: 3, draw: 1, loss: 0 },

  // 승률: 전력 차이가 spread 만큼 나면 약 91% : 9%
  spread: 60,
  drawRate: 0.12,        // 무승부 확률

  // 특성
  traits: {
    leader:  { icon: '🦁', name: '리더' },
    star:    { icon: '⭐', name: '스타' },
    speed:   { icon: '⚡', name: '스피드' },
    pass:    { icon: '🎯', name: '패스' },
    power:   { icon: '💪', name: '파워' },
    defense: { icon: '🛡️', name: '수비' },
    keeper:  { icon: '🧤', name: '수문장' },
    hot:     { icon: '🔥', name: '다혈질' },
  },
  leaderBonus: 2,        // 리더 1명당: 팀원 1명마다 +2

  // 상성 (두 선수가 같은 팀에 있으면 적용, 선수 쌍마다 계산)
  chem: [
    { a: 'speed',   b: 'pass',    v: +6, text: '빠른 발 + 정확한 패스' },
    { a: 'pass',    b: 'star',    v: +5, text: '에이스에게 찔러주는 패스' },
    { a: 'defense', b: 'keeper',  v: +5, text: '철벽 수비 라인' },
    { a: 'leader',  b: 'hot',     v: +4, text: '리더가 다혈질을 다독임' },
    { a: 'power',   b: 'speed',   v: +3, text: '힘과 속도의 조화' },
    { a: 'star',    b: 'star',    v: -8, text: '에이스 자리 다툼' },
    { a: 'hot',     b: 'hot',     v: -6, text: '다혈질끼리 충돌' },
    { a: 'keeper',  b: 'keeper',  v: -4, text: '주전 수문장 경쟁' },
  ],

  // 3인 조합 (세 명이 모두 같은 팀에 있으면 팀에 한 번 적용. 한 선수가 두 자리를 겸할 수 없음)
  trios: [
    { need: ['speed', 'pass', 'star'],      v: +12, name: '역습 삼각편대',   text: '달리고, 찔러주고, 마무리' },
    { need: ['defense', 'defense', 'keeper'], v: +12, name: '통곡의 벽',      text: '수비 둘 + 수문장' },
    { need: ['power', 'speed', 'pass'],     v: +10, name: '완벽한 공격 전개', text: '힘·속도·패스가 모두 있음' },
    { need: ['leader', 'hot', 'hot'],       v: +10, name: '투혼의 팀',       text: '리더가 다혈질 둘을 하나로 묶음' },
    { need: ['star', 'star', 'star'],       v: -12, name: '슈퍼스타 과잉',   text: '공은 하나인데 에이스가 셋' },
  ],

  // 선수 (가상의 인물) — 드래프트마다 ⭐스타 4명 · 주전급 4명 · 실속형 4명
  players: [
    // 1차 드래프트
    { id: 'p01', name: '한바람', ab: 76, traits: ['speed'] },
    { id: 'p02', name: '임재치', ab: 68, traits: ['pass'] },
    { id: 'p03', name: '윤하늘', ab: 87, traits: ['star', 'pass'] },
    { id: 'p04', name: '박철벽', ab: 82, traits: ['defense', 'leader'] },
    { id: 'p05', name: '배번개', ab: 64, traits: ['speed', 'hot'] },
    { id: 'p06', name: '류에이스', ab: 88, traits: ['star', 'power'] },
    { id: 'p07', name: '최수호', ab: 80, traits: ['keeper'] },
    { id: 'p08', name: '서든든', ab: 70, traits: ['defense'] },
    { id: 'p09', name: '진스타', ab: 85, traits: ['star', 'hot'] },
    { id: 'p10', name: '오불꽃', ab: 78, traits: ['power', 'hot'] },
    { id: 'p11', name: '남장갑', ab: 66, traits: ['keeper', 'hot'] },
    { id: 'p12', name: '강태풍', ab: 90, traits: ['star', 'speed'] },
    // 2차 드래프트
    { id: 'p13', name: '신질주', ab: 77, traits: ['speed', 'pass'] },
    { id: 'p14', name: '홍튼튼', ab: 65, traits: ['defense'] },
    { id: 'p15', name: '하이킥', ab: 84, traits: ['star', 'power'] },
    { id: 'p16', name: '고거미', ab: 81, traits: ['keeper', 'leader'] },
    { id: 'p17', name: '차정밀', ab: 71, traits: ['pass'] },
    { id: 'p18', name: '서광', ab: 86, traits: ['star', 'pass'] },
    { id: 'p19', name: '황벽돌', ab: 75, traits: ['defense', 'power'] },
    { id: 'p20', name: '엄폭주', ab: 69, traits: ['hot', 'speed'] },
    { id: 'p21', name: '천재민', ab: 87, traits: ['star', 'leader'] },
    { id: 'p22', name: '문캡틴', ab: 79, traits: ['leader'] },
    { id: 'p23', name: '권성실', ab: 63, traits: ['pass', 'defense'] },
    { id: 'p24', name: '나폭풍', ab: 89, traits: ['star', 'speed'] },
  ],

  // 시즌 일정: 드래프트(경매)와 리그 라운드를 원하는 순서로
  // 경매 순서: 주전급 → 실속형 → ⭐스타 를 반복, 최고 스타는 마지막(돈을 아낀 팀의 기회)
  // 드래프트마다 그 뒤에 리그 한 바퀴(모든 팀끼리 1번씩)를 붙임 → setTeams(구단 수)로 일정 완성
  drafts: [
    { type: 'draft', title: '1차 드래프트', players: ['p01', 'p02', 'p03', 'p04', 'p05', 'p06', 'p07', 'p08', 'p09', 'p10', 'p11', 'p12'] },
    { type: 'draft', title: '2차 드래프트 (이적시장)', players: ['p13', 'p14', 'p15', 'p16', 'p17', 'p18', 'p19', 'p20', 'p21', 'p22', 'p23', 'p24'] },
  ],
  schedule: [],
};

// 한 바퀴 라운드 수: 짝수 팀 n-1, 홀수 팀 n (매 라운드 한 팀 휴식)
// 지금까지 입찰 횟수에 따른 타이머(초)
export const timerFor = (bids) => ((bids || 0) >= RULES.fastAfter ? RULES.fastTimer : RULES.timer);
export const cycleLen = (n) => (n < 2 ? 0 : n % 2 ? n : n - 1);
// 구단 수에 맞춰 일정 만들기: 드래프트 → 한 바퀴 → 드래프트 → 한 바퀴
export function setTeams(n) {
  const k = cycleLen(n);
  let md = 0;
  RULES.schedule = RULES.drafts.flatMap((d) => [d, ...Array.from({ length: k }, () => ({ type: 'match', md: ++md }))]);
  return RULES.schedule;
}
setTeams(6);

// ════════════════════════════════════════════════════════════
//  계산 (규칙 숫자만 바꿀 거라면 아래는 수정 불필요)
// ════════════════════════════════════════════════════════════
export const P = Object.fromEntries(RULES.players.map((p) => [p.id, p]));
export const traitBadges = (p) => (p.traits || []).map((t) => `<span class="trait" title="${RULES.traits[t].name}">${RULES.traits[t].icon} ${RULES.traits[t].name}</span>`).join('');

// 선수 명단 (드래프트별, 경매 순서대로). sales: 낙찰 기록, nameOf: 구단 키 → 이름, meKey: 내 구단 키(태블릿)
export function playerListHtml(sales = {}, nameOf = (k) => k, meKey = null) {
  return RULES.schedule.filter((s) => s.type === 'draft').map((d) => {
    const cards = d.players.map((pid, i) => {
      const p = P[pid], s = sales[pid];
      const st = !s ? '<span class="muted">경매 전</span>'
        : s.team ? `<span class="${s.team === meKey ? 'pos' : ''}">${s.team === meKey ? '✅ 우리 구단' : nameOf(s.team)} · ${s.price}</span>`
        : '<span class="neg">유찰</span>';
      const tr = p.traits.map((t) => `${RULES.traits[t].icon}${RULES.traits[t].name}`).join(' ');
      return `<div class="pl ${s ? 'done' : ''} ${p.traits.includes('star') ? 'star' : ''}"><span class="no">${i + 1}</span><b class="ab">${p.ab}</b><div class="info"><div class="nm">${p.name}</div><div class="tr">${tr}</div><div class="st">${st}</div></div></div>`;
    }).join('');
    return `<h3 style="margin:10px 0 6px">${d.title} <span class="muted" style="font-size:14px;font-weight:400">· 경매 순서대로 ${d.players.length}명</span></h3><div class="plist">${cards}</div>`;
  }).join('');
}

function pairChem(p, q) {
  const out = [];
  for (const c of RULES.chem) {
    const hit = (p.traits.includes(c.a) && q.traits.includes(c.b)) || (p.traits.includes(c.b) && q.traits.includes(c.a));
    if (hit) out.push({ v: c.v, text: `${p.name}·${q.name}: ${c.text}` });
  }
  return out;
}

// 서로 다른 선수 3명이 need의 각 자리를 채우는지 (채우면 그 선수들을 돌려줌)
function findTrio(ps, need, used = []) {
  if (used.length === need.length) return used;
  for (const p of ps) {
    if (used.includes(p) || !p.traits.includes(need[used.length])) continue;
    const r = findTrio(ps, need, [...used, p]);
    if (r) return r;
  }
  return null;
}

// 3인 조합 규칙 표 (진행자·태블릿 공용)
export function trioTableHtml() {
  return `<table class="chemtbl">${(RULES.trios || []).map((t) => `<tr><td>🔺 <b>${t.name}</b></td><td>${t.need.map((n) => RULES.traits[n].icon + RULES.traits[n].name).join(' + ')}</td><td class="${t.v > 0 ? 'pos' : 'neg'}">${t.v > 0 ? '+' : ''}${t.v}</td><td>${t.text}</td></tr>`).join('')}</table>`;
}

// 구단 전력 =선수 능력치 합(빈자리는 유스) + 상성 + 리더 보너스
export function teamPower(ids) {
  const ps = ids.map((id) => P[id]).filter(Boolean).slice(0, RULES.rosterMax);
  const youth = RULES.rosterMax - ps.length;
  const base = ps.reduce((s, p) => s + p.ab, 0) + youth * RULES.youth.ab;
  const effects = [];
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) effects.push(...pairChem(ps[i], ps[j]));
  for (const t of RULES.trios || []) {
    const who = findTrio(ps, t.need);
    if (who) effects.push({ v: t.v, trio: true, text: `🔺${t.name} (${who.map((p) => p.name).join('·')}): ${t.text}` });
  }
  for (const p of ps) if (p.traits.includes('leader')) effects.push({ v: RULES.leaderBonus * (RULES.rosterMax - 1), text: `${p.name}: 리더십 (팀원 ${RULES.rosterMax - 1}명 × +${RULES.leaderBonus})` });
  const chem = effects.reduce((s, e) => s + e.v, 0);
  return { base, chem, effects, youth, total: base + chem };
}

export function winProb(pa, pb) { return 1 / (1 + Math.pow(10, -(pa - pb) / RULES.spread)); }

// 경기 한 번 시뮬레이션
export function simulate(pa, pb) {
  const p = winProb(pa, pb);
  const r = Math.random();
  const rnd = (n) => Math.floor(Math.random() * n);
  if (r < RULES.drawRate) { const g = rnd(3); return { res: 'D', ga: g, gb: g, p }; }
  const aWin = (r - RULES.drawRate) / (1 - RULES.drawRate) < p;
  const w = 1 + rnd(3), l = rnd(w);
  return aWin ? { res: 'A', ga: w, gb: l, p } : { res: 'B', ga: l, gb: w, p };
}

// 방 상태 → 구단별 선수/자금/순위 계산
const arr = (x) => (Array.isArray(x) ? x.filter((v) => v != null) : x && typeof x === 'object' ? Object.values(x) : []);
export function derive(S) {
  const n = S.config.teams, keys = Array.from({ length: n }, (_, i) => 't' + (i + 1));
  const roster = {}, spent = {}, income = {}, st = {}, money = {}, power = {};
  keys.forEach((k) => { roster[k] = []; spent[k] = 0; income[k] = 0; st[k] = { k, P: 0, W: 0, D: 0, L: 0, GF: 0, GA: 0, pts: 0 }; });
  Object.entries(S.sales || {}).sort((a, b) => (a[1].at || 0) - (b[1].at || 0)).forEach(([pid, s]) => {
    if (s.team && roster[s.team]) { roster[s.team].push(pid); spent[s.team] += s.price || 0; }
  });
  for (const md of Object.keys(S.results || {}).sort()) {
    for (const m of arr(S.results[md])) {
      if (!m.shown) continue;
      const A = st[m.a], B = st[m.b];
      if (!A || !B) continue;
      A.P++; B.P++; A.GF += m.ga; A.GA += m.gb; B.GF += m.gb; B.GA += m.ga;
      const ra = m.res === 'A' ? 'win' : m.res === 'D' ? 'draw' : 'loss';
      const rb = m.res === 'B' ? 'win' : m.res === 'D' ? 'draw' : 'loss';
      A[{ win: 'W', draw: 'D', loss: 'L' }[ra]]++; B[{ win: 'W', draw: 'D', loss: 'L' }[rb]]++;
      A.pts += RULES.points[ra]; B.pts += RULES.points[rb];
      income[m.a] += RULES.income[ra]; income[m.b] += RULES.income[rb];
    }
  }
  keys.forEach((k) => { money[k] = RULES.budget - spent[k] + income[k]; power[k] = teamPower(roster[k]); });
  const table = keys.map((k) => st[k]).sort((x, y) => y.pts - x.pts || (y.GF - y.GA) - (x.GF - x.GA) || y.GF - x.GF);
  return { keys, roster, spent, income, money, power, st, table };
}
export { arr };

// 라운드로빈 대진 (원형 방식)
export function fixtures(n) {
  const t = Array.from({ length: n }, (_, i) => i + 1);
  if (n % 2) t.push(0);
  const m = t.length, rounds = [];
  for (let r = 0; r < m - 1; r++) {
    const games = [];
    for (let i = 0; i < m / 2; i++) {
      const a = t[i], b = t[m - 1 - i];
      if (a && b) games.push(r % 2 ? [b, a] : [a, b]);
    }
    rounds.push(games);
    t.splice(1, 0, t.pop());
  }
  // 두 번째 바퀴는 홈·원정을 바꿔서
  const one = rounds.length;
  for (let r = one; r < one * RULES.drafts.length; r++) rounds.push(rounds[r % one].map(([a, b]) => (Math.floor(r / one) % 2 ? [b, a] : [a, b])));
  return rounds; // rounds[md-1] = [[1,6],[2,5],...]
}
