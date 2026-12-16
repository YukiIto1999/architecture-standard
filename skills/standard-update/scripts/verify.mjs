#!/usr/bin/env node
// 標準本文の機械検査。入口は verify.sh、回帰テストは verify.test.mjs。本文の読み取りは standard-model.mjs、索引の生成は index.mjs と共有する。
// 主題・関心の規範と前提、技術の手段と採用、作業の規律、関係の向きと循環、台帳と生成した索引、現行リンクと移動表を検査する。
// 問いの重複候補は失敗にせず NOTE で示す。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REWRITE, planIndexes } from "./index.mjs";
import { coversPath, introducesPath } from "./moves.mjs";
import {
  ALLOW_LEGACY,
  CONCERNS_DIR,
  MEANS_DIR,
  NORM_AREAS,
  PRINCIPLES_DIR,
  PROCESS_DIR,
  STRENGTHS,
  TECHNOLOGY_README,
  TECHNOLOGY_TABLE_ERROR,
  blankLinkDestinations,
  childDirectories,
  collectMeans,
  collectNormDirectories,
  collectNorms,
  decodeAnchor,
  fieldText,
  firstFieldText,
  headingAnchors,
  isDirectory,
  makeReader,
  markdownFiles,
  markdownLinks,
  memberFiles,
  movePathExists,
  parsePremise,
  readMoveTables,
  readStrength,
  readTechnologies,
  readVocabulary,
  relativeLinks,
  resolveFrom,
  sectionFields,
  sectionLines,
  strengthLevels,
  tableCells,
  vocabularyItems,
} from "./standard-model.mjs";

export const CHECKS = ["links", "norms", "premises", "technologies", "means", "relations", "ledgers", "indexes", "adoptions", "processes", "moves", "skills"];

const CONTRIBUTING = "CONTRIBUTING.md";
const BODY_ROOT_FILES = ["README.md", CONTRIBUTING];
const VOCABULARY_DIRS = [...NORM_AREAS, MEANS_DIR, PROCESS_DIR];
const REQUIRED_ENTRIES = [...BODY_ROOT_FILES, ...VOCABULARY_DIRS];
const BODY_DIRS = [...VOCABULARY_DIRS, "skills", "docs"];
// 前提の語彙を照合し、性質の使用を数える範囲。語彙を定める root の README.md は数えない。
const VOCABULARY_SCOPE = [CONTRIBUTING, ...VOCABULARY_DIRS];
// 問いの規範が持てる欄と、必ず持つ欄。
const QUESTION_FIELDS = ["問い", "前提", "範囲の注", "強さ", "守るもの", "トレードオフ", "判定", "根拠", "対立する"];
const QUESTION_REQUIRED = ["問い", "前提", "強さ", "判定"];
const QUESTION_FORM = /(か。?|？)$/;
// 作業の規律（process と CONTRIBUTING の、強さを持つ節）が持てる欄と、必ず持つ欄。
const RULE_FIELDS = ["前提", "強さ", "守るもの", "トレードオフ", "判定", "根拠"];
const RULE_REQUIRED = ["前提", "強さ", "判定"];
const MEANS_FIELDS = ["実現する", "判定", "前提"];
// 技術の語を照合しない節（その下の深い見出しを含む）。
const TECHNOLOGY_EXEMPT_HEADINGS = ["例", "根拠となる事実"];
const ASCII = /[\x00-\x7f]/;
const WORD_CHAR = /[A-Za-z0-9_]/;
// 問いの重複候補にする、問いの文字 bigram の Jaccard 係数の下限。
const DUPLICATE_SIMILARITY = 0.4;
const ADOPTION_HEADINGS = ["用途", "採用", "判断基準", "撤回の契機"];
// process の性質のファイルが持つ H2。
const PRACTICE_HEADINGS = ["実践", "止める条件"];
// 規範が持てる H3。各一回まで、この順。
const NORM_SUBHEADINGS = ["誤りやすい点", "根拠となる事実", "例"];
const FACT_SOURCE = /（[^（）]+、\d{4}-\d{2}-\d{2} 確認）。?$/;
const RELATION_FIELDS = ["実現する", "詳細化する", "対立する", "根拠"];
const PURPOSES = ["正しさ", "安全とセキュリティ", "法令と個人情報", "契約"];
const PURPOSE_VALUE = new RegExp(`^(${PURPOSES.join("|")})(、(${PURPOSES.join("|")}))*。\\S`);
const MOVE_STATES = new Set(["移動", "統合", "分割", "削除"]);
const MOVES_HEADER = "旧パス\t新パス\t状態\t理由";
const CURRENT_SETTINGS = /現行の設定/;
const CURRENT_SETTINGS_DATED = /現行の設定（\d{4}-\d{2}-\d{2} 確認、[^）]+）/;
const DESCRIPTION_MAX = 100;

/** 検査ごとの違反（失敗）と、失敗にしない注記（notes）。 */
class Report {
  constructor() {
    this.results = new Map(CHECKS.map((check) => [check, []]));
    this.notes = [];
  }
  fail(check, file, line, message) {
    this.results.get(check).push(line ? `${file}:${line}: ${message}` : `${file}: ${message}`);
  }
  note(message) {
    this.notes.push(message);
  }
  get failed() {
    return [...this.results.values()].some((violations) => violations.length > 0);
  }
}

/**
 * 作業の規律: process/ と CONTRIBUTING.md の `- 強さ:` を持つ節。
 * 移行中に限り、CONTRIBUTING の `## 改訂の規律` の H3 で旧い型の自由文の前提を認める。
 */
