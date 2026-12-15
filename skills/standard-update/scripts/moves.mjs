#!/usr/bin/env node
// 移動表の連鎖を辿る。旧いパス（基線台帳や旧い報告が指す規範）ごとに、docs/moves-*.tsv の行を、現存する中継先の分割の行と、
// 分割で元のパスに残った部分まで辿り、行き先の葉を、規範、作業の規律、手段、それ以外に分けて示す。
// 分割の葉が二つ以上なら、どれに当たるかは旧い判定と該当箇所で選ぶ。
// 照合の単位は規範（norms/<群>/<規範>.md）だけで、ほかの種類の葉は規範の違反として比べない。
// 今の標準に無い葉が一つでもあれば exit 1、引数の誤りは exit 2。
// usage: moves.mjs [--standard-root ROOT] [--from REV] PATH...
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MEANS_AREAS, NORMS_DIR, RULES_DIR, isDirectory, makeReader, movePathExists, readMoveTables } from "./standard-model.mjs";

/** 移動表のパスの種類。規範と作業の規律だけが照合の単位になる。 */
export function pathKind(target) {
  const file = target.replace(/#.*$/, "");
  const parts = file.split("/");
  if (parts[0] === NORMS_DIR && parts.length === 3 && file.endsWith(".md") && parts[2] !== "README.md") return "規範";
  if (file.startsWith(`${RULES_DIR}/`) && file.endsWith(".md") && !file.endsWith("/README.md")) return "作業の規律";
  if (MEANS_AREAS.includes(parts[0])) return "手段";
  return "それ以外";
}

/** REV の時点の移動表の行（`表のパス\t行の文字`）。REV にその表が無ければ行も無い。 */
function rowsAt(root, rev, tables) {
  const known = new Set();
  for (const { file } of tables) {
    let text;
    try {
      text = execFileSync("git", ["-C", root, "show", `${rev}:${file}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
    } catch {
      continue;
    }
    for (const line of text.split(/\r?\n/).slice(1)) if (line !== "") known.add(`${file}\t${line}`);
  }
  return known;
}

/**
 * 旧いパスから移動表の行を辿る。返り値は { steps, leaves }。
 * steps は辿った行（表、行番号、状態、旧パス、新パス）、leaves は行き先の葉 { path, kind, exists, deleted, keptBySplit }。
 * 行は、今いる表と後の表から、旧パスが今のパスに一致するもの（節のパスならファイルの行も）を探す。現存するパスでも行を探す。
 * ファイルのパスなら、その節（`file#…`）を外へ移した行も分かれた枝として辿り、ファイルの残りは元のパスの葉に残る。
 * 分割の行が新パスに元のパスを並べなくても、元のパスが今あるか、後の行（同じ表を含む）で元のパスが移るなら、元に残った部分として辿る。
 * 2026-12-02 の表には、元に一部を残す分割で元を並べない行がある。元に残った部分の印（keptBySplit）は、その後の分割でない行でも保つ。
 * 同じ行は一つの経路で二度辿らないので、分割で元のパスが自分に残る行でも終わる。別の枝が同じ行に合流したら、その行の先も枝ごとに辿る。
 * 辿った行と葉は初めに現れた順に一度だけ返し、元に残った部分の印は、どれかの枝で付けば付ける。`skip` に入る行（起点の版にすでにあった行）は辿らない。
 */
export function traceMoves(root, start, { tables = readMoveTables(root), read = makeReader(root), skip = new Set() } = {}) {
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
  const openRows = (onPath, table) => table.rows.filter((candidate) => !onPath.has(`${table.file}:${candidate.at}`) && !skip.has(`${table.file}\t${candidate.raw}`));
  const movesLater = (onPath, current, tableIndex) => {
    const file = current.replace(/#.*$/, "");
    return tables.slice(tableIndex).some((table) => openRows(onPath, table).some((candidate) => candidate.oldPath === current || candidate.oldPath === file));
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
      const row = open.find((candidate) => candidate.oldPath === current || candidate.oldPath === file);
      if (!row) continue;
      const branch = take(onPath, table, row);
      if (row.state === "削除" || row.targets.length === 0) {
        addLeaf({ path: current, kind: pathKind(current), exists: false, deleted: true, keptBySplit: false });
        return;
      }
      const split = row.state === "分割";
      const keptUnlisted = split && !row.targets.includes(row.oldPath) && (movePathExists(root, read, row.oldPath) || movesLater(branch, row.oldPath, index));
      for (const target of row.targets) walk(target, index, split ? target === row.oldPath : keptBySplit, branch);
      if (keptUnlisted) walk(row.oldPath, index, true, branch);
      return;
    }
    addLeaf({ path: current, kind: pathKind(current), exists: movePathExists(root, read, current), deleted: false, keptBySplit });
  };
  walk(start, 0, false, new Set());
  return { steps: [...steps.values()], leaves: [...leaves.values()] };
}

const USAGE = "usage: moves.mjs [--standard-root ROOT] [--from REV] PATH...";

function usageError(message) {
  process.stderr.write(`FAIL: ${message}\n${USAGE}\n`);
  process.exit(2);
}

function main(argv) {
  let rootArg = null;
  let from = null;
  const starts = [];
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === "--standard-root" || arg === "--from") {
      const value = argv[index + 1];
      if (!value || (arg === "--from" ? from : rootArg) !== null) usageError(`${arg} には空でない値を一度だけ指定する`);
      if (arg === "--from") from = value;
      else rootArg = value;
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
  if (starts.length === 0) usageError("辿る旧いパスを一つ以上指定する");
  const root = path.resolve(rootArg ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../../.."));
  if (!isDirectory(path.join(root, NORMS_DIR))) usageError(`標準の root に ${NORMS_DIR} がない: ${root}`);
  const tables = readMoveTables(root);
  const read = makeReader(root);
  let skip = new Set();
  if (from !== null) {
    try {
      execFileSync("git", ["-C", root, "rev-parse", "--verify", "--quiet", `${from}^{commit}`], { stdio: "ignore" });
    } catch {
      usageError(`--from の revision を標準の Git 履歴で解決できない: ${from}`);
    }
    skip = rowsAt(root, from, tables);
  }
  let missing = false;
  for (const start of starts) {
    const { steps, leaves } = traceMoves(root, start, { tables, read, skip });
    process.stdout.write(`TRACE ${start}\n`);
    for (const step of steps) process.stdout.write(`  ${step.table}:${step.line} ${step.state}: ${step.from} → ${step.to.join("、") || "（なし）"}\n`);
    for (const leaf of leaves) {
      const state = leaf.deleted ? "削除" : leaf.exists ? "ある" : "無い";
      process.stdout.write(`  LEAF ${leaf.kind} ${state} ${leaf.path}${leaf.keptBySplit ? "（分割の元に残る部分）" : ""}\n`);
      if (!leaf.deleted && !leaf.exists) missing = true;
    }
    const live = leaves.filter((leaf) => !leaf.deleted);
    if (live.length > 1) process.stdout.write(`  SPLIT 行き先が ${live.length} つある。旧い判定と該当箇所で一つを選び、選べなければ照合できない項目にする\n`);
    const absent = live.filter((leaf) => !leaf.exists);
    if (absent.length > 0) process.stdout.write(`  MISSING 今の標準に無く、移動表にも行き先が無い行き先が ${absent.length} つある。Git 履歴で確かめ、確かめられなければ照合できない項目にする\n`);
    const outside = live.filter((leaf) => leaf.exists && leaf.kind !== "規範");
    if (outside.length > 0) process.stdout.write(`  OUTSIDE 規範でない行き先が ${outside.length} つある（${outside.map((leaf) => leaf.kind).join("、")}）。規範の違反としては比べない\n`);
  }
  process.exit(missing ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
