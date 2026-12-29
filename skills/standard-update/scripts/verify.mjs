#!/usr/bin/env node
// 標準本文の機械検査。入口は verify.sh、回帰テストは verify.test.mjs。本文の読み取りは standard-model.mjs、索引の生成は index.mjs と共有する。
// 主題・関心の規範と前提、技術の手段と採用、作業の規律、関係の向きと循環、置き場（参照の向き、README の型、置き場の文、語の一意）、
// 台帳と生成した索引、現行リンクと移動表を検査する。
// 問いの重複候補は失敗にせず NOTE で示す。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BEGIN, END, REWRITE, planIndexes } from "./index.mjs";
import { coversPath, introducesPath } from "./moves.mjs";
import {
  COMMON_RULES,
  CONCERNS_DIR,
  MEANS_DIR,
  NORM_AREAS,
  PRINCIPLES_DIR,
  PROCESS_DIR,
  PROCESS_README,
  STRENGTHS,
  TECHNOLOGY_README,
  TECHNOLOGY_TABLE_ERROR,
  applicationLine,
  blankLinkDestinations,
  childDirectories,
  collectMeans,
  collectNormDirectories,
  collectNorms,
  commonRuleHeadings,
  commonSectionHeadings,
  decodeAnchor,
  fieldText,
  firstFieldText,
  headingAnchors,
  headingSlug,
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

export const CHECKS = ["links", "norms", "premises", "technologies", "means", "relations", "placement", "indexes", "adoptions", "processes", "moves", "skills"];

const CONTRIBUTING = "CONTRIBUTING.md";
const BODY_ROOT_FILES = ["README.md", CONTRIBUTING];
const VOCABULARY_DIRS = [...NORM_AREAS, MEANS_DIR, PROCESS_DIR];
const REQUIRED_ENTRIES = [...BODY_ROOT_FILES, ...VOCABULARY_DIRS];
const BODY_DIRS = [...VOCABULARY_DIRS, "skills", "docs"];
// 前提の語彙を照合し、性質の使用を数える範囲。語彙を定める root の README.md は数えない。
const VOCABULARY_SCOPE = [CONTRIBUTING, ...VOCABULARY_DIRS];
// 規範が持てる欄と、必ず持つ欄。
const QUESTION_FIELDS = ["問い", "前提", "範囲の注", "強さ", "守るもの", "トレードオフ", "判定", "根拠", "対立する"];
const QUESTION_REQUIRED = ["問い", "前提", "強さ", "判定"];
const QUESTION_FORM = /か。$/;
// 作業の規律（process と CONTRIBUTING の、強さを持つ節）が持てる欄と、必ず持つ欄。要点を持てるのは、そのうち COMMON_RULES の節の規律だけ。
const RULE_FIELDS = ["要点", "前提", "範囲の注", "強さ", "守るもの", "トレードオフ", "判定", "根拠"];
const RULE_REQUIRED = ["前提", "強さ", "判定"];
const MEANS_FIELDS = ["実現する", "判定", "前提"];
// 技術の語と置き場の文を照合しない節（その下の深い見出しを含む）。
const EXEMPT_HEADINGS = ["例", "根拠となる事実"];
// 規範と README の本文がリンクしてよい層。手段と作業の規律は規範を指す側にあり、規範からは指さない。ルートの README はどこからでも指せる。
const LINK_AREAS = new Map([[PRINCIPLES_DIR, [PRINCIPLES_DIR]], [CONCERNS_DIR, [PRINCIPLES_DIR, CONCERNS_DIR]]]);
// 置き場の文: ほかの置き場の名かリンクに続けて、そこが扱う・定める、そこにある、そこに従う、と述べる文。置き場は README の対象と層の表が示す。
const PLACE_NAMES = [PRINCIPLES_DIR, CONCERNS_DIR, MEANS_DIR, PROCESS_DIR, "CONTRIBUTING", "README"];
const PLACE_TAIL =
  "\\s*(?:の\\s*(?:規範|主題|関心|手段|節|側|範囲)\\s*)?(?:(?:が|だけが|も)\\s*(?:必須として|既定として)?(?:扱|定め|決め|担|当た|防|適用さ)|で\\s*(?:扱|定め|決め|決ま|防)|は\\s*適用さ|に\\s*(?:あ[るり]|委ね|任せ))";
// 中身をその置き場へ預けるだけの述語:「[Y] に従う。」「[Y] の条件に従い、」「[Y] に従わせる。」「[Y] の決定に従って扱う」「[Y] による。」。
// 「[Y] に従って所有者へ伝える」のように自分の主張が続く文は、預けずにリンクで指している。
const DEFER_TAIL =
  "\\s*(?:の[^。、（）\\[\\]]{1,24}?)?(?:に\\s*(?:従(?:う|い|います|わせる|わせ)|よ(?:る|ります))(?=\\s*[、。）)]|$)|に\\s*従って\\s*(?:扱|決め))";
const LINK_TEXT = "!?\\[(?:[^\\]\\\\]|\\\\.)*\\]\\([^)]*\\)";
const INLINE_LINK = new RegExp(LINK_TEXT);
// 置き場の文を作るリンク: 標準の中を指すもの。スキームを持つ URL は外部の仕様の引用で、置き場を指さない。
const PLACE_LINK = "!?\\[(?:[^\\]\\\\]|\\\\.)*\\]\\((?!\\s*<?[A-Za-z][A-Za-z0-9+.-]*:)[^)]*\\)";
// 動詞を省いた置き場の文:「X は [Y]。」「（X は [Y]、[Z]）」。
const POINTER_SENTENCE = new RegExp(`は\\s*${PLACE_LINK}(?:\\s*[、と]\\s*${PLACE_LINK})*\\s*(?:[）)。]|$)`);
// 規範が自分の適用や置き場を語る文。適用の範囲は前提と範囲の注に、優先は対立するに書く。
const SELF_REFERENCE = /この規範/;
// 作業の規律の文書が自分を語る文。適用の範囲は前提に書く。
const RULE_SELF_REFERENCE = /この(?:規律|契約)/;
// 手段の文書が自分の範囲を語る文。規範や作業の規律との関係は実現するに書き、手段どうしの分担は置き場の手続きが決める。
const MEANS_SELF_REFERENCE = /ここ[でがをに]|この手段/;
// 主題・関心の README の原理の段落が自分の範囲や置き場を語る文。範囲は対象と前提の欄に、ほかとの境は対象の名に書く。
const README_SELF_REFERENCE = /この(?:グループ|主題|関心)|ここ[でがをに]/;
const NOT_PROSE = /^\s*(?:[-*+]\s|\d+[.)]\s|\||>|#)/;
const README_FIELDS = ["対象", "前提"];
// 主題・関心の README が生成の外に持てる H2。この順で各一回まで。問いは必須。
const README_SECTIONS = ["語", "問い"];
const TERM_HEADER = ["語", "意味"];
const NORMS_PER_DIRECTORY = [3, 15];
const LOWER_WORD = /(?<![A-Za-z0-9_-])[a-z][a-z0-9-]*(?![A-Za-z0-9_-])/g;
const ASCII = /[\x00-\x7f]/;
const WORD_CHAR = /[A-Za-z0-9_]/;
// 問いの重複候補にする、問いの文字 bigram の Jaccard 係数の下限。
const DUPLICATE_SIMILARITY = 0.4;
const ADOPTION_HEADINGS = ["用途", "採用", "判断基準", "撤回の契機"];
const LANGUAGE_README_HEADINGS = ["言語の採用", "採用"];
// 規範が持てる H3。各一回まで、この順。
const NORM_SUBHEADINGS = ["誤りやすい点", "根拠となる事実", "例"];
const FACT_SOURCE = /（[^（）]+、\d{4}-\d{2}-\d{2} 確認）。?$/;
const RELATION_FIELDS = ["実現する", "対立する", "根拠"];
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

/** 作業の規律の文書: process/ の全部の Markdown と CONTRIBUTING.md。 */
function ruleFiles(root) {
  const files = markdownFiles(root, PROCESS_DIR);
  if (fs.existsSync(path.join(root, CONTRIBUTING))) files.unshift(CONTRIBUTING);
  return files;
}

/** 作業の規律: 作業の規律の文書の `- 強さ:` を持つ節。 */
function collectRules(root, read) {
  const rules = [];
  for (const file of ruleFiles(root)) {
    const doc = read(file);
    for (const heading of doc.headings) {
      const fields = sectionFields(doc, heading);
      if (fields.has("強さ")) rules.push({ file, doc, heading, fields });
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
    if (heading.text === "根拠となる事実") checkFacts(doc, heading, "norms", file, report);
  }
}

/** 根拠となる事実の節は箇条と字下げの続きだけで、各項は出典と確認日で終える。 */
function checkFacts(doc, heading, check, file, report) {
  const items = [];
  for (const { text, line } of sectionLines(doc, heading)) {
    if (text.trim() === "") continue;
    if (text.startsWith("- ")) items.push({ line, parts: [text.slice(2).trim()] });
    else if (/^\s+\S/.test(text) && items.length > 0) items.at(-1).parts.push(text.trim());
    else report.fail(check, file, line, `\`${"#".repeat(heading.level)} 根拠となる事実\` の下は箇条（\`- \`）と字下げの続きだけにする`);
  }
  for (const item of items) {
    if (!FACT_SOURCE.test(item.parts.join(" "))) report.fail(check, file, item.line, "根拠となる事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える（出典に全角の括弧を含めない）");
  }
}

/**
 * 規範と作業の規律の強さの欄の形と、強さに応じた守るものとトレードオフ。強さの欄が無いことは呼び出し側が報告する。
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
 * 規範は問い・前提・強さ・判定を持ち、問いは問いの形で終える。強さの要約が必須なら対立するを持たない。
 * 強さの形と守るもの・トレードオフは checkStrength が見る。
 */
function checkQuestionNorm(norm, report) {
  const { fields, heading, file } = norm;
  const title = heading.text;
  disallowedFields(norm, QUESTION_FIELDS, "norms", "規範", report);
  for (const name of QUESTION_REQUIRED) {
    if (!fields.has(name)) report.fail("norms", file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
  }
  const question = fields.get("問い")?.[0];
  if (question && !QUESTION_FORM.test(fieldText(question))) report.fail("norms", file, question.line, `問い「${fieldText(question)}」は「か。」で終える（答えではなく問いを書く）`);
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
function checkNorms(norms, directories, report) {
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
    duplicateFields(norm.fields, "norms", norm.file, norm.heading.text, report);
    checkQuestionNorm(norm, report);
  }
}

/**
 * 手段の節は実現すると判定が必須、前提は任意。手段は `<ファイル>#<見出しのアンカー>` で識別するので、
 * 手段の見出しの slug はファイルの中で一意にする（重なると、github-slugger が付ける番号が見出しの順で変わる）。
 * means のファイルの根拠となる事実の項は、規範と同じく出典と確認日で終える。
 */
function checkMeans(read, means, report) {
  const files = new Map();
  for (const entry of means) {
    const { file, heading, fields } = entry;
    const title = heading.text;
    duplicateFields(fields, "means", file, title, report);
    disallowedFields(entry, MEANS_FIELDS, "means", "手段の節", report);
    for (const name of ["実現する", "判定"]) {
      if (!fields.has(name)) report.fail("means", file, heading.line, `手段の節「${title}」に \`- ${name}:\` がない`);
    }
    if (!files.has(file)) {
      const doc = read(file);
      files.set(file, { doc, slugs: doc.headings.map((candidate) => headingSlug(candidate.text)), anchors: headingAnchors(doc) });
    }
    const { doc, slugs, anchors } = files.get(file);
    const index = doc.headings.indexOf(heading);
    const others = doc.headings.filter((_, other) => other !== index && slugs[other] === slugs[index]);
    if (others.length > 0 || anchors[index] !== slugs[index]) {
      const where = others.length > 0 ? `${others.map((other) => other.line).join("、")} 行の見出しと重なる` : `アンカーが ${anchors[index]} になる`;
      report.fail("means", file, heading.line, `手段の節「${title}」の見出しの slug ${slugs[index]} がファイルの中で一意でない（${where}。手段は \`<ファイル>#<見出しのアンカー>\` で識別する）`);
    }
  }
  for (const [file, { doc }] of files) {
    for (const heading of doc.headings) {
      if (heading.text === "根拠となる事実") checkFacts(doc, heading, "means", file, report);
    }
  }
}

/**
 * 前提の語彙で書いた項（逆引用符の `性質: 値1 / 値2`）を README.md の語彙と照合する。
 * 規範・手段・作業の規律の前提の欄と、規範と作業の規律の強さの行の式では性質と値の両方を、それ以外の本文（CONTRIBUTING.md を含む）では語彙にある性質の値を見る。
 * 規範、作業の規律、関心の README の前提は式か `常に`。手段の前提は文でもよい。関心の前提と同じ性質を使う規範の式は許される値と重なり、
 * 関心の規範の前提は関心の前提だけで成り立つ項を繰り返さない。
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
  const meansEntries = new Set(means);
  for (const entry of [...norms.values(), ...means, ...rules, ...concerns]) {
    const strict = !meansEntries.has(entry);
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
    const given = parsePremise(firstFieldText(group.fields, "前提"));
    if (!given.items) continue;
    const allowed = premiseValues(firstFieldText(group.fields, "前提"));
    for (const norm of group.norms) {
      const field = norm.fields.get("前提")?.[0];
      if (!field) continue;
      for (const [property, values] of premiseValues(fieldText(field))) {
        const withinGroup = allowed.get(property);
        if (withinGroup && !values.some((value) => withinGroup.includes(value))) {
          report.fail("premises", norm.file, field.line, `性質「${property}」の値（${values.join(" / ")}）が ${group.file} の前提（${withinGroup.join(" / ")}）と矛盾する`);
        }
      }
      for (const repeated of repeatedPremise(given, parsePremise(fieldText(field)))) {
        report.fail("premises", norm.file, field.line, `前提の${repeated}は ${group.file} の前提が成り立てば成り立つ（関心の規範は関心の前提と規範の前提が両方成り立つときに当たるので繰り返さない。除いて残る項が無ければ \`常に\` にする）`);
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

/** 項 given が成り立てば項 item も成り立つか（同じ性質で、given の値がどれも item の値にある）。 */
const itemImplies = (given, item) => given.property === item.property && given.values.every((value) => item.values.includes(value));

/** 前提の式 given が成り立てば items の項のどれかが成り立つか。given が「か」なら、どの項が成り立つ場合にも確かめる。 */
function premiseImplies(given, items) {
  const implied = (each) => items.some((item) => itemImplies(each, item));
  return given.operator === "か" ? given.items.every(implied) : given.items.some(implied);
}

/** 前提の式 premise のうち、前提の式 given だけで成り立つ部分。premise が「、」なら項ごと、「か」なら式全体。 */
function repeatedPremise(given, premise) {
  if (!premise.items) return [];
  if (premise.operator === "か") return premiseImplies(given, premise.items) ? [`式「${premise.items.map((item) => `\`${item.raw}\``).join(" か ")}」`] : [];
  return premise.items.filter((item) => premiseImplies(given, [item])).map((item) => `項 \`${item.raw}\` `);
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

/** 規範と作業の規律の節を、技術の表の語と照合する。`例` と `根拠となる事実` は節ごと除く。 */
function checkTechnologies(root, norms, rules, technologies, vocabulary, report) {
  if (!technologies) {
    report.fail("technologies", TECHNOLOGY_README, 0, TECHNOLOGY_TABLE_ERROR);
    return;
  }
  checkTechnologyPlaces(root, technologies, report);
  // ファイルごとの { doc, lines（照合する 1 始まりの行番号） }。
  const targets = new Map();
  const addRange = (file, doc, first, last) => {
    if (!targets.has(file)) targets.set(file, { doc, exempt: exemptLines(doc), lines: new Set() });
    const target = targets.get(file);
    for (let line = first; line <= last; line++) if (!target.exempt.has(line)) target.lines.add(line);
  };
  for (const norm of norms.values()) addRange(norm.file, norm.doc, 1, norm.doc.lines.length);
  for (const rule of rules) addRange(rule.file, rule.doc, rule.heading.line, sectionEnd(rule.doc, rule.heading));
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

/** `例` と `根拠となる事実` の節（その下の深い見出しを含む）の行番号（1 始まり）。 */
function exemptLines(doc) {
  const exempt = new Set();
  for (const heading of doc.headings.filter((candidate) => EXEMPT_HEADINGS.includes(candidate.text))) {
    for (let line = heading.line; line <= sectionEnd(doc, heading); line++) exempt.add(line);
  }
  return exempt;
}

/** 生成部分（BEGIN の行から END の行まで）の行番号（1 始まり）。 */
function generatedLines(doc) {
  const lines = new Set();
  let open = false;
  doc.body.forEach((text, index) => {
    if (text.trim() === BEGIN) open = true;
    if (open) lines.add(index + 1);
    if (text.trim() === END) open = false;
  });
  return lines;
}

/** 欄の値と続きの行の行番号。 */
function fieldLines(fields, names) {
  const lines = new Set();
  for (const name of names) {
    for (const field of fields.get(name) ?? []) field.lines.forEach((_, offset) => lines.add(field.line + offset));
  }
  return lines;
}

const inArea = (file, area) => file === area || file.startsWith(`${area}/`);
const withoutCodeSpans = (text) => text.replace(/(`+)[\s\S]*?\1/g, "");
const wordAlternatives = (words) => [...words].sort((a, b) => b.length - a.length).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");

/** 語の表の第一列の語。「、」で分け、全角の括弧の注を除く。 */
function termKeys(cell) {
  return cell.split("、").map((part) => part.replace(/（[^）]*）/g, "").trim()).filter(Boolean);
}

/** 見出しの節の表の行（見出しの行と区切りの行を除く）。 */
function tableRows(doc, heading) {
  return sectionLines(doc, heading)
    .filter(({ text }) => /^\s*\|/.test(text))
    .slice(2)
    .map(({ text, line }) => ({ cells: tableCells(text), line }));
}

/**
 * 散文の段落（first から last までの行）。箇条、表、引用、見出しを置かず、links が偽ならリンクも置かない。散文の行の数を返す。
 */
function checkProse(file, doc, first, last, links, what, report) {
  let count = 0;
  for (let line = first; line <= last; line++) {
    const text = doc.body[line - 1];
    if (text.trim() === "") continue;
    count++;
    if (NOT_PROSE.test(text)) report.fail("placement", file, line, `${what}は散文だけにする（箇条、表、引用、見出しを置かない）`);
    else if (!links && INLINE_LINK.test(withoutCodeSpans(text))) report.fail("placement", file, line, `${what}にリンクを置かない（ほかの主題・関心との境は \`- 対象:\` に名で書く）`);
  }
  return count;
}

/**
 * 主題・関心の README の型: H1 の後に原理の段落（散文、リンクなし）、続いて対象と前提の欄だけ。生成の外の見出しは任意の `## 語`
 * （`| 語 | 意味 |` の表だけ）と `## 問い`（生成部分だけ）で、規範は NORMS_PER_DIRECTORY の範囲の数。
 */
function checkDirectoryReadme(group, report) {
  const { file, doc } = group;
  const h1 = doc.headings.find((heading) => heading.level === 1);
  const h2 = doc.headings.find((heading) => heading.level === 2);
  const start = (h1?.line ?? 0) + 1;
  const end = h2 ? h2.line - 1 : doc.body.length;
  let fieldStart = end + 1;
  for (let line = start; line <= end; line++) {
    if (/^- [^:：\s]+:/.test(doc.body[line - 1])) {
      fieldStart = line;
      break;
    }
  }
  if (checkProse(file, doc, start, fieldStart - 1, false, "原理の段落", report) === 0) {
    report.fail("placement", file, h1?.line ?? 0, "H1 の後に原理の段落（この対象で守るものと、その範囲で最適化するもの）がない");
  }
  for (let line = start; line < fieldStart; line++) {
    const reference = withoutCodeSpans(doc.body[line - 1]).match(README_SELF_REFERENCE)?.[0];
    if (reference) report.fail("placement", file, line, `原理の段落が自分の範囲を語る（「${reference}」）。範囲は \`- 対象:\` と \`- 前提:\` に書き、段落には守るものと最適化するものだけを書く`);
  }
  let field = false;
  for (let line = fieldStart; line <= end; line++) {
    const text = doc.body[line - 1];
    const match = text.match(/^- ([^:：\s]+):/);
    if (match) {
      field = true;
      if (!README_FIELDS.includes(match[1])) report.fail("placement", file, line, `README の欄は ${README_FIELDS.map((name) => `\`- ${name}:\``).join("、")} だけにする（\`- ${match[1]}:\` がある）`);
    } else if (text.trim() === "") {
      field = false;
    } else if (!(field && /^\s+\S/.test(text))) {
      report.fail("placement", file, line, "欄の後に文を置かない（原理は欄より前の段落に、語は `## 語` の表に書く）");
    }
  }
  const generated = generatedLines(doc);
  let rank = -1;
  for (const heading of doc.headings) {
    if (heading.level === 1 || generated.has(heading.line)) continue;
    const next = heading.level === 2 ? README_SECTIONS.indexOf(heading.text) : -1;
    if (next <= rank) {
      report.fail("placement", file, heading.line, `生成の外の見出しは ${README_SECTIONS.map((text) => `\`## ${text}\``).join("、")} をこの順に一つずつ置く（\`${"#".repeat(heading.level)} ${heading.text}\` がある。${README_SECTIONS[0]}は任意）`);
      continue;
    }
    rank = next;
    const lines = sectionLines(doc, heading).filter(({ text, line }) => text.trim() !== "" && !generated.has(line));
    if (heading.text === "問い") {
      for (const { line } of lines) report.fail("placement", file, line, "`## 問い` には生成部分だけを置く");
      continue;
    }
    const table = lines.filter(({ text }) => /^\s*\|/.test(text));
    for (const { line } of lines.filter(({ text }) => !/^\s*\|/.test(text))) report.fail("placement", file, line, "`## 語` には `| 語 | 意味 |` の表だけを置く（語の説明は意味の列に書く）");
    if (table.length < 3 || tableCells(table[0].text).join("|") !== TERM_HEADER.join("|")) {
      report.fail("placement", file, heading.line, "`## 語` の表は見出しの行を `| 語 | 意味 |` にし、語を一行以上載せる");
    }
    for (const { text, line } of table.slice(2)) {
      if (tableCells(text).length !== TERM_HEADER.length) report.fail("placement", file, line, "語の表の行は語と意味の二列にする");
    }
  }
  if (!doc.headings.some((heading) => heading.level === 2 && heading.text === "問い")) report.fail("placement", file, 0, "見出し `## 問い` がない");
  const [min, max] = NORMS_PER_DIRECTORY;
  if (group.norms.length < min || group.norms.length > max) {
    report.fail("placement", file, 0, `規範が ${group.norms.length} 本ある（一つの主題・関心は ${min}〜${max} 本。少なければ隣と合わせ、多ければ対象を分ける）`);
  }
}

