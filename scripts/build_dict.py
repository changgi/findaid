#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Findaid 영문 사전을 만든다(키 = 화면에 보이는 한국어 그대로).

  python3 scripts/build_dict.py     → data/i18n-ko-en.json
"""
from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]

DICT = {
    "__title_en": "Findaid — can this finding aid lead anyone to the record",
    "__meta": {
        "og:locale": "en_US",
        "og:title": "Can this finding aid lead anyone to the record",
        "og:description": "Paste a multilevel finding aid and Findaid judges it on hierarchy, identifiers, titles, date range, creator, scope and content, access and extent on eight signals — with the unreachable places pointed out by row. The aid is never sent.",
        "twitter:title": "Findaid — can this finding aid lead anyone to the record",
        "twitter:description": "Where a finding aid stops leading, by row. In the browser only.",
        "description": "Judge a multilevel finding aid on hierarchy, identifiers, titles, date range, creator, scope and content, access and extent, and see the unreachable places by row. The aid never leaves the browser.",
    },
    "__css": "",
    # ── 머리말 · 내비 ─────────────────────────────────────────────
    "목록 넣기로 바로 가기": "Skip to the finding aid",
    "다계층 목록 판정": "Multilevel finding aid check",
    "주요 섹션": "Main sections",
    "목록": "Aid",
    "판정": "Verdict",
    "계층": "Hierarchy",
    "할 일": "To do",
    "보고서": "Report",
    "기준": "Rules",
    "Findaid 홈": "Findaid home",
    # ── 히어로 ───────────────────────────────────────────────────
    "이 목록은 기록을": "Can this finding aid",
    "찾아갈 수 있게 하는가": "lead anyone to the record",
    "다계층 기술(목록)을 그대로 넣으면 기록마다 여덟 신호 — 계층의 연결, 식별자, 제목, 연도 범위, 생산자, 범위와 내용, 접근조건, 수량과 완결 — 을 견주어 찾아갈 수 없는 자리를 행 번호로 짚습니다. 계층이 어긋나거나 부모가 사라진 건은 목록 위에 존재해도 서가에서 꺼낼 수 없습니다. 목록은 저장되지도 전송되지도 않습니다.":
        "Paste a multilevel finding aid as it is: for each record eight signals — the chain of the hierarchy, identifiers, titles, date range, creator, scope and content, access conditions, and extent and closure — are compared, and the places no one can reach are pointed out by row. A record whose level is misplaced or whose parent has vanished exists on the list but cannot be pulled from the stacks. The aid is neither stored nor sent.",
    "바로 판정하기": "Judge the sample",
    "내 목록 넣기": "Try my own aid",
    "판정 기준": "How it judges",
    "판정 신호": "judging signals",
    "계층 수준": "levels",
    "표본 행": "sample rows",
    "전송": "sent",
    "표본 · 한빛기록관 지역 기록군": "Sample · Hanbit Archives regional records",
    "29행 · 4계층": "29 rows · 4 levels",
    "지적 29건": "29 findings",
    "식별자": "Identifier",
    "범위와 내용": "Scope & content",
    "접근조건": "Access",
    "부모 없음": "no parent",
    "계층 건너뜀": "level skipped",
    "제목 없음": "no title",
    "고아": "Orphans",
    "비공개": "Closed",
    "높음": "High",
    "표본 목록 판정 요약": "Sample finding aid verdict summary",
    "여덟 신호 가운데 넷": "Four of the eight signals",
    # ── 01 입력 ─────────────────────────────────────────────────
    "01 — 목록": "01 — Aid",
    "기술 목록을 그대로 넣으세요": "Paste the finding aid as it is",
    "머리글 한 줄과 기록마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 그대로 붙여넣어도 됩니다. 상위식별자가 같은 줄 아래로 묶어 계층을 읽고, 총류·계열·철·건의 순서를 확인합니다. 목록은 브라우저 안에서만 읽습니다.":
        "One header line and one line per record is enough. Commas and tabs both work, and a table copied from a spreadsheet pastes as is. Rows naming the same parent are read as one branch, and the order fonds–series–file–item is checked. The aid is read in the browser only.",
    "다계층 기술 목록": "Multilevel finding aid",
    "목록 파일 고르기": "Choose an aid file",
    "표본 — 길이 끊긴 목록": "Sample — an aid that stops leading",
    "표본 — 찾아갈 수 있는 목록": "Sample — an aid that leads",
    "판정하기": "Judge",
    "비우기": "Clear",
    "머리글 예 — 계층, 식별자, 상위식별자, 제목, 생산자, 범위와 내용, 시작연도, 종료연도, 접근조건, 수량, 비고. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다.":
        "Header example — level, identifier, parent, title, creator, scope, start, end, access, extent, note. Column names may differ slightly; absent columns are skipped.",
    # ── 02 판정 ─────────────────────────────────────────────────
    "02 — 판정": "02 — Verdict",
    "길은 끊기지 않고 이어졌는가": "Did every path stay unbroken",
    "신호별 점수는 기록별 충족 비율의 평균입니다. 여기에 높은 지적이 있는 기록의 비율만큼 감점을 적용합니다 — 부모가 사라졌거나 제목이 비어 있는 행이 하나라도 있으면 평균이 높아도 그 목록으로는 기록을 찾아갈 수 없기 때문입니다. 점수와 별도로, 높은 지적은 공개·이관 전에 반드시 고칩니다.":
        "Each signal score is the average of the per-record pass rate. A deduction is then applied for the share of records carrying a high finding — a list with even one vanished parent or blank title cannot lead anyone to the record, however high the average. Apart from the score, every high finding must be fixed before publication or transfer.",
    "목록 적합성 점수": "Finding aid score",
    "보통": "Medium",
    "낮음": "Low",
    "여덟 신호": "Eight signals",
    "발견한 것": "What was found",
    "전체": "All",
    "심각도 필터": "Severity filter",
    # ── 03 계층 ─────────────────────────────────────────────────
    "03 — 계층": "03 — Hierarchy",
    "어느 자리에서 길이 끊겼나": "Where does the path break",
    "목록을 계층 그대로 펼칩니다. 들여쓰기 한 칸이 한 수준이고, 식별자 옆의 표시가 그 행의 수준입니다. 부모가 목록에 없는 행은 맨 아래가 아니라":
        "The aid is laid out in its hierarchy. One indent is one level, and the badge beside the identifier is that row's level. A row whose parent is not in the list is not put at the bottom but",
    "자기 자리를 잃은 채": "left without its place",
    "남습니다 — 그 행의 기록은 목록 위에 있어도 서가에서 꺼낼 수 없습니다.": " — the record on that row exists on the list but cannot be pulled from the stacks.",
    "행": "rows",
    "최대 깊이": "deepest path",
    "비공개·부분공개": "closed or partial",
    "수준별 평균 점수": "Average score by level",
    "90점 이상": "90 or above",
    "75–90점": "75–90",
    "75점 미만": "under 75",
    "계층 목록": "Hierarchy",
    "제목": "Title",
    "수준": "Level",
    "연도": "Years",
    "하위": "Children",
    "점수": "Score",
    # ── 04 할 일 ─────────────────────────────────────────────────
    "04 — 할 일": "04 — To do",
    "이번에 이을 세 자리": "Three paths to join now",
    "점수를 가장 많이 잃은 신호부터 정합니다. 부모가 없는 행은 상위 기록을 찾아 다시 붙이거나, 새로 만든 철에 넣고 상위식별자를 고칩니다. 고친 뒤 같은 목록을 다시 넣어 점수와 부모 없음 건수가 어떻게 움직이는지 남기세요.":
        "Start with the signal that lost the most points. For an orphan row, find its parent record and attach it again, or put it in a newly created file and correct the parent identifier. After fixing, put the same aid in again and record how the score and the orphan count moved.",
    "확인 목록": "Checklist",
    # ── 05 보고서 ────────────────────────────────────────────────
    "05 — 보고서": "05 — Report",
    "숫자에 조건을 붙여": "Numbers with their conditions",
    "문장마다 그 숫자가 나온 조건(행 수, 계층 깊이, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 목록을 고치지 않고, 목록 심의와 이관 회의에 올릴 근거만 남깁니다.":
        "Every sentence carries the conditions that produced the number — row count, hierarchy depth, the rules applied and their source. This report does not change the aid; it leaves the evidence to bring to a description review or transfer meeting.",
    "문장 복사": "Copy sentences",
    "Markdown 저장": "Save Markdown",
    "CSV 저장": "Save CSV",
    "인쇄 · PDF": "Print · PDF",
    # ── 06 기준 ─────────────────────────────────────────────────
    "06 — 기준": "06 — Rules",
    "무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
    "계층은 상위에서 하위로만 흐른다": "Hierarchy flows only from the top down",
    "「공공기록물 관리에 관한 법률」 제18조(기록물의 등록·분류·편철 등)와 제38조의2(정리·기술·편찬), 같은 법 시행령 제22조(분류)·제23조(편철 및 관리)·제24조(기록물의 정리)는 기록물을 업무 과정과 원질서에 따라 분류·편철하고, 영구기록물관리기관이 정리·기술하도록 합니다. 이 도구는 총류–계열–철–건의 네 수준을 신호로 삼아, 부모가 있는지, 부모의 수준이 한 단계 위인지, 최상위까지 거슬러 올라가는지를 봅니다. 식별자가 부모의 식별자로 시작하는지도 함께 확인합니다.":
        "Articles 18 (registration, classification and filing) and 38-2 (arrangement, description and compilation) of the Public Records Management Act and Articles 22 (classification), 23 (filing) and 24 (arrangement) of its Enforcement Decree require records to be classified and filed by business process and original order, and permanent archives to arrange and describe them. This tool takes the four levels fonds–series–file–item as its signal: whether a parent exists, whether the parent's level is exactly one step above, and whether the path climbs to the top. It also checks whether an identifier starts with its parent's identifier.",
    "찾아갈 수 없는 자리는 값으로 드러난다": "An unreachable place shows up as a value",
    "제목이 비었거나 ‘미정’으로 남아 있으면 그 기록은 검색되지 않습니다. 연도가 뒤집히거나 부모의 범위를 벗어나면 그 기록은 엉뚱한 시대에 놓입니다. 범위와 내용이 형제끼리 똑같으면 기술하지 않은 것이고, 비공개 부모 아래 공개 건이 있으면 공개 판정이 뒤집힌 것입니다. 수량과 실제 하위 건수가 다르면 목록에 없는 기록이 있거나 없는 기록이 적힌 것입니다.":
        "A blank or placeholder title means search never finds the record. A reversed year or years outside the parent's range place the record in the wrong period. Identical scope statements across siblings mean it was not described, and an open item under a closed parent means the access decision is inverted. An extent that differs from the actual child count means a record is missing from the list, or a record that does not exist was written.",
    "목록은 남지 않는다": "The aid does not stay",
    "붙여넣은 목록은 브라우저 안에서만 읽고, 판정이 끝나면 아무것도 저장하지 않습니다. 내려받는 보고서·CSV는 사용자가 직접 저장할 때만 만들어집니다. 표본은 모두 가상 기관의 가상 기록물입니다.":
        "The pasted aid is read in the browser only, and nothing is stored when the judgment ends. Downloaded reports and CSV files are created only when the user saves them. All samples are records of a fictional institution.",
    "이 도구는 목록에 적힌 값만 봅니다. 기록물이 실제로 그 서가에 있는지, 기술 내용이 기록의 내용과 맞는지, 접근조건이 법령에 맞는지는 확인하지 못합니다. 기관의 기술 규칙이 이 기준과 다르면 기관 규칙을 먼저 따르세요.":
        "This tool sees only the values written in the aid. It cannot verify that the record is actually on that shelf, that the description matches the record's contents, or that the access decision follows the law. If your institution's description rules differ, follow them first.",
    "다계층 기록물 기술(목록)을 계층·식별자·제목·연도 범위·생산자·범위와 내용·접근조건·수량의 여덟 신호로 판정하고, 찾아갈 수 없는 자리를 행 번호로 짚는 정적 페이지입니다. 목록을 저장하거나 어디로 보내지 않습니다.":
        "A static page that judges a multilevel finding aid on eight signals — hierarchy, identifiers, titles, date range, creator, scope and content, access and extent — and points at the unreachable places by row. It neither stores nor sends the aid.",
    # ── 바닥글 ───────────────────────────────────────────────────
    "바닥글 링크": "Footer links",
    "GitHub 저장소": "GitHub repository",
    "사용 안내": "How to use",
    "MIT 라이선스": "MIT licence",
    "만든 사람": "Made by",
    "© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data (no server)",
    "버전": "Version",
    "· 외부 CDN 0 · 정적 페이지": "· no external CDN · static page",
    "이 도구는 브라우저에서 목록을 셉니다. JavaScript를 켜 주세요.": "This tool counts the aid in your browser. Please turn on JavaScript.",
    # ── 메타 ─────────────────────────────────────────────────────
    "다계층 기록물 기술(목록)을 붙여넣으면 기록마다 계층·식별자·제목·연도 범위·생산자·범위와 내용·접근조건·수량을 여덟 신호로 견주어 찾아갈 수 없는 자리를 행 번호로 짚어 줍니다. 목록은 브라우저를 떠나지 않습니다.":
        "Paste a multilevel finding aid and each record is judged on eight signals — hierarchy, identifier, title, date range, creator, scope and content, access and extent — with the unreachable places pointed out by row. The aid never leaves the browser.",
    "이 목록은 기록을 찾아갈 수 있게 하는가": "Can this finding aid lead anyone to the record",
    "계층·식별자·제목·연도·생산자·범위와 내용·접근조건·수량을 여덟 신호로. 목록은 전송되지 않습니다.":
        "Hierarchy, identifiers, titles, years, creator, scope, access and extent on eight signals. The aid is never sent.",
    "Findaid 화면 — 계층 목록과 점수": "Findaid screen — hierarchy and score",
    "Findaid — 이 목록은 기록을 찾아갈 수 있게 하는가": "Findaid — can this finding aid lead anyone to the record",
    "찾아갈 수 없는 자리를 행 번호로. 브라우저 안에서만.": "The unreachable places, by row. In the browser only.",
}


def main() -> None:
    out = ROOT / "data" / "i18n-ko-en.json"
    out.write_text(json.dumps(DICT, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(DICT) - 3} keys → {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
