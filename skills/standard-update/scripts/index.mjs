#!/usr/bin/env node
// 索引の生成。グループの README の `## 規範` の節の、code fence の外の `<!-- generated:begin -->` と `<!-- generated:end -->` の間と、norms/premises.md の全体を、
// 規範と作業の規律の欄（強さ、前提、実現する）と手段の節から書く。verify.mjs の indexes は同じ関数で照合する。
// usage: index.mjs [--standard-root ROOT] [--write]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  NORMS_DIR,
  RULES_DIR,
  childDirectories,
  collectMeans,
  collectNorms,
  fieldText,
  firstSentence,
  headingAnchors,
  isDirectory,
  makeReader,
  parseMarkdown,
  readVocabulary,
  resolveFrom,
  vocabularyItems,
} from "./standard-model.mjs";

export const BEGIN = "<!-- generated:begin -->";
export const END = "<!-- generated:end -->";
export const PREMISES_FILE = `${NORMS_DIR}/premises.md`;
export const REWRITE = "node skills/standard-update/scripts/index.mjs --write";

const STRENGTH_ORDER = ["必須", "既定"];
const byCodePoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const slugOf = (file) => path.posix.basename(file, ".md");
const escapeCell = (text) => text.replaceAll("|", "\\|");
const titleOf = (norm) => norm.heading?.text ?? slugOf(norm.file);

/** 前提の欄の最初の文。欄が無ければ空。 */
export function premiseSentence(norm) {
  const field = norm.fields.get("前提")?.[0];
  return field ? firstSentence(fieldText(field)) : "";
}

/** 必須を先、次に既定、それ以外を後に置き、同じ強さの中は slug の code point 順に並べる。 */
function byStrengthAndSlug(a, b) {
  const rank = (norm) => {
    const index = STRENGTH_ORDER.indexOf(norm.strength);
    return index < 0 ? STRENGTH_ORDER.length : index;
  };
  return rank(a) - rank(b) || byCodePoint(slugOf(a.file), slugOf(b.file));
}

/**
 * 規範ごとに、それを `- 実現する:` で指す手段の一覧を作る。
 * 手段は structure、tools、languages の節と、`- 実現する:` を持つ規範（技術に依らない既定のやり方）で、root からのパス順、同じファイルの中は見出しの順に並べる。
 */
