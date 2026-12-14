#!/usr/bin/env node
// 標準本文の機械検査。入口は verify.sh、回帰テストは verify.test.mjs。本文の読み取りは standard-model.mjs、索引の生成は index.mjs と共有する。
// 検査するのは、読み手に見える壊れ方と、実際に起きた不整合（強さの逆転、関係の向き、前提の欠落と語彙の外の値、
// 一覧と生成した索引のずれ、手順の段から辿れない群、古い知識、移動先の喪失）だけ。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REWRITE, planIndexes } from "./index.mjs";
import {
  MEANS_AREAS,
  NORMS_DIR,
  PROCESS_DIR,
  RULES_DIR,
  childDirectories,
  collectMeans,
  collectNorms,
  fieldText,
  headingAnchors,
  isDirectory,
  makeReader,
  markdownFiles,
  markdownLinks,
  memberFiles,
  movePathExists,
  readMoveTables,
  readVocabulary,
  relativeLinks,
  resolveFrom,
  sectionFields,
  sectionLines,
  vocabularyItems,
} from "./standard-model.mjs";

export const CHECKS = ["links", "norms", "premises", "means", "relations", "ledgers", "indexes", "reach", "adoptions", "processes", "moves", "skills"];

const REQUIRED_ENTRIES = ["README.md", "norms", "structure", "tools", "languages", "process"];
const BODY_ROOT_FILES = ["README.md", "CONTRIBUTING.md"];
const BODY_DIRS = ["norms", "structure", "tools", "languages", "process", "skills", "docs"];
// 前提の語彙の値を照合し、性質の使用を数える範囲。root の README.md は語彙を定める側なので数えない。
const VOCABULARY_DIRS = [NORMS_DIR, PROCESS_DIR, ...MEANS_AREAS];
const ADOPTION_HEADINGS = ["用途", "採用", "判断基準", "撤回の契機"];
const PROCESS_HEADINGS = ["順序", "止める条件", "戻り先", "範囲外"];
// 規範と作業の規律が持てる H3。各一回まで、この順。
const NORM_SUBHEADINGS = ["誤りやすい点", "依る事実", "例"];
const FACT_SOURCE = /（[^（）]+、\d{4}-\d{2}-\d{2} 確認）。?$/;
const RELATION_FIELDS = ["実現する", "詳細化する", "対立する"];
const PURPOSES = ["正しさ", "安全とセキュリティ", "法令と個人情報", "契約"];
const PURPOSE_VALUE = new RegExp(`^(${PURPOSES.join("|")})(、(${PURPOSES.join("|")}))*。\\S`);
const MOVE_STATES = new Set(["移動", "統合", "分割", "削除"]);
const MOVES_HEADER = "旧パス\t新パス\t状態\t理由";
const CURRENT_SETTINGS = /現行の設定/;
const CURRENT_SETTINGS_DATED = /現行の設定（\d{4}-\d{2}-\d{2} 確認、[^）]+）/;
const DESCRIPTION_MAX = 100;

class Report {
  constructor() {
    this.results = new Map(CHECKS.map((check) => [check, []]));
  }
  fail(check, file, line, message) {
    this.results.get(check).push(line ? `${file}:${line}: ${message}` : `${file}: ${message}`);
  }
  get failed() {
    return [...this.results.values()].some((violations) => violations.length > 0);
  }
}

/** CONTRIBUTING の、`- 強さ:` を持つ改訂の規律の節。 */
function collectRevisionRules(root, read) {
  const file = "CONTRIBUTING.md";
  if (!fs.existsSync(path.join(root, file))) return [];
  const doc = read(file);
  const rules = [];
  for (const heading of doc.headings) {
    const fields = sectionFields(doc, heading);
    if (fields.has("強さ")) rules.push({ file, heading, fields });
  }
  return rules;
}

function duplicateFields(fields, check, file, title, report) {
  for (const [name, occurrences] of fields) {
    if (occurrences.length > 1) report.fail(check, file, occurrences[1].line, `「${title}」に \`- ${name}:\` が複数ある`);
  }
}

/**
 * 相対リンクの先があることと、anchor が先の Markdown の見出しにあること。
 * フォルダへのリンクの anchor は README.md の見出しと照合し、.md 以外の先の anchor は見ない。
 */
