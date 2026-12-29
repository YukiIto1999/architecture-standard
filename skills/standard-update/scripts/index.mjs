#!/usr/bin/env node
// 主題・関心の `## 問い`、層の README の `## 主題`・`## 関心`、means/README.md の `## 手段`、process/README.md の `## 変更の性質`、
// standard-apply の SKILL.md の `## 入口`（変更の性質の表）と `## どの作業にも当たる規律の要点` を生成する。
// code fence の外の `<!-- generated:begin -->` と `<!-- generated:end -->` の間だけを書き換える。
// verify.mjs の indexes は同じ関数で照合する。
// usage: index.mjs [--standard-root ROOT] [--write]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  COMMON_RULES,
  CONCERNS_DIR,
  MEANS_DIR,
  NORM_AREAS,
  PROCESS_DIR,
  PROCESS_README,
  TECHNOLOGY_README,
  TECHNOLOGY_TABLE_ERROR,
  applicationLine,
  collectMeans,
  collectNormDirectories,
  collectNorms,
  commonRuleHeadings,
  decodeAnchor,
  firstDefinitionLine,
  firstFieldText,
  headingAnchors,
  isDirectory,
  makeReader,
  memberFiles,
  parsePremise,
  parseMarkdown,
  readStrength,
  readTechnologies,
  resolveFrom,
  rootPathLinks,
  sectionFields,
  strengthSummary,
} from "./standard-model.mjs";

export const BEGIN = "<!-- generated:begin -->";
export const END = "<!-- generated:end -->";
export const REWRITE = "node skills/standard-update/scripts/index.mjs --write";
// 標準の外へ配る skill。本文のリンクは標準のルートからのパスにして載せる（rootPathLinks）。
const SKILL = "skills/standard-apply/SKILL.md";

// 強さの要約の並び。
const STRENGTH_ORDER = ["必須", "混在", "既定"];
const byCodePoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const slugOf = (file) => path.posix.basename(file, ".md");
const escapeCell = (text) => text.replaceAll("|", "\\|");
const titleOf = (norm) => norm.heading?.text ?? slugOf(norm.file);

/** 必須を先、次に混在、既定、それ以外を後に置き、同じ強さの中は slug の code point 順に並べる。 */
function byStrengthAndSlug(a, b) {
  const rank = (norm) => {
    const index = STRENGTH_ORDER.indexOf(norm.strength);
    return index < 0 ? STRENGTH_ORDER.length : index;
  };
  return rank(a) - rank(b) || byCodePoint(slugOf(a.file), slugOf(b.file));
}

/**
 * 規範ごとに、それを `- 実現する:` で指す手段の節の一覧を作る。パス順、同じファイルでは見出し順に並べる。
 */
function realizersByNorm(norms, means, anchorOf) {
  const result = new Map();
  for (const source of means) {
    for (const field of source.fields.get("実現する") ?? []) {
      for (const link of field.links) {
        const target = resolveFrom(source.file, link.target);
        if (!norms.has(target)) continue;
        if (!result.has(target)) result.set(target, []);
        const list = result.get(target);
        if (!list.some((entry) => entry.file === source.file && entry.heading.line === source.heading.line)) list.push(source);
      }
    }
  }
  for (const list of result.values()) list.sort((a, b) => byCodePoint(a.file, b.file) || a.heading.line - b.heading.line);
  return { result, anchorOf };
}

/** 見出しのアンカー（headingAnchors）を見出しごとに引く。ファイルごとに一度だけ計算する。 */
function anchorLookup(read) {
  const anchors = new Map();
  return (file, heading) => {
    if (!anchors.has(file)) anchors.set(file, headingAnchors(read(file)));
    return anchors.get(file)[read(file).headings.findIndex((candidate) => candidate.line === heading.line)];
  };
}

/** `dir` の README.md から `file` への相対リンク（`./` か `../` で始まる）。 */
function hrefFrom(dir, file) {
  const relative = path.posix.relative(dir, file);
  return relative.startsWith("../") ? relative : `./${relative}`;
}