function realizersByNorm(norms, means, read) {
  const anchors = new Map();
  const anchorOf = (file, heading) => {
    if (!anchors.has(file)) anchors.set(file, headingAnchors(read(file)));
    return anchors.get(file)[read(file).headings.findIndex((candidate) => candidate.line === heading.line)];
  };
  const sources = [
    ...means.map((entry) => ({ ...entry, isNorm: false })),
    ...[...norms.values()].filter((norm) => norm.heading).map((norm) => ({ file: norm.file, heading: norm.heading, fields: norm.fields, isNorm: true })),
  ];
  const result = new Map();
  for (const source of sources) {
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

/**
 * グループの README の marker の間に置く行。先頭と末尾に空行を一つずつ置き、end の marker の行が表の行として描かれるのを避ける。
 */
export function groupBlock(group, norms, realizers) {
  return ["", ...groupLines(group, norms, realizers), ""];
}

function groupLines(group, norms, realizers) {
  const members = [...norms.values()].filter((norm) => path.posix.dirname(norm.file) === group).sort(byStrengthAndSlug);
  const lines = ["| 規範 | 強さ | 前提 |", "|---|---|---|"];
  for (const norm of members) {
    lines.push(`| [${escapeCell(titleOf(norm))}](./${slugOf(norm.file)}.md) | ${escapeCell(norm.strength ?? "")} | ${escapeCell(premiseSentence(norm))} |`);
  }
  const withMeans = members.filter((norm) => realizers.result.has(norm.file));
  if (withMeans.length === 0) return lines;
  lines.push("", "### 手段", "");
  for (const norm of withMeans) {
    lines.push(`- [${slugOf(norm.file)}](./${slugOf(norm.file)}.md)`);
    for (const source of realizers.result.get(norm.file)) {
      const relative = path.posix.relative(group, source.file);
      const href = relative.startsWith("../") ? relative : `./${relative}`;
      const target = source.isNorm ? href : `${href}#${realizers.anchorOf(source.file, source.heading)}`;
      lines.push(`  - [${source.heading.text}](${target})（${source.file}）`);
    }
  }
  return lines;
}

/** norms/premises.md の全体。前提の最初の文の語彙の項の値ごとに、規範と作業の規律を載せる。 */
export function premisesDocument(norms, vocabulary) {
  const listed = new Map();
  for (const norm of [...norms.values()].sort((a, b) => byCodePoint(a.file, b.file))) {
    for (const item of vocabularyItems(premiseSentence(norm))) {
      const known = vocabulary.get(item.property);
      if (!known) continue;
      for (const value of item.values) {
        if (!known.includes(value)) continue;
        const key = `${item.property}\u0000${value}`;
        if (!listed.has(key)) listed.set(key, []);
        if (!listed.get(key).includes(norm)) listed.get(key).push(norm);
      }
    }
  }
  const lines = [
    "# 前提の語彙から規範へ",
    "",
    "この索引は [index.mjs](../skills/standard-update/scripts/index.mjs) が、規範と作業の規律の前提の欄から生成する。手で直さない。",
    "規律は、前提の最初の文に書いた語彙の項の値の下に載る。効くかどうかは、規律の前提の欄の全体で確かめる。",
    "前提の最初の文に語彙の項を持たない規律はここに載らない。作業の種類から [process](../process/README.md) のステップで引く。",
  ];
  for (const [property, values] of vocabulary) {
    lines.push("", `## ${property}`);
    const present = values.filter((value) => listed.has(`${property}\u0000${value}`));
    if (present.length === 0) {
      lines.push("", "前提の最初の文でこの性質を使う規律はない。");
      continue;
    }
    for (const value of present) {
      lines.push("", `### ${value}`, "", "| 規律 | 強さ | グループ |", "|---|---|---|");
      for (const norm of listed.get(`${property}\u0000${value}`)) {
        const isRule = norm.file.startsWith(`${RULES_DIR}/`);
        const group = path.posix.basename(path.posix.dirname(norm.file));
        const href = isRule ? `../${norm.file}` : `./${group}/${slugOf(norm.file)}.md`;
        const groupCell = isRule ? "[作業の規律](../process/README.md)" : `[${group}](./${group}/README.md)`;
        lines.push(`| [${escapeCell(titleOf(norm))}](${href}) | ${escapeCell(norm.strength ?? "")} | ${groupCell} |`);
      }
    }
  }
  return `${lines.join("\n")}\n`;
}

const SECTION = "規範";

/**
 * marker の行の位置を探す。marker は `## 規範` の節の、code fence の外の行だけを数える（fence の中の例は生成に使わない）。
 * 誤りがあれば error を返す。
 */
function locateMarkers(text) {
  const doc = parseMarkdown(text);
  const heading = doc.headings.findIndex((candidate) => candidate.level === 2 && candidate.text === SECTION);
  if (heading < 0) return { error: `見出し \`## ${SECTION}\` がない（生成部分はその節に置く）`, line: 0 };
  const start = doc.headings[heading].line;
  const next = doc.headings.slice(heading + 1).find((candidate) => candidate.level <= 2);
  const stop = next ? next.line - 1 : doc.body.length;
  const find = (marker) => doc.body.flatMap((line, index) => (line.trim() === marker ? [index] : []));
  const begins = find(BEGIN);
  const ends = find(END);
  const missing = [begins.length === 0 && BEGIN, ends.length === 0 && END].filter(Boolean);
  if (missing.length > 0) return { error: `${missing.map((marker) => `\`${marker}\``).join(" と ")} の行がない（\`## ${SECTION}\` の節の、code fence の外に置く）`, line: 0 };
  const outside = [...begins.map((index) => [index, BEGIN]), ...ends.map((index) => [index, END])]
    .filter(([index]) => index < start || index >= stop)
    .sort((a, b) => a[0] - b[0]);
  if (outside.length > 0) return { error: `\`${outside[0][1]}\` が \`## ${SECTION}\` の節の外にある`, line: outside[0][0] + 1 };
  if (begins.length > 1 || ends.length > 1) {
    const repeated = begins.length > 1 ? BEGIN : END;
    return { error: `\`${repeated}\` の行が複数ある（一組だけ置く）`, line: (begins.length > 1 ? begins[1] : ends[1]) + 1 };
  }
  if (ends[0] < begins[0]) return { error: `\`${END}\` が \`${BEGIN}\` より前にある`, line: ends[0] + 1 };
  return { begin: begins[0], end: ends[0] };
}

const readText = (root, file) => (fs.existsSync(path.join(root, file)) ? fs.readFileSync(path.join(root, file), "utf8") : null);

/**
 * 生成する各ファイルの今の中身と生成後の中身を返す。
 * 返り値の要素は { file, line, current, next, error }。error があれば next は null で、そのファイルは生成できない。
 */
export function planIndexes(root, read = makeReader(root), model = {}) {
  const norms = model.norms ?? collectNorms(root, read);
  const means = model.means ?? collectMeans(root, read);
  const realizers = realizersByNorm(norms, means, read);
  const plan = [];
  for (const group of childDirectories(root, NORMS_DIR)) {
    const file = `${group}/README.md`;
    const current = readText(root, file);
    if (current === null) {
      plan.push({ file, line: 0, current, next: null, error: "README.md がない" });
      continue;
    }
    const lines = current.split("\n");
    const markers = locateMarkers(current);
    if (markers.error) {
      plan.push({ file, line: markers.line, current, next: null, error: markers.error });
      continue;
    }
    const next = [...lines.slice(0, markers.begin + 1), ...groupBlock(group, norms, realizers), ...lines.slice(markers.end)].join("\n");
    plan.push({ file, line: markers.begin + 1, current, next, error: null });
  }
  const vocabulary = model.vocabulary === undefined ? readVocabulary(root, read) : model.vocabulary;
  const current = readText(root, PREMISES_FILE);
  if (vocabulary === null) plan.push({ file: PREMISES_FILE, line: 0, current, next: null, error: "README.md に前提の語彙の表がないので生成できない" });
  else plan.push({ file: PREMISES_FILE, line: 0, current, next: premisesDocument(norms, vocabulary), error: null });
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
  if (!isDirectory(path.join(root, NORMS_DIR))) usageError(`標準の root に ${NORMS_DIR} がない: ${root}`);

  if (write) {
    const { errors, written } = writeIndexes(root);
    if (errors.length > 0) {
      for (const entry of errors) process.stderr.write(`FAIL ${entry.file}${entry.line ? `:${entry.line}` : ""}: ${entry.error}\n`);
      process.stderr.write("何も書いていない。marker と前提の語彙の表を直してから再実行する。\n");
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

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
