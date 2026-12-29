#!/usr/bin/env node
// 移動表の連鎖を辿る。古いパス（ベースラインの項目の規則や古い報告が指す規範）ごとに、docs/moves-*.tsv の行を、現存する途中の移動先の分割の行と、
// 分割で元のパスに残った部分まで辿り、行き先の葉を、規範、手段、削除、それ以外に分けて示す。
// 引数は、パス、`<パス>#<アンカーか見出し>`、項目の規則の形 `<パス>「<見出し>」: 「<判定>」` のどれかで、見出しはアンカーにして節から辿る。
// 手段の葉には、節ごとに実現する規範（REALIZES）を示す。葉が削除を含めて二つ以上なら、どれに当たるかは古い判定と該当箇所で選ぶ。
// 照合の単位は規範（principles/<主題>/<規範>.md、concerns/<関心>/<規範>.md）で、手段の葉は実現する規範の違反として比べ、ほかの葉は比べない。
// --norms は、規範の葉と手段の葉が実現する規範だけを、重複なく一行ずつ出す（照合の範囲に使う）。
// 今の標準に無い葉が一つでもあれば exit 1、引数の誤りは exit 2。
// usage: moves.mjs [--standard-root ROOT] [--norms] PATH...
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MEANS_DIR, NORM_AREAS, decodeAnchor, headingAnchors, headingSlug, isDirectory, isNormFile, makeReader, movePathExists, readMoveTables, resolveFrom, sectionFields } from "./standard-model.mjs";