/** `## 問い` の表と手段。終端の空行で marker が表の行として描かれるのを防ぐ。 */
function normBlock(group, realizers) {
  const members = [...group.norms].sort(byStrengthAndSlug);
  const lines = ["| 問い | 答え | 強さ | 前提 |", "|---|---|---|---|"];
  for (const norm of members) {
    const cells = [
      escapeCell(firstFieldText(norm.fields, "問い")),
      `[${escapeCell(titleOf(norm))}](./${slugOf(norm.file)}.md)`,
      escapeCell(norm.strength ?? ""),
      escapeCell(firstFieldText(norm.fields, "前提")),
    ];
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return ["", ...lines, ...realizerLines(group.dir, members, realizers), ""];
}

/** members のうち手段を持つ規範ごとに、それを実現する手段の一覧（`dir` の README.md からのリンク）。手段が無ければ空。 */
function realizerLines(dir, members, realizers) {
  const withMeans = members.filter((norm) => realizers.result.has(norm.file));
  if (withMeans.length === 0) return [];
  const lines = ["", "### 手段", ""];
  for (const norm of withMeans) {
    lines.push(`- [${slugOf(norm.file)}](./${slugOf(norm.file)}.md)`);
    for (const source of realizers.result.get(norm.file)) {
      lines.push(`  - [${source.heading.text}](${hrefFrom(dir, source.file)}#${realizers.anchorOf(source.file, source.heading)})（${source.file}）`);
    }
  }
  return lines;
}

/** 層の README の表。各ディレクトリの README の対象と（関心のみ）前提を slug 順で載せる。 */
function layerBlock(area, groups) {
  const concerns = area === CONCERNS_DIR;
  const lines = concerns ? ["| 関心 | 前提 | 対象 |", "|---|---|---|"] : ["| 主題 | 対象 |", "|---|---|"];
  for (const group of groups) {
    const cells = [`[${escapeCell(group.slug)}](./${group.slug}/README.md)`];
    if (concerns) cells.push(escapeCell(firstFieldText(group.fields, "前提")));
    cells.push(escapeCell(firstFieldText(group.fields, "対象")));
    lines.push(`| ${cells.join(" | ")} |`);
  }
  return ["", ...lines, ""];
}

/**
 * means/README.md の `## 手段`。技術の表の順で、手段をその技術の置き場ごとにまとめる。
 * 手段はファイルのパス順、同じファイルでは見出し順。実現する先には規範の題か節の見出しを使う。
 */
function meansBlock(root, norms, means, technologies, read, anchorOf) {
  const entries = [...means].sort((a, b) => byCodePoint(a.file, b.file) || a.heading.line - b.heading.line);
  const byPlace = new Map(technologies.map(({ place }) => [`${MEANS_DIR}/${place}`, []]));
  for (const entry of entries) {
    for (let place = entry.file; place !== MEANS_DIR; place = path.posix.dirname(place)) {
      const members = byPlace.get(place);
      if (!members) continue;
      members.push(entry);
      break;
    }
  }
  const targetTitle = (resolved, anchor) => {
    if (norms.has(resolved)) return titleOf(norms.get(resolved));
    if (!anchor || !resolved.endsWith(".md") || !fs.existsSync(path.join(root, resolved))) return null;
    const doc = read(resolved);
    const index = headingAnchors(doc).indexOf(decodeAnchor(anchor));
    return index < 0 ? null : doc.headings[index].text;
  };
  const blocks = [];
  for (const { name, place } of technologies) {
    const members = byPlace.get(`${MEANS_DIR}/${place}`);
    if (members.length === 0) continue;
    const lines = [`### ${name}`, ""];
    for (const entry of members) {
      const targets = (entry.fields.get("実現する") ?? []).flatMap((field) =>
        field.links.map((link) => {
          const resolved = resolveFrom(entry.file, link.target);
          const title = targetTitle(resolved, link.anchor) ?? `${link.target}${link.anchor ? `#${link.anchor}` : ""}`;
          return `[${title}](${hrefFrom(MEANS_DIR, resolved)}${link.anchor ? `#${link.anchor}` : ""})`;
        }),
      );
      lines.push(`- [${entry.heading.text}](${hrefFrom(MEANS_DIR, entry.file)}#${anchorOf(entry.file, entry.heading)}): ${targets.join("、")}`);
    }
    blocks.push(lines);
  }
  return ["", ...blocks.flatMap((lines, index) => (index === 0 ? lines : ["", ...lines])), ""];
}

/** 文を写す元の文書に参照形式のリンクか脚注の定義があれば { error }、無ければ null。定義は写らず、写した先でリンクが切れる。 */
function definitionError(file, doc) {
  const line = firstDefinitionLine(doc);
  return line ? { error: `${file}:${line} に参照形式のリンクか脚注の定義がある（生成部分へ写す文書は、リンクを \`[文](先)\` の形で書く。定義は写らない）` } : null;
}

/**
 * 変更の性質の表。性質のファイルを slug 順に並べ、H1 の題、H1 の直後の適用の行、ファイルを載せる。
 * cell(scope, file) は当たる作業とファイルの欄を返す。適用の行の無いファイルは verify.mjs の processes が拒む。表には空のセルで載せる。
 */
function processBlock(root, read, cell) {
  const lines = ["| 性質 | 当たる作業 | ファイル |", "|---|---|---|"];
  for (const file of memberFiles(root, PROCESS_DIR)) {
    const doc = read(file);
    const definition = definitionError(file, doc);
    if (definition) return definition;
    const title = doc.headings.find((heading) => heading.level === 1)?.text ?? slugOf(file);
    const [scope, target] = cell(applicationLine(doc)?.text ?? "", file);
    lines.push(`| ${escapeCell(title)} | ${escapeCell(scope)} | ${target} |`);
  }
  return ["", ...lines, ""];
}

/**
 * standard-apply の `## どの作業にも当たる規律の要点`。process/README.md の `## どの作業にも当たる規律` の規律を順に番号で並べる。
 * 項は、強さの要約が必須なら「（必須）」、見出し、`- 要点:` の文。副項は、`常に` でない前提、範囲の注、前提ごとの行の強さ。
 */
function commonRulesBlock(root, read) {
  if (!fs.existsSync(path.join(root, PROCESS_README))) return { error: `${PROCESS_README} がない（規律の要点はその \`## ${COMMON_RULES}\` から生成する）` };
  const doc = read(PROCESS_README);
  const headings = commonRuleHeadings(doc);
  if (!headings) return { error: `${PROCESS_README} に見出し \`## ${COMMON_RULES}\` がない（規律の要点はその節から生成する）` };
  const definition = definitionError(PROCESS_README, doc);
  if (definition) return definition;
  const copy = (text) => rootPathLinks(text, PROCESS_README);
  const lines = [""];
  headings.forEach((heading, index) => {
    const fields = sectionFields(doc, heading);
    const marker = `${index + 1}. `;
    const indent = " ".repeat(marker.length);
    const strengthField = fields.get("強さ")?.[0];
    const strength = strengthField ? readStrength(strengthField) : null;
    const required = strength && strengthSummary(strength) === "必須" ? "（必須）" : "";
    const point = firstFieldText(fields, "要点");
    lines.push(`${marker}${required}${copy(`${heading.text}。${point}`)}`);
    const premise = firstFieldText(fields, "前提");
    if (premise !== "" && !parsePremise(premise).always) lines.push(`${indent}- 前提: ${copy(premise)}`);
    const scope = firstFieldText(fields, "範囲の注");
    if (scope !== "") lines.push(`${indent}- 範囲の注: ${copy(scope)}`);
    if (strength && strength.value === null) lines.push(`${indent}- 強さ:`, ...strength.rows.map((row) => `${indent}  ${copy(row.text.trim())}`));
  });
  return [...lines, ""];
}

/** `## <section>` の節の body の添字の範囲 [start, stop)（見出しの次の行から、次の同じか浅い見出しの前まで）。見出しが無ければ null。 */
function sectionRange(doc, section) {
  const heading = doc.headings.findIndex((candidate) => candidate.level === 2 && candidate.text === section);
  if (heading < 0) return null;
  const next = doc.headings.slice(heading + 1).find((candidate) => candidate.level <= 2);
  return { start: doc.headings[heading].line, stop: next ? next.line - 1 : doc.body.length };
}

/**
 * marker の行の位置を探す。marker は `## <section>` の節の、code fence の外の行だけを数える（fence の中の例は生成に使わない）。
 * 同じファイルのほかの生成する節（others）の中の marker は数えない。誤りがあれば error を返す。
 */
function locateMarkers(text, section, others = []) {
  const doc = parseMarkdown(text);
  const range = sectionRange(doc, section);
  if (!range) return { error: `見出し \`## ${section}\` がない（生成部分はその節に置く）`, line: 0 };
  const { start, stop } = range;
  const excluded = others.map((other) => sectionRange(doc, other)).filter(Boolean);
  const counted = (index) => !excluded.some((other) => index >= other.start && index < other.stop);
  const find = (marker) => doc.body.flatMap((line, index) => (line.trim() === marker && counted(index) ? [index] : []));
  const begins = find(BEGIN);
  const ends = find(END);
  const missing = [begins.length === 0 && BEGIN, ends.length === 0 && END].filter(Boolean);
  if (missing.length > 0) return { error: `${missing.map((marker) => `\`${marker}\``).join(" と ")} の行がない（\`## ${section}\` の節の、code fence の外に置く）`, line: 0 };
  const outside = [...begins.map((index) => [index, BEGIN]), ...ends.map((index) => [index, END])]
    .filter(([index]) => index < start || index >= stop)
    .sort((a, b) => a[0] - b[0]);
  if (outside.length > 0) return { error: `\`${outside[0][1]}\` が \`## ${section}\` の節の外にある`, line: outside[0][0] + 1 };
  if (begins.length > 1 || ends.length > 1) {
    const repeated = begins.length > 1 ? BEGIN : END;
    return { error: `\`${repeated}\` の行が複数ある（一組だけ置く）`, line: (begins.length > 1 ? begins[1] : ends[1]) + 1 };
  }
  if (ends[0] < begins[0]) return { error: `\`${END}\` が \`${BEGIN}\` より前にある`, line: ends[0] + 1 };
  return { begin: begins[0], end: ends[0] };
}

