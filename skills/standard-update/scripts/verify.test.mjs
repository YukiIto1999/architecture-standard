// verify.sh、index.mjs、moves.mjs、skill-package-check.sh の回帰テスト。実行: node --test（または verify-test.sh）。
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { writeIndexes } from "./index.mjs";

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));

/** 欄の並び。値が null の欄は書かない。 */
const fieldLines = (values) =>
  Object.entries(values)
    .filter(([, value]) => value !== null)
    .map(([label, value]) => `- ${label}: ${value}`)
    .join("\n");

const required = (claim, fields = {}) =>
  `## ${claim}\n\n何をするかを書く。\n\n${fieldLines({ 強さ: "必須", 前提: "`永続データ: 作り直せない`。二重に記録しうる。", 守るもの: "正しさ。二重に記録すると残高が合わない。", 判定: "兆候がある。", ...fields })}\n`;

const defaulted = (claim, fields = {}) =>
  `## ${claim}\n\n何をするかを書く。\n\n${fieldLines({ 強さ: "既定", 前提: "常に効く。", 引き換え: "費用を払う。", 判定: "兆候がある。", ...fields })}\n`;

const means = (claim, fields = {}) =>
  `## ${claim}\n\nこの言語でのやり方。\n\n${fieldLines({ 実現する: "[a](../../norms/g/a.md)", 判定: "兆候がある。", ...fields })}\n`;

/** 規範 a の H3（誤りやすい点、依る事実、例）。 */
const NORM_A_SUBSECTIONS =
  "### 誤りやすい点\n\n本文。\n\n### 依る事実\n\n- RFC 9110 は冪等の方法を定める\n  （RFC 9110 section 9.2.2、2026-12-01 確認）。\n- 二つ目の事実（製品の文書、2026-12-02 確認）\n\n### 例\n\n```text\n- 強さ: 不正\n### 見出しでもない\n```\n";

const adoption = (omit = null, extra = "") =>
  `# x\n\n${["用途", "採用", "判断基準", "撤回の契機"]
    .filter((heading) => heading !== omit)
    .map((heading) => `## ${heading}\n\n本文。${heading === "採用" ? extra : ""}\n`)
    .join("\n")}`;

const STAGES = "### 性質を確かめる\n\n[g](../norms/g/README.md) と [c](../norms/c/) を読む。\n";

const processDoc = (omit = null, order = STAGES) =>
  `# 作業\n\n${["順序", "止める条件", "戻り先", "範囲外"]
    .filter((heading) => heading !== omit)
    .map((heading) => `## ${heading}\n\n${heading === "順序" ? order : "本文。\n"}`)
    .join("\n")}`;

const workRule = (fields = {}) =>
  `## 委譲は四体までにする\n\n本文。\n\n${fieldLines({ 強さ: "既定", 前提: "委譲する。", 引き換え: "並行の速さを失う。", 判定: "五体目を作る。", ...fields })}\n`;

/** process/README.md の一覧。行は [題, slug, 強さ]。 */
const processReadme = (rows = [["委譲は四体までにする", "delegate-limit", "既定"], ["検査を飛ばさない", "run-checks", "必須"]], extra = "") =>
  `# process\n\n[review](./review.md)\n\n| 作業の規律 | 強さ |\n| --- | --- |\n${rows.map(([title, slug, strength]) => `| [${title}](./rules/${slug}.md) | ${strength} |\n`).join("")}${extra}`;

const skill = (name, description) => `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${name}\n`;

const VOCABULARY_ROWS = [
  "| 永続データ | なし / 作り直せる / 作り直せない | 残すデータ |",
  "| 利用者 | 所有者だけ / 不特定 | 使う人 |",
  "| 外の利用側 | いない / いる | 形に依存する相手 |",
  "| 停止 | 許す / 許さない | 計画した停止 |",
];

const rootReadme = (rows = VOCABULARY_ROWS, header = "| 性質 | 値 | 意味 |") =>
  [
    "# 標準",
    "",
    "[規範](./norms/) [群の索引](./norms/README.md) [外部](https://example.com/x.md) [節](#用語) [二つ目](#用語-1) [API](#api-の形を決める) [型](#型操作失敗を決める)",
    `[リンク付き](#x-と-y) [符号化](#${encodeURIComponent("用語")}) [フォルダの見出し](./norms/g/#規範) [md 以外](./skills/demo/scripts/run.sh#L1) [索引](./norms/premises.md#外の利用側)`,
    "",
    "```markdown",
    "[壊れたリンクでも fence の中は見ない](./missing.md#無い)",
    "```",
    "",
    "`[inline code も見ない](./missing.md)`",
    "",
    "## 用語",
    "",
    "## API の形を決める",
    "",
    "### 型、操作、失敗を決める",
    "",
    "### [x](./norms/README.md) と `y`",
    "",
    "## 用語",
    "",
    "### 前提の語彙",
    "",
    "前提は `性質: 値` で書く。`利用者: 誰か` と root の README に書いても照合しない。",
    "",
    header,
    "|---|---|---|",
    ...rows,
    "",
  ].join("\n");