function checkLinks(root, read, report) {
  const files = [...BODY_ROOT_FILES.filter((file) => fs.existsSync(path.join(root, file))), ...BODY_DIRS.flatMap((dir) => markdownFiles(root, dir))];
  const anchors = new Map();
  const anchorsOf = (file) => {
    if (!anchors.has(file)) anchors.set(file, new Set(headingAnchors(read(file))));
    return anchors.get(file);
  };
  for (const file of files) {
    for (const link of markdownLinks(read(file).body)) {
      let target = file;
      if (link.target !== "") {
        if (!fs.existsSync(path.join(root, path.posix.dirname(file), link.target))) {
          report.fail("links", file, link.line, `リンク先がない: ${link.target}`);
          continue;
        }
        target = resolveFrom(file, link.target);
      }
      if (!link.anchor) continue;
      if (isDirectory(path.join(root, target))) target = path.posix.join(target, "README.md");
      if (!target.endsWith(".md")) continue;
      let anchor = link.anchor;
      try {
        anchor = decodeURIComponent(anchor);
      } catch {
        // 不正な percent-encoding は書かれたまま照合する。
      }
      const exists = fs.existsSync(path.join(root, target));
      if (!exists || !anchorsOf(target).has(anchor)) {
        report.fail("links", file, link.line, `リンク先に見出しがない: ${link.target}#${link.anchor}${exists ? "" : `（${target} がない）`}`);
      }
    }
  }
}

/** 規範と作業の規律の H3 は誤りやすい点、依る事実、例だけで、各一回まで、この順。依る事実の各項は出典と確認日で終える。 */
function checkNormSubheadings(norm, report) {
  const { doc, file } = norm;
  for (const heading of doc.headings) {
    if (heading.level === 1) report.fail("norms", file, heading.line, "H1 を置かない（主張は H2 に書く）");
  }
  const seen = new Set();
  let last = -1;
  for (const heading of doc.headings.filter((candidate) => candidate.level === 3)) {
    const rank = NORM_SUBHEADINGS.indexOf(heading.text);
    if (rank < 0) report.fail("norms", file, heading.line, `H3 は ${NORM_SUBHEADINGS.map((text) => `\`### ${text}\``).join("、")} だけにする（「${heading.text}」がある）`);
    else if (seen.has(rank)) report.fail("norms", file, heading.line, `\`### ${heading.text}\` が複数ある`);
    else if (rank < last) report.fail("norms", file, heading.line, `H3 は ${NORM_SUBHEADINGS.join("、")} の順に置く（\`### ${heading.text}\` が \`### ${NORM_SUBHEADINGS[last]}\` より後にある）`);
    if (rank < 0 || seen.has(rank)) continue;
    seen.add(rank);
    last = Math.max(last, rank);
    if (heading.text !== "依る事実") continue;
    const items = [];
    for (const { text, line } of sectionLines(doc, heading)) {
      if (text.trim() === "") continue;
      if (text.startsWith("- ")) items.push({ line, parts: [text.slice(2).trim()] });
      else if (/^\s+\S/.test(text) && items.length > 0) items.at(-1).parts.push(text.trim());
      else report.fail("norms", file, line, "`### 依る事実` の下は箇条（`- `）と字下げの続きだけにする");
    }
    for (const item of items) {
      if (!FACT_SOURCE.test(item.parts.join(" "))) report.fail("norms", file, item.line, "依る事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える（出典に全角の括弧を含めない）");
    }
  }
}

