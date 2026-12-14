// verify.sh と skill-package-check.sh の回帰テスト。実行: node --test（または verify-test.sh）。
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));

/** 欄の並び。値が null の欄は書かない。 */
const fieldLines = (values) =>
  Object.entries(values)
    .filter(([, value]) => value !== null)
    .map(([label, value]) => `- ${label}: ${value}`)
    .join("\n");

const required = (claim, fields = {}) =>
  `## ${claim}\n\n何をするかを書く。\n\n${fieldLines({ 強さ: "必須", 前提: "永続データがある。", 守るもの: "正しさ。二重に記録すると残高が合わない。", 判定: "兆候がある。", ...fields })}\n`;

const defaulted = (claim, fields = {}) =>
  `## ${claim}\n\n何をするかを書く。\n\n${fieldLines({ 強さ: "既定", 前提: "常に効く。", 引き換え: "費用を払う。", 判定: "兆候がある。", ...fields })}\n`;

const means = (claim, fields = {}) =>
  `## ${claim}\n\nこの言語でのやり方。\n\n${fieldLines({ 実現する: "[a](../../norms/g/a.md)", 判定: "兆候がある。", ...fields })}\n`;

const adoption = (omit = null, extra = "") =>
  `# x\n\n${["用途", "採用", "判断基準", "撤回の契機"]
    .filter((heading) => heading !== omit)
    .map((heading) => `## ${heading}\n\n本文。${heading === "採用" ? extra : ""}\n`)
    .join("\n")}`;

const processDoc = (omit = null) =>
  `# 作業\n\n${["順序", "止める条件", "戻り先", "範囲外"]
    .filter((heading) => heading !== omit)
    .map((heading) => `## ${heading}\n\n本文。\n`)
    .join("\n")}`;

const workRule = (fields = {}) =>
  `## 委譲は四体までにする\n\n本文。\n\n${fieldLines({ 強さ: "既定", 前提: "委譲する。", 引き換え: "並行の速さを失う。", 判定: "五体目を作る。", ...fields })}\n`;

/** process/README.md の一覧。行は [題, slug, 強さ]。 */
const processReadme = (rows = [["委譲は四体までにする", "delegate-limit", "既定"], ["検査を飛ばさない", "run-checks", "必須"]], extra = "") =>
  `# process\n\n[review](./review.md)\n\n| 作業の規律 | 強さ |\n| --- | --- |\n${rows.map(([title, slug, strength]) => `| [${title}](./rules/${slug}.md) | ${strength} |\n`).join("")}${extra}`;

const skill = (name, description) => `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${name}\n`;