const readText = (root, file) => (fs.existsSync(path.join(root, file)) ? fs.readFileSync(path.join(root, file), "utf8") : null);

/**
 * 主題・関心、両層、means と process の README、standard-apply の SKILL.md の生成を計画する。返り値の要素は { file, line, current, next, error }。
 * error があれば next は null で、そのファイルは生成できない。line は最初に生成と違う節の marker の行（どの節も同じなら最初の節の行）。
 */
export function planIndexes(root, read = makeReader(root), model = {}) {
  const directories = model.directories ?? collectNormDirectories(root, read);
  const norms = model.norms ?? collectNorms(root, read, directories);
  const means = model.means ?? collectMeans(root, read);
  const anchorOf = anchorLookup(read);
  const realizers = realizersByNorm(norms, means, anchorOf);
  const plan = [];
  // sections は [節の見出し, block] の並び。block は生成する行を返すか、生成の元が無ければ { error } を返す。
  // marker はどの節も current の上で探し、書き換えは後ろの節から行う（前の節の行の位置を動かさない）。
  const generate = (file, sections) => {
    const current = readText(root, file);
    if (current === null) {
      plan.push({ file, line: 0, current, next: null, error: `${path.posix.basename(file)} がない` });
      return;
    }
    const names = sections.map(([section]) => section);
    const located = [];
    for (const [section, block] of sections) {
      const markers = locateMarkers(current, section, names.filter((other) => other !== section));
      if (markers.error) {
        plan.push({ file, line: markers.line, current, next: null, error: markers.error });
        return;
      }
      const lines = block();
      if (lines.error) {
        plan.push({ file, line: 0, current, next: null, error: lines.error });
        return;
      }
      located.push({ ...markers, lines });
    }
    located.sort((a, b) => a.begin - b.begin);
    const text = current.split("\n");
    const changed = located.find(({ begin, end, lines }) => text.slice(begin + 1, end).join("\n") !== lines.join("\n"));
    const next = located.reduceRight((rows, { begin, end, lines }) => [...rows.slice(0, begin + 1), ...lines, ...rows.slice(end)], text).join("\n");
    plan.push({ file, line: (changed ?? located[0]).begin + 1, current, next, error: null });
  };
  for (const [area, groups] of directories) {
    for (const group of groups) generate(group.file, [["問い", () => normBlock(group, realizers)]]);
    generate(`${area}/README.md`, [[area === CONCERNS_DIR ? "関心" : "主題", () => layerBlock(area, groups)]]);
  }
  generate(TECHNOLOGY_README, [["手段", () => {
    const technologies = model.technologies ?? readTechnologies(root, read);
    return technologies ? meansBlock(root, norms, means, technologies, read, anchorOf) : { error: TECHNOLOGY_TABLE_ERROR };
  }]]);
  generate(PROCESS_README, [["変更の性質", () => processBlock(root, read, (scope, file) => [scope, `[${slugOf(file)}](./${path.posix.basename(file)})`])]]);
  generate(SKILL, [
    ["入口", () => processBlock(root, read, (scope, file) => [rootPathLinks(scope, file), `\`${file}\``])],
    ["どの作業にも当たる規律の要点", () => commonRulesBlock(root, read)],
  ]);
  return plan;
}