/** norms の規範と process/rules の作業の規律の欄と、slug の一意性。 */
function checkNorms(norms, report) {
  const slugs = new Map();
  for (const norm of norms.values()) {
    const slug = path.posix.basename(norm.file, ".md");
    if (slugs.has(slug)) report.fail("norms", norm.file, 0, `識別子 ${slug} が ${slugs.get(slug)} と重なる`);
    else slugs.set(slug, norm.file);
    checkNormSubheadings(norm, report);
    if (norm.h2s.length !== 1) {
      report.fail("norms", norm.file, norm.h2s[1]?.line ?? 0, `H2 はちょうど一つにする（${norm.h2s.length} 個ある）`);
      if (!norm.heading) continue;
    }
    const { fields, heading } = norm;
    const title = heading.text;
    duplicateFields(fields, "norms", norm.file, title, report);
    if (fields.has("適用")) report.fail("norms", norm.file, fields.get("適用")[0].line, "`- 適用:` は `- 前提:` に改めた");
    for (const name of ["強さ", "前提", "判定"]) {
      if (!fields.has(name)) report.fail("norms", norm.file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
    }
    if (norm.strength !== null && !["必須", "既定"].includes(norm.strength)) {
      report.fail("norms", norm.file, fields.get("強さ")[0].line, "強さは `必須` か `既定` のどちらか一語にする");
    }
    const purpose = fields.get("守るもの")?.[0];
    if (norm.strength === "必須") {
      if (!purpose) report.fail("norms", norm.file, heading.line, `必須の「${title}」に \`- 守るもの:\` がない（破れたときに目的のどれがどう壊れるかを書く）`);
      else if (!PURPOSE_VALUE.test(purpose.value)) {
        report.fail("norms", norm.file, purpose.line, `守るものは「${PURPOSES.join("」「")}」の一つ以上を「、」で並べ、「。」の後に壊れ方を書く`);
      }
      if (fields.has("対立する")) report.fail("norms", norm.file, fields.get("対立する")[0].line, "必須の規範は `- 対立する:` を持たない（必須は既定に勝つ）");
      if (fields.has("実現する")) report.fail("norms", norm.file, fields.get("実現する")[0].line, "`- 実現する:` は既定のやり方を書く既定の規範だけが持つ");
    }
    if (norm.strength === "既定") {
      if (purpose) report.fail("norms", norm.file, purpose.line, "既定の規範は `- 守るもの:` を持たない（守るものに効くなら必須にする）");
      if (!fields.has("引き換え")) report.fail("norms", norm.file, heading.line, `既定の「${title}」に \`- 引き換え:\` がない`);
    }
  }
}

function checkMeans(means, report) {
  for (const entry of means) {
    const { file, heading, fields } = entry;
    const title = heading.text;
    duplicateFields(fields, "means", file, title, report);
    for (const name of ["強さ", "守るもの", "詳細化する", "対立する"]) {
      if (fields.has(name)) report.fail("means", file, fields.get(name)[0].line, `手段の節「${title}」は \`- ${name}:\` を持たない（強さと守るものは実現する規範が持つ）`);
    }
    if (fields.has("適用")) report.fail("means", file, fields.get("適用")[0].line, "`- 適用:` は `- 前提:` に改めた");
    for (const name of ["実現する", "判定"]) {
      if (!fields.has(name)) report.fail("means", file, heading.line, `手段の節「${title}」に \`- ${name}:\` がない`);
    }
  }
}

/**
 * 前提の語彙で書いた項（逆引用符の `性質: 値1 / 値2`）を README.md の語彙と照合する。
 * 規範、作業の規律、手段の前提の欄では性質と値の両方を、それ以外の本文では語彙にある性質の値を見る。語彙の性質はどこかで一度は使う。
 */
function checkPremises(root, read, norms, means, vocabulary, report) {
  if (!vocabulary) {
    report.fail("premises", "README.md", 0, "見出し `前提の語彙` の節に `| 性質 | 値 | 意味 |` の表がない");
    return;
  }
  const used = new Set();
  const checkValues = (file, line, item) => {
    used.add(item.property);
    const known = vocabulary.get(item.property);
    for (const value of item.values) {
      if (!known.includes(value)) report.fail("premises", file, line, `\`${item.raw}\` の値「${value}」は性質「${item.property}」の値（${known.join(" / ")}）にない`);
    }
  };
  const premiseLines = new Set();
  for (const entry of [...norms.values(), ...means]) {
    for (const field of entry.fields.get("前提") ?? []) {
      field.lines.forEach((_, offset) => premiseLines.add(`${entry.file}:${field.line + offset}`));
      for (const item of vocabularyItems(fieldText(field))) {
        if (vocabulary.has(item.property)) checkValues(entry.file, field.line, item);
        else report.fail("premises", entry.file, field.line, `前提の \`${item.raw}\` の性質「${item.property}」が前提の語彙にない（語彙の性質で書くか、逆引用符を外して文で書く）`);
      }
    }
  }
  for (const file of VOCABULARY_DIRS.flatMap((dir) => markdownFiles(root, dir))) {
    read(file).body.forEach((text, index) => {
      if (premiseLines.has(`${file}:${index + 1}`)) return;
      for (const item of vocabularyItems(text)) {
        if (vocabulary.has(item.property)) checkValues(file, index + 1, item);
      }
    });
  }
  for (const property of vocabulary.keys()) {
    if (!used.has(property)) {
      report.fail("premises", "README.md", 0, `前提の語彙の性質「${property}」を ${VOCABULARY_DIRS.join("、")} のどこも \`${property}: <値>\` で使っていない（使わないなら語彙から外し、効くなら規範の前提で使う）`);
    }
  }
}

/** 関係の欄のリンクの先を規範か作業の規律に解決する。先がどちらでもなければ違反を報告し、解決したパスの配列を返す。 */
function relationTargets(field, file, norms, report) {
  if (field.links.length === 0) {
    report.fail("relations", file, field.line, `\`- ${field.name}:\` に規範へのリンクがない`);
    return [];
  }
  const targets = [];
  for (const link of field.links) {
    const resolved = resolveFrom(file, link.target);
    if (!norms.has(resolved)) report.fail("relations", file, link.line, `\`- ${field.name}:\` の先 ${link.target} が norms の規範か process/rules の作業の規律ではない`);
    else targets.push(resolved);
  }
  return targets;
}

function checkRelations(norms, means, revisionRules, report) {
  const refines = new Map();
  const conflicts = new Map();
  for (const norm of norms.values()) {
    for (const name of RELATION_FIELDS) {
      for (const field of norm.fields.get(name) ?? []) {
        const targets = relationTargets(field, norm.file, norms, report);
        if (targets.includes(norm.file)) report.fail("relations", norm.file, field.line, `\`- ${name}:\` が自分自身を指す`);
        if (name === "詳細化する") refines.set(norm.file, targets);
        if (name === "対立する") {
          conflicts.set(norm.file, targets);
          for (const target of targets) {
            if (norms.get(target).strength === "必須") report.fail("relations", norm.file, field.line, `対立の先 ${target} が必須（必須との衝突は欄に書かない）`);
          }
        }
      }
    }
  }
  for (const [file, targets] of conflicts) {
    for (const target of targets) {
      if (!(conflicts.get(target) ?? []).includes(file)) report.fail("relations", file, norms.get(file).fields.get("対立する")[0].line, `対立が片側だけにある（${target} の \`- 対立する:\` にこの規範がない）`);
    }
  }
  const state = new Map();
  const visit = (file, trail) => {
    if (state.get(file) === "done") return;
    if (state.get(file) === "open") {
      report.fail("relations", file, 0, `\`- 詳細化する:\` が循環する: ${[...trail.slice(trail.indexOf(file)), file].join(" → ")}`);
      return;
    }
    state.set(file, "open");
    for (const target of refines.get(file) ?? []) visit(target, [...trail, file]);
    state.set(file, "done");
  };
  for (const file of refines.keys()) visit(file, []);
  for (const entry of [...means, ...revisionRules]) {
    for (const name of RELATION_FIELDS) {
      for (const field of entry.fields.get(name) ?? []) relationTargets(field, entry.file, norms, report);
    }
  }
}

function linkedPaths(readme, read) {
  return relativeLinks(read(readme).body).map((link) => ({ ...link, resolved: resolveFrom(readme, link.target) }));
}

/** `readme` が `folder` の規範（`noun` はその呼び名）をすべて一覧の行に強さ付きで載せ、存在しないものを指さないことを検査する。 */
function checkLedger(root, read, norms, readme, folder, noun, report) {
  if (!fs.existsSync(path.join(root, readme))) {
    report.fail("ledgers", readme, 0, "README.md がない");
    return;
  }
  const doc = read(readme);
  const links = linkedPaths(readme, read);
  // 一覧の行（箇条か表の行）だけを台帳として読み、説明の文からのリンクは数えない。
  const isEntry = (link) => /^\s*(?:[-*+] |\|)/.test(doc.body[link.line - 1]);
  for (const member of memberFiles(root, folder)) {
    const listed = links.filter((link) => link.resolved === member && isEntry(link));
    if (listed.length === 0) {
      report.fail("ledgers", readme, 0, `${noun} ${path.posix.basename(member)} を一覧（箇条か表の行）に載せていない`);
      continue;
    }
    const strength = norms.get(member)?.strength;
    if (!["必須", "既定"].includes(strength)) continue;
    const other = strength === "必須" ? "既定" : "必須";
    for (const link of listed) {
      const text = doc.body[link.line - 1];
      if (!text.includes(strength) || text.includes(other)) report.fail("ledgers", readme, link.line, `${path.posix.basename(member)} の強さを ${strength} と書いていない`);
    }
  }
  for (const link of links) {
    if (path.posix.dirname(link.resolved) === folder && link.resolved.endsWith(".md") && !fs.existsSync(path.join(root, link.resolved))) {
      report.fail("ledgers", readme, link.line, `存在しない${noun}をリンクしている: ${link.target}`);
    }
  }
}

/**
 * norms/README.md の `## 群` の節が全群を一覧の行から一度ずつリンクし、process/README.md が作業の規律を強さ付きで一覧に載せる。
 * 群の README の一覧は index.mjs が生成し、indexes が照合する。
 */
function checkLedgers(root, read, norms, report) {
  const index = `${NORMS_DIR}/README.md`;
  if (!fs.existsSync(path.join(root, index))) report.fail("ledgers", index, 0, "README.md がない");
  else {
    const doc = read(index);
    const section = doc.headings.findIndex((heading) => heading.level === 2 && heading.text === "群");
    if (section < 0) report.fail("ledgers", index, 0, "見出し `## 群` がない（群の一覧はその節に置く）");
    else {
      const start = doc.headings[section].line;
      const next = doc.headings.slice(section + 1).find((heading) => heading.level <= 2);
      const listed = linkedPaths(index, read).filter(
        (link) => link.line > start && (!next || link.line < next.line) && /^\s*(?:[-*+] |\|)/.test(doc.body[link.line - 1]),
      );
      for (const group of childDirectories(root, NORMS_DIR)) {
        const rows = [...new Set(listed.filter((link) => link.resolved === group || link.resolved === `${group}/README.md`).map((link) => link.line))];
        if (rows.length === 0) report.fail("ledgers", index, 0, `群のフォルダ ${group}/ へのリンクを一覧（箇条か表の行）に載せていない`);
        else if (rows.length > 1) report.fail("ledgers", index, rows[1], `群 ${group} を \`## 群\` の一覧の ${rows.length} 行に載せている（一度だけ載せる）`);
      }
    }
  }
  checkLedger(root, read, norms, `${PROCESS_DIR}/README.md`, RULES_DIR, "作業の規律", report);
}

/** 群の README の marker の間と norms/premises.md が、index.mjs の生成と一致する。 */
function checkIndexes(root, read, model, report) {
  for (const entry of planIndexes(root, read, model)) {
    if (entry.error) report.fail("indexes", entry.file, entry.line, entry.error);
    else if (entry.current === null) report.fail("indexes", entry.file, 0, `生成した索引がない（${REWRITE} で作る）`);
    else if (entry.next !== entry.current) report.fail("indexes", entry.file, entry.line, `生成部分が規範と合わない（${REWRITE} で書き直す）`);
  }
}

/** process/<work>.md の `## 順序` の節の、最初の段（H3）から次の H2 までの行。 */
function stageLines(doc) {
  const order = doc.headings.find((heading) => heading.level === 2 && heading.text === "順序");
  if (!order) return null;
  const end = doc.headings.find((heading) => heading.line > order.line && heading.level <= 2);
  const stage = doc.headings.find((heading) => heading.line > order.line && heading.level === 3 && (!end || heading.line < end.line));
  if (!stage) return null;
  return { first: stage.line + 1, lines: doc.body.slice(stage.line, end ? end.line - 1 : doc.body.length) };
}

/** norms の各群が、process の手順の段のどれかからリンクされる。 */
function checkReach(root, read, report) {
  const reached = new Set();
  for (const file of memberFiles(root, PROCESS_DIR)) {
    const stages = stageLines(read(file));
    if (!stages) continue;
    for (const link of relativeLinks(stages.lines, stages.first)) {
      const resolved = resolveFrom(file, link.target);
      reached.add(resolved.endsWith("/README.md") ? path.posix.dirname(resolved) : resolved);
    }
  }
  for (const group of childDirectories(root, NORMS_DIR)) {
    const name = path.posix.basename(group);
    if (!reached.has(group)) report.fail("reach", group, 0, `群 ${name} へ process の段からのリンクがない（手順の \`## 順序\` の段から ../norms/${name}/README.md を指す）`);
  }
}

function hasHeading(doc, level, text) {
  return doc.headings.some((heading) => heading.level === level && heading.text === text);
}

function checkAdoptions(root, read, report) {
  const files = ["tools", "languages"].flatMap((area) => childDirectories(root, area).flatMap((dir) => memberFiles(root, dir)));
  for (const file of files) {
    const doc = read(file);
    if (!hasHeading(doc, 2, "用途")) {
      if (file.startsWith("tools/")) report.fail("adoptions", file, 0, "tools のファイルは採用ファイルで、見出し `## 用途` を持つ");
      continue;
    }
    const missing = ADOPTION_HEADINGS.filter((text) => !hasHeading(doc, 2, text));
    if (missing.length > 0) report.fail("adoptions", file, 0, `見出し ${missing.map((text) => `\`## ${text}\``).join(" ")} がない`);
    doc.body.forEach((text, index) => {
      if (CURRENT_SETTINGS.test(text) && !CURRENT_SETTINGS_DATED.test(text)) {
        report.fail("adoptions", file, index + 1, "「現行の設定」に確かめた日付と版を書く（例: 現行の設定（2026-12-02 確認、tokio 1.54.1）:）");
      }
    });
  }
}

function checkProcesses(root, read, revisionRules, report) {
  for (const file of memberFiles(root, PROCESS_DIR)) {
    const doc = read(file);
    const missing = PROCESS_HEADINGS.filter((text) => !hasHeading(doc, 2, text));
    if (missing.length > 0) report.fail("processes", file, 0, `見出し ${missing.map((text) => `\`## ${text}\``).join(" ")} がない`);
    const order = doc.headings.find((heading) => heading.level === 2 && heading.text === "順序");
    if (!order) continue;
    if (!stageLines(doc)) {
      report.fail("processes", file, order.line, "`## 順序` に段の見出し（`### <段の名>`）がない");
      continue;
    }
    const end = doc.headings.find((heading) => heading.line > order.line && heading.level <= 2);
    for (const heading of doc.headings) {
      if (heading.level !== 3 || heading.line < order.line || (end && heading.line > end.line)) continue;
      if (/^[0-9０-９]|[`[\]]/.test(heading.text)) {
        report.fail("processes", file, heading.line, `段の名「${heading.text}」に番号、リンク、逆引用符を入れない（段は anchor のリンクで指す）`);
      }
    }
  }
  for (const file of markdownFiles(root, PROCESS_DIR)) {
    if (file.startsWith(`${RULES_DIR}/`)) continue;
    const doc = read(file);
    for (const heading of doc.headings) {
      if (sectionFields(doc, heading).has("強さ")) {
        report.fail("processes", file, heading.line, `「${heading.text}」が \`- 強さ:\` を持つ（作業の規律は process/rules/ に一規律一ファイルで置く）`);
      }
    }
  }
  for (const { file, heading, fields } of revisionRules) {
    const title = heading.text;
    duplicateFields(fields, "processes", file, title, report);
    const strength = fields.get("強さ")[0];
    if (strength.value !== "既定") report.fail("processes", file, strength.line, `改訂の規律「${title}」の強さは既定にする`);
    for (const name of ["前提", "引き換え", "判定"]) {
      if (!fields.has(name)) report.fail("processes", file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
    }
    for (const name of ["守るもの", "適用"]) {
      if (fields.has(name)) report.fail("processes", file, fields.get(name)[0].line, `改訂の規律「${title}」は \`- ${name}:\` を持たない`);
    }
  }
}