/** 層の README の型: H1 の後に役割と読み方の散文、H2 は `## <section>` 一つで、中身は生成部分だけ。 */
function checkLayerReadme(file, doc, section, report) {
  const h1 = doc.headings.find((heading) => heading.level === 1);
  const h2 = doc.headings.find((heading) => heading.level === 2);
  const start = (h1?.line ?? 0) + 1;
  if (checkProse(file, doc, start, h2 ? h2.line - 1 : doc.body.length, true, "層の説明", report) === 0) {
    report.fail("placement", file, h1?.line ?? 0, "H1 の後に層の役割と読み方の段落がない");
  }
  const generated = generatedLines(doc);
  for (const heading of doc.headings) {
    if (heading.level === 1 || generated.has(heading.line)) continue;
    if (heading.level !== 2 || heading.text !== section || heading !== h2) {
      report.fail("placement", file, heading.line, `生成の外の見出しは \`## ${section}\` 一つにする（\`${"#".repeat(heading.level)} ${heading.text}\` がある）`);
      continue;
    }
    for (const { text, line } of sectionLines(doc, heading)) {
      if (text.trim() !== "" && !generated.has(line)) report.fail("placement", file, line, `\`## ${section}\` には生成部分だけを置く`);
    }
  }
}

/**
 * 置き場: 規範と README の本文のリンクの向き（LINK_AREAS）、作業の規律の文書が means を指さないこと、principles の本文が関心を名指さないこと、
 * 規範・README・作業の規律・手段の文書の置き場の文と自分を語る文、主題・関心の README と層の README の型、対象の欄の名、語の一意。
 * 置き場の文は、標準の中の置き場の名かリンクに続けて、そこが扱う・定める、そこにある、そこに従う、と述べる文で、外部の URL へのリンクは作らない。
 * 手段の文書からのリンクの向きは制限しない。
 */
