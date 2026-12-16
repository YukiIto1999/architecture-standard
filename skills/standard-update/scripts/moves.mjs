#!/usr/bin/env node
// 移動表の連鎖を辿る。古いパス（ベースラインや古い報告が指す規範）ごとに、docs/moves-*.tsv の行を、現存する途中の移動先の分割の行と、
// 分割で元のパスに残った部分まで辿り、行き先の葉を、規範、手段、それ以外に分けて示す。
// 分割の葉が二つ以上なら、どれに当たるかは古い判定と該当箇所で選ぶ。
// 照合の単位は規範（principles/<主題>/<規範>.md、concerns/<関心>/<規範>.md）だけで、ほかの種類の葉は規範の違反として比べない。
// 今の標準に無い葉が一つでもあれば exit 1、引数の誤りは exit 2。
// usage: moves.mjs [--standard-root ROOT] PATH...
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MEANS_DIR, NORM_AREAS, isDirectory, isNormFile, makeReader, movePathExists, readMoveTables } from "./standard-model.mjs";

/** 移動表のパスの種類。規範だけが照合の単位になる。 */
export function pathKind(target) {
  const file = target.replace(/#.*$/, "");
  if (isNormFile(file)) return "規範";
  if (file.startsWith(`${MEANS_DIR}/`)) return "手段";
  return "それ以外";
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
    addLeaf({ path: current, kind: pathKind(current), exists: movePathExists(root, read, current), deleted: false, keptBySplit });
  };
  walk(start, 0, false, new Set());
  return { steps: [...steps.values()], leaves: [...leaves.values()] };
}

const USAGE = "usage: moves.mjs [--standard-root ROOT] PATH...";

function usageError(message) {
  process.stderr.write(`FAIL: ${message}\n${USAGE}\n`);
  process.exit(2);
}

function main(argv) {
  let rootArg = null;
  const starts = [];
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--standard-root") {
      const value = argv[index + 1];
      if (!value || rootArg !== null) usageError(`${arg} には空でない値を一度だけ指定する`);
      rootArg = value;
      index++;
    } else if (arg === "--help" || arg === "-h") {
      process.stdout.write(`${USAGE}\n`);
      process.exit(0);
    } else if (arg.startsWith("-")) {
      usageError(`不明な引数: ${arg}`);
    } else {
      starts.push(arg.replace(/^\.\//, ""));
    }
  }
  if (starts.length === 0) usageError("辿る古いパスを一つ以上指定する");
  const root = path.resolve(rootArg ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../../.."));
  for (const dir of NORM_AREAS) {
    if (!isDirectory(path.join(root, dir))) usageError(`標準の root に ${dir} がない: ${root}`);
  }
  const tables = readMoveTables(root);
  const read = makeReader(root);
  let missing = false;
  for (const start of starts) {
    const { steps, leaves } = traceMoves(root, start, { tables, read });
    process.stdout.write(`TRACE ${start}\n`);
    for (const step of steps) process.stdout.write(`  ${step.table}:${step.line} ${step.state}: ${step.from} → ${step.to.join("、") || "（なし）"}\n`);
    for (const leaf of leaves) {
      const state = leaf.deleted ? "削除" : leaf.exists ? "ある" : "無い";
      process.stdout.write(`  LEAF ${leaf.kind} ${state} ${leaf.path}${leaf.keptBySplit ? "（分割の元に残る部分）" : ""}\n`);
      if (!leaf.deleted && !leaf.exists) missing = true;
    }
    const live = leaves.filter((leaf) => !leaf.deleted);
    if (live.length > 1) process.stdout.write(`  SPLIT 行き先が ${live.length} つある。古い判定と該当箇所で一つを選び、選べなければ照合できない項目にする\n`);
    const absent = live.filter((leaf) => !leaf.exists);
    if (absent.length > 0) process.stdout.write(`  MISSING 今の標準に無く、移動表にも行き先が無い行き先が ${absent.length} つある。Git 履歴で確かめ、確かめられなければ照合できない項目にする\n`);
    const outside = live.filter((leaf) => leaf.exists && leaf.kind !== "規範");
    if (outside.length > 0) process.stdout.write(`  OUTSIDE 規範でない行き先が ${outside.length} つある（${outside.map((leaf) => leaf.kind).join("、")}）。規範の違反としては比べない\n`);
  }
  process.exit(missing ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