const groupReadme = (name) => `# ${name}\n\n説明。\n\n## 規範\n\n<!-- generated:begin -->\n<!-- generated:end -->\n\n## 群の外\n\n本文。\n`;

/** 検査を通る最小の標準（群の README の生成部分と norms/premises.md は makeStandard が書く）。 */
function validStandard() {
  return {
    "README.md": rootReadme(),
    "CONTRIBUTING.md": `# 貢献\n\n[README の節](./README.md#用語)\n\n${workRule()}`,
    "norms/README.md": "# norms\n\n## 群\n\n- [g](./g/)\n- [c](c/README.md)\n",
    "norms/g/README.md": groupReadme("g"),
    "norms/g/a.md": `${required("規範 a を言い切る")}\n${NORM_A_SUBSECTIONS}`,
    "norms/g/e.md": defaulted("規範 e を言い切る", { 前提: "`利用者: 所有者だけ / 不特定`、`永続データ: なし`。後の文。", 対立する: "[f](./f.md)" }),
    "norms/g/f.md": defaulted("規範 f を言い切る", { 前提: "`a|b。c` が効く。後の文。", 対立する: "[e](./e.md)" }),
    "norms/c/README.md": groupReadme("c"),
    "norms/c/b.md": defaulted("保証 b を言い切る", { 実現する: "[d](./d.md)", 詳細化する: "[e](../g/e.md)" }),
    "norms/c/d.md": required("保証 d を言い切る", { 前提: "`外の利用側: いる`\n  の系。後の文。", 守るもの: "正しさ、契約。外の利用側の読む値が変わる。", 詳細化する: "[a](../g/a.md)" }),
    "structure/README.md": "# structure\n\n[tools](../tools/build/)\n\n- 判定: README の欄は手段として数えない。\n\n`key: value` は語彙の項ではなく、`停止: 許さない` の系では止めない。\n",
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
    "process/rules/run-checks.md": required("検査を飛ばさない", { 前提: "`利用者: 不特定` に変更を渡す。", 守るもの: "正しさ。検査を飛ばした変更が壊れたまま渡る。" }),
    "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nnorms/c/old.md\tnorms/c/d.md\t統合\t同じ保証を言っていた\nnorms/c/gone.md\t\t削除\t規範の外の知識\nnorms/c/split.md\tnorms/c/b.md、norms/c/d.md#保証-d-を言い切る\t分割\t強さが違う二つを持っていた\n",
    "skills/demo/SKILL.md": skill("demo", "あ".repeat(100)),
    "skills/demo/scripts/run.mjs": "export const ok = 1;\n",
    "skills/demo/scripts/run.sh": "#!/usr/bin/env bash\necho ok\n",
    "skills/standard-update/SKILL.md": skill("standard-update", "標準を改訂する。"),
    "skills/standard-update/scripts/index.mjs": "export {};\n",
  };
}