function checkMoves(root, report) {
  const dir = path.join(root, "docs");
  if (!isDirectory(dir)) return;
  const tables = fs
    .readdirSync(dir)
    .filter((entry) => /^moves-.*\.tsv$/.test(entry))
    .sort()
    .map((name) => {
      const file = `docs/${name}`;
      const lines = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/);
      const rows = lines.slice(1).flatMap((line, index) => {
        if (line === "") return [];
        const [oldPath, newPaths = "", state = "", reason = ""] = line.split("\t");
        const targets = newPaths.split(/[、;]\s*/).map((entry) => entry.trim()).filter(Boolean);
        return [{ at: index + 2, oldPath, targets, state, reason }];
      });
      return { file, header: lines[0], rows };
    });
  // 無い新しいパスは、ファイル名順で後の表がそれを旧パスとして移していれば、その行の行き先で解決する。
  // 辿るたびに表の位置が後ろへ進むので、連鎖は循環せず必ず終わる。
  const resolves = (target, tableIndex) => {
    const file = target.replace(/#.*$/, "");
    if (fs.existsSync(path.join(root, file))) return true;
    for (let later = tableIndex + 1; later < tables.length; later++) {
      const row = tables[later].rows.find((candidate) => candidate.oldPath === file);
      if (!row) continue;
      if (row.state === "削除") return true;
      return row.targets.length > 0 && row.targets.every((next) => resolves(next, later));
    }
    return false;
  };
  tables.forEach(({ file, header, rows }, tableIndex) => {
    if (header !== MOVES_HEADER) report.fail("moves", file, 1, `見出しの行は「${MOVES_HEADER.replaceAll("\t", " ⇥ ")}」にする`);
    for (const { at, oldPath, targets, state, reason } of rows) {
      // 分割では旧い識別子が一部を持ち続けてよい。それ以外の状態では旧い識別子は残らない。
      if (state !== "分割" && fs.existsSync(path.join(root, oldPath))) report.fail("moves", file, at, `旧いパス ${oldPath} がまだある（一部を残して分けたなら状態を分割にする）`);
      if (!MOVE_STATES.has(state)) report.fail("moves", file, at, `状態「${state}」は ${[...MOVE_STATES].join("・")} のどれかにする`);
      if (reason.trim() === "") report.fail("moves", file, at, "理由がない");
      if (state === "削除") continue;
      if (targets.length === 0) report.fail("moves", file, at, "新しいパスがない（削除なら状態を削除にする）");
      for (const target of targets) {
        if (!resolves(target, tableIndex)) report.fail("moves", file, at, `新しいパス ${target} がない（後の移動表を辿っても行き先がない）`);
      }
    }
  });
}