function collectRules(root, read, allowLegacy) {
  const files = markdownFiles(root, PROCESS_DIR);
  if (fs.existsSync(path.join(root, CONTRIBUTING))) files.unshift(CONTRIBUTING);
  const rules = [];
  for (const file of files) {
    const doc = read(file);
    const revisionHeadings = allowLegacy && file === CONTRIBUTING ? h3sUnder(doc, "改訂の規律") : null;
    for (const heading of doc.headings) {
      const fields = sectionFields(doc, heading);
      if (!fields.has("強さ")) continue;
      const legacy = revisionHeadings?.includes(heading) && parsePremise(firstFieldText(fields, "前提")).error === "free";
      rules.push({ file, kind: legacy ? "legacy-revision" : "rule", doc, heading, fields });
    }
  }
  return rules;
}

/** 見出しの節の最後の行（次の同じか浅い見出しの前の行、無ければ文書の最後の行）。 */
function sectionEnd(doc, heading) {
  const next = doc.headings.find((candidate) => candidate.line > heading.line && candidate.level <= heading.level);
  return next ? next.line - 1 : doc.lines.length;
}

/** 見出しのアンカー（headingAnchors）を見出しごとに引く。ファイルごとに一度だけ計算する。 */
function anchorLookup(read) {
  const cache = new Map();
  return (file, heading) => {
    if (!cache.has(file)) cache.set(file, headingAnchors(read(file)));
    return cache.get(file)[read(file).headings.indexOf(heading)];
  };
}

function duplicateFields(fields, check, file, title, report) {
  for (const [name, occurrences] of fields) {
    if (occurrences.length > 1) report.fail(check, file, occurrences[1].line, `「${title}」に \`- ${name}:\` が複数ある`);
  }
}

/**
 * 相対リンクの先があることと、アンカーが先の Markdown の見出しにあること。
 * フォルダへのリンクのアンカーは README.md の見出しと照合し、.md 以外の先のアンカーは見ない。
 * 現在の本文のリンクは現在のパスを指す。移動表でリンク切れを救済せず、再使用された実在パスも拒否しない。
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
      const anchor = decodeAnchor(link.anchor);
      const exists = fs.existsSync(path.join(root, target));
      if (!exists || !anchorsOf(target).has(anchor)) {
        report.fail("links", file, link.line, `リンク先に見出しがない: ${link.target}#${link.anchor}${exists ? "" : `（${target} がない）`}`);
      }
    }
  }
}

/** 規範の H3 は誤りやすい点、根拠となる事実、例だけで、各一回まで、この順。根拠となる事実の各項は出典と確認日で終える。 */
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
    if (heading.text !== "根拠となる事実") continue;
    const items = [];
    for (const { text, line } of sectionLines(doc, heading)) {
      if (text.trim() === "") continue;
      if (text.startsWith("- ")) items.push({ line, parts: [text.slice(2).trim()] });
      else if (/^\s+\S/.test(text) && items.length > 0) items.at(-1).parts.push(text.trim());
      else report.fail("norms", file, line, "`### 根拠となる事実` の下は箇条（`- `）と字下げの続きだけにする");
    }
    for (const item of items) {
      if (!FACT_SOURCE.test(item.parts.join(" "))) report.fail("norms", file, item.line, "根拠となる事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える（出典に全角の括弧を含めない）");
    }
  }
}

/**
 * 問いの規範と作業の規律の強さの欄の形と、強さに応じた守るものとトレードオフ。強さの欄が無いことは呼び出し側が報告する。
 * 強さは `必須` か `既定` の一語か、値を空にして続く字下げの行をどれも `- <前提の式>: 必須` か `- <前提の式>: 既定` にする。
 * 強さに必須を含めば守るもの（目的の語）が要り、含まなければ持たない。既定を含めばトレードオフが要る。式の文法は premises が見る。
 */
function checkStrength(entry, check, report) {
  const { file, heading, fields } = entry;
  const title = heading.text;
  const field = fields.get("強さ")?.[0];
  if (!field) return;
  const strength = readStrength(field);
  if (strength.value !== null && !STRENGTHS.includes(strength.value)) {
    report.fail(check, file, field.line, "強さは `必須` か `既定` の一語にするか、値を空にして前提ごとの行（`  - <前提の式>: 必須` か `  - <前提の式>: 既定`）を続ける");
  }
  if (strength.value === null && strength.rows.length === 0) report.fail(check, file, field.line, `「${title}」の強さが空で、前提ごとの行（\`  - <前提の式>: 必須\` か \`  - <前提の式>: 既定\`）がない`);
  for (const row of strength.rows) {
    if (row.expression === null || !STRENGTHS.includes(row.value)) report.fail(check, file, row.line, "強さの行は `  - <前提の式>: 必須` か `  - <前提の式>: 既定` にする");
  }
  const levels = strengthLevels(strength);
  const purpose = fields.get("守るもの")?.[0];
  if (levels.has("必須")) {
    if (!purpose) report.fail(check, file, heading.line, `強さに必須を含む「${title}」に \`- 守るもの:\` がない（破れたときに目的のどれがどう壊れるかを書く）`);
    else if (!PURPOSE_VALUE.test(purpose.value)) report.fail(check, file, purpose.line, `守るものは「${PURPOSES.join("」「")}」の一つ以上を「、」で並べ、「。」の後に壊れ方を書く`);
  } else if (purpose) {
    report.fail(check, file, purpose.line, `強さに必須を含まない「${title}」は \`- 守るもの:\` を持たない（守るものに効くなら必須にする）`);
  }
  if (levels.has("既定") && !fields.has("トレードオフ")) report.fail(check, file, heading.line, `強さに既定を含む「${title}」に \`- トレードオフ:\` がない`);
}

/** 欄のうち allowed に無いものを、節の種類（noun）と使える欄の一覧を添えて報告する。 */
function disallowedFields(entry, allowed, check, noun, report) {
  for (const [name, occurrences] of entry.fields) {
    if (!allowed.includes(name)) {
      report.fail(check, entry.file, occurrences[0].line, `${noun}「${entry.heading.text}」は \`- ${name}:\` を持たない（使える欄は ${allowed.join("、")}）`);
    }
  }
}