/** 検査を通る最小の標準。 */
function validStandard() {
  return {
    "README.md": "# 標準\n\n[規範](./norms/) [群の索引](./norms/README.md) [外部](https://example.com/x.md) [節](#用語)\n\n```markdown\n[壊れたリンクでも fence の中は見ない](./missing.md)\n```\n\n`[inline code も見ない](./missing.md)`\n",
    "CONTRIBUTING.md": `# 貢献\n\n[README の節](./README.md#用語)\n\n${workRule()}`,
    "norms/README.md": "# norms\n\n- [g](./g/)\n- [c](c/README.md)\n",
    "norms/g/README.md": "# g\n\n[e](./e.md) と [f](./f.md) は対立する。説明の文のリンクには強さを書かない。\n\n- [規範 a](./a.md) — 必須\n- [規範 e](./e.md) — 既定\n- [規範 f](./f.md) — 既定\n",
    "norms/g/a.md": `${required("規範 a を言い切る")}\n### 例\n\n\`\`\`text\n- 強さ: 不正\n\`\`\`\n`,
    "norms/g/e.md": defaulted("規範 e を言い切る", { 対立する: "[f](./f.md)" }),
    "norms/g/f.md": defaulted("規範 f を言い切る", { 対立する: "[e](./e.md)" }),
    "norms/c/README.md": "# c\n\n- [保証 b](b.md) — 既定\n- [保証 d](./d.md#anchor) — 必須\n",
    "norms/c/b.md": defaulted("保証 b を言い切る", { 実現する: "[d](./d.md)", 詳細化する: "[e](../g/e.md)" }),
    "norms/c/d.md": required("保証 d を言い切る", { 守るもの: "正しさ、契約。外の利用側の読む値が変わる。", 詳細化する: "[a](../g/a.md)" }),
    "structure/README.md": "# structure\n\n[tools](../tools/build/)\n\n- 判定: README の欄は手段として数えない。\n",
    "structure/core/layout.md": `# core\n\n## フォルダ構成\n\n概観の表。\n\n${means("core は use-case を持つ")}`,
    "tools/README.md": "# tools\n",
    "tools/build/README.md": "# build\n\n[x](./x.md)\n",
    "tools/build/x.md": adoption(null, "\n\n現行の設定（2026-12-02 確認、x 1.2.3）:\n\n- 既定は無効。\n"),
    "languages/README.md": "# languages\n\n現行の設定は採用ファイルに置く。\n",
    "languages/rust/README.md": "# rust\n",
    "languages/rust/formation.md": `# formation\n\n## 概要\n\n概要。\n\n${means("型で封じる")}\n${means("所有を分ける", { 前提: "共有がある。", 実現する: "[a](../../norms/g/a.md)、[d](../../norms/c/d.md)" })}`,
    "languages/rust/axum.md": adoption(),
    "process/README.md": processReadme(),
    "process/review.md": processDoc(),
    "process/rules/delegate-limit.md": workRule({ 詳細化する: "[e](../../norms/g/e.md)" }),
    "process/rules/run-checks.md": required("検査を飛ばさない", { 前提: "変更を渡す。", 守るもの: "正しさ。検査を飛ばした変更が壊れたまま渡る。" }),
    "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nnorms/c/old.md\tnorms/c/d.md\t統合\t同じ保証を言っていた\nnorms/c/gone.md\t\t削除\t規範の外の知識\nnorms/c/split.md\tnorms/c/b.md、norms/c/d.md#x\t分割\t強さが違う二つを持っていた\n",
    "skills/demo/SKILL.md": skill("demo", "あ".repeat(100)),
    "skills/demo/scripts/run.mjs": "export const ok = 1;\n",
    "skills/demo/scripts/run.sh": "#!/usr/bin/env bash\necho ok\n",
  };
}

function makeStandard(overrides = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "standard-verify-test."));
  const files = { ...validStandard(), ...overrides };
  for (const [file, content] of Object.entries(files)) {
    if (content === null) continue;
    fs.mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }
  return root;
}

function run(script, args) {
  const result = spawnSync("bash", [path.join(SCRIPTS, script), ...args], { encoding: "utf8" });
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}

const verify = (root, ...args) => run("verify.sh", ["--standard-root", root, ...args]);

function expectRejected(overrides, pattern, ...args) {
  const root = makeStandard(overrides);
  try {
    const result = verify(root, ...args);
    assert.equal(result.status, 1, result.output);
    assert.match(result.output, pattern);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

test("正しい標準を受理する", () => {
  const root = makeStandard();
  try {
    const result = verify(root);
    assert.equal(result.status, 0, result.output);
    assert.doesNotMatch(result.output, /FAIL/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("リンク先のないファイルとディレクトリへの相対リンクを拒否する", () => {
  expectRejected({ "README.md": "# 標準\n\n[x](./missing.md)\n" }, /README\.md:3: リンク先がない: \.\/missing\.md/);
  expectRejected({ "docs/guide.md": "# g\n\n[d](./nowhere/)\n" }, /docs\/guide\.md:3: リンク先がない: \.\/nowhere\//);
});

test("規範の欄の欠落、強さの不正な値、欄の重複を拒否する", () => {
  expectRejected({ "norms/g/a.md": required("規範 a", { 前提: null }) }, /norms\/g\/a\.md:1: 「規範 a」に `- 前提:` の欄がない/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 判定: null }) }, /`- 判定:` の欄がない/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 強さ: "推奨" }) }, /強さは `必須` か `既定` のどちらか一語にする/);
  expectRejected({ "norms/g/a.md": `${required("規範 a")}- 判定: 二つ目。\n` }, /「規範 a」に `- 判定:` が複数ある/);
  expectRejected({ "norms/g/a.md": `${required("規範 a")}\n## 二つ目\n` }, /H2 はちょうど一つにする（2 個ある）/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 前提: null, 適用: "常に。" }) }, /`- 適用:` は `- 前提:` に改めた/);
  expectRejected({ "process/rules/run-checks.md": required("検査を飛ばさない", { 判定: null }) }, /process\/rules\/run-checks\.md:1: 「検査を飛ばさない」に `- 判定:` の欄がない/);
});