/** frontmatter の単純な `key: value` と、`>` `|` のブロック値を読む。 */
export function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;
  const fields = {};
  const lines = match[1].split(/\r?\n/);
  for (let index = 0; index < lines.length; index++) {
    const entry = lines[index].match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!entry) continue;
    let value = entry[2].trim();
    if (/^[>|][+-]?$/.test(value)) {
      const block = [];
      while (index + 1 < lines.length && (/^\s/.test(lines[index + 1]) || lines[index + 1] === "")) block.push(lines[++index].trim());
      value = block.join(value.startsWith(">") ? " " : "\n").trim();
    } else if (/^(["']).*\1$/.test(value)) {
      value = value.slice(1, -1);
    }
    fields[entry[1]] = value;
  }
  return fields;
}

function checkSkills(root, report) {
  for (const dir of childDirectories(root, "skills")) {
    const name = path.posix.basename(dir);
    const file = `${dir}/SKILL.md`;
    if (!fs.existsSync(path.join(root, file))) {
      report.fail("skills", file, 0, "SKILL.md がない");
      continue;
    }
    const text = fs.readFileSync(path.join(root, file), "utf8");
    const fields = parseFrontmatter(text);
    if (!fields) {
      report.fail("skills", file, 0, "YAML frontmatter がない");
      continue;
    }
    if (fields.name !== name) report.fail("skills", file, 0, `frontmatter の name（${fields.name ?? "なし"}）がディレクトリ名 ${name} と一致しない`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) report.fail("skills", file, 0, "name は 64 字以下の英小文字、数字、ハイフンにする");
    const description = fields.description ?? "";
    const length = [...description].length;
    if (length === 0) report.fail("skills", file, 0, "frontmatter に description がない");
    if (length > DESCRIPTION_MAX) report.fail("skills", file, 0, `description が ${length} 字ある（${DESCRIPTION_MAX} 字以内）`);
    if (/[<>]/.test(description)) report.fail("skills", file, 0, "description に < や > を含めない");
  }
}