/**
 * 問いの規範は問い・前提・強さ・判定を持ち、問いは問いの形で終える。強さの要約が必須なら対立するを持たない。
 * 強さの形と守るもの・トレードオフは checkStrength が見る。
 */
function checkQuestionNorm(norm, report) {
  const { fields, heading, file } = norm;
  const title = heading.text;
  disallowedFields(norm, QUESTION_FIELDS, "norms", "問いの規範", report);
  for (const name of QUESTION_REQUIRED) {
    if (!fields.has(name)) report.fail("norms", file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
  }
  const question = fields.get("問い")?.[0];
  if (question && !QUESTION_FORM.test(fieldText(question))) report.fail("norms", file, question.line, `問い「${fieldText(question)}」は「か」か「？」で終える（答えではなく問いを書く）`);
  checkStrength(norm, "norms", report);
  if (norm.strength === "必須" && fields.has("対立する")) report.fail("norms", file, fields.get("対立する")[0].line, "必須の規範は `- 対立する:` を持たない（必須は既定に勝つ）");
}

/** 主題・関心の README の H1、対象と前提の欄。前提の値と式は premises が見る。 */
function checkNormDirectories(directories, report) {
  for (const groups of directories.values()) {
    for (const group of groups) {
      const { area, file, slug, doc, fields } = group;
      if (!doc) {
        report.fail("norms", file, 0, "README.md がない");
        continue;
      }
      const h1s = doc.headings.filter((heading) => heading.level === 1);
      if (h1s.length !== 1 || h1s[0].text !== slug) report.fail("norms", file, h1s[0]?.line, `H1 は \`# ${slug}\` 一つにする`);
      duplicateFields(fields, "norms", file, slug, report);
      if (!firstFieldText(fields, "対象")) report.fail("norms", file, fields.get("対象")?.[0].line, "最初の H2 より前に空でない `- 対象:` が必要");
      const premise = fields.get("前提")?.[0];
      if (area === CONCERNS_DIR && !premise) report.fail("norms", file, 0, "最初の H2 より前に `- 前提:` が必要");
      if (area === PRINCIPLES_DIR && premise) report.fail("norms", file, premise.line, "主題の README は `- 前提:` を持たない");
      const h2 = doc.headings.find((heading) => heading.level === 2);
      if (h2) {
        doc.body.slice(h2.line).forEach((text, index) => {
          const match = text.match(/^- (対象|前提):/);
          if (match) report.fail("norms", file, h2.line + index + 1, `\`- ${match[1]}:\` は最初の H2 より前に置く`);
        });
      }
    }
  }
}

/** 規範の欄と見出し、両層における規範 slug の一意性。 */
function checkNorms(norms, directories, allowLegacy, report) {
  checkNormDirectories(directories, report);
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
    if (norm.kind === "question") {
      checkQuestionNorm(norm, report);
      continue;
    }
    if (!allowLegacy) {
      report.fail("norms", norm.file, heading.line, "旧い型の規範は置かない（`- 問い:` が必要）");
      for (const name of ["詳細化する", "実現する"]) {
        if (fields.has(name)) report.fail("norms", norm.file, fields.get(name)[0].line, `規範は \`- ${name}:\` を持たない`);
      }
      continue;
    }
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
      if (!fields.has("トレードオフ")) report.fail("norms", norm.file, heading.line, `既定の「${title}」に \`- トレードオフ:\` がない`);
    }
  }
}

/** 手段の節は実現すると判定が必須、前提は任意。 */
function checkMeans(means, report) {
  for (const entry of means) {
    const { file, heading, fields } = entry;
    const title = heading.text;
    duplicateFields(fields, "means", file, title, report);
    disallowedFields(entry, MEANS_FIELDS, "means", "手段の節", report);
    for (const name of ["実現する", "判定"]) {
      if (!fields.has(name)) report.fail("means", file, heading.line, `手段の節「${title}」に \`- ${name}:\` がない`);
    }
  }
}

/**
 * 前提の語彙で書いた項（逆引用符の `性質: 値1 / 値2`）を README.md の語彙と照合する。
 * 規範・手段・作業の規律の前提の欄と、問いの規範と作業の規律の強さの行の式では性質と値の両方を、それ以外の本文（CONTRIBUTING.md を含む）では語彙にある性質の値を見る。
 * 問いの規範、作業の規律、関心の README の前提は式か `常に`。関心の前提と同じ性質を使う規範の式は許される値と重なる。
 * 強さの行は前提の式だけにする。語彙の性質はどこかで一度は使う。
 */