test("必須は守るものを目的の語で持ち、既定は守るものを持たず引き換えを持つ", () => {
  expectRejected({ "norms/g/a.md": required("規範 a", { 守るもの: null }) }, /必須の「規範 a」に `- 守るもの:` がない/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 守るもの: "変更の容易さ。直しにくい。" }) }, /守るものは「正しさ」「安全とセキュリティ」「法令と個人情報」「契約」の一つ以上/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 守るもの: "正しさ" }) }, /「。」の後に壊れ方を書く/);
  expectRejected({ "norms/c/b.md": defaulted("保証 b", { 守るもの: "正しさ。壊れる。" }) }, /既定の規範は `- 守るもの:` を持たない/);
  expectRejected({ "norms/c/b.md": defaulted("保証 b", { 引き換え: null }) }, /既定の「保証 b」に `- 引き換え:` がない/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 実現する: "[d](../c/d.md)" }) }, /`- 実現する:` は既定のやり方を書く既定の規範だけが持つ/);
  expectRejected({ "process/rules/run-checks.md": required("検査を飛ばさない", { 守るもの: null }) }, /process\/rules\/run-checks\.md:1: 必須の「検査を飛ばさない」に `- 守るもの:` がない/);
});

test("規範の識別子は norms の群をまたいで一意にする", () => {
  expectRejected({ "norms/c/a.md": defaulted("同名の規範"), "norms/c/README.md": "# c\n\n- [b](b.md) — 既定\n- [d](./d.md) — 必須\n- [a](./a.md) — 既定\n" }, /識別子 a が .* と重なる/);
});

test("規範と作業の規律の識別子は norms と process/rules をまたいで一意にする", () => {
  expectRejected(
    { "norms/c/run-checks.md": defaulted("同名の規範"), "norms/c/README.md": "# c\n\n- [b](b.md) — 既定\n- [d](./d.md) — 必須\n- [r](./run-checks.md) — 既定\n" },
    /process\/rules\/run-checks\.md: 識別子 run-checks が norms\/c\/run-checks\.md と重なる/,
  );
});

test("手段の節は実現すると判定を持ち、強さと守るものを持たない", () => {
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 実現する: null })}` }, /languages\/rust\/formation\.md:3: 手段の節「型で封じる」に `- 実現する:` がない/);
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 判定: null })}` }, /手段の節「型で封じる」に `- 判定:` がない/);
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 強さ: "必須" })}` }, /手段の節「型で封じる」は `- 強さ:` を持たない/);
  expectRejected({ "structure/core/layout.md": `# core\n\n${means("core に置く", { 守るもの: "正しさ。壊れる。" })}` }, /手段の節「core に置く」は `- 守るもの:` を持たない/);
  expectRejected({ "tools/build/x.md": `${adoption()}\n### 規律\n\n- 適用: 常に。\n- 判定: 兆候。\n- 実現する: [a](../../norms/g/a.md)\n` }, /tools\/build\/x\.md:\d+: `- 適用:` は `- 前提:` に改めた/);
});

test("関係の先は規範か作業の規律でなければならず、リンクを持つ", () => {
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 実現する: "[core](../../structure/core/layout.md)" })}` }, /`- 実現する:` の先 \.\.\/\.\.\/structure\/core\/layout\.md が norms の規範か process\/rules の作業の規律ではない/);
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 実現する: "冪等の規範" })}` }, /`- 実現する:` に規範へのリンクがない/);
  expectRejected({ "norms/c/b.md": defaulted("保証 b", { 詳細化する: "[b](./b.md)" }) }, /`- 詳細化する:` が自分自身を指す/);
  expectRejected({ "process/rules/delegate-limit.md": workRule({ 実現する: "[g](../../norms/g/README.md)" }) }, /process\/rules\/delegate-limit\.md:\d+: `- 実現する:` の先 .* が norms の規範か process\/rules の作業の規律ではない/);
  expectRejected({ "CONTRIBUTING.md": `# 貢献\n\n${workRule({ 実現する: "[review](./process/review.md)" })}` }, /CONTRIBUTING\.md:\d+: `- 実現する:` の先 .* が norms の規範か process\/rules の作業の規律ではない/);
});