/** 標準を検査し、Report を返す。`only` は検査の id の配列（省略時はすべて）。 */
export function verifyStandard(root, { only = CHECKS } = {}) {
  const report = new Report();
  const read = makeReader(root);
  const run = new Set(only);
  const norms = collectNorms(root, read);
  const means = collectMeans(root, read);
  const revisionRules = collectRevisionRules(root, read);
  const vocabulary = run.has("premises") || run.has("indexes") ? readVocabulary(root, read) : null;
  if (run.has("links")) checkLinks(root, read, report);
  if (run.has("norms")) checkNorms(norms, report);
  if (run.has("premises")) checkPremises(root, read, norms, means, vocabulary, report);
  if (run.has("means")) checkMeans(means, report);
  if (run.has("relations")) checkRelations(norms, means, revisionRules, report);
  if (run.has("ledgers")) checkLedgers(root, read, norms, report);
  if (run.has("indexes")) checkIndexes(root, read, { norms, means, vocabulary }, report);
  if (run.has("reach")) checkReach(root, read, report);
  if (run.has("adoptions")) checkAdoptions(root, read, report);
  if (run.has("processes")) checkProcesses(root, read, revisionRules, report);
  if (run.has("moves")) checkMoves(root, report);
  if (run.has("skills")) checkSkills(root, report);
  report.run = CHECKS.filter((check) => run.has(check));
  return report;
}