function checkPremises(root, read, norms, directories, means, rules, vocabulary, report) {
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
  const checkItems = (file, line, text) => {
    for (const item of vocabularyItems(text)) {
      if (vocabulary.has(item.property)) checkValues(file, line, item);
      else report.fail("premises", file, line, `前提の \`${item.raw}\` の性質「${item.property}」が前提の語彙にない（語彙の性質で書くか、逆引用符を外して文で書く）`);
    }
  };
  const checkExpression = (file, line, text, allowAlways) => {
    const premise = parsePremise(text);
    if (premise.always && !allowAlways) report.fail("premises", file, line, "強さの行の前提に `常に` は使えない（どの場合にも当てはまるなら強さを一語で書く）");
    else if (premise.error === "mixed") report.fail("premises", file, line, `前提「${text}」は「、」と「か」を混ぜない（一つの式は全部か、どれかのどちらか）`);
    else if (premise.error === "free") {
      report.fail("premises", file, line, `前提「${text}」に語彙の項でない文字がある（語彙の項 \`性質: 値\` を「、」か「か」でつなぐ${allowAlways ? "か、`常に` だけにする" : ""}）`);
    }
  };
  const premiseLines = new Set();
  const concerns = directories.get(CONCERNS_DIR);
  for (const entry of [...norms.values(), ...means, ...rules, ...concerns]) {
    const strict = entry.kind === "question" || entry.kind === "rule" || entry.area === CONCERNS_DIR;
    for (const field of entry.fields.get("前提") ?? []) {
      field.lines.forEach((_, offset) => premiseLines.add(`${entry.file}:${field.line + offset}`));
      if (strict) checkExpression(entry.file, field.line, fieldText(field), true);
      checkItems(entry.file, field.line, fieldText(field));
    }
    if (!strict) continue;
    for (const field of entry.fields.get("強さ") ?? []) {
      for (const row of readStrength(field).rows) {
        if (row.expression === null) continue;
        premiseLines.add(`${entry.file}:${row.line}`);
        checkExpression(entry.file, row.line, row.expression, false);
        checkItems(entry.file, row.line, row.expression);
      }
    }
  }
  for (const group of concerns) {
    const allowed = premiseValues(firstFieldText(group.fields, "前提"));
    if (allowed.size === 0) continue;
    for (const norm of group.norms) {
      const field = norm.fields.get("前提")?.[0];
      if (!field) continue;
      for (const [property, values] of premiseValues(fieldText(field))) {
        const withinGroup = allowed.get(property);
        if (withinGroup && !values.some((value) => withinGroup.includes(value))) {
          report.fail("premises", norm.file, field.line, `性質「${property}」の値（${values.join(" / ")}）が ${group.file} の前提（${withinGroup.join(" / ")}）と矛盾する`);
        }
      }
    }
  }
  const files = [...(fs.existsSync(path.join(root, CONTRIBUTING)) ? [CONTRIBUTING] : []), ...VOCABULARY_DIRS.flatMap((dir) => markdownFiles(root, dir))];
  for (const file of files) {
    read(file).body.forEach((text, index) => {
      if (premiseLines.has(`${file}:${index + 1}`)) return;
      for (const item of vocabularyItems(text)) {
        if (vocabulary.has(item.property)) checkValues(file, index + 1, item);
      }
    });
  }
  for (const property of vocabulary.keys()) {
    if (!used.has(property)) {
      report.fail("premises", "README.md", 0, `前提の語彙の性質「${property}」を ${VOCABULARY_SCOPE.join("、")} のどこも \`${property}: <値>\` で使っていない（使わないなら語彙から外し、効くなら規範の前提で使う）`);
    }
  }
}

/** 前提の式に現れる値を性質ごとに集める。自由文や `常に` は照合の対象にしない。 */
function premiseValues(text) {
  const values = new Map();
  for (const item of parsePremise(text).items ?? []) {
    values.set(item.property, [...(values.get(item.property) ?? []), ...item.values]);
  }
  return values;
}

/** text に語 word があるか。ASCII を含む語は前後が `[A-Za-z0-9_]` でないときだけ一致し（大文字小文字を区別）、ASCII を含まない語は部分一致。 */
function containsWord(text, word) {
  if (!ASCII.test(word)) return text.includes(word);
  for (let at = text.indexOf(word); at >= 0; at = text.indexOf(word, at + 1)) {
    if (!WORD_CHAR.test(text[at - 1] ?? "") && !WORD_CHAR.test(text[at + word.length] ?? "")) return true;
  }
  return false;
}

/**
 * 技術の語を照合する行の文字。code fence の中はそのまま、外はリンクの先と、前提の語彙の項として読める code span（性質が語彙にあるもの）を空白に替える。
 */
function technologyText(doc, index, vocabulary) {
  const raw = doc.lines[index];
  if (doc.body[index] !== raw) return raw;
  let text = blankLinkDestinations(raw);
  for (const item of vocabularyItems(raw)) {
    if (vocabulary?.has(item.property)) text = `${text.slice(0, item.start)}${" ".repeat(item.end - item.start)}${text.slice(item.end)}`;
  }
  return text;
}

/**
 * 技術の表の置き場を照合し、means/ 直下の README 以外の全項目が表に一度ずつ出ることを確かめる。
 */
function checkTechnologyPlaces(root, technologies, report) {
  const listed = new Map();
  const names = new Set();
  for (const { name, place, line, columns } of technologies) {
    if (columns !== 3 || !name) report.fail("technologies", TECHNOLOGY_README, line, "技術の表は技術名、置き場、語の三列にする（語だけは空でもよい）");
    if (names.has(name)) report.fail("technologies", TECHNOLOGY_README, line, `技術「${name}」が複数行にある`);
    names.add(name);
    if (place === null) {
      report.fail("technologies", TECHNOLOGY_README, line, "置き場は means/ の下の項目へのリンクにする（例: `[rust/](./rust/README.md)`、`[git.md](./git.md)`）");
      continue;
    }
    if (!place || place === "README.md" || place.includes("\\") || place.split("/").some((part) => !part || part === "." || part === "..") || !fs.existsSync(path.join(root, MEANS_DIR, place))) {
      report.fail("technologies", TECHNOLOGY_README, line, `置き場「${place}」は means/ の下にある実在のファイルかディレクトリにする`);
      continue;
    }
    if (listed.has(place)) report.fail("technologies", TECHNOLOGY_README, line, `置き場「${place}」は技術の表に一度だけ載せる（${listed.get(place)} 行目にもある）`);
    else listed.set(place, line);
  }
  for (const entry of fs.readdirSync(path.join(root, MEANS_DIR))) {
    if (entry !== "README.md" && !listed.has(entry)) report.fail("technologies", TECHNOLOGY_README, 0, `means/${entry} が技術の表に載っていない`);
  }
}