test("詳細化するの循環と、片側だけの対立、必須との対立を拒否する", () => {
  expectRejected({ "norms/g/a.md": required("規範 a", { 詳細化する: "[d](../c/d.md)" }) }, /`- 詳細化する:` が循環する: norms\/c\/d\.md → norms\/g\/a\.md → norms\/c\/d\.md/);
  expectRejected({ "norms/g/f.md": defaulted("規範 f") }, /norms\/g\/e\.md:\d+: 対立が片側だけにある/);
  expectRejected({ "norms/g/e.md": defaulted("規範 e", { 対立する: "[f](./f.md)、[a](./a.md)" }) }, /対立の先 norms\/g\/a\.md が必須/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 対立する: "[e](./e.md)" }) }, /必須の規範は `- 対立する:` を持たない/);
});

test("一覧の欠落、強さの食い違い、存在しない規範へのリンク、群のフォルダの未掲載を拒否する", () => {
  expectRejected({ "norms/g/README.md": "# g\n\n- [規範 a](./a.md) — 必須\n- [規範 e](./e.md) — 既定\n" }, /norms\/g\/README\.md: 規範 f\.md を一覧（箇条か表の行）に載せていない/);
  expectRejected({ "norms/g/README.md": "# g\n\n- [規範 a](./a.md) — 必須\n- [規範 e](./e.md) — 既定\n\n説明の文から [f](./f.md) を指すだけでは載せたことにならない。\n" }, /規範 f\.md を一覧（箇条か表の行）に載せていない/);
  expectRejected({ "norms/g/README.md": "# g\n\n- [規範 a](./a.md) — 既定\n- [規範 e](./e.md) — 既定\n- [規範 f](./f.md) — 既定\n" }, /norms\/g\/README\.md:3: a\.md の強さを 必須 と書いていない/);
  expectRejected({ "norms/c/README.md": "# c\n\n- [b](b.md) — 既定\n- [d](./d.md) — 必須\n- [z](./z.md)\n" }, /存在しない規範をリンクしている: \.\/z\.md/);
  expectRejected({ "norms/README.md": "# norms\n\n- [g](./g/)\n" }, /norms\/README\.md: 群のフォルダ norms\/c\/ へのリンクがない/);
  expectRejected({ "norms/README.md": null }, /norms\/README\.md: README\.md がない/);
  expectRejected({ "norms/c/README.md": null, "norms/README.md": "# norms\n\n- [g](./g/)\n- [c](./c/)\n" }, /norms\/c\/README\.md: README\.md がない/);
});

test("process/README.md が process/rules の作業の規律を強さ付きで一覧に載せていないと拒否する", () => {
  expectRejected({ "process/README.md": processReadme([["委譲は四体までにする", "delegate-limit", "既定"]]) }, /process\/README\.md: 作業の規律 run-checks\.md を一覧（箇条か表の行）に載せていない/);
  expectRejected(
    { "process/README.md": processReadme([["委譲は四体までにする", "delegate-limit", "既定"]], "\n本文から [検査](./rules/run-checks.md) を指すだけでは載せたことにならない。\n") },
    /作業の規律 run-checks\.md を一覧（箇条か表の行）に載せていない/,
  );
  expectRejected({ "process/README.md": processReadme([["委譲は四体までにする", "delegate-limit", "既定"], ["検査を飛ばさない", "run-checks", "既定"]]) }, /process\/README\.md:\d+: run-checks\.md の強さを 必須 と書いていない/);
  expectRejected(
    { "process/README.md": processReadme([["委譲は四体までにする", "delegate-limit", "既定"], ["検査を飛ばさない", "run-checks", "必須"], ["消えた規律", "gone", "既定"]]) },
    /存在しない作業の規律をリンクしている: \.\/rules\/gone\.md/,
  );
});