function checkPlacement(root, read, directories, norms, means, rules, report) {
  const groups = [...directories.values()].flat().filter((group) => group.doc);
  const areaOf = new Map(groups.map((group) => [group.slug, group.area]));
  const concernNames = new RegExp(`(?<![A-Za-z0-9_-])(?:${wordAlternatives(groups.filter((group) => group.area === CONCERNS_DIR).map((group) => group.slug))})(?![A-Za-z0-9_-])`);
  const names = [...PLACE_NAMES, ...areaOf.keys(), ...[...norms.keys()].map((file) => path.posix.basename(file, ".md"))];
  const place = `(?:${PLACE_LINK}|(?<![A-Za-z0-9_-])\`?(?:${wordAlternatives(names)})\`?(?![A-Za-z0-9_-]))`;
  const placeSentence = new RegExp(`${place}${PLACE_TAIL}`);
  const deferSentence = new RegExp(`${place}(?:\\s*[、と]\\s*${place})*${DEFER_TAIL}`);
  const placeName = new RegExp(`(?<![A-Za-z0-9_-])(?:${wordAlternatives(names.slice(PLACE_NAMES.length))})(?![A-Za-z0-9_-])`);
  // role は norm（規範）、readme（主題・関心と層の README）、rule（作業の規律の文書）、means（手段の文書）、root（ルートの README）。
  const targets = [];
  for (const norm of norms.values()) {
    targets.push({ file: norm.file, doc: norm.doc, skip: fieldLines(norm.fields, ["根拠", "対立する"]), role: "norm" });
  }
  // 範囲の注は、規範でも作業の規律でも、前提の語彙で言えない適用の範囲を自分の言葉で書く欄なので、リンクと置き場の名を置かない。
  for (const entity of [...norms.values(), ...rules]) {
    const scope = entity.fields.get("範囲の注")?.[0];
    if (!scope) continue;
    const text = fieldText(scope);
    const named = blankLinkDestinations(text).match(placeName)?.[0];
    if (INLINE_LINK.test(withoutCodeSpans(text))) report.fail("placement", entity.file, scope.line, "`- 範囲の注:` にリンクを置かない（自分の適用の範囲を自分の言葉で書く。依存は `- 根拠:` に書く）");
    else if (named) report.fail("placement", entity.file, scope.line, `\`- 範囲の注:\` が ${named} を名指す（自分の適用の範囲を自分の言葉で書く。依存は \`- 根拠:\` に書く）`);
  }
  for (const group of groups) {
    checkDirectoryReadme(group, report);
    targets.push({ file: group.file, doc: group.doc, skip: fieldLines(group.fields, README_FIELDS), role: "readme" });
  }
  for (const [area, section] of [[PRINCIPLES_DIR, "主題"], [CONCERNS_DIR, "関心"]]) {
    const file = `${area}/README.md`;
    if (!fs.existsSync(path.join(root, file))) continue;
    checkLayerReadme(file, read(file), section, report);
    targets.push({ file, doc: read(file), skip: new Set(), role: "readme" });
  }
  for (const file of ruleFiles(root)) {
    const skip = new Set();
    // CONTRIBUTING は作業の規律の節のほかに標準全体の型と規約を書くので、means を指さないのは作業の規律の節の中だけにする。
    const scope = file === CONTRIBUTING ? new Set() : null;
    for (const rule of rules) {
      if (rule.file !== file) continue;
      for (const line of fieldLines(rule.fields, ["根拠"])) skip.add(line);
      if (scope) for (let line = rule.heading.line; line <= sectionEnd(rule.doc, rule.heading); line++) scope.add(line);
    }
    targets.push({ file, doc: read(file), skip, scope, role: "rule" });
  }
  for (const file of markdownFiles(root, MEANS_DIR)) {
    const skip = new Set();
    for (const entry of means) if (entry.file === file) for (const line of fieldLines(entry.fields, MEANS_FIELDS)) skip.add(line);
    targets.push({ file, doc: read(file), skip, role: "means" });
  }
  // ルートの README は置き場そのものを定め、どこへもリンクしてよいので、中身をほかの置き場へ預けるだけの文だけを検査する。
  targets.push({ file: "README.md", doc: read("README.md"), skip: new Set(), role: "root" });
  for (const { file, doc, skip, scope, role } of targets) {
    const area = file.split("/")[0];
    const allowed = LINK_AREAS.get(area);
    const ignored = new Set([...skip, ...generatedLines(doc)]);
    for (const link of role === "means" || role === "root" ? [] : relativeLinks(doc.body)) {
      if (ignored.has(link.line)) continue;
      const target = resolveFrom(file, link.target);
      if (role === "rule") {
        if (inArea(target, MEANS_DIR) && (!scope || scope.has(link.line))) report.fail("placement", file, link.line, `作業の規律の本文は means/ を指さない（${link.target} を指している。技術や配置の規約でのやり方は、手段の節が \`- 実現する:\` で作業の規律の節を指す）`);
      } else if (target !== "README.md" && !allowed.some((candidate) => inArea(target, candidate))) {
        report.fail("placement", file, link.line, `${area} の本文は ${allowed.join("、")} とルートの README だけを指す（${link.target} を指している。手段と作業の規律は規範を指す側に置く）`);
      }
    }
    for (const line of exemptLines(doc)) ignored.add(line);
    doc.body.forEach((text, index) => {
      if (ignored.has(index + 1)) return;
      const sentence = role === "root" ? text.match(deferSentence)?.[0] : text.match(placeSentence)?.[0] ?? text.match(POINTER_SENTENCE)?.[0] ?? text.match(deferSentence)?.[0];
      if (sentence && role === "root") report.fail("placement", file, index + 1, `ルートの README に、中身をほかの置き場へ預けるだけの文「${sentence}」がある（預け先の主張を言い直さず、文を消すか、ルートの README が定めることだけを書く）`);
      else if (sentence && role === "means") report.fail("placement", file, index + 1, `手段の本文に置き場の文「${sentence}」がある（規範や作業の規律との関係は \`- 実現する:\` で表し、手段どうしの分担は置き場の手続きが決める。自分の主張に言い換える）`);
      else if (sentence) report.fail("placement", file, index + 1, `置き場の文「${sentence}」がある（置き場は README の対象と層の表が示す。自分の主張に言い換えるか、依存は \`- 根拠:\` に書く）`);
      if (role === "norm" && SELF_REFERENCE.test(text)) report.fail("placement", file, index + 1, "規範が自分を語る文（「この規範」）がある（適用の範囲は `前提` と `範囲の注`、優先は `対立する` に書き、本文は主張だけにする）");
      const self = role === "rule" ? withoutCodeSpans(text).match(RULE_SELF_REFERENCE)?.[0] : null;
      if (self) report.fail("placement", file, index + 1, `作業の規律が自分を語る文（「${self}」）がある（適用の範囲は \`前提\` に書き、本文は主張だけにする）`);
      const scope = role === "means" ? withoutCodeSpans(text).match(MEANS_SELF_REFERENCE)?.[0] : null;
      if (scope) report.fail("placement", file, index + 1, `手段が自分の範囲を語る文（「${scope}」）がある（規範や作業の規律との関係は \`- 実現する:\` で表し、手段どうしの分担は置き場の手続きが決める。本文はやり方だけにする）`);
      const concern = area === PRINCIPLES_DIR ? blankLinkDestinations(text).match(concernNames)?.[0] : null;
      if (concern) report.fail("placement", file, index + 1, `principles の本文が関心 ${concern} を名指す（principles は concerns に依らない。境は関心の側の \`- 対象:\` に書く）`);
    });
  }
  for (const group of groups) {
    const field = group.fields.get("対象")?.[0];
    if (!field) continue;
    const text = fieldText(field);
    if (INLINE_LINK.test(withoutCodeSpans(text))) report.fail("placement", group.file, field.line, "`- 対象:` にリンクを置かない（境は主題・関心の名で書く）");
    for (const [word] of blankLinkDestinations(text).matchAll(LOWER_WORD)) {
      const area = areaOf.get(word);
      if (!area) report.fail("placement", group.file, field.line, `\`- 対象:\` の「${word}」が主題・関心の名でない（境は実在の主題・関心の名で書き、ほかの語は日本語で書く）`);
      else if (group.area === PRINCIPLES_DIR && area === CONCERNS_DIR) report.fail("placement", group.file, field.line, `主題の \`- 対象:\` が関心 ${word} を名指す（境は関心の側の \`- 対象:\` に書く）`);
    }
  }
  const terms = new Map();
  const define = (file, line, cell) => {
    for (const term of termKeys(cell)) {
      if (terms.has(term)) report.fail("placement", file, line, `語「${term}」を ${terms.get(term)} でも定めている（語は一か所で定める）`);
      else terms.set(term, `${file}:${line}`);
    }
  };
  const rootDoc = read("README.md");
  const glossary = rootDoc.headings.find((heading) => heading.level === 2 && heading.text === "用語");
  if (glossary) for (const { cells, line } of tableRows(rootDoc, glossary)) define("README.md", line, cells[0]);
  for (const group of groups) {
    const heading = group.doc.headings.find((candidate) => candidate.level === 2 && candidate.text === "語");
    if (heading) for (const { cells, line } of tableRows(group.doc, heading)) define(group.file, line, cells[0]);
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

/** means/ の手段の `- 実現する:` が指してよい作業の規律の節のアンカー付きパス（`file#anchor`）。 */
function realizableSections(read, rules) {
  const anchorOf = anchorLookup(read);
  return new Set(rules.map((rule) => `${rule.file}#${anchorOf(rule.file, rule.heading)}`));
}

/** means/ の手段の `- 実現する:` の先が、規範か、作業の規律の節へのアンカー付きリンクであること。 */
function checkMeansRealizes(entry, field, norms, sections, report) {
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
      `\`- 実現する:\` の先 ${link.target}${link.anchor ? `#${link.anchor}` : ""} が規範でも、作業の規律の節へのアンカー付きリンクでもない`,
    );
  }
}