/** 問いの規範と作業の規律の節を、技術の表の語と照合する。`例` と `根拠となる事実` は節ごと除く。 */
function checkTechnologies(root, norms, rules, technologies, vocabulary, report) {
  if (!technologies) {
    report.fail("technologies", TECHNOLOGY_README, 0, TECHNOLOGY_TABLE_ERROR);
    return;
  }
  checkTechnologyPlaces(root, technologies, report);
  // ファイルごとの { doc, lines（照合する 1 始まりの行番号） }。
  const targets = new Map();
  const addRange = (file, doc, first, last) => {
    if (!targets.has(file)) {
      const exempt = new Set();
      for (const heading of doc.headings.filter((candidate) => TECHNOLOGY_EXEMPT_HEADINGS.includes(candidate.text))) {
        for (let line = heading.line; line <= sectionEnd(doc, heading); line++) exempt.add(line);
      }
      targets.set(file, { doc, exempt, lines: new Set() });
    }
    const target = targets.get(file);
    for (let line = first; line <= last; line++) if (!target.exempt.has(line)) target.lines.add(line);
  };
  for (const norm of norms.values()) if (norm.kind === "question") addRange(norm.file, norm.doc, 1, norm.doc.lines.length);
  for (const rule of rules) if (rule.kind === "rule") addRange(rule.file, rule.doc, rule.heading.line, sectionEnd(rule.doc, rule.heading));
  for (const [file, { doc, lines }] of targets) {
    for (const line of [...lines].sort((a, b) => a - b)) {
      const text = technologyText(doc, line - 1, vocabulary);
      for (const { name, words } of technologies) {
        for (const word of words) {
          if (containsWord(text, word)) report.fail("technologies", file, line, `技術「${name}」の語「${word}」がある（技術に依る記述は means/ の手段に置く）`);
        }
      }
    }
  }
}

/** 関係の欄のリンクの先を規範に解決する。先が規範でなければ違反を報告し、解決したパスの配列を返す。 */
function relationTargets(field, file, norms, report) {
  if (field.links.length === 0) {
    report.fail("relations", file, field.line, `\`- ${field.name}:\` に規範へのリンクがない`);
    return [];
  }
  const targets = [];
  for (const link of field.links) {
    const resolved = resolveFrom(file, link.target);
    if (!norms.has(resolved)) report.fail("relations", file, link.line, `\`- ${field.name}:\` の先 ${link.target} が principles/ または concerns/ の規範ではない`);
    else targets.push(resolved);
  }
  return targets;
}

/**
 * means/ の手段の `- 実現する:` が指してよい節のアンカー付きパス（`file#anchor`）: process/README.md の `## 契約` の H3 と、作業の規律の節。
 */
function realizableSections(root, read, rules, allowLegacy) {
  const anchorOf = anchorLookup(read);
  const sections = new Set();
  const readme = `${PROCESS_DIR}/README.md`;
  if (allowLegacy && fs.existsSync(path.join(root, readme))) {
    for (const heading of h3sUnder(read(readme), "契約") ?? []) sections.add(`${readme}#${anchorOf(readme, heading)}`);
  }
  for (const rule of rules) sections.add(`${rule.file}#${anchorOf(rule.file, rule.heading)}`);
  return sections;
}

/** means/ の手段の `- 実現する:` の先が、規範か、契約の H3 か作業の規律の節へのアンカー付きリンクであること。 */
function checkMeansRealizes(entry, field, norms, sections, allowLegacy, report) {
  if (field.links.length === 0) {
    report.fail("relations", entry.file, field.line, "`- 実現する:` に規範か節へのリンクがない");
    return;
  }
  for (const link of field.links) {
    const resolved = resolveFrom(entry.file, link.target);
    if (norms.has(resolved)) continue;
    const anchor = decodeAnchor(link.anchor);
    if (anchor && sections.has(`${resolved}#${anchor}`)) continue;
    report.fail(
      "relations",
      entry.file,
      link.line,
      `\`- 実現する:\` の先 ${link.target}${link.anchor ? `#${link.anchor}` : ""} が規範でも、${allowLegacy ? `${PROCESS_DIR}/README.md の \`## 契約\` の H3 か` : ""}作業の規律の節へのアンカー付きリンクでもない`,
    );
  }
}

/**
 * 関係の欄の先。規範の実現する・詳細化する・対立する・根拠の先は規範で自分自身を指さず、詳細化すると根拠を合わせた辺は循環せず、
 * 対立は両側にあり先が必須（問いの規範は強さの要約が必須）でない。手段と作業の規律の関係の欄の先も規範で、
 * 原則の規範は関心の規範を根拠にしない。手段の実現するの先は作業の規律（移行中は旧い契約も）の節へのアンカー付きリンクでもよい。
 */