test("採用ファイルの見出しの欠落と、日付と版のない現行の設定を拒否する", () => {
  expectRejected({ "tools/build/x.md": adoption("判断基準") }, /tools\/build\/x\.md: 見出し `## 判断基準` がない/);
  expectRejected({ "tools/build/x.md": adoption(null, "\n\n現行の設定:\n\n- 既定は無効。\n") }, /tools\/build\/x\.md:\d+: 「現行の設定」に確かめた日付と版を書く/);
  expectRejected({ "tools/build/y.md": "# y\n\n本文。\n" }, /tools\/build\/y\.md: tools のファイルは採用ファイルで、見出し `## 用途` を持つ/);
});

test("process の見出しの欠落と、改訂の規律の欄の誤りを拒否する", () => {
  expectRejected({ "process/review.md": processDoc("戻り先") }, /process\/review\.md: 見出し `## 戻り先` がない/);
  expectRejected({ "CONTRIBUTING.md": `# 貢献\n\n${workRule({ 強さ: "必須" })}` }, /改訂の規律「委譲は四体までにする」の強さは既定にする/);
  expectRejected({ "CONTRIBUTING.md": `# 貢献\n\n${workRule({ 引き換え: null })}` }, /CONTRIBUTING\.md:3: 「委譲は四体までにする」に `- 引き換え:` の欄がない/);
  expectRejected({ "CONTRIBUTING.md": `# 貢献\n\n${workRule({ 守るもの: "正しさ。壊れる。" })}` }, /改訂の規律「委譲は四体までにする」は `- 守るもの:` を持たない/);
});

test("process/README.md と process/<work>.md に `- 強さ:` の節があると拒否する", () => {
  expectRejected({ "process/README.md": `${processReadme()}\n${workRule()}` }, /process\/README\.md:\d+: 「委譲は四体までにする」が `- 強さ:` を持つ（作業の規律は process\/rules\/ に一規律一ファイルで置く）/);
  expectRejected({ "process/review.md": `${processDoc()}\n### 規律\n\n- 強さ: 既定\n- 前提: 常に。\n- 引き換え: 費用。\n- 判定: 兆候。\n` }, /process\/review\.md:\d+: 「規律」が `- 強さ:` を持つ（作業の規律は process\/rules\/ に一規律一ファイルで置く）/);
});