function writeFiles(root, files) {
  for (const [file, content] of Object.entries(files)) {
    if (content === null) {
      fs.rmSync(path.join(root, file), { force: true });
      continue;
    }
    fs.mkdirSync(path.join(root, path.dirname(file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }
}

/** 標準を一時ディレクトリに作る。generate なら索引を生成し、after のファイルは生成の後に書く。 */
function makeStandard(overrides = {}, { generate = true, after = {} } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "standard-verify-test."));
  writeFiles(root, { ...validStandard(), ...overrides });
  if (generate) writeIndexes(root);
  writeFiles(root, after);
  return root;
}

function run(script, args) {
  const command = script.endsWith(".mjs") ? "node" : "bash";
  const result = spawnSync(command, [path.join(SCRIPTS, script), ...args], { encoding: "utf8" });
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}

const verify = (root, ...args) => run("verify.sh", ["--standard-root", root, ...args]);

function withStandard(overrides, options, body) {
  const root = makeStandard(overrides, options);
  try {
    body(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function expectRejected(overrides, pattern, ...args) {
  expectRejectedWith(overrides, {}, pattern, ...args);
}

function expectRejectedWith(overrides, options, pattern, ...args) {
  withStandard(overrides, options, (root) => {
    const result = verify(root, ...args);
    assert.equal(result.status, 1, result.output);
    assert.match(result.output, pattern);
  });
}

function expectAccepted(overrides, ...args) {
  withStandard(overrides, {}, (root) => {
    const result = verify(root, ...args);
    assert.equal(result.status, 0, result.output);
  });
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
  expectRejected({ "docs/guide.md": "# g\n\n[x](./missing.md)\n" }, /docs\/guide\.md:3: リンク先がない: \.\/missing\.md/);
  expectRejected({ "docs/guide.md": "# g\n\n[d](./nowhere/)\n" }, /docs\/guide\.md:3: リンク先がない: \.\/nowhere\//);
});

test("リンクの anchor が先の見出しに無ければ拒否する", () => {
  expectRejected({ "docs/guide.md": "# g\n\n## 手順\n\n[x](#手順-1)\n" }, /docs\/guide\.md:5: リンク先に見出しがない: #手順-1/);
  expectRejected({ "docs/guide.md": "# g\n\n[x](../README.md#api-の形)\n" }, /docs\/guide\.md:3: リンク先に見出しがない: \.\.\/README\.md#api-の形/);
  expectRejected({ "docs/guide.md": "# g\n\n[x](../norms/g/#群の中)\n" }, /リンク先に見出しがない: \.\.\/norms\/g\/#群の中/);
  expectRejected({ "docs/guide.md": "# g\n\n[x](../tools/#x)\n", "tools/README.md": null }, /リンク先に見出しがない: \.\.\/tools\/#x（tools\/README\.md がない）/);
  expectRejected({ "docs/guide.md": "# g\n\n[x](../README.md#API-の形を決める)\n" }, /リンク先に見出しがない/);
  expectAccepted({ "docs/guide.md": "# g\n\n## `型` と [語](../README.md)\n\n[x](#型-と-語) [y](../README.md#型操作失敗を決める) [z](../tools/build/x.md#撤回の契機)\n" }, "--only", "links");
});

test("見出しの anchor は描画した文字から作り、先に割り当てた anchor と重なれば番号を進める", () => {
  const doc = "# g\n\n## _操作_\n\n## 操作\n\n## 操作-1\n\n## snake_case と `a_b` の __名__\n\n";
  expectAccepted({ "docs/guide.md": `${doc}[a](#操作) [b](#操作-1) [c](#操作-1-1) [d](#snake_case-と-a_b-の-名)\n` }, "--only", "links");
  expectRejected({ "docs/guide.md": `${doc}[a](#_操作_)\n` }, /docs\/guide\.md:\d+: リンク先に見出しがない: #_操作_/, "--only", "links");
  // 範囲外の数値文字参照は U+FFFD として描き、anchor からは除く。
  expectAccepted({ "docs/guide.md": "# g\n\n## A &#x110000; B &#9999999; C &#0; D &#xD800; E\n\n[a](#a--b--c--d--e)\n" }, "--only", "links");
});

test("index.mjs は手段の節へ GitHub が描く anchor でリンクする", () => {
  const formation = `# formation\n\n${means("_型で封じる_")}\n${means("型で封じる")}\n${means("型で封じる-1")}`;
  withStandard({ "languages/rust/formation.md": formation }, {}, (root) => {
    const readme = fs.readFileSync(path.join(root, "norms/g/README.md"), "utf8");
    assert.match(readme, /\(\.\.\/\.\.\/languages\/rust\/formation\.md#型で封じる\)/);
    assert.match(readme, /\(\.\.\/\.\.\/languages\/rust\/formation\.md#型で封じる-1\)/);
    assert.match(readme, /\(\.\.\/\.\.\/languages\/rust\/formation\.md#型で封じる-1-1\)/);
    const result = verify(root, "--only", "links,indexes");
    assert.equal(result.status, 0, result.output);
  });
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

test("規範と作業の規律の H1、決まった H3 の外、H3 の重複と順序の誤りを拒否する", () => {
  expectRejected({ "norms/g/a.md": `# 題\n\n${required("規範 a")}` }, /norms\/g\/a\.md:1: H1 を置かない/);
  expectRejected({ "norms/g/a.md": `${required("規範 a")}\n### 背景\n\n本文。\n` }, /norms\/g\/a\.md:\d+: H3 は .*だけにする（「背景」がある）/);
  expectRejected({ "norms/g/a.md": `${required("規範 a")}\n### 例\n\n一つ目。\n\n### 例\n\n二つ目。\n` }, /`### 例` が複数ある/);
  expectRejected({ "norms/g/a.md": `${required("規範 a")}\n### 例\n\n本文。\n\n### 誤りやすい点\n\n本文。\n` }, /H3 は 誤りやすい点、依る事実、例 の順に置く（`### 誤りやすい点` が `### 例` より後にある）/);
  expectRejected({ "process/rules/run-checks.md": `${required("検査を飛ばさない")}\n### 理由\n\n本文。\n` }, /process\/rules\/run-checks\.md:\d+: H3 は/);
});

test("依る事実の項が出典と確認日で終わらないか、箇条でない行を持てば拒否する", () => {
  const facts = (body) => ({ "norms/g/a.md": `${required("規範 a")}\n### 依る事実\n\n${body}` });
  expectRejected(facts("- 出典のない事実。\n"), /norms\/g\/a\.md:\d+: 依る事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える/);
  expectRejected(facts("- 日付のない事実（RFC 9110）。\n"), /依る事実の項は/);
  expectRejected(facts("- 括弧の入れ子（RFC（9110）、2026-12-01 確認）。\n"), /依る事実の項は/);
  expectRejected(facts("- 事実（RFC 9110、2026-12-01 確認）。後に文が続く。\n"), /依る事実の項は/);
  expectRejected(facts("事実を文で書く（RFC 9110、2026-12-01 確認）。\n"), /`### 依る事実` の下は箇条（`- `）と字下げの続きだけにする/);
  expectAccepted(facts("- 一つ目（RFC 9110、2026-12-01 確認）\n- 二つ目は\n  続きの行で終える（製品の文書 v2、2026-12-02 確認）。\n"), "--only", "norms");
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
  expectRejected({ "norms/c/a.md": defaulted("同名の規範") }, /識別子 a が .* と重なる/);
});

test("規範と作業の規律の識別子は norms と process/rules をまたいで一意にする", () => {
  expectRejected({ "norms/c/run-checks.md": defaulted("同名の規範") }, /process\/rules\/run-checks\.md: 識別子 run-checks が norms\/c\/run-checks\.md と重なる/);
});

test("前提の語彙の外の性質と値、使われない性質、語彙の表の欠落を拒否する", () => {
  expectRejected({ "norms/g/a.md": required("規範 a", { 前提: "`保存: あり`。" }) }, /norms\/g\/a\.md:\d+: 前提の `保存: あり` の性質「保存」が前提の語彙にない/);
  expectRejected({ "norms/g/a.md": required("規範 a", { 前提: "`永続データ: ある`。" }) }, /norms\/g\/a\.md:\d+: `永続データ: ある` の値「ある」は性質「永続データ」の値（なし \/ 作り直せる \/ 作り直せない）にない/);
  expectRejected({ "norms/c/d.md": required("保証 d", { 前提: "`外の利用側: いる`\n  か `利用者: 誰でも`。" }) }, /norms\/c\/d\.md:\d+: `利用者: 誰でも` の値「誰でも」/);
  expectRejected({ "process/rules/run-checks.md": required("検査", { 前提: "`利用者: 不特定 / 全員` に渡す。" }) }, /process\/rules\/run-checks\.md:\d+: `利用者: 不特定 \/ 全員` の値「全員」/);
  expectRejected({ "languages/rust/formation.md": `# formation\n\n${means("型で封じる", { 前提: "`共有: ある`。" })}` }, /languages\/rust\/formation\.md:\d+: 前提の `共有: ある` の性質「共有」が前提の語彙にない/);
  expectRejected({ "tools/README.md": "# tools\n\n`停止: 許可` の系では止めない。\n" }, /tools\/README\.md:3: `停止: 許可` の値「許可」は性質「停止」の値/);
  expectRejected({ "README.md": rootReadme([...VOCABULARY_ROWS, "| tenant | 一つ / 複数 | 顧客の単位 |"]) }, /README\.md: 前提の語彙の性質「tenant」を norms、process、structure、tools、languages のどこも `tenant: <値>` で使っていない/);
  expectRejected({ "README.md": rootReadme(VOCABULARY_ROWS, "| 性質 | 値 |") }, /README\.md: 見出し `前提の語彙` の節に `\| 性質 \| 値 \| 意味 \|` の表がない/);
  expectRejected({ "README.md": "# 標準\n\n## 用語\n\n## 用語\n" }, /README\.md: 見出し `前提の語彙` の節に/);
  expectAccepted({ "tools/README.md": "# tools\n\n`Content-Type: application/json` と ```停止: 不明``` の外の `key: value` は照合しない。\n\n```text\n`停止: 不明`\n```\n" }, "--only", "premises");
});

test("index.mjs は群の README の marker の間と norms/premises.md を決まった形で書く", () => {
  withStandard({}, {}, (root) => {
    const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
    assert.equal(
      read("norms/g/README.md"),
      [
        "# g",
        "",
        "説明。",
        "",
        "## 規範",
        "",
        "<!-- generated:begin -->",
        "",
        "| 規範 | 強さ | 前提 |",
        "|---|---|---|",
        "| [規範 a を言い切る](./a.md) | 必須 | `永続データ: 作り直せない`。 |",
        "| [規範 e を言い切る](./e.md) | 既定 | `利用者: 所有者だけ / 不特定`、`永続データ: なし`。 |",
        "| [規範 f を言い切る](./f.md) | 既定 | `a\\|b。c` が効く。 |",
        "",
        "### 手段",
        "",
        "- [a](./a.md)",
        "  - [型で封じる](../../languages/rust/formation.md#型で封じる)（languages/rust/formation.md）",
        "  - [所有を分ける](../../languages/rust/formation.md#所有を分ける)（languages/rust/formation.md）",
        "  - [core は use-case を持つ](../../structure/core/layout.md#core-は-use-case-を持つ)（structure/core/layout.md）",
        "",
        "<!-- generated:end -->",
        "",
        "## 群の外",
        "",
        "本文。",
        "",
      ].join("\n"),
    );
    assert.equal(
      read("norms/c/README.md").split("<!-- generated:begin -->\n")[1].split("<!-- generated:end -->")[0],
      [
        "",
        "| 規範 | 強さ | 前提 |",
        "|---|---|---|",
        "| [保証 d を言い切る](./d.md) | 必須 | `外の利用側: いる` の系。 |",
        "| [保証 b を言い切る](./b.md) | 既定 | 常に効く。 |",
        "",
        "### 手段",
        "",
        "- [d](./d.md)",
        "  - [所有を分ける](../../languages/rust/formation.md#所有を分ける)（languages/rust/formation.md）",
        "  - [保証 b を言い切る](./b.md)（norms/c/b.md）",
        "",
        "",
      ].join("\n"),
    );
    const table = (...rows) => ["| 規律 | 強さ | 群 |", "|---|---|---|", ...rows];
    assert.equal(
      read("norms/premises.md"),
      [
        "# 前提の語彙から規範へ",
        "",
        "この索引は [index.mjs](../skills/standard-update/scripts/index.mjs) が、規範と作業の規律の前提の欄から生成する。手で直さない。",
        "規律は、前提の最初の文に書いた語彙の項の値の下に載る。効くかどうかは、規律の前提の欄の全体で確かめる。",
        "前提の最初の文に語彙の項を持たない規律はここに載らない。作業の種類から [process](../process/README.md) の段で引く。",
        "",
        "## 永続データ",
        "",
        "### なし",
        "",
        ...table("| [規範 e を言い切る](./g/e.md) | 既定 | [g](./g/README.md) |"),
        "",
        "### 作り直せない",
        "",
        ...table("| [規範 a を言い切る](./g/a.md) | 必須 | [g](./g/README.md) |"),
        "",
        "## 利用者",
        "",
        "### 所有者だけ",
        "",
        ...table("| [規範 e を言い切る](./g/e.md) | 既定 | [g](./g/README.md) |"),
        "",
        "### 不特定",
        "",
        ...table("| [規範 e を言い切る](./g/e.md) | 既定 | [g](./g/README.md) |", "| [検査を飛ばさない](../process/rules/run-checks.md) | 必須 | [作業の規律](../process/README.md) |"),
        "",
        "## 外の利用側",
        "",
        "### いる",
        "",
        ...table("| [保証 d を言い切る](./c/d.md) | 必須 | [c](./c/README.md) |"),
        "",
        "## 停止",
        "",
        "前提の最初の文でこの性質を使う規律はない。",
        "",
      ].join("\n"),
    );
  });
});

test("index.mjs は生成と違うファイルを STALE で示し、--write の後は verify の indexes が通る", () => {
  withStandard({}, { generate: false }, (root) => {
    const index = (...args) => run("index.mjs", ["--standard-root", root, ...args]);
    const stale = index();
    assert.equal(stale.status, 1, stale.output);
    assert.match(stale.output, /^STALE norms\/c\/README\.md$/m);
    assert.match(stale.output, /^STALE norms\/premises\.md$/m);
    assert.match(verify(root, "--only", "indexes").output, /norms\/premises\.md: 生成した索引がない（node skills\/standard-update\/scripts\/index\.mjs --write で作る）/);

    const written = index("--write");
    assert.equal(written.status, 0, written.output);
    assert.match(written.output, /WROTE norms\/g\/README\.md/);
    const accepted = verify(root, "--only", "indexes");
    assert.equal(accepted.status, 0, accepted.output);
    assert.equal(index().status, 0);

    fs.writeFileSync(path.join(root, "norms/g/f.md"), defaulted("規範 f を言い切る", { 前提: "`停止: 許さない`。", 対立する: "[e](./e.md)" }));
    const changed = verify(root, "--only", "indexes");
    assert.equal(changed.status, 1, changed.output);
    assert.match(changed.output, /norms\/g\/README\.md:7: 生成部分が規範と合わない（node skills\/standard-update\/scripts\/index\.mjs --write で書き直す）/);
    assert.match(changed.output, /norms\/premises\.md: 生成部分が規範と合わない/);
    assert.match(index().output, /^STALE norms\/g\/README\.md$/m);
    assert.equal(index("--write").status, 0);
    assert.equal(verify(root, "--only", "indexes").status, 0);
    assert.match(fs.readFileSync(path.join(root, "norms/premises.md"), "utf8"), /## 停止\n\n### 許さない\n\n\| 規律 \| 強さ \| 群 \|\n\|---\|---\|---\|\n\| \[規範 f を言い切る\]\(\.\/g\/f\.md\)/);
  });
});

test("index.mjs --write は marker の無い群の README を示して何も書かずに exit 2 で終わる", () => {
  withStandard({ "norms/c/README.md": "# c\n\n## 規範\n" }, { generate: false }, (root) => {
    const result = run("index.mjs", ["--standard-root", root, "--write"]);
    assert.equal(result.status, 2, result.output);
    assert.match(result.output, /FAIL norms\/c\/README\.md: `<!-- generated:begin -->` と `<!-- generated:end -->` の行がない/);
    assert.equal(fs.existsSync(path.join(root, "norms/premises.md")), false);
    assert.match(run("index.mjs", ["--standard-root", root]).output, /STALE norms\/c\/README\.md: `<!-- generated:begin -->` と/);
    assert.equal(run("index.mjs", ["--standard-root", root, "--unknown"]).status, 2);
  });
});

test("群の README の marker の欠け、重複、順序の誤りと、手で直した生成部分を拒否する", () => {
  expectRejected({ "norms/c/README.md": "# c\n\n## 規範\n\n<!-- generated:begin -->\n" }, /norms\/c\/README\.md: `<!-- generated:end -->` の行がない/);
  expectRejected({ "norms/c/README.md": "# c\n\n## 規範\n\n<!-- generated:begin -->\n<!-- generated:begin -->\n<!-- generated:end -->\n" }, /norms\/c\/README\.md:6: `<!-- generated:begin -->` の行が複数ある/);
  expectRejected({ "norms/c/README.md": "# c\n\n## 規範\n\n<!-- generated:end -->\n<!-- generated:begin -->\n" }, /norms\/c\/README\.md:5: `<!-- generated:end -->` が `<!-- generated:begin -->` より前にある/);
  expectRejected({ "norms/c/README.md": null }, /norms\/c\/README\.md: README\.md がない/);
  expectRejectedWith({}, { after: { "norms/c/README.md": "# c\n\n## 規範\n\n<!-- generated:begin -->\n| 規範 | 強さ | 前提 |\n|---|---|---|\n<!-- generated:end -->\n" } }, /norms\/c\/README\.md:5: 生成部分が規範と合わない/);
  expectRejectedWith({}, { after: { "norms/premises.md": "# 前提の語彙から規範へ\n" } }, /norms\/premises\.md: 生成部分が規範と合わない/);
});

test("群の README の marker は `## 規範` の節の、code fence の外に置く", () => {
  const readme = (body) => `# c\n\n説明。\n\n${body}`;
  expectRejected(
    { "norms/c/README.md": readme("## 規範\n\n本文。\n\n## 群の外\n\n<!-- generated:begin -->\n<!-- generated:end -->\n") },
    /norms\/c\/README\.md:11: `<!-- generated:begin -->` が `## 規範` の節の外にある/,
  );
  expectRejected(
    { "norms/c/README.md": readme("## 規範\n\n```markdown\n<!-- generated:begin -->\n<!-- generated:end -->\n```\n") },
    /norms\/c\/README\.md: `<!-- generated:begin -->` と `<!-- generated:end -->` の行がない（`## 規範` の節の、code fence の外に置く）/,
  );
  expectRejected({ "norms/c/README.md": readme("<!-- generated:begin -->\n<!-- generated:end -->\n") }, /norms\/c\/README\.md: 見出し `## 規範` がない/);
  // fence の中の例は生成に使わず、そのまま残す。
  const withExample = readme("## 規範\n\n<!-- generated:begin -->\n<!-- generated:end -->\n\n## 書き方\n\n```markdown\n<!-- generated:begin -->\n<!-- generated:end -->\n```\n");
  withStandard({ "norms/c/README.md": withExample }, {}, (root) => {
    const text = fs.readFileSync(path.join(root, "norms/c/README.md"), "utf8");
    assert.match(text, /## 規範\n\n<!-- generated:begin -->\n\n\| 規範 \| 強さ \| 前提 \|/);
    assert.match(text, /```markdown\n<!-- generated:begin -->\n<!-- generated:end -->\n```\n$/);
    const result = verify(root, "--only", "indexes");
    assert.equal(result.status, 0, result.output);
  });
});

test("process の段から群へのリンクが無ければ拒否する", () => {
  expectRejected({ "process/review.md": processDoc(null, "### 性質を確かめる\n\n[g](../norms/g/README.md) を読む。\n") }, /norms\/c: 群 c へ process の段からのリンクがない/);
  expectRejected({ "process/review.md": processDoc(null, "[c](../norms/c/README.md) は段の前。\n\n### 性質を確かめる\n\n[g](../norms/g/) を読む。\n") }, /群 c へ process の段からのリンクがない/);
  expectRejected({ "process/review.md": `${processDoc(null, "### 性質を確かめる\n\n[g](../norms/g/) を読む。\n")}\n## 補足\n\n[c](../norms/c/README.md)\n` }, /群 c へ process の段からのリンクがない/);
  expectRejected({ "process/README.md": processReadme(undefined, "\n[c](../norms/c/README.md)\n"), "process/review.md": processDoc(null, "### 性質を確かめる\n\n[g](../norms/g/) を読む。\n") }, /群 c へ process の段からのリンクがない/);
  expectAccepted({ "process/review.md": processDoc(null, "### 性質を確かめる\n\n[g](../norms/g/README.md#規範)\n\n#### 細目\n\n[c](../norms/c)\n") }, "--only", "reach");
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

test("norms/README.md が群のフォルダを一覧の行に載せていないと拒否する", () => {
  expectRejected({ "norms/README.md": "# norms\n\n## 群\n\n- [g](./g/)\n" }, /norms\/README\.md: 群のフォルダ norms\/c\/ へのリンクを一覧（箇条か表の行）に載せていない/);
  expectRejected({ "norms/README.md": "# norms\n\n## 群\n\n- [g](./g/)\n\n説明の文から [c](./c/) を指すだけでは載せたことにならない。\n" }, /群のフォルダ norms\/c\/ へのリンクを一覧/);
  expectRejected({ "norms/README.md": "# norms\n\n## 群\n\n- [g](./g/)\n\n## 群どうしの関係\n\n- [c](./c/) は別の節の箇条。\n" }, /群のフォルダ norms\/c\/ へのリンクを一覧/);
  expectRejected({ "norms/README.md": null }, /norms\/README\.md: README\.md がない/);
  expectAccepted({ "norms/README.md": "# norms\n\n## 群\n\n| 群 | 問い |\n|---|---|\n| [g](./g/README.md) | 問い |\n| [c](./c/) | 問い |\n" }, "--only", "ledgers");
});

test("norms/README.md の `## 群` の一覧は各群を一度だけ載せる", () => {
  expectRejected(
    { "norms/README.md": "# norms\n\n## 群\n\n| 主題 | 群 |\n|---|---|\n| 甲 | [g](./g/) |\n| 乙 | [g](./g/README.md) |\n| 乙 | [c](./c/) |\n" },
    /norms\/README\.md:8: 群 norms\/g を `## 群` の一覧の 2 行に載せている（一度だけ載せる）/,
  );
  expectRejected({ "norms/README.md": "# norms\n\n- [g](./g/)\n- [c](./c/)\n" }, /norms\/README\.md: 見出し `## 群` がない/);
  expectAccepted({ "norms/README.md": "# norms\n\n## 群\n\n- [g](./g/)\n- [c](./c/)\n\n## 群どうしの関係\n\n- [g](./g/) は [c](./c/README.md) を詳細化する。\n" }, "--only", "ledgers");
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

test("process の `## 順序` に段の見出しが無いか、段の名に番号、リンク、逆引用符があれば拒否する", () => {
  expectRejected({ "process/review.md": processDoc(null, "1. [g](../norms/g/README.md) と [c](../norms/c/) を読む。\n") }, /process\/review\.md:3: `## 順序` に段の見出し（`### <段の名>`）がない/);
  for (const name of ["1. 性質を確かめる", "`verify` を走らせる", "[g](../norms/g/README.md) を読む"]) {
    expectRejected({ "process/review.md": processDoc(null, `${STAGES}\n### ${name}\n\n本文。\n`) }, /process\/review\.md:\d+: 段の名「.*」に番号、リンク、逆引用符を入れない/, "--only", "processes");
  }
  expectAccepted({ "process/review.md": `${processDoc()}\n### 範囲外の H3 は段でない\n\n### 1 の補足\n` }, "--only", "processes");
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

test("移動表の節（#…）は先のファイルの見出しと照合し、同じファイルの中で節を移した行も辿る", () => {
  const tables = (earlier, later = null) => ({
    "docs/moves-20261202.tsv": `旧パス\t新パス\t状態\t理由\n${earlier}\n`,
    ...(later === null ? {} : { "docs/moves-20261215.tsv": `旧パス\t新パス\t状態\t理由\n${later}\n` }),
  });
  expectRejected(tables("concerns/c/old.md\ttools/build/x.md#無い節\t移動\t置き場"), /docs\/moves-20261202\.tsv:2: 新しいパス tools\/build\/x\.md#無い節 がない/, "--only", "moves");
  expectAccepted(tables("concerns/c/old.md\ttools/build/x.md#撤回の契機\t移動\t置き場"), "--only", "moves");
  expectAccepted(tables("concerns/c/old.md\ttools/build/x.md#旧い節\t移動\t置き場", "tools/build/x.md#旧い節\ttools/build/x.md#撤回の契機\t移動\t節の名を変えた"), "--only", "moves");
  expectRejected(tables("concerns/c/old.md\ttools/build/x.md#旧い節\t移動\t置き場", "tools/build/x.md#別の節\ttools/build/x.md#撤回の契機\t移動\t節の名を変えた"), /docs\/moves-20261202\.tsv:2: 新しいパス tools\/build\/x\.md#旧い節 がない/, "--only", "moves");
  expectRejected(tables("tools/build/x.md#撤回の契機\tnorms/c/d.md\t移動\t規範にした"), /docs\/moves-20261202\.tsv:2: 旧いパス tools\/build\/x\.md#撤回の契機 がまだある/, "--only", "moves");
});

test("moves.mjs は現存する中継先の同じ表の分割と、ファイルから外へ移した節まで辿り、葉を種類で分ける", () => {
  const moves = {
    "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/c/older.md\tconcerns/c/old.md\t統合\t同じ保証\n",
    "docs/moves-20261215.tsv":
      "旧パス\t新パス\t状態\t理由\nconcerns/c/old.md\tnorms/c/d.md\t移動\t群に置いた\nnorms/c/d.md\tnorms/c/d.md、norms/g/a.md\t分割\t判断ごとに分けた\ntools/build/x.md#旧い規律\tprocess/rules/run-checks.md\t移動\t作業の規律にした\nconcerns/c/gone.md\t\t削除\t規範の外\n",
  };
  withStandard(moves, {}, (root) => {
    const trace = (...paths) => run("moves.mjs", ["--standard-root", root, ...paths]);
    const chain = trace("concerns/c/older.md");
    assert.equal(chain.status, 0, chain.output);
    assert.match(chain.output, /docs\/moves-20261202\.tsv:2 統合: concerns\/c\/older\.md → concerns\/c\/old\.md\n.*docs\/moves-20261215\.tsv:2 移動: .*\n.*docs\/moves-20261215\.tsv:3 分割: norms\/c\/d\.md → norms\/c\/d\.md、norms\/g\/a\.md/);
    assert.match(chain.output, /LEAF 規範 ある norms\/c\/d\.md（分割の元に残る部分）\n {2}LEAF 規範 ある norms\/g\/a\.md\n {2}SPLIT 行き先が 2 つある/);
    // 現存するパスからも同じ表の分割の行を辿る。
    assert.match(trace("norms/c/d.md").output, /SPLIT 行き先が 2 つある/);
    const section = trace("tools/build/x.md");
    assert.equal(section.status, 0, section.output);
    assert.match(section.output, /LEAF 作業の規律 ある process\/rules\/run-checks\.md\n {2}LEAF 手段 ある tools\/build\/x\.md（分割の元に残る部分）/);
    assert.match(section.output, /OUTSIDE 規範でない行き先が 2 つある（作業の規律、手段）/);
    assert.match(trace("concerns/c/gone.md").output, /LEAF それ以外 削除 concerns\/c\/gone\.md/);
    const missing = trace("concerns/c/none.md");
    assert.equal(missing.status, 1, missing.output);
    assert.match(missing.output, /MISSING/);
    assert.equal(trace().status, 2);
  });
});

test("moves.mjs は元のパスを新パスに並べない分割でも、元に残った部分を後の表の移動まで辿る", () => {
  // 2026-12-02 の concerns/messaging/outbox-delivery.md の連鎖と同じ形: 統合先を分割し、保証は元に残して後の表で移した。
  const moves = {
    "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/c/outbox.md\tconcerns/r/effects.md\t統合\t同じ保証\nconcerns/r/effects.md\tconcerns/r/outbox.md\t分割\t既定の仕組みを分けた\n",
    "docs/moves-20261215.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/r/outbox.md\tnorms/g/a.md\t移動\t群に置いた\nconcerns/r/effects.md\tnorms/c/d.md\t移動\t群に置いた\n",
  };
  withStandard(moves, {}, (root) => {
    const traced = run("moves.mjs", ["--standard-root", root, "concerns/c/outbox.md"]);
    assert.equal(traced.status, 0, traced.output);
    assert.match(traced.output, /docs\/moves-20261215\.tsv:3 移動: concerns\/r\/effects\.md → norms\/c\/d\.md/);
    assert.match(traced.output, /LEAF 規範 ある norms\/g\/a\.md\n {2}LEAF 規範 ある norms\/c\/d\.md（分割の元に残る部分）\n {2}SPLIT 行き先が 2 つある/);
  });
  // 元が今も無く、後の表でも移らないなら、元に残った部分は無い。
  withStandard({ "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/r/effects.md\tnorms/g/a.md\t分割\t全てを分けた\n" }, {}, (root) => {
    const traced = run("moves.mjs", ["--standard-root", root, "concerns/r/effects.md"]);
    assert.equal(traced.status, 0, traced.output);
    assert.doesNotMatch(traced.output, /分割の元に残る部分|SPLIT/);
  });
});

test("moves.mjs は二つの枝が同じ行に合流しても、両方の枝を行き先まで辿る", () => {
  // 分割で元に残った部分を後の表で分けた先へ統合し、分けた先をさらに移した形。二つ目の枝も 2026-12-15:3 の移動を通る。
  const moves = {
    "docs/moves-20261202.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/c/a.md\tconcerns/c/b.md\t分割\t前提の違う判断を分けた\n",
    "docs/moves-20261215.tsv": "旧パス\t新パス\t状態\t理由\nconcerns/c/a.md\tconcerns/c/b.md\t統合\t同じ保証\nconcerns/c/b.md\tnorms/c/d.md\t移動\t群に置いた\n",
  };
  withStandard(moves, {}, (root) => {
    const traced = run("moves.mjs", ["--standard-root", root, "concerns/c/a.md"]);
    assert.equal(traced.status, 0, traced.output);
    assert.match(traced.output, /LEAF 規範 ある norms\/c\/d\.md/);
    assert.doesNotMatch(traced.output, /MISSING|SPLIT|LEAF .* concerns\/c\/b\.md/);
    assert.equal(traced.output.match(/docs\/moves-20261215\.tsv:3 /g)?.length, 1, traced.output);
  });
});

test("moves.mjs --from は起点の版にすでにあった行を辿らない", () => {
  withStandard({}, {}, (root) => {
    // 利用者の Git の設定（hook、署名）に左右されないようにする。
    const config = ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "core.hooksPath=/dev/null", "-c", "commit.gpgsign=false"];
    const git = (...args) => spawnSync("git", ["-C", root, ...config, ...args], { encoding: "utf8" });
    git("init", "-q");
    git("add", "-A");
    assert.equal(git("commit", "-q", "--no-verify", "-m", "base").status, 0);
    fs.appendFileSync(path.join(root, "docs/moves-20261202.tsv"), "norms/c/d.md\tnorms/c/d.md、norms/g/a.md\t分割\t判断ごとに分けた\n");
    const args = ["--standard-root", root, "--from", "HEAD"];
    assert.match(run("moves.mjs", [...args, "norms/c/old.md"]).output, /TRACE norms\/c\/old\.md\n {2}LEAF 規範 無い norms\/c\/old\.md\n {2}MISSING/);
    assert.match(run("moves.mjs", [...args, "norms/c/d.md"]).output, /docs\/moves-20261202\.tsv:5 分割/);
    assert.equal(run("moves.mjs", ["--standard-root", root, "--from", "no-such-rev", "norms/c/d.md"]).status, 2);
  });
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