function checkRelations(root, read, norms, means, rules, allowLegacy, report) {
  const edges = new Map();
  const conflicts = new Map();
  for (const norm of norms.values()) {
    for (const name of RELATION_FIELDS) {
      for (const field of norm.fields.get(name) ?? []) {
        const targets = relationTargets(field, norm.file, norms, report);
        if (targets.includes(norm.file)) report.fail("relations", norm.file, field.line, `\`- ${name}:\` が自分自身を指す`);
        if (name === "詳細化する" || name === "根拠") edges.set(norm.file, [...(edges.get(norm.file) ?? []), ...targets]);
        if (name === "根拠" && norm.group.area === PRINCIPLES_DIR) {
          for (const target of targets) {
            if (norms.get(target).group.area === CONCERNS_DIR) report.fail("relations", norm.file, field.line, `principles の規範は concerns の規範 ${target} を根拠にしない`);
          }
        }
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
      report.fail("relations", file, 0, `\`- 詳細化する:\` と \`- 根拠:\` が循環する: ${[...trail.slice(trail.indexOf(file)), file].join(" → ")}`);
      return;
    }
    state.set(file, "open");
    for (const target of edges.get(file) ?? []) visit(target, [...trail, file]);
    state.set(file, "done");
  };
  for (const file of edges.keys()) visit(file, []);
  const sections = means.length > 0 ? realizableSections(root, read, rules, allowLegacy) : null;
  for (const entry of means) {
    for (const field of entry.fields.get("実現する") ?? []) checkMeansRealizes(entry, field, norms, sections, allowLegacy, report);
  }
  for (const rule of rules) {
    for (const field of rule.fields.get("根拠") ?? []) relationTargets(field, rule.file, norms, report);
  }
}

function linkedPaths(readme, read) {
  return relativeLinks(read(readme).body).map((link) => ({ ...link, resolved: resolveFrom(readme, link.target) }));
}

/**
 * `readme` の見出し `## <section>` の節で、一覧の行（箇条か表の行）が members のそれぞれを一度ずつリンクすることを検査する。
 * members の要素は { name, paths } で、paths のどれかへのリンクをその要素へのリンクと数える。説明の文からのリンクは数えない。
 */
function checkListedOnce(root, read, readme, section, members, noun, report) {
  if (!fs.existsSync(path.join(root, readme))) {
    report.fail("ledgers", readme, 0, "README.md がない");
    return;
  }
  const doc = read(readme);
  const index = doc.headings.findIndex((heading) => heading.level === 2 && heading.text === section);
  if (index < 0) {
    report.fail("ledgers", readme, 0, `見出し \`## ${section}\` がない（${noun}の一覧はその節に置く）`);
    return;
  }
  const start = doc.headings[index].line;
  const next = doc.headings.slice(index + 1).find((heading) => heading.level <= 2);
  const listed = linkedPaths(readme, read).filter(
    (link) => link.line > start && (!next || link.line < next.line) && /^\s*(?:[-*+] |\|)/.test(doc.body[link.line - 1]),
  );
  for (const member of members) {
    const rows = [...new Set(listed.filter((link) => member.paths.includes(link.resolved)).map((link) => link.line))];
    if (rows.length === 0) report.fail("ledgers", readme, 0, `${noun} ${member.name} へのリンクを \`## ${section}\` の一覧（箇条か表の行）に載せていない`);
    else if (rows.length > 1) report.fail("ledgers", readme, rows[1], `${noun} ${member.name} を \`## ${section}\` の一覧の ${rows.length} 行に載せている（一度だけ載せる）`);
  }
}

/** process/README.md の一覧が性質のファイルを一度ずつ載せる。層の一覧は indexes が照合する。 */
function checkLedgers(root, read, report) {
  const practices = memberFiles(root, PROCESS_DIR).map((file) => ({ name: path.posix.basename(file), paths: [file] }));
  checkListedOnce(root, read, `${PROCESS_DIR}/README.md`, "変更の性質", practices, "性質のファイル", report);
}

/** 主題・関心、両層、means の README の marker の間が index.mjs の生成と一致する。 */
function checkIndexes(root, read, model, report) {
  for (const entry of planIndexes(root, read, model)) {
    if (entry.error) report.fail("indexes", entry.file, entry.line, entry.error);
    else if (entry.current === null) report.fail("indexes", entry.file, 0, `生成した索引がない（${REWRITE} で作る）`);
    else if (entry.next !== entry.current) report.fail("indexes", entry.file, entry.line, `生成部分が規範と合わない（${REWRITE} で書き直す）`);
  }
}

function hasHeading(doc, level, text) {
  return doc.headings.some((heading) => heading.level === level && heading.text === text);
}

/** 見出し `## <text>` の節の中の H3。節が無ければ null。 */
function h3sUnder(doc, text) {
  const index = doc.headings.findIndex((heading) => heading.level === 2 && heading.text === text);
  if (index < 0) return null;
  const end = doc.headings.findIndex((heading, at) => at > index && heading.level <= 2);
  return doc.headings.slice(index + 1, end < 0 ? undefined : end).filter((heading) => heading.level === 3);
}

/** `## 採用` の表と、自身に `## 用途` がある採用ファイルを両方向に照合する。表の前提からの参照は採用先ではない。 */
function checkAdoptions(root, read, report) {
  const files = markdownFiles(root, MEANS_DIR);
  const listed = new Map();
  for (const readme of files.filter((file) => path.posix.basename(file) === "README.md")) {
    const doc = read(readme);
    const heading = doc.headings.find(({ level, text }) => level === 2 && text === "採用");
    if (!heading) continue;
    const end = sectionEnd(doc, heading);
    for (let index = heading.line; index + 1 < end; index++) {
      if (!/^\s*\|/.test(doc.body[index]) || !/^\s*\|/.test(doc.body[index + 1])) continue;
      const headers = tableCells(doc.body[index]);
      const cell = headers.indexOf("採用");
      if (cell < 0) continue;
      const separator = tableCells(doc.body[index + 1]);
      if (separator.length !== headers.length || !separator.every((text) => /^:?-+:?$/.test(text))) continue;
      for (index += 2; index < end && /^\s*\|/.test(doc.body[index]); index++) {
        for (const link of relativeLinks([tableCells(doc.body[index])[cell] ?? ""], index + 1)) {
          const file = resolveFrom(readme, link.target);
          if (!file.startsWith(`${MEANS_DIR}/`) || !file.endsWith(".md")) continue;
          if (!fs.existsSync(path.join(root, file)) || isDirectory(path.join(root, file))) report.fail("adoptions", readme, link.line, `採用ファイル ${file} がない`);
          else {
            if (!listed.has(file)) listed.set(file, new Set());
            listed.get(file).add(readme);
          }
        }
      }
    }
  }
  const adoptions = new Set(listed.keys());
  for (const file of files) {
    if (path.posix.basename(file) !== "README.md" && hasHeading(read(file), 2, "用途")) adoptions.add(file);
  }
  for (const file of adoptions) {
    const doc = read(file);
    const readme = `${path.posix.dirname(file)}/README.md`;
    if (hasHeading(doc, 2, "用途") && !listed.get(file)?.has(readme)) {
      report.fail("adoptions", file, 0, `${readme} の \`## 採用\` の表に載っていない`);
    }
    const missing = ADOPTION_HEADINGS.filter((text) => !hasHeading(doc, 2, text));
    if (missing.length > 0) report.fail("adoptions", file, 0, `見出し ${missing.map((text) => `\`## ${text}\``).join(" ")} がない`);
    doc.body.forEach((text, index) => {
      if (CURRENT_SETTINGS.test(text) && !CURRENT_SETTINGS_DATED.test(text)) {
        report.fail("adoptions", file, index + 1, "「現行の設定」に確かめた日付とバージョンを書く（例: 現行の設定（2026-12-02 確認、tokio 1.54.1）:）");
      }
    });
  }
}

/**
 * 作業の規律の欄と、移行中の旧い契約・実践・改訂の規律の型を見る。
 */
function checkProcesses(root, read, rules, allowLegacy, report) {
  const readme = `${PROCESS_DIR}/README.md`;
  if (fs.existsSync(path.join(root, readme))) {
    const doc = read(readme);
    const contracts = h3sUnder(doc, "契約");
    if (!rules.some((rule) => rule.file === readme)) {
      if (!allowLegacy) report.fail("processes", readme, 0, "作業の規律の節がない（旧い契約の型は使わない）");
      else if (contracts === null) report.fail("processes", readme, 0, "見出し `## 契約` がない（どの作業でも成り立たせる契約はその節に置く）");
    }
    if (allowLegacy && contracts?.length === 0) report.fail("processes", readme, 0, "`## 契約` に契約の見出し（`### <契約>`）がない");
    for (const heading of contracts ?? []) {
      const fields = sectionFields(doc, heading);
      if (fields.has("強さ")) continue;
      if (!allowLegacy) report.fail("processes", readme, heading.line, `契約「${heading.text}」が旧い型を使っている（作業の規律の欄を書く）`);
      else if (!fields.has("判定")) report.fail("processes", readme, heading.line, `契約「${heading.text}」に \`- 判定:\` の欄がない（破れた状態を観測できる形で書く）`);
    }
  }
  const ruleFiles = new Set(rules.map((rule) => rule.file));
  for (const file of memberFiles(root, PROCESS_DIR)) {
    if (ruleFiles.has(file)) continue;
    if (!allowLegacy) {
      report.fail("processes", file, 0, "作業の規律の節がない（旧い実践の型は使わない）");
      continue;
    }
    const doc = read(file);
    const missing = PRACTICE_HEADINGS.filter((text) => !hasHeading(doc, 2, text));
    if (missing.length > 0) report.fail("processes", file, 0, `見出し ${missing.map((text) => `\`## ${text}\``).join(" ")} がない（作業の規律の節を持たない性質のファイルは実践を置く）`);
    if (h3sUnder(doc, "実践")?.length === 0) report.fail("processes", file, 0, "`## 実践` に実践の見出し（`### <実践>`）がない");
  }
  for (const rule of rules) {
    const { file, heading, fields } = rule;
    const title = heading.text;
    duplicateFields(fields, "processes", file, title, report);
    for (const name of RULE_REQUIRED) {
      if (!fields.has(name)) report.fail("processes", file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
    }
    disallowedFields(rule, RULE_FIELDS, "processes", "作業の規律", report);
    if (rule.kind === "legacy-revision" && fields.get("強さ")[0].value !== "既定") {
      report.fail("processes", file, fields.get("強さ")[0].line, `旧い型の改訂の規律「${title}」の強さは既定にする`);
    }
    checkStrength(rule, "processes", report);
  }
}