/** 生成できないファイルが一つでもあれば何も書かず、その要素を返す。無ければ変わるファイルを書き、書いたパスを返す。 */
export function writeIndexes(root) {
  const plan = planIndexes(root);
  const errors = plan.filter((entry) => entry.error);
  if (errors.length > 0) return { errors, written: [] };
  const written = plan.filter((entry) => entry.next !== entry.current);
  for (const entry of written) fs.writeFileSync(path.join(root, entry.file), entry.next);
  return { errors, written: written.map((entry) => entry.file) };
}

const USAGE = "usage: index.mjs [--standard-root ROOT] [--write]";

function usageError(message) {
  process.stderr.write(`FAIL: ${message}\n${USAGE}\n`);
  process.exit(2);
}

function main(argv) {
  let rootArg = null;
  let write = false;
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--standard-root") {
      if (rootArg !== null || !argv[index + 1]) usageError("--standard-root には空でないパスを一度だけ指定する");
      rootArg = argv[++index];
    } else if (arg === "--write") {
      write = true;
    } else if (arg === "--help" || arg === "-h") {
      process.stdout.write(`${USAGE}\n`);
      process.exit(0);
    } else {
      usageError(`不明な引数: ${arg}`);
    }
  }
  const root = path.resolve(rootArg ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../../.."));
  for (const dir of NORM_AREAS) {
    if (!isDirectory(path.join(root, dir))) usageError(`標準の root に ${dir} がない: ${root}`);
  }

  if (write) {
    const { errors, written } = writeIndexes(root);
    if (errors.length > 0) {
      for (const entry of errors) process.stderr.write(`FAIL ${entry.file}${entry.line ? `:${entry.line}` : ""}: ${entry.error}\n`);
      process.stderr.write("何も書いていない。上の誤りを直してから再実行する。\n");
      process.exit(2);
    }
    for (const file of written) process.stdout.write(`WROTE ${file}\n`);
    process.stdout.write(`PASS indexes（${written.length} 件を書いた）\n`);
    process.exit(0);
  }
  const stale = planIndexes(root).filter((entry) => entry.error || entry.next !== entry.current);
  for (const entry of stale) process.stdout.write(entry.error ? `STALE ${entry.file}: ${entry.error}\n` : `STALE ${entry.file}\n`);
  if (stale.length > 0) {
    process.stdout.write(`FAIL indexes（${stale.length} 件。${REWRITE} で書き直す）\n`);
    process.exit(1);
  }
  process.stdout.write("PASS indexes\n");
  process.exit(0);
}

// 配った先は symlink なので、呼ばれた道も実体へ解いてから比べる。解かないと何もせず終了コード 0 で終わる。
if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) main(process.argv.slice(2));
