/*!
 * app.js — Findaid 화면. 셈은 findaid.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, AXES, LEVELS, VERSION, RULE_DATE } from "./findaid.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");

let state = null;
let filter = "all";

const d1 = (v) => Number(v).toFixed(1);
const levelName = (rank) => (rank === null ? "—" : (EN ? LEVELS[rank].en : LEVELS[rank].ko));

const T = {
  ko: {
    ready: (s) => `행 ${NF.format(s.stats.records)}건 · 계층 깊이 ${s.stats.maxDepth} · 규칙 ${s.ruleDate}`,
    empty: "목록을 기다리는 중입니다.",
    noDoc: "판정할 목록이 없습니다.",
    badHeader: "머리글에서 식별자 열을 찾지 못했습니다. 첫 줄에 열 이름을 적어 주세요.",
    emptyTable: "목록에 읽을 행이 없습니다.",
    scoreNote: (v) => `규칙 ${v}`,
    axesNote: (p) => `통과율 평균 ${d1(p)}`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 서가에서 실제 기록을 꺼내 보는 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    code: {
      no_top: { title: () => "최상위 총류가 없습니다", text: () => "모든 기록이 어딘가에 매달려 있어야 계층이 시작됩니다. 총류(최상위) 행을 넣으세요." },
      id_dup: { title: () => "같은 식별자가 두 번 있습니다", text: (d) => `“${d.id}”에 ${NF.format(d.n)}개 행이 붙어 있습니다. 어느 쪽이 실제 기록인지 가려야 합니다.` },
      level_unknown: { title: () => "수준을 읽지 못했습니다", text: (d) => `“${d.value || "—"}” — 총류·계열·철·건 가운데 하나로 적어 주세요.` },
      parent_missing: { title: () => "상위식별자가 목록에 없습니다", text: (d) => `${d.line}행의 상위 “${d.parent}”가 목록에 없습니다. 그 기록은 자기 자리를 잃은 채 목록에만 남아 있습니다.` },
      parent_level_skip: { title: () => "계층을 건너뛰었습니다", text: (d) => `상위 “${d.parent}”(${d.parentLevel}) 아래에 ${d.level}이 바로 붙었습니다. 사이의 수준을 채우거나 상위를 고쳐야 합니다.` },
      path_broken: { title: () => "최상위까지 닿지 않습니다", text: () => "부모를 따라 올라가도 총류에 닿지 않습니다. 중간이 끊겼거나 부모가 서로를 가리키고 있습니다." },
      id_missing: { title: () => "식별자가 비었습니다", text: (d) => `${d.line}행에 식별자가 없습니다. 식별자 없이는 기록을 부를 수 없습니다.` },
      id_prefix: { title: () => "식별자가 상위와 이어지지 않습니다", text: (d) => `“${d.id}”가 상위 “${d.parent}”로 시작하지 않습니다. 계층 식별자를 이어 적으면 목록 자체가 길이 됩니다.` },
      title_missing: { title: () => "제목이 비었습니다", text: (d) => `${d.line}행에 제목이 없습니다. 검색창은 이 기록을 찾지 못합니다.` },
      title_placeholder: { title: () => "제목이 ‘미정’으로 남았습니다", text: (d) => `“${d.value}” — 기록을 열어 실제 제목을 적어야 합니다.` },
      title_dup: { title: () => "형제끼리 제목이 같습니다", text: (d) => `상위 “${d.parent}” 아래에 같은 제목 “${d.value}”가 여러 행에 있습니다. 연도나 대상으로 구분하세요.` },
      date_missing: { title: () => "연도가 비었습니다", text: (d) => `${d.line}행에 시작·종료 연도가 모두 없습니다. 언제의 기록인지 알 수 없습니다.` },
      date_unparsable: { title: () => "연도를 읽지 못했습니다", text: (d) => `“${d.value}” — 2026처럼 네 자리로 적어 주세요.` },
      date_reverse: { title: () => "시작연도가 종료연도보다 늦습니다", text: (d) => `${d.start}–${d.end}. 범위가 뒤집혀 있습니다.` },
      date_future: { title: () => "연도가 미래입니다", text: (d) => `${d.start}–${d.end}. 오늘 이후 연도는 목록에 올 수 없습니다.` },
      date_outside_parent: { title: () => "부모의 연도 범위를 벗어납니다", text: (d) => `상위 “${d.parent}”의 범위 밖에 ${d.start}–${d.end}로 적혀 있습니다.` },
      creator_missing: { title: () => "생산자가 비었습니다", text: (d) => `${d.line}행과 그 조상 어디에도 생산자가 없습니다. 출처 없는 기록은 맥락을 잃습니다.` },
      creator_placeholder: { title: () => "생산자가 ‘미상’입니다", text: (d) => `“${d.value}” — 생산자를 확인해 적어야 합니다.` },
      creator_diff: { title: () => "생산자가 부모와 다른데 사유가 없습니다", text: (d) => `부모는 “${d.parent}”, 이 행은 “${d.value}”입니다. 비고에 사유를 남기세요.` },
      scope_missing: { title: () => "범위와 내용이 비었습니다", text: (d) => `${d.line}행에 무엇이 들었는지 적혀 있지 않습니다.` },
      scope_short: { title: () => "범위와 내용이 너무 짧습니다", text: (d) => `${d.n}자 — “${d.value}”. 무엇이 들었는지 알 수 없습니다.` },
      scope_copy: { title: () => "형제의 범위와 내용을 그대로 복사했습니다", text: (d) => `“${d.value}…” 문장이 형제 ${NF.format(d.n)}개 행에 똑같습니다. 기술하지 않은 것입니다.` },
      access_missing: { title: () => "접근조건이 비었습니다", text: (d) => `${d.line}행에 공개·비공개 판정이 없습니다. 열람 창구가 결정되지 않습니다.` },
      access_unknown: { title: () => "접근조건을 알아보지 못했습니다", text: (d) => `“${d.value}” — 공개·부분공개·비공개 가운데 하나로 적어 주세요.` },
      access_closed_no_basis: { title: () => "비공개인데 사유가 없습니다", text: (d) => `“${d.value}”로 정했지만 비고에 사유나 공개예정 연도가 없습니다.` },
      access_leak: { title: () => "자식이 부모보다 더 공개되어 있습니다", text: (d) => `부모는 “${d.parent}”, 이 행은 “${d.value}”입니다. 공개 판정이 뒤집혔습니다.` },
      extent_missing: { title: () => "수량이 비었습니다", text: (d) => `${d.line}행에 수량이 없습니다. 철·계열은 몇 건을 담았는지 적어야 합니다.` },
      extent_mismatch: { title: () => "수량과 하위 건수가 다릅니다", text: (d) => `적힌 수량은 ${d.stated}, 실제 하위 행은 ${d.actual}입니다. 목록에 없는 기록이 있거나 없는 기록이 적혔습니다.` },
      empty_branch: { title: () => "하위가 하나도 없습니다", text: (d) => `${d.level}에 하위 기록이 없습니다. 비어 있는 가지는 목록의 길을 끊습니다.` },
    },
    penaltyNote: (d) => `감점 −${d1(d.penalty)}점 · 높은 지적이 있는 기록 ${NF.format(d.highRecords)}/${NF.format(d.records)}건`,
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 서가에서 실제 기록을 꺼내 보는 몫입니다.",
    fixNote: (n) => `${NF.format(n)}건 확인`,
    next: {
      hier: "부모가 없는 행의 상위 기록을 찾아 붙이고, 수준이 건너뛴 자리에 빠진 철을 만듭니다.",
      ident: "겹친 식별자를 실제 건으로 다시 매기고, 하위 식별자를 상위 식별자로 시작하게 고칩니다.",
      title: "‘미정’을 실제 제목으로 바꾸고, 형제끼리 같은 제목은 대상·연도로 구분합니다.",
      dates: "연도를 네 자리로 맞추고, 부모의 범위 안에 들어오게 고칩니다.",
      creator: "상위에서 생산자를 상속받지 못한 행에 생산자를 적고, 다른 생산자에는 사유를 남깁니다.",
      scope: "빈 범위와 짧은 문장을 기록의 내용으로 채우고, 형제에 복사한 문장은 각각 다르게 씁니다.",
      access: "모든 행에 접근조건을 적고, 비공개에는 사유와 공개예정 연도를, 자식이 부모보다 열려 있으면 부모 판정을 먼저 고칩니다.",
      extent: "철·계열의 수량을 실제 하위 건수와 맞추고, 빈 계열에는 하위를 채우거나 계열을 지웁니다.",
    },
    levelNote: (n) => `${NF.format(n)}개 수준`,
    treeNote: (n) => `${NF.format(n)}행`,
    treeHint: (n) => (n ? `${NF.format(n)}행을 계층 순서로 보여 줍니다. ‘부모 없음’은 상위식별자가 목록에 없는 행, ‘확인’은 높은 지적이 있는 행, ‘정상’은 90점 이상인 행입니다.` : "—"),
    verdict: { ok: "정상", check: "확인", orphan: "부모 없음" },
    band: {
      ready: "그대로 넘겨도 되는 목록 — 남은 것은 서가 확인",
      partial: "이을 자리가 있는 목록 — 높은 지적부터",
      poor: "찾아갈 수 없는 목록 — 계층과 식별자부터",
    },
    headers: { id: "식별자", title: "제목", level: "수준", years: "연도", access: "접근조건", children: "하위", score: "점수", verdict: "판정" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      return [
        `기록 ${NF.format(r.stats.records)}행의 다계층 목록을 여덟 신호, 규칙 ${r.ruleDate}에 견주었습니다.`,
        `계층은 총류 ${NF.format(r.stats.levelCounts[0])}·계열 ${NF.format(r.stats.levelCounts[1])}·철 ${NF.format(r.stats.levelCounts[2])}·건 ${NF.format(r.stats.levelCounts[3])}이고, 최대 깊이는 ${r.stats.maxDepth}, 부모가 목록에 없는 행은 ${NF.format(r.stats.orphans)}건입니다. 접근조건이 비공개·부분공개인 행은 ${NF.format(r.stats.closed)}건입니다.`,
        `지적은 모두 ${NF.format(r.findings.length)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})입니다. 기록별 평균 ${d1(r.stats.rawScore)}점에서 높은 지적이 있는 기록 ${NF.format(r.stats.highRecords)}건의 비율만큼 ${d1(r.stats.penalty)}점을 빼 최종 ${r.score.toFixed(1)} ${r.grade}입니다.`,
        r.stats.worst ? `가장 낮은 행은 ${r.stats.worst.id} “${r.stats.worst.title}” ${d1(r.stats.worst.score)}점이고, 가장 많이 잃은 신호는 ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).ko} ${d1(x.lost)}점`).join(" · ") || "없음"}입니다.` : "",
        "이 도구는 목록에 적힌 값만 봅니다. 기록물의 실제 소재, 기술 내용의 정확성, 접근조건의 법령 적합성은 확인하지 못합니다. 기준은 「공공기록물 관리에 관한 법률」 제18조·제38조의2와 같은 법 시행령 제22~24조, 국가기록원의 기록물 기술 규칙입니다.",
      ].filter(Boolean);
    },
    savedMd: "Markdown을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    fileBig: "파일이 2MB를 넘습니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}행을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
  },
  en: {
    ready: (s) => `${NF.format(s.stats.records)} rows · depth ${s.stats.maxDepth} · rules ${s.ruleDate}`,
    empty: "Waiting for a finding aid.",
    noDoc: "No finding aid to judge.",
    badHeader: "No identifier column was found in the header. Put the column names on the first line.",
    emptyTable: "The finding aid has no readable row.",
    scoreNote: (v) => `rules ${v}`,
    axesNote: (p) => `average pass rate ${d1(p)}`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "Nothing was flagged. What remains is opening the actual record in the stacks.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    code: {
      no_top: { title: () => "There is no fonds at the top", text: () => "Every record must hang from something for the hierarchy to begin. Add the fonds (top level) row." },
      id_dup: { title: () => "One identifier appears twice", text: (d) => `“${d.id}” carries ${NF.format(d.n)} rows. Decide which is the actual record.` },
      level_unknown: { title: () => "The level cannot be read", text: (d) => `“${d.value || "—"}” — write fonds, series, file or item.` },
      parent_missing: { title: () => "The parent is not in the list", text: (d) => `Line ${d.line} names parent “${d.parent}”, which is not in the list. That record has lost its place.` },
      parent_level_skip: { title: () => "A level is skipped", text: (d) => `${d.level} hangs directly under “${d.parent}” (${d.parentLevel}). Add the level between them or correct the parent.` },
      path_broken: { title: () => "The path never reaches the top", text: () => "Following the parents never reaches a fonds: a link is missing or two rows point at each other." },
      id_missing: { title: () => "The identifier is blank", text: (d) => `Line ${d.line} has no identifier. Without one the record cannot be called for.` },
      id_prefix: { title: () => "The identifier does not continue its parent", text: (d) => `“${d.id}” does not start with parent “${d.parent}”. Continuing the parent identifier makes the list itself the path.` },
      title_missing: { title: () => "The title is blank", text: (d) => `Line ${d.line} has no title. Search will never find this record.` },
      title_placeholder: { title: () => "The title is still a placeholder", text: (d) => `“${d.value}” — open the record and write its real title.` },
      title_dup: { title: () => "Siblings share a title", text: (d) => `Under “${d.parent}” the title “${d.value}” appears on several rows. Tell them apart by year or subject.` },
      date_missing: { title: () => "No years are given", text: (d) => `Line ${d.line} has neither start nor end year. When the record was made cannot be told.` },
      date_unparsable: { title: () => "The year cannot be read", text: (d) => `“${d.value}” — write it as four digits, like 2026.` },
      date_reverse: { title: () => "The start year is after the end year", text: (d) => `${d.start}–${d.end}. The range is inverted.` },
      date_future: { title: () => "A year is in the future", text: (d) => `${d.start}–${d.end}. A year after today cannot be in the list.` },
      date_outside_parent: { title: () => "The years fall outside the parent range", text: (d) => `Written as ${d.start}–${d.end}, outside parent “${d.parent}”.` },
      creator_missing: { title: () => "The creator is blank", text: (d) => `Neither line ${d.line} nor any ancestor names a creator. A record without provenance loses its context.` },
      creator_placeholder: { title: () => "The creator is unknown", text: (d) => `“${d.value}” — find and record the creator.` },
      creator_diff: { title: () => "The creator differs with no reason", text: (d) => `The parent is “${d.parent}”, this row “${d.value}”. Note the reason.` },
      scope_missing: { title: () => "Scope and content is blank", text: (d) => `Line ${d.line} does not say what the record contains.` },
      scope_short: { title: () => "Scope and content is too short", text: (d) => `${d.n} characters — “${d.value}”. What it contains cannot be told.` },
      scope_copy: { title: () => "Siblings carry the same scope", text: (d) => `The sentence “${d.value}…” is identical on ${NF.format(d.n)} sibling rows. It was not described.` },
      access_missing: { title: () => "Access conditions are blank", text: (d) => `Line ${d.line} has no open or closed decision. The reading desk cannot be decided.` },
      access_unknown: { title: () => "Access could not be read", text: (d) => `“${d.value}” — write open, partially open or closed.` },
      access_closed_no_basis: { title: () => "Closed with no stated basis", text: (d) => `Set as “${d.value}” but the note gives neither a reason nor a release year.` },
      access_leak: { title: () => "A child is more open than its parent", text: (d) => `The parent is “${d.parent}”, this row “${d.value}”. The access decision is inverted.` },
      extent_missing: { title: () => "The extent is blank", text: (d) => `Line ${d.line} has no extent. A file or series must say how much it holds.` },
      extent_mismatch: { title: () => "The extent does not match the children", text: (d) => `The stated extent is ${d.stated}; there are ${d.actual} child rows. A record is missing from the list, or a record that does not exist was written.` },
      empty_branch: { title: () => "The branch is empty", text: (d) => `This ${d.level} has no child record. An empty branch cuts the path.` },
    },
    penaltyNote: (d) => `−${d1(d.penalty)} pts · ${NF.format(d.highRecords)} of ${NF.format(d.records)} rows carry a high finding`,
    fixLost: (v) => `−${d1(v)} pts`,
    fixEmpty: "No points lost. What remains is opening the actual record in the stacks.",
    fixNote: (n) => `${NF.format(n)} to check`,
    next: {
      hier: "Find the parent of every orphan row, and create the missing file where a level is skipped.",
      ident: "Renumber duplicate identifiers to the actual record, and start each child identifier with its parent's.",
      title: "Replace placeholders with real titles and tell same-titled siblings apart by year or subject.",
      dates: "Write years in four digits and bring them inside the parent range.",
      creator: "Give a creator to rows that inherit none, and note the reason where the creator differs.",
      scope: "Fill empty and short scope statements from the record, and write copied sibling sentences separately.",
      access: "Give every row an access condition, add a reason and release year to closed rows, and fix the parent first when a child is more open.",
      extent: "Match file and series extents to the actual child count, and fill or remove empty branches.",
    },
    levelNote: (n) => `${NF.format(n)} levels`,
    treeNote: (n) => `${NF.format(n)} rows`,
    treeHint: (n) => (n ? `${NF.format(n)} rows in hierarchy order. “Orphan” means the parent is not in the list; “check” means the row carries a high finding; “ok” means 90 or above.` : "—"),
    verdict: { ok: "ok", check: "check", orphan: "orphan" },
    band: {
      ready: "A finding aid fit to hand over — what remains is checking the stacks",
      partial: "Paths to join — start with the high findings",
      poor: "A finding aid that cannot lead anywhere — hierarchy and identifiers first",
    },
    headers: { id: "Identifier", title: "Title", level: "Level", years: "Years", access: "Access", children: "Children", score: "Score", verdict: "Verdict" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      return [
        `${NF.format(r.stats.records)} rows of a multilevel finding aid were judged on eight signals, rules ${r.ruleDate}.`,
        `The hierarchy holds ${NF.format(r.stats.levelCounts[0])} fonds, ${NF.format(r.stats.levelCounts[1])} series, ${NF.format(r.stats.levelCounts[2])} files and ${NF.format(r.stats.levelCounts[3])} items; the deepest path is ${r.stats.maxDepth}, and ${NF.format(r.stats.orphans)} rows name a parent that is not in the list. ${NF.format(r.stats.closed)} rows are closed or partially open.`,
        `${NF.format(r.findings.length)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low). From the row average of ${d1(r.stats.rawScore)}, ${d1(r.stats.penalty)} points were deducted for the share of rows with a high finding, leaving ${r.score.toFixed(1)} ${r.grade}.`,
        r.stats.worst ? `The lowest row is ${r.stats.worst.id} “${r.stats.worst.title}” at ${d1(r.stats.worst.score)}; the signals that lost the most are ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).en} ${d1(x.lost)} pts`).join(" · ") || "none"}.` : "",
        "This tool sees only the values written in the finding aid. It cannot verify where the record actually is, whether the description matches its contents, or whether the access decision follows the law. The rules follow Articles 18 and 38-2 of the Public Records Management Act, Articles 22 to 24 of its Enforcement Decree and the National Archives' description rules.",
      ].filter(Boolean);
    },
    savedMd: "Markdown saved.",
    savedCsv: "CSV saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} rows.`,
    fileError: "Could not read the file.",
  },
};

const t = T[EN ? "en" : "ko"];
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-rows", "#k-depth", "#k-orphans", "#k-closed"]) $(id).textContent = "0";
  for (const id of ["#axis-bars", "#findings", "#fix-cards", "#fix-list", "#report-body", "#level-chart"]) $(id).innerHTML = "";
  $("#tree-table tbody").innerHTML = "";
  $("#level-note").textContent = "—";
  $("#tree-note").textContent = "—";
  $("#tree-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value, {});
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "header") $("#input-status").textContent = t.badHeader;
    else if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  $("#axes-note").textContent = t.axesNote(r.stats.rawScore);
  $("#penalty-note").textContent = t.penaltyNote(r.stats);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderMap(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const name = document.createElement("span");
    name.className = "axis__name";
    name.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(name, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  return { title: c.title(f.data || {}), text: c.text(f.data || {}) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "findings__empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    if (f.records && f.records.length) {
      const where = document.createElement("span");
      where.className = "finding__line";
      const list2 = f.records.slice(0, 4).join(", ");
      where.textContent = `${list2}${f.records.length > 4 ? ` +${f.records.length - 4}` : ""}`;
      head.appendChild(where);
    }
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderMap(r) {
  const box = $("#level-chart");
  box.innerHTML = "";
  const levels = LEVELS.map((l, rank) => ({
    rank,
    name: EN ? l.en : l.ko,
    n: r.records.filter((x) => x.level === rank).length,
    score: (() => {
      const set = r.records.filter((x) => x.level === rank);
      return set.length ? set.reduce((a, x) => a + x.score, 0) / set.length : 0;
    })(),
  })).filter((l) => l.n > 0);
  $("#level-note").textContent = t.levelNote(levels.length);
  for (const l of levels) {
    const el = document.createElement("div");
    el.className = "srow";
    el.dataset.status = l.score >= 90 ? "ok" : l.score >= 75 ? "watch" : "tight";
    el.title = `${l.name} · ${l.n}`;
    const name = document.createElement("span");
    name.className = "srow__name";
    name.textContent = `${l.name} (${l.n})`;
    const track = document.createElement("span");
    track.className = "srow__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, l.score))}%`;
    track.appendChild(fill);
    const mark = document.createElement("b");
    mark.className = "srow__cap";
    mark.style.left = "90%";
    track.appendChild(mark);
    const val = document.createElement("span");
    val.className = "srow__val";
    val.textContent = d1(l.score);
    el.append(name, track, val);
    box.appendChild(el);
  }

  $("#k-rows").textContent = NF.format(r.stats.records);
  $("#k-depth").textContent = String(r.stats.maxDepth);
  $("#k-orphans").textContent = NF.format(r.stats.orphans);
  $("#k-closed").textContent = NF.format(r.stats.closed);

  const tb = $("#tree-table tbody");
  tb.innerHTML = "";
  $("#tree-note").textContent = t.treeNote(r.records.length);
  $("#tree-hint").textContent = t.treeHint(r.records.length);
  for (const rec of r.records) {
    const verdict = rec.orphan ? "orphan" : rec.high ? "check" : rec.score >= 90 ? "ok" : "check";
    const tr = document.createElement("tr");
    if (rec.orphan) tr.dataset.k = "bad";
    const cells = [
      [rec.id, "num"],
      [rec.title, "name"],
      [levelName(rec.level), "lvl"],
      [rec.start != null && rec.end != null ? `${rec.start}–${rec.end}` : rec.start != null ? `${rec.start}` : "—", ""],
      [rec.access || "—", rec.access ? "" : "bad"],
      [String(rec.children), "num"],
      [d1(rec.score), "num"],
      [t.verdict[verdict], verdict === "ok" ? "ok" : "bad"],
    ];
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      if (cls === "name") {
        td.style.paddingLeft = `${8 + rec.depth * 18}px`;
        if (rec.depth) td.style.borderLeft = "2px solid rgba(138,75,31,0.25)";
      } else if (cls === "lvl") {
        const span = document.createElement("span");
        span.className = "lvl";
        span.textContent = text;
        td.appendChild(span);
      } else {
        td.textContent = text;
      }
      if (cls === "num") td.className = "num";
      else if (cls === "name") td.className = "name";
      else if (cls === "bad") td.dataset.k = "bad";
      else if (cls === "ok") td.dataset.k = "ok";
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    next.textContent = t.next[s.key];
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = EN ? "Copied." : "복사했습니다.";
  } catch (e) {
    statusEl.textContent = EN ? "Could not copy. Select the text and copy it yourself." : "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.";
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length - 1);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-md").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const md = `# ${EN ? "Finding aid verdict — Findaid" : "목록 적합성 판정 — Findaid"}\n\n` + t.report(state).map((l) => `- ${l}`).join("\n") + "\n";
    download("findaid-report.md", md, "text/markdown;charset=utf-8");
    $("#report-status").textContent = t.savedMd;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("findaid-records.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