/** 問いの文字 bigram の集合。逆引用符、空白、`。`、`、`、`？` と末尾の `か` を除いてから作る。 */
function questionBigrams(question) {
  const text = question.replace(/[`\s。、？]/g, "").replace(/か$/, "");
  const bigrams = new Set();
  for (let index = 0; index + 1 < text.length; index++) bigrams.add(text.slice(index, index + 2));
  return bigrams;
}

/** 前提を論理和標準形（項の論理積の配列）にする。`常に` は空の論理積一つ、読めない前提は null。 */
function premiseClauses(text) {
  const premise = parsePremise(text);
  if (premise.always) return [[]];
  if (premise.error) return null;
  return premise.operator === "か" ? premise.items.map((item) => [item]) : [premise.items];
}

/** 二つの項の論理積が同時に成り立ちうるか。同じ性質の項の値の集合が交わらない組が一つでもあれば成り立たない。 */
function clausesMeet(left, right) {
  const values = new Map();
  for (const item of [...left, ...right]) {
    const current = values.get(item.property);
    const next = current ? item.values.filter((value) => current.includes(value)) : item.values;
    if (next.length === 0) return false;
    values.set(item.property, next);
  }
  return true;
}

/**
 * 問いの重複候補。同じディレクトリの問いの規範の対で、前提が重なり、問いの bigram の Jaccard 係数が DUPLICATE_SIMILARITY 以上のもの。
 * 前提が読めない規範は比べない（前提の違反は premises が報告する）。返り値は NOTE の文言の配列（ファイルのパス順の対）。
 */
function duplicateQuestions(norms) {
  const questions = [...norms.values()]
    .filter((norm) => norm.kind === "question")
    .map((norm) => ({
      file: norm.file,
      group: norm.group,
      bigrams: questionBigrams(firstFieldText(norm.fields, "問い")),
      clauses: premiseClauses(firstFieldText(norm.fields, "前提")),
    }))
    .filter((entry) => entry.clauses !== null)
    .sort((a, b) => (a.file < b.file ? -1 : a.file > b.file ? 1 : 0));
  const notes = [];
  for (let first = 0; first < questions.length; first++) {
    for (let second = first + 1; second < questions.length; second++) {
      const a = questions[first];
      const b = questions[second];
      if (a.group !== b.group) continue;
      if (!a.clauses.some((left) => b.clauses.some((right) => clausesMeet(left, right)))) continue;
      const shared = [...a.bigrams].filter((bigram) => b.bigrams.has(bigram)).length;
      const union = a.bigrams.size + b.bigrams.size - shared;
      const similarity = union === 0 ? 0 : shared / union;
      if (similarity >= DUPLICATE_SIMILARITY) notes.push(`問いの重複候補: ${a.file} と ${b.file}（${a.group.dir}、類似度 ${similarity.toFixed(2)}）`);
    }
  }
  return notes;
}

function checkMoves(root, read, report) {
  const tables = readMoveTables(root);
  // パスは `file` か `file#anchor`。アンカーは先のファイルの見出しのアンカーと照合する。
  // 同じ綴りの現在のパスより、行の時点より後に記録された移動先を先に見る。
  const exists = (target) => movePathExists(root, read, target);
  const resolves = (target, tableIndex) => {
    for (let later = tableIndex + 1; later < tables.length; later++) {
      const rows = tables[later].rows;
      const row = rows.find((candidate) => candidate.oldPath === target) ?? rows.find((candidate) => coversPath(candidate.oldPath, target));
      if (!row) continue;
      if (row.state === "削除") return true;
      return row.targets.length > 0 && row.targets.every((next) => resolves(next, later));
    }
    return exists(target);
  };
  // 古い識別子を廃した後、別の行の行き先として明示的に使い直していれば今は存在してよい。
  const reintroduced = (target, tableIndex) => {
    for (let later = tables.length - 1; later > tableIndex; later--) {
      const rows = tables[later].rows;
      if (rows.some((row) => introducesPath(row, target))) return true;
      if (rows.some((row) => coversPath(row.oldPath, target) && row.state !== "分割")) return false;
    }
    return false;
  };
  tables.forEach(({ file, header, rows }, tableIndex) => {
    if (header !== MOVES_HEADER) report.fail("moves", file, 1, `見出しの行は「${MOVES_HEADER.replaceAll("\t", " ⇥ ")}」にする`);
    for (const { at, columns, oldPath, targets, state, reason } of rows) {
      if (columns !== 4 || !oldPath.trim()) report.fail("moves", file, at, "移動表の行は旧パス、新パス、状態、理由の四列にする");
      if (state !== "分割" && exists(oldPath) && !reintroduced(oldPath, tableIndex)) report.fail("moves", file, at, `古いパス ${oldPath} がまだある（一部を残して分けたなら状態を分割にする）`);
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

/** 選んだ検査の結果を返す。allowLegacy を省略すると移行用の ALLOW_LEGACY に従う。 */
export function verifyStandard(root, { only = CHECKS, allowLegacy = ALLOW_LEGACY } = {}) {
  const report = new Report();
  const read = makeReader(root);
  const run = new Set(only);
  const need = (...checks) => checks.some((check) => run.has(check));
  const directories = need("norms", "premises", "technologies", "relations", "indexes") ? collectNormDirectories(root, read) : null;
  const norms = directories ? collectNorms(root, read, directories) : null;
  const means = need("means", "premises", "relations", "indexes") ? collectMeans(root, read) : null;
  const rules = need("premises", "technologies", "relations", "processes") ? collectRules(root, read, allowLegacy) : null;
  const vocabulary = need("premises", "technologies") ? readVocabulary(root, read) : null;
  const technologies = need("technologies", "indexes") ? readTechnologies(root, read) : null;
  if (run.has("links")) checkLinks(root, read, report);
  if (run.has("norms")) checkNorms(norms, directories, allowLegacy, report);
  if (run.has("premises")) checkPremises(root, read, norms, directories, means, rules, vocabulary, report);
  if (run.has("technologies")) checkTechnologies(root, norms, rules, technologies, vocabulary, report);
  if (run.has("means")) checkMeans(means, report);
  if (run.has("relations")) checkRelations(root, read, norms, means, rules, allowLegacy, report);
  if (run.has("ledgers")) checkLedgers(root, read, report);
  if (run.has("indexes")) checkIndexes(root, read, { norms, means, directories, technologies, allowLegacy }, report);
  if (run.has("adoptions")) checkAdoptions(root, read, report);
  if (run.has("processes")) checkProcesses(root, read, rules, allowLegacy, report);
  if (run.has("moves")) checkMoves(root, read, report);
  if (run.has("skills")) checkSkills(root, report);
  if (run.has("norms")) for (const note of duplicateQuestions(norms)) report.note(note);
  report.run = CHECKS.filter((check) => run.has(check));
  return report;
}

const CHECK_TITLES = {
  links: "相対リンクの先と、アンカーが指す見出しが存在する",
  norms: "主題・関心の README の題・対象・前提の欄、規範の見出し・欄・識別子・出典",
  premises: "前提の式と語彙、語彙の性質の使用、関心の前提と規範の前提の矛盾",
  technologies: "技術の表の置き場と網羅、問いの規範と作業の規律で使わない技術の語（例・根拠となる事実、リンク先、前提の語彙の項を除く）",
  means: "手段の節は実現する・判定を持ち、任意で前提を持つ",
  relations: "実現する・根拠・対立する（移行中は詳細化するも）の先、根拠の向きと循環、対立の両側と強さ",
  ledgers: "process/README.md の `## 変更の性質` が各性質のファイルを一度ずつ載せる",
  indexes: "主題・関心・手段の README の生成部分が index.mjs の生成と一致する",
  adoptions: "採用の台帳と採用ファイルの見出し、現行の設定の確認日とバージョン",
  processes: "作業の規律の欄と強さ（移行中は旧い契約・実践・改訂の規律の型も）",
  moves: "移動表の四列・状態・理由、今のパスと時系列に沿った移動先",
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
      const exists = BODY_ROOT_FILES.includes(entry) ? fs.existsSync(path.join(root, entry)) : isDirectory(path.join(root, entry));
      if (!exists) usageError(`標準の root に ${entry} がない: ${root}`);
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
  for (const note of report.notes) process.stdout.write(`NOTE ${note}\n`);
  if (report.run.length > 1) process.stdout.write(`${report.failed ? "FAIL" : "PASS"}\n`);
  process.exit(report.failed ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
