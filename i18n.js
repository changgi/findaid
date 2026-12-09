/*!
 * i18n.template.js v2.1 — KO/EN bilingual overlay, zero network requests.
 *
 *   <script src="./i18n.js" data-base="ko" data-slot=".topbar__inner" data-theme="light" defer></script>
 *
 * Language resolution, highest priority first:
 *   1. URL            ?lang=ko | ?lang=en      (explicit; remembered for this browser)
 *   2. localStorage   i18n-lang                (the visitor pressed KO | EN)
 *   3. automatic      timezone Asia/Seoul or navigator.language "ko*" → ko, else en
 * Search/preview bots are left on the base language so the Korean original stays indexed.
 *
 * The KO/EN control sits in the header (data-slot); on ≤640px, or inside a header that
 * has backdrop-filter/transform, it moves to <body> as a fixed 44×44 pill (a fixed child
 * of a filtered element would be positioned by that element, not the viewport).
 * <html lang> and data-lang are set synchronously so hub-nav.js (which watches them)
 * follows without extra wiring.
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Inline markup (<em>, <b>, <a>) is allowed in values.
 */
(function () {
  'use strict';

  var DICT = {
"01 — 목록": "01 — Aid",
"02 — 판정": "02 — Verdict",
"03 — 계층": "03 — Hierarchy",
"04 — 할 일": "04 — To do",
"05 — 보고서": "05 — Report",
"06 — 기준": "06 — Rules",
"29행 · 4계층": "29 rows · 4 levels",
"75–90점": "75–90",
"75점 미만": "under 75",
"90점 이상": "90 or above",
"CSV 저장": "Save CSV",
"Findaid — 이 목록은 기록을 찾아갈 수 있게 하는가": "Findaid — can this finding aid lead anyone to the record",
"Findaid 홈": "Findaid home",
"Findaid 화면 — 계층 목록과 점수": "Findaid screen — hierarchy and score",
"GitHub 저장소": "GitHub repository",
"MIT 라이선스": "MIT licence",
"Markdown 저장": "Save Markdown",
"© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data (no server)",
"· 외부 CDN 0 · 정적 페이지": "· no external CDN · static page",
"「공공기록물 관리에 관한 법률」 제18조(기록물의 등록·분류·편철 등)와 제38조의2(정리·기술·편찬), 같은 법 시행령 제22조(분류)·제23조(편철 및 관리)·제24조(기록물의 정리)는 기록물을 업무 과정과 원질서에 따라 분류·편철하고, 영구기록물관리기관이 정리·기술하도록 합니다. 이 도구는 총류–계열–철–건의 네 수준을 신호로 삼아, 부모가 있는지, 부모의 수준이 한 단계 위인지, 최상위까지 거슬러 올라가는지를 봅니다. 식별자가 부모의 식별자로 시작하는지도 함께 확인합니다.": "Articles 18 (registration, classification and filing) and 38-2 (arrangement, description and compilation) of the Public Records Management Act and Articles 22 (classification), 23 (filing) and 24 (arrangement) of its Enforcement Decree require records to be classified and filed by business process and original order, and permanent archives to arrange and describe them. This tool takes the four levels fonds–series–file–item as its signal: whether a parent exists, whether the parent's level is exactly one step above, and whether the path climbs to the top. It also checks whether an identifier starts with its parent's identifier.",
"계층": "Hierarchy",
"계층 건너뜀": "level skipped",
"계층 목록": "Hierarchy",
"계층 수준": "levels",
"계층·식별자·제목·연도·생산자·범위와 내용·접근조건·수량을 여덟 신호로. 목록은 전송되지 않습니다.": "Hierarchy, identifiers, titles, years, creator, scope, access and extent on eight signals. The aid is never sent.",
"계층은 상위에서 하위로만 흐른다": "Hierarchy flows only from the top down",
"고아": "Orphans",
"기술 목록을 그대로 넣으세요": "Paste the finding aid as it is",
"기준": "Rules",
"길은 끊기지 않고 이어졌는가": "Did every path stay unbroken",
"남습니다 — 그 행의 기록은 목록 위에 있어도 서가에서 꺼낼 수 없습니다.": " — the record on that row exists on the list but cannot be pulled from the stacks.",
"낮음": "Low",
"내 목록 넣기": "Try my own aid",
"높음": "High",
"다계층 기록물 기술(목록)을 계층·식별자·제목·연도 범위·생산자·범위와 내용·접근조건·수량의 여덟 신호로 판정하고, 찾아갈 수 없는 자리를 행 번호로 짚는 정적 페이지입니다. 목록을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a multilevel finding aid on eight signals — hierarchy, identifiers, titles, date range, creator, scope and content, access and extent — and points at the unreachable places by row. It neither stores nor sends the aid.",
"다계층 기록물 기술(목록)을 붙여넣으면 기록마다 계층·식별자·제목·연도 범위·생산자·범위와 내용·접근조건·수량을 여덟 신호로 견주어 찾아갈 수 없는 자리를 행 번호로 짚어 줍니다. 목록은 브라우저를 떠나지 않습니다.": "Paste a multilevel finding aid and each record is judged on eight signals — hierarchy, identifier, title, date range, creator, scope and content, access and extent — with the unreachable places pointed out by row. The aid never leaves the browser.",
"다계층 기술 목록": "Multilevel finding aid",
"다계층 기술(목록)을 그대로 넣으면 기록마다 여덟 신호 — 계층의 연결, 식별자, 제목, 연도 범위, 생산자, 범위와 내용, 접근조건, 수량과 완결 — 을 견주어 찾아갈 수 없는 자리를 행 번호로 짚습니다. 계층이 어긋나거나 부모가 사라진 건은 목록 위에 존재해도 서가에서 꺼낼 수 없습니다. 목록은 저장되지도 전송되지도 않습니다.": "Paste a multilevel finding aid as it is: for each record eight signals — the chain of the hierarchy, identifiers, titles, date range, creator, scope and content, access conditions, and extent and closure — are compared, and the places no one can reach are pointed out by row. A record whose level is misplaced or whose parent has vanished exists on the list but cannot be pulled from the stacks. The aid is neither stored nor sent.",
"다계층 목록 판정": "Multilevel finding aid check",
"만든 사람": "Made by",
"머리글 예 — 계층, 식별자, 상위식별자, 제목, 생산자, 범위와 내용, 시작연도, 종료연도, 접근조건, 수량, 비고. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다.": "Header example — level, identifier, parent, title, creator, scope, start, end, access, extent, note. Column names may differ slightly; absent columns are skipped.",
"머리글 한 줄과 기록마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 그대로 붙여넣어도 됩니다. 상위식별자가 같은 줄 아래로 묶어 계층을 읽고, 총류·계열·철·건의 순서를 확인합니다. 목록은 브라우저 안에서만 읽습니다.": "One header line and one line per record is enough. Commas and tabs both work, and a table copied from a spreadsheet pastes as is. Rows naming the same parent are read as one branch, and the order fonds–series–file–item is checked. The aid is read in the browser only.",
"목록": "Aid",
"목록 넣기로 바로 가기": "Skip to the finding aid",
"목록 적합성 점수": "Finding aid score",
"목록 파일 고르기": "Choose an aid file",
"목록은 남지 않는다": "The aid does not stay",
"목록을 계층 그대로 펼칩니다. 들여쓰기 한 칸이 한 수준이고, 식별자 옆의 표시가 그 행의 수준입니다. 부모가 목록에 없는 행은 맨 아래가 아니라": "The aid is laid out in its hierarchy. One indent is one level, and the badge beside the identifier is that row's level. A row whose parent is not in the list is not put at the bottom but",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
"문장 복사": "Copy sentences",
"문장마다 그 숫자가 나온 조건(행 수, 계층 깊이, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 목록을 고치지 않고, 목록 심의와 이관 회의에 올릴 근거만 남깁니다.": "Every sentence carries the conditions that produced the number — row count, hierarchy depth, the rules applied and their source. This report does not change the aid; it leaves the evidence to bring to a description review or transfer meeting.",
"바닥글 링크": "Footer links",
"바로 판정하기": "Judge the sample",
"발견한 것": "What was found",
"버전": "Version",
"범위와 내용": "Scope & content",
"보고서": "Report",
"보통": "Medium",
"부모 없음": "no parent",
"붙여넣은 목록은 브라우저 안에서만 읽고, 판정이 끝나면 아무것도 저장하지 않습니다. 내려받는 보고서·CSV는 사용자가 직접 저장할 때만 만들어집니다. 표본은 모두 가상 기관의 가상 기록물입니다.": "The pasted aid is read in the browser only, and nothing is stored when the judgment ends. Downloaded reports and CSV files are created only when the user saves them. All samples are records of a fictional institution.",
"비공개": "Closed",
"비공개·부분공개": "closed or partial",
"비우기": "Clear",
"사용 안내": "How to use",
"수준": "Level",
"수준별 평균 점수": "Average score by level",
"숫자에 조건을 붙여": "Numbers with their conditions",
"식별자": "Identifier",
"신호별 점수는 기록별 충족 비율의 평균입니다. 여기에 높은 지적이 있는 기록의 비율만큼 감점을 적용합니다 — 부모가 사라졌거나 제목이 비어 있는 행이 하나라도 있으면 평균이 높아도 그 목록으로는 기록을 찾아갈 수 없기 때문입니다. 점수와 별도로, 높은 지적은 공개·이관 전에 반드시 고칩니다.": "Each signal score is the average of the per-record pass rate. A deduction is then applied for the share of records carrying a high finding — a list with even one vanished parent or blank title cannot lead anyone to the record, however high the average. Apart from the score, every high finding must be fixed before publication or transfer.",
"심각도 필터": "Severity filter",
"어느 자리에서 길이 끊겼나": "Where does the path break",
"여덟 신호": "Eight signals",
"여덟 신호 가운데 넷": "Four of the eight signals",
"연도": "Years",
"이 도구는 목록에 적힌 값만 봅니다. 기록물이 실제로 그 서가에 있는지, 기술 내용이 기록의 내용과 맞는지, 접근조건이 법령에 맞는지는 확인하지 못합니다. 기관의 기술 규칙이 이 기준과 다르면 기관 규칙을 먼저 따르세요.": "This tool sees only the values written in the aid. It cannot verify that the record is actually on that shelf, that the description matches the record's contents, or that the access decision follows the law. If your institution's description rules differ, follow them first.",
"이 도구는 브라우저에서 목록을 셉니다. JavaScript를 켜 주세요.": "This tool counts the aid in your browser. Please turn on JavaScript.",
"이 목록은 기록을": "Can this finding aid",
"이 목록은 기록을 찾아갈 수 있게 하는가": "Can this finding aid lead anyone to the record",
"이번에 이을 세 자리": "Three paths to join now",
"인쇄 · PDF": "Print · PDF",
"자기 자리를 잃은 채": "left without its place",
"전송": "sent",
"전체": "All",
"점수": "Score",
"점수를 가장 많이 잃은 신호부터 정합니다. 부모가 없는 행은 상위 기록을 찾아 다시 붙이거나, 새로 만든 철에 넣고 상위식별자를 고칩니다. 고친 뒤 같은 목록을 다시 넣어 점수와 부모 없음 건수가 어떻게 움직이는지 남기세요.": "Start with the signal that lost the most points. For an orphan row, find its parent record and attach it again, or put it in a newly created file and correct the parent identifier. After fixing, put the same aid in again and record how the score and the orphan count moved.",
"접근조건": "Access",
"제목": "Title",
"제목 없음": "no title",
"제목이 비었거나 ‘미정’으로 남아 있으면 그 기록은 검색되지 않습니다. 연도가 뒤집히거나 부모의 범위를 벗어나면 그 기록은 엉뚱한 시대에 놓입니다. 범위와 내용이 형제끼리 똑같으면 기술하지 않은 것이고, 비공개 부모 아래 공개 건이 있으면 공개 판정이 뒤집힌 것입니다. 수량과 실제 하위 건수가 다르면 목록에 없는 기록이 있거나 없는 기록이 적힌 것입니다.": "A blank or placeholder title means search never finds the record. A reversed year or years outside the parent's range place the record in the wrong period. Identical scope statements across siblings mean it was not described, and an open item under a closed parent means the access decision is inverted. An extent that differs from the actual child count means a record is missing from the list, or a record that does not exist was written.",
"주요 섹션": "Main sections",
"지적 29건": "29 findings",
"찾아갈 수 없는 자리는 값으로 드러난다": "An unreachable place shows up as a value",
"찾아갈 수 없는 자리를 행 번호로. 브라우저 안에서만.": "The unreachable places, by row. In the browser only.",
"찾아갈 수 있게 하는가": "lead anyone to the record",
"최대 깊이": "deepest path",
"판정": "Verdict",
"판정 기준": "How it judges",
"판정 신호": "judging signals",
"판정하기": "Judge",
"표본 · 한빛기록관 지역 기록군": "Sample · Hanbit Archives regional records",
"표본 — 길이 끊긴 목록": "Sample — an aid that stops leading",
"표본 — 찾아갈 수 있는 목록": "Sample — an aid that leads",
"표본 목록 판정 요약": "Sample finding aid verdict summary",
"표본 행": "sample rows",
"하위": "Children",
"할 일": "To do",
"행": "rows",
"확인 목록": "Checklist"
};
  var RULES = [];
  var TITLE_EN = "Findaid — can this finding aid lead anyone to the record";
  var META_EN = {"og:locale": "en_US", "og:title": "Can this finding aid lead anyone to the record", "og:description": "Paste a multilevel finding aid and Findaid judges it on hierarchy, identifiers, titles, date range, creator, scope and content, access and extent on eight signals — with the unreachable places pointed out by row. The aid is never sent.", "twitter:title": "Findaid — can this finding aid lead anyone to the record", "twitter:description": "Where a finding aid stops leading, by row. In the browser only.", "description": "Judge a multilevel finding aid on hierarchy, identifiers, titles, date range, creator, scope and content, access and extent, and see the unreachable places by row. The aid never leaves the browser."};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