const CHECK_TITLES = {
  links: "相対リンクの先と、anchor の先の見出しが存在する",
  norms: "規範と作業の規律の欄（強さ、前提、判定。必須は守るもの、既定は引き換え）、見出し（H1 なし、H3 は誤りやすい点・依る事実・例）、依る事実の出典、識別子の一意性",
  premises: "前提の語彙の項（`性質: 値`）の性質と値が README の語彙にあり、語彙の性質がどれも使われる",
  means: "手段の節は実現すると判定を持ち、強さと守るものを持たない",
  relations: "実現する・詳細化する・対立するの先が規範か作業の規律で、詳細化は循環せず、対立は両側にある",
  ledgers: "norms の README の `## 群` が群を一度ずつ、process の README が作業の規律をすべて一覧に載せ、強さが一致する",
  indexes: "群の README の生成部分と norms/premises.md が index.mjs の生成と一致する",
  reach: "norms の各群へ、process の手順の段からリンクがある",
  adoptions: "採用ファイルの見出しと、現行の設定の確認日と版",
  processes: "process の見出しと順序の段、作業の規律の置き場（process/rules）、改訂の規律の欄",
  moves: "移動表の旧いパスが無く、新しいパスが（後の移動表を辿って）あり、状態と理由がある",
  skills: "Skill の frontmatter（name とディレクトリ名、description の長さ）",
};