/**
 * 関係の欄の先。規範の対立する・根拠の先は規範で自分自身を指さず、根拠の辺は循環せず、
 * 対立は両側にあり先が必須（強さの要約が必須）でない。手段と作業の規律の関係の欄の先も規範で、
 * 原則の規範は関心の規範を根拠にしない。手段の実現するの先は作業の規律の節へのアンカー付きリンクでもよい。
 * 規範の実現するは norms が拒否する。
 */
function checkRelations(read, norms, means, rules, report) {
  const edges = new Map();
  const conflicts = new Map();
  for (const norm of norms.values()) {
    for (const name of RELATION_FIELDS) {
      for (const field of norm.fields.get(name) ?? []) {
        const targets = relationTargets(field, norm.file, norms, report);
        if (targets.includes(norm.file)) report.fail("relations", norm.file, field.line, `\`- ${name}:\` が自分自身を指す`);
        if (name === "根拠") edges.set(norm.file, [...(edges.get(norm.file) ?? []), ...targets]);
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
      report.fail("relations", file, 0, `\`- 根拠:\` が循環する: ${[...trail.slice(trail.indexOf(file)), file].join(" → ")}`);
      return;
    }
    state.set(file, "open");
    for (const target of edges.get(file) ?? []) visit(target, [...trail, file]);
    state.set(file, "done");
  };
  for (const file of edges.keys()) visit(file, []);
  const sections = means.length > 0 ? realizableSections(read, rules) : null;
  for (const entry of means) {
    for (const field of entry.fields.get("実現する") ?? []) checkMeansRealizes(entry, field, norms, sections, report);
  }
  for (const rule of rules) {
    for (const field of rule.fields.get("根拠") ?? []) relationTargets(field, rule.file, norms, report);
  }
}

/** 主題・関心、両層、means と process の README の marker の間が index.mjs の生成と一致する。 */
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

/**
 * 言語の README（`## 言語の採用` を持つ）は `## 言語の採用` と `## 採用` だけを持ち、`## 採用` には表だけを置く。
 * 言語の機構で満たす用途の満たし方は軸のファイルの手段に置き、README で言い直さない。
 */
function checkLanguageReadme(readme, doc, report) {
  const sections = doc.headings.filter(({ level }) => level === 2);
  const extra = sections.find(({ text }, index) => text !== LANGUAGE_README_HEADINGS[index]);
  if (extra || sections.length !== LANGUAGE_README_HEADINGS.length) {
    report.fail("adoptions", readme, extra?.line ?? 0, `言語の README の見出しは ${LANGUAGE_README_HEADINGS.map((text) => `\`## ${text}\``).join(" と ")} の二つだけにする（手段は軸のファイルに置く）`);
  }
  const adoption = sections.find(({ text }) => text === "採用");
  if (!adoption) return;
  const end = sectionEnd(doc, adoption);
  for (let index = adoption.line; index < end; index++) {
    const text = doc.body[index];
    if (text.trim() !== "" && !/^\s*\|/.test(text)) {
      report.fail("adoptions", readme, index + 1, "言語の README の `## 採用` には表だけを置く（言語の機構で満たす用途の満たし方は軸のファイルの手段に置く）");
    }
  }
}