test("移動表の残った旧いパス、無い新しいパス、不正な状態、理由の欠落を拒否する", () => {
  const moves = (row) => ({ "docs/moves-20261202.tsv": `旧パス\t新パス\t状態\t理由\n${row}\n` });
  expectRejected(moves("norms/c/b.md\tnorms/c/d.md\t統合\t重複"), /docs\/moves-20261202\.tsv:2: 旧いパス norms\/c\/b\.md がまだある/);
  const root = makeStandard(moves("norms/c/b.md\tnorms/c/d.md\t分割\t前提の違う判断を分けた"));
  try {
    assert.equal(verify(root, "--only", "moves").status, 0, "分割は旧い識別子が残ってよい");
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
  expectRejected(moves("norms/c/old.md\tnorms/c/none.md\t移動\t置き場"), /新しいパス norms\/c\/none\.md がない/);
  expectRejected(moves("norms/c/old.md\tnorms/c/d.md\t改名\t置き場"), /状態「改名」は 移動・統合・分割・削除 のどれかにする/);
  expectRejected(moves("norms/c/old.md\tnorms/c/d.md\t移動\t"), /理由がない/);
  expectRejected({ "docs/moves-20261202.tsv": "old\tnew\nnorms/c/old.md\tnorms/c/d.md\n" }, /見出しの行は/);
});

test("移動表の無い新しいパスは、後の移動表がそれを移した先で解決する", () => {
  const tables = (earlier, later) => ({
    "docs/moves-20261202.tsv": `旧パス\t新パス\t状態\t理由\n${earlier}\n`,
    "docs/moves-20261215.tsv": `旧パス\t新パス\t状態\t理由\n${later}\n`,
  });
  const accepted = (overrides, message) => {
    const root = makeStandard(overrides);
    try {
      const result = verify(root, "--only", "moves");
      assert.equal(result.status, 0, `${message}\n${result.output}`);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  };
  accepted(tables("concerns/c/old.md\tconcerns/c/mid.md#x\t移動\t置き場", "concerns/c/mid.md\tnorms/c/d.md\t移動\t置き場を一つにした"), "後の表で移された先があれば解決する");
  accepted(
    {
      ...tables("concerns/c/old.md\tconcerns/c/mid.md\t移動\t置き場", "concerns/c/mid.md\tconcerns/c/last.md、norms/c/b.md\t分割\t二つに分けた"),
      "docs/moves-20261220.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/c/last.md\tnorms/c/d.md\t移動\t置き場を一つにした\n",
    },
    "連鎖を何段でも辿る",
  );
  accepted(tables("concerns/c/old.md\tconcerns/c/mid.md\t移動\t置き場", "concerns/c/mid.md\t\t削除\t規範の外の知識"), "後の表で削除で終われば解決する");
  expectRejected(tables("concerns/c/old.md\tconcerns/c/mid.md\t移動\t置き場", "concerns/c/mid.md\tnorms/c/none.md\t移動\t置き場"), /docs\/moves-20261202\.tsv:2: 新しいパス concerns\/c\/mid\.md がない/);
  expectRejected(tables("concerns/c/mid.md\tnorms/c/d.md\t移動\t置き場", "concerns/c/old.md\tconcerns/c/mid.md\t移動\t置き場"), /docs\/moves-20261215\.tsv:2: 新しいパス concerns\/c\/mid\.md がない/);
});

test("Skill の name とディレクトリ名の不一致と、100 字を超える description を拒否する", () => {
  expectRejected({ "skills/demo/SKILL.md": skill("other", "短い説明。") }, /skills\/demo\/SKILL\.md: frontmatter の name（other）がディレクトリ名 demo と一致しない/);
  expectRejected({ "skills/demo/SKILL.md": skill("demo", "あ".repeat(101)) }, /description が 101 字ある（100 字以内）/);
  expectRejected({ "skills/demo/SKILL.md": `---\nname: demo\ndescription: >\n  ${"い".repeat(60)}\n  ${"う".repeat(60)}\n---\n` }, /description が 121 字ある/);
  expectRejected({ "skills/demo/SKILL.md": "# demo\n" }, /skills\/demo\/SKILL\.md: YAML frontmatter がない/);
});

test("--only で検査を絞り、絞った検査だけを報告する", () => {
  const root = makeStandard({ "README.md": "# 標準\n\n[x](./missing.md)\n" });
  try {
    const result = verify(root, "--only", "norms,relations");
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /PASS norms[\s\S]*PASS relations/);
    assert.doesNotMatch(result.output, /links/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("不正な引数と標準でない root を使用法の誤りとして拒否する", () => {
  const root = makeStandard({ "process/review.md": null });
  try {
    for (const args of [["--unknown"], ["--strict"], ["--only", "nope"], ["--standard-root", root, "--standard-root", root]]) {
      assert.equal(run("verify.sh", args).status, 2, args.join(" "));
    }
    fs.rmSync(path.join(root, "norms"), { recursive: true });
    const result = verify(root);
    assert.equal(result.status, 2);
    assert.match(result.output, /標準の root に norms がない/);
    assert.equal(run("verify.sh", ["--standard-root", path.join(root, "missing")]).status, 2);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("skill-package-check は frontmatter と script の構文を検査する", () => {
  const root = makeStandard();
  try {
    const valid = run("skill-package-check.sh", ["--standard-root", root]);
    assert.equal(valid.status, 0, valid.output);
    assert.match(valid.output, /PASS skills[\s\S]*PASS syntax/);

    fs.writeFileSync(path.join(root, "skills/demo/scripts/run.mjs"), "export const = ;\n");
    fs.writeFileSync(path.join(root, "skills/demo/scripts/run.sh"), "if then\n");
    const broken = run("skill-package-check.sh", ["--standard-root", root]);
    assert.equal(broken.status, 1, broken.output);
    assert.match(broken.output, /構文エラー: .*run\.mjs/);
    assert.match(broken.output, /構文エラー: .*run\.sh/);

    fs.writeFileSync(path.join(root, "skills/demo/SKILL.md"), skill("demo", "あ".repeat(101)));
    assert.match(run("skill-package-check.sh", ["--standard-root", root]).output, /description が 101 字ある/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