const USAGE = `usage: verify.sh [--standard-root ROOT] [--only ${CHECKS.join(",")}]`;

function usageError(message) {
  process.stderr.write(`FAIL: ${message}\n${USAGE}\n`);
  process.exit(2);
}

function main(argv) {
  let rootArg = null;
  let only = CHECKS;
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--standard-root") {
      if (rootArg !== null || !argv[index + 1]) usageError("--standard-root には空でないパスを一度だけ指定する");
      rootArg = argv[++index];
    } else if (arg === "--only") {
      only = (argv[++index] ?? "").split(",").filter(Boolean);
      const unknown = only.filter((check) => !CHECKS.includes(check));
      if (only.length === 0 || unknown.length > 0) usageError(`--only の検査名が不正: ${unknown.join(",") || "（空）"}`);
    } else if (arg === "--help" || arg === "-h") {
      process.stdout.write(`${USAGE}\n`);
      process.exit(0);
    } else {
      usageError(`不明な引数: ${arg}`);
    }
  }
  const root = path.resolve(rootArg ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../../.."));
  if (!isDirectory(root)) usageError(`--standard-root が存在するディレクトリではない: ${rootArg}`);
  if (only.some((check) => check !== "skills")) {
    for (const entry of REQUIRED_ENTRIES) {
      if (!fs.existsSync(path.join(root, entry))) usageError(`標準の root に ${entry} がない: ${root}`);
    }
  }

  const report = verifyStandard(root, { only });
  for (const check of report.run) {
    const violations = report.results.get(check);
    if (violations.length === 0) {
      process.stdout.write(`PASS ${check}: ${CHECK_TITLES[check]}\n`);
    } else {
      process.stdout.write(`FAIL ${check}: ${CHECK_TITLES[check]}（${violations.length} 件）\n`);
      for (const violation of violations) process.stdout.write(`  ${violation}\n`);
    }
  }
  if (report.run.length > 1) process.stdout.write(`${report.failed ? "FAIL" : "PASS"}\n`);
  process.exit(report.failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