/** 移動表のパスの種類。規範だけが照合の単位になる。 */
export function pathKind(target) {
  const file = target.replace(/#.*$/, "");
  if (isNormFile(file)) return "規範";
  if (file.startsWith(`${MEANS_DIR}/`)) return "手段";
  return "それ以外";
}

/**
 * 引数を移動表のパスにする。`<パス>「<見出し>」`（後ろに `: 「<判定>」` が続いてよい）は見出しのアンカーの節にする。
 * ほかは `: ` から後ろを落とし、`#` の後ろはアンカーの形（小文字の文字、数字、`_`、`-`）ならそのまま、違えば見出しとしてアンカーにする。
 */
export function normalizeStart(input) {
  const text = input.trim().replace(/^\.\//, "");
  const quoted = text.match(/^([^「#\s]+?)「([^」]+)」/);
  if (quoted) return `${quoted[1]}#${headingSlug(quoted[2])}`;
  const plain = text.replace(/:\s.*$/s, "");
  const hash = plain.indexOf("#");
  if (hash < 0) return plain;
  const anchor = decodeAnchor(plain.slice(hash + 1));
  const slugShaped = /^[\p{L}\p{M}\p{N}\p{Pc}-]*$/u.test(anchor) && anchor === anchor.toLowerCase();
  return `${plain.slice(0, hash)}#${slugShaped ? anchor : headingSlug(anchor)}`;
}

/**
 * 手段の葉（`file` か `file#anchor`）の節ごとの、実現する規範のパス。返り値は [{ means: `file#anchor`, norms }] で、規範を持たない節は含めない。
 * アンカーならその節と下位の節、ファイルなら全ての節を見る。Markdown でないパス、フォルダ、無い節は空。
 */
export function realizedNorms(root, read, leaf) {
  const hash = leaf.indexOf("#");
  const file = hash < 0 ? leaf : leaf.slice(0, hash);
  if (!file.endsWith(".md") || !movePathExists(root, read, file) || isDirectory(path.join(root, file))) return [];
  const doc = read(file);
  const anchors = headingAnchors(doc);
  let sections = doc.headings.map((heading, index) => ({ heading, anchor: anchors[index] }));
  if (hash >= 0) {
    const start = sections.findIndex((section) => section.anchor === leaf.slice(hash + 1));
    if (start < 0) return [];
    const end = sections.findIndex((section, index) => index > start && section.heading.level <= sections[start].heading.level);
    sections = sections.slice(start, end < 0 ? sections.length : end);
  }
  return sections.flatMap(({ heading, anchor }) => {
    const links = (sectionFields(doc, heading).get("実現する") ?? []).flatMap((field) => field.links);
    const norms = [...new Set(links.map((link) => resolveFrom(file, link.target)).filter(isNormFile))];
    return norms.length > 0 ? [{ means: `${file}#${anchor}`, norms }] : [];
  });
}

/** `target` 自体か、それを含むファイル全体を指すパスか。節の移動は別の節やファイル全体の移動を意味しない。 */
export function coversPath(candidate, target) {
  return candidate === target || (target.includes("#") && candidate === target.slice(0, target.indexOf("#")));
}

/** 別のパスから `target` へ内容を入れたか。元を残す分割の同一パスは再導入に数えない。 */
export function introducesPath(row, target) {
  return row.state !== "削除" && !coversPath(row.oldPath, target) && row.targets.some((candidate) => coversPath(candidate, target));
}

/**
 * 古いパスから移動表の行を辿る。返り値は { steps, leaves }。
 * steps は辿った行（表、行番号、状態、旧パス、新パス）、leaves は行き先の葉 { path, kind, exists, deleted, keptBySplit }。
 * 行は、今いる表と後の表から、旧パスが今のパスに一致するもの（節のパスならファイルの行も）を探す。現存するパスでも行を探す。
 * ファイルのパスなら、その節（`file#…`）を外へ移した行も分かれた枝として辿り、ファイルの残りは元のパスの葉に残る。
 * 分割の行が新パスに元のパスを並べなくても、元のパスが今あるか、後の行（同じ表を含む）で元のパスが移るなら、元に残った部分として辿る。
 * 2026-12-02 の表には、元に一部を残す分割で元を並べない行がある。元に残った部分の印（keptBySplit）は、その後の分割でない行でも保つ。
 * 同じ行は一つの経路で二度辿らないので、分割で元のパスが自分に残る行でも終わる。別の枝が同じ行に合流したら、その行の先も枝ごとに辿る。
 * 後の表で同じパスが再使用されても、以前の表へ戻らない。別のパスからの統合は元の内容の移動とはみなさない。
 * 辿った行と葉は初めに現れた順に一度だけ返し、元に残った部分の印は、どれかの枝で付けば付ける。
 * 照合の単位は規範のファイルなので、規範のファイルの節で終わる葉は、そのファイルが今あればファイルの葉にする。
 */
export function traceMoves(root, start, { tables = readMoveTables(root), read = makeReader(root) } = {}) {
  const steps = new Map();
  const leaves = new Map();
  const addLeaf = (leaf) => {
    const seen = leaves.get(`${leaf.deleted}\t${leaf.path}`);
    if (seen) seen.keptBySplit ||= leaf.keptBySplit;
    else leaves.set(`${leaf.deleted}\t${leaf.path}`, leaf);
  };
  // onPath は根からこの枝までに辿った行。返す集合はその行を足した枝の経路である。
  const take = (onPath, table, row) => {
    const key = `${table.file}:${row.at}`;
    if (!steps.has(key)) steps.set(key, { table: table.file, line: row.at, state: row.state, from: row.oldPath, to: row.targets });
    return new Set(onPath).add(key);
  };
  const openRows = (onPath, table) => table.rows.filter((candidate) => !onPath.has(`${table.file}:${candidate.at}`));
  const keptInHistory = (onPath, current, tableIndex) => {
    for (let index = tableIndex; index < tables.length; index++) {
      const open = openRows(onPath, tables[index]);
      if (open.some((candidate) => coversPath(candidate.oldPath, current))) return true;
    }
    return movePathExists(root, read, current);
  };
  const walk = (current, tableIndex, keptBySplit, onPath) => {
    const file = current.replace(/#.*$/, "");
    for (let index = tableIndex; index < tables.length; index++) {
      const table = tables[index];
      const open = openRows(onPath, table);
      for (const row of current === file ? open.filter((candidate) => candidate.oldPath.startsWith(`${file}#`)) : []) {
        const branch = take(onPath, table, row);
        if (row.state === "削除" || row.targets.length === 0) addLeaf({ path: row.oldPath, kind: pathKind(row.oldPath), exists: false, deleted: true, keptBySplit: false });
        else for (const target of row.targets) walk(target, index, false, branch);
        keptBySplit = true;
      }
      const row = open.find((candidate) => candidate.oldPath === current) ?? open.find((candidate) => candidate.oldPath === file);
      if (!row) continue;
      const branch = take(onPath, table, row);
      if (row.state === "削除" || row.targets.length === 0) {
        addLeaf({ path: current, kind: pathKind(current), exists: false, deleted: true, keptBySplit: false });
        return;
      }
      const split = row.state === "分割";
      const keptUnlisted = split && !row.targets.includes(row.oldPath) && keptInHistory(branch, row.oldPath, index);
      for (const target of row.targets) walk(target, index, split ? target === row.oldPath : keptBySplit, branch);
      if (keptUnlisted) walk(row.oldPath, index, true, branch);
      return;
    }
    const leaf = file !== current && isNormFile(file) && movePathExists(root, read, file) ? file : current;
    addLeaf({ path: leaf, kind: pathKind(leaf), exists: movePathExists(root, read, leaf), deleted: false, keptBySplit });
  };
  walk(start, 0, false, new Set());
  return { steps: [...steps.values()], leaves: [...leaves.values()] };
}

const USAGE = "usage: moves.mjs [--standard-root ROOT] [--norms] PATH...";

function usageError(message) {
  process.stderr.write(`FAIL: ${message}\n${USAGE}\n`);
  process.exit(2);
}

function main(argv) {
  let rootArg = null;
  let normsOnly = false;
  const inputs = [];
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--standard-root") {
      const value = argv[index + 1];
      if (!value || rootArg !== null) usageError(`${arg} には空でない値を一度だけ指定する`);
      rootArg = value;
      index++;
    } else if (arg === "--norms") {
      normsOnly = true;
    } else if (arg === "--help" || arg === "-h") {
      process.stdout.write(`${USAGE}\n`);
      process.exit(0);
    } else if (arg.startsWith("-")) {
      usageError(`不明な引数: ${arg}`);
    } else {
      inputs.push(arg);
    }
  }
  if (inputs.length === 0) usageError("辿る古いパスを一つ以上指定する");
  const root = path.resolve(rootArg ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../../.."));
  for (const dir of NORM_AREAS) {
    if (!isDirectory(path.join(root, dir))) usageError(`標準の root に ${dir} がない: ${root}`);
  }
  const tables = readMoveTables(root);
  const read = makeReader(root);
  const norms = new Set();
  let missing = false;
  for (const input of inputs) {
    const start = normalizeStart(input);
    const { steps, leaves } = traceMoves(root, start, { tables, read });
    const live = leaves.filter((leaf) => !leaf.deleted);
    const deleted = leaves.filter((leaf) => leaf.deleted);
    const absent = live.filter((leaf) => !leaf.exists);
    const realized = new Map(live.filter((leaf) => leaf.exists && leaf.kind === "手段").map((leaf) => [leaf.path, realizedNorms(root, read, leaf.path)]));
    const means = live.filter((leaf) => realized.get(leaf.path)?.length > 0);
    const outside = live.filter((leaf) => leaf.exists && leaf.kind !== "規範" && !means.includes(leaf));
    if (absent.length > 0) missing = true;
    if (normsOnly) {
      for (const leaf of live) if (leaf.exists && leaf.kind === "規範") norms.add(leaf.path);
      for (const sections of realized.values()) for (const section of sections) for (const norm of section.norms) norms.add(norm);
      for (const leaf of absent) process.stderr.write(`MISSING ${leaf.path}（${input} から）: 今の標準に無く、移動表にも行き先が無い\n`);
      continue;
    }
    process.stdout.write(`TRACE ${start}${start === input ? "" : `（入力: ${input}）`}\n`);
    for (const step of steps) process.stdout.write(`  ${step.table}:${step.line} ${step.state}: ${step.from} → ${step.to.join("、") || "（なし）"}\n`);
    for (const leaf of leaves) {
      if (leaf.deleted) {
        process.stdout.write(`  LEAF 削除 ${leaf.path}\n`);
        continue;
      }
      process.stdout.write(`  LEAF ${leaf.kind} ${leaf.exists ? "ある" : "無い"} ${leaf.path}${leaf.keptBySplit ? "（分割の元に残る部分）" : ""}\n`);
      for (const section of realized.get(leaf.path) ?? []) process.stdout.write(`    REALIZES ${section.means} → ${section.norms.join("、")}\n`);
    }
    if (leaves.length > 1) process.stdout.write(`  SPLIT 行き先が ${leaves.length} つある。古い判定と該当箇所で一つを選び、選べなければ確かめられない項目（unverified）にする\n`);
    if (deleted.length > 0) process.stdout.write(`  RETIRED 削除した行き先が ${deleted.length} つある。項目がそこに当たれば、判定が消えた項目（retired）にし、削除の行を根拠にする\n`);
    if (absent.length > 0) process.stdout.write(`  MISSING 今の標準に無く、移動表にも行き先が無い行き先が ${absent.length} つある。Git 履歴で確かめ、確かめられなければ確かめられない項目（unverified）にする\n`);
    if (means.length > 0) process.stdout.write(`  MEANS 規範を実現する手段の行き先が ${means.length} つある。REALIZES の規範の違反のうち、その手段の節を means に持つものと比べる\n`);
    if (outside.length > 0) process.stdout.write(`  OUTSIDE 規範でも、規範を実現する手段でもない行き先が ${outside.length} つある（${outside.map((leaf) => leaf.kind).join("、")}）。規範の違反としては比べない\n`);
  }
  if (normsOnly) for (const norm of norms) process.stdout.write(`${norm}\n`);
  process.exit(missing ? 1 : 0);
}

// 配った先は symlink なので、呼ばれた道も実体へ解いてから比べる。解かないと何もせず終了コード 0 で終わる。
if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) main(process.argv.slice(2));