/** `## 採用` の表と、自身に `## 用途` がある採用ファイルを両方向に照合する。表の前提からの参照は採用先ではない。 */
function checkAdoptions(root, read, report) {
  const files = markdownFiles(root, MEANS_DIR);
  const listed = new Map();
  for (const readme of files.filter((file) => path.posix.basename(file) === "README.md")) {
    const doc = read(readme);
    if (hasHeading(doc, 2, "言語の採用")) checkLanguageReadme(readme, doc, report);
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
 * 要点は、process/README.md の COMMON_RULES の節の規律だけが持つ（standard-apply の SKILL.md の要点の一覧へ生成する）。
 * 要点は「。」で終わる文で書き、その文を規律の本文（欄の外の行）で繰り返さない。本文は空白を除いてつないで探し、行の折り返しを跨いだ繰り返しも見つける。
 */
function checkPoint(rule, report) {
  const { file, doc, heading, fields } = rule;
  const field = fields.get("要点")?.[0];
  if (!field) return;
  if (file !== PROCESS_README || !commonRuleHeadings(doc)?.includes(heading)) {
    report.fail("processes", file, field.line, `「${heading.text}」は \`- 要点:\` を持たない（要点を持てるのは ${PROCESS_README} の \`## ${COMMON_RULES}\` の規律だけ）`);
    return;
  }
  const text = fieldText(field);
  if (!text.endsWith("。")) report.fail("processes", file, field.line, `「${heading.text}」の \`- 要点:\` は「。」で終わる文で書く（書く文が無ければ欄を消す）`);
  const fieldLines = new Set([...fields.values()].flat().flatMap((occurrence) => occurrence.lines.map((_, offset) => occurrence.line + offset)));
  // starts は、つないだ本文の中で各行が始まる位置。繰り返しは文が始まる行で報告する。
  const starts = [];
  let body = "";
  for (const { text: line, line: number } of sectionLines(doc, heading)) {
    if (fieldLines.has(number)) continue;
    starts.push({ offset: body.length, line: number });
    body += line.replace(/\s+/g, "");
  }
  for (const sentence of text.split(/(?<=。)/)) {
    const compact = sentence.replace(/\s+/g, "");
    const index = compact === "" ? -1 : body.indexOf(compact);
    if (index < 0) continue;
    const line = starts.findLast((start) => start.offset <= index).line;
    report.fail("processes", file, line, `「${heading.text}」の本文が要点の文を繰り返す（要点にだけ書く）: ${sentence.trim()}`);
  }
}

/**
 * process/README.md の COMMON_RULES の節は、H3 ごとに作業の規律を一つ置く。standard-apply の要点の一覧はその節の H3 から生成するので、
 * 強さを持たない H3 は規律でない項として一覧に載り、H3 でない見出しに置いた規律は一覧から漏れる。節が無いことは indexes が報告する。
 */
function checkCommonRules(root, read, rules, report) {
  if (!fs.existsSync(path.join(root, PROCESS_README))) return;
  const headings = commonSectionHeadings(read(PROCESS_README));
  if (!headings) return;
  const ruleHeadings = new Set(rules.filter((rule) => rule.file === PROCESS_README).map((rule) => rule.heading));
  for (const heading of headings) {
    if (heading.level === 3 && !ruleHeadings.has(heading)) {
      report.fail("processes", PROCESS_README, heading.line, `「${heading.text}」に \`- 強さ:\` がない（\`## ${COMMON_RULES}\` の H3 はどれも作業の規律として standard-apply の要点の一覧に載る）`);
    } else if (heading.level !== 3 && ruleHeadings.has(heading)) {
      report.fail("processes", PROCESS_README, heading.line, `「${heading.text}」は H${heading.level} に置いた作業の規律（\`## ${COMMON_RULES}\` の規律は H3 に置く。ほかの深さの規律は standard-apply の要点の一覧に載らない）`);
    }
  }
}

/**
 * process/README.md と性質のファイルはどれも作業の規律の節を持つ。性質のファイルは H1 の直後に「に当たる。」を含む適用の行を持つ。
 * 作業の規律の欄と強さ、要点の置き場と本文との重複、どの作業にも当たる規律の節の見出しの深さを見る。
 */
function checkProcesses(root, read, rules, report) {
  const withRules = new Set(rules.map((rule) => rule.file));
  for (const file of [...(fs.existsSync(path.join(root, PROCESS_README)) ? [PROCESS_README] : []), ...memberFiles(root, PROCESS_DIR)]) {
    if (!withRules.has(file)) report.fail("processes", file, 0, "作業の規律の節（`- 強さ:` を持つ節）がない");
  }
  for (const file of memberFiles(root, PROCESS_DIR)) {
    const line = applicationLine(read(file));
    if (!line?.text.includes("に当たる。")) {
      report.fail("processes", file, line?.line ?? 0, "H1 の直後の行に、当たる作業を「…に当たる。」で書く（process/README.md の `## 変更の性質` の表はこの行から生成する）");
    }
  }
  for (const rule of rules) {
    const { file, heading, fields } = rule;
    const title = heading.text;
    duplicateFields(fields, "processes", file, title, report);
    for (const name of RULE_REQUIRED) {
      if (!fields.has(name)) report.fail("processes", file, heading.line, `「${title}」に \`- ${name}:\` の欄がない`);
    }
    disallowedFields(rule, RULE_FIELDS, "processes", "作業の規律", report);
    checkStrength(rule, "processes", report);
    checkPoint(rule, report);
  }
  checkCommonRules(root, read, rules, report);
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
 * 問いの重複候補。同じディレクトリの規範の対で、前提が重なり、問いの bigram の Jaccard 係数が DUPLICATE_SIMILARITY 以上のもの。
 * 前提が読めない規範は比べない（前提の違反は premises が報告する）。返り値は NOTE の文言の配列（ファイルのパス順の対）。
 */
function duplicateQuestions(norms) {
  const questions = [...norms.values()]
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
  // 行は記録した順に並ぶ。ある行の時点より後とは、同じ表の後の行と後の表の行である。
  // 同じ綴りの現在のパスより、行の時点より後に記録された移動先を先に見る。
  const exists = (target) => movePathExists(root, read, target);
  // `from` 以降の行で `target` を移す行の位置。綴りの一致する行を、ファイル全体を移す行より先に選ぶ。
  const nextMove = (rows, from, target) => {
    let covering = -1;
    for (let index = from; index < rows.length; index++) {
      if (rows[index].oldPath === target) return index;
      if (covering < 0 && coversPath(rows[index].oldPath, target)) covering = index;
    }
    return covering;
  };
  const resolves = (target, tableIndex, rowIndex) => {
    for (let later = tableIndex, from = rowIndex + 1; later < tables.length; later++, from = 0) {
      const rows = tables[later].rows;
      const index = nextMove(rows, from, target);
      if (index < 0) continue;
      const row = rows[index];
      if (row.state === "削除") return true;
      return row.targets.length > 0 && row.targets.every((next) => resolves(next, later, index));
    }
    return exists(target);
  };
  // 古い識別子を廃した後、別の行の行き先として明示的に使い直していれば今は存在してよい。最後に記録した扱いで決める。
  const reintroduced = (target, tableIndex, rowIndex) => {
    for (let later = tables.length - 1; later >= tableIndex; later--) {
      const rows = tables[later].rows;
      for (let index = rows.length - 1; index > (later === tableIndex ? rowIndex : -1); index--) {
        if (introducesPath(rows[index], target)) return true;
        if (coversPath(rows[index].oldPath, target) && rows[index].state !== "分割") return false;
      }
    }
    return false;
  };
  tables.forEach(({ file, header, rows }, tableIndex) => {
    if (header !== MOVES_HEADER) report.fail("moves", file, 1, `見出しの行は「${MOVES_HEADER.replaceAll("\t", " ⇥ ")}」にする`);
    for (const [rowIndex, { at, columns, oldPath, targets, state, reason }] of rows.entries()) {
      if (columns !== 4 || !oldPath.trim()) report.fail("moves", file, at, "移動表の行は旧パス、新パス、状態、理由の四列にする");
      if (state !== "分割" && exists(oldPath) && !reintroduced(oldPath, tableIndex, rowIndex)) report.fail("moves", file, at, `古いパス ${oldPath} がまだある（一部を残して分けたなら状態を分割にする）`);
      if (!MOVE_STATES.has(state)) report.fail("moves", file, at, `状態「${state}」は ${[...MOVE_STATES].join("・")} のどれかにする`);
      if (reason.trim() === "") report.fail("moves", file, at, "理由がない");
      if (state === "削除") continue;
      if (targets.length === 0) report.fail("moves", file, at, "新しいパスがない（削除なら状態を削除にする）");
      for (const target of targets) {
        if (!resolves(target, tableIndex, rowIndex)) report.fail("moves", file, at, `新しいパス ${target} がない（同じ表の後の行と後の移動表を辿っても行き先がない）`);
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

/** 選んだ検査の結果を返す。 */
export function verifyStandard(root, { only = CHECKS } = {}) {
  const report = new Report();
  const read = makeReader(root);
  const run = new Set(only);
  const need = (...checks) => checks.some((check) => run.has(check));
  const directories = need("norms", "premises", "technologies", "relations", "placement", "indexes") ? collectNormDirectories(root, read) : null;
  const norms = directories ? collectNorms(root, read, directories) : null;
  const means = need("means", "premises", "relations", "placement", "indexes") ? collectMeans(root, read) : null;
  const rules = need("premises", "technologies", "relations", "placement", "processes") ? collectRules(root, read) : null;
  const vocabulary = need("premises", "technologies") ? readVocabulary(root, read) : null;
  const technologies = need("technologies", "indexes") ? readTechnologies(root, read) : null;
  if (run.has("links")) checkLinks(root, read, report);
  if (run.has("norms")) checkNorms(norms, directories, report);
  if (run.has("premises")) checkPremises(root, read, norms, directories, means, rules, vocabulary, report);
  if (run.has("technologies")) checkTechnologies(root, norms, rules, technologies, vocabulary, report);
  if (run.has("means")) checkMeans(read, means, report);
  if (run.has("relations")) checkRelations(read, norms, means, rules, report);
  if (run.has("placement")) checkPlacement(root, read, directories, norms, means, rules, report);
  if (run.has("indexes")) checkIndexes(root, read, { norms, means, directories, technologies }, report);
  if (run.has("adoptions")) checkAdoptions(root, read, report);
  if (run.has("processes")) checkProcesses(root, read, rules, report);
  if (run.has("moves")) checkMoves(root, read, report);
  if (run.has("skills")) checkSkills(root, report);
  if (run.has("norms")) for (const note of duplicateQuestions(norms)) report.note(note);
  report.run = CHECKS.filter((check) => run.has(check));
  return report;
}

const CHECK_TITLES = {
  links: "相対リンクの先と、アンカーが指す見出しが存在する",
  norms: "主題・関心の README の題・対象・前提の欄、規範の見出し・欄・識別子・出典",
  premises: "前提の式と語彙、語彙の性質の使用、関心の前提と規範の前提の矛盾と繰り返し",
  technologies: "技術の表の置き場と網羅、規範と作業の規律で使わない技術の語（例・根拠となる事実、リンク先、前提の語彙の項を除く）",
  means: "手段の節は実現する・判定を持ち、任意で前提を持つ。手段の見出しの slug のファイルの中での一意、根拠となる事実の出典",
  relations: "実現する・根拠・対立するの先、根拠の向きと循環、対立の両側と強さ",
  placement: "規範と README のリンクの向き、作業の規律が means を指さないこと、principles が関心を名指さないこと、規範・README・作業の規律・手段の置き場の文（そこに従うとだけ述べる文を含む）と自分を語る文、README の型（原理の段落、対象と前提、語、問い）、対象の名、語の一意、規範の数",
  indexes: "主題・関心・手段・process の README と standard-apply の SKILL.md の生成部分が index.mjs の生成と一致する。写す process の文書に参照形式のリンクと脚注の定義が無い",
  adoptions: "採用の台帳と採用ファイルの見出し、言語の README の二つの見出しと表だけの採用、現行の設定の確認日とバージョン",
  processes: "process の README と性質のファイルの作業の規律の節、性質のファイルの H1 の直後の適用の行、作業の規律の欄と強さ、要点の置き場と本文との重複、どの作業にも当たる規律の見出しの深さ",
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

// 配った先は symlink なので、呼ばれた道も実体へ解いてから比べる。解かないと何もせず終了コード 0 で終わる。
if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) main(process.argv.slice(2));
