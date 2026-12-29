// verify.sh、index.mjs、moves.mjs、skill-package-check.sh の回帰テスト。
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { writeIndexes } from "./index.mjs";
import { pathKind } from "./moves.mjs";
import { verifyStandard } from "./verify.mjs";

const SCRIPTS = path.dirname(fileURLToPath(import.meta.url));
const P = "principles/g/";
const Q = "principles/records/";
const C = "concerns/c/";
const A = `${P}a.md`;
const E = `${P}e.md`;
const F = `${P}f.md`;
const B = `${C}b.md`;
const D = `${C}d.md`;
const H = `${C}h.md`;
const FIRST = `${Q}q.md`;
const SECOND = `${Q}r.md`;
const THIRD = `${Q}t.md`;
const RUST = "means/rust/README.md";
const FORM = "means/rust/formation.md";
const GIT = "means/git.md";
const RDB = "means/rdb.md";
const MEANS = "means/README.md";
const CONTRIBUTING = "CONTRIBUTING.md";
const PROCESS = "process/README.md";
const APPLY = "skills/standard-apply/SKILL.md";
const MOVES = "docs/moves-20261202.tsv";
const NEXT_MOVES = "docs/moves-20261215.tsv";
const MARKERS = "<!-- generated:begin -->\n<!-- generated:end -->\n";

const fields = (values) => Object.entries(values).filter(([, value]) => value !== null).map(([label, value]) => `- ${label}: ${value}`).join("\n");
const claim = (title, values, body = "何をするかを書く。") => `## ${title}\n\n${body}\n\n${fields(values)}\n`;
const question = (title, values, body) => claim(title, { 問い: "同じ記録を二度書いたときにどうするか。", 前提: "`永続データ: 作り直せない`", 強さ: "必須", 守るもの: "正しさ。二重に記録すると残高が合わない。", 判定: "兆候がある。", ...values }, body);
const defaulted = (title, values, body) => question(title, { 強さ: "既定", 守るもの: null, トレードオフ: "費用を払う。", ...values }, body);
const MIXED_ROWS = "\n  - `外部の利用者: いる`: 必須\n  - `外部の利用者: いない`: 既定";
const mixed = (values) => question("記録の形は一つに決める", { 問い: "記録の形をどこで決めるか。", 前提: "常に", 強さ: MIXED_ROWS, トレードオフ: "決める手間を払う。", 根拠: "[q](./q.md)", ...values });
const rule = (title, values, body) => claim(title, { 前提: "`変更の性質: 調べる`", 強さ: "既定", トレードオフ: "並べて調べる速さを失う。", 判定: "兆候がある。", ...values }, body);
const revision = (values, body) => `# 貢献\n\n${rule("委譲は四体までにする", values, body)}`;
const fix = (values, body) => `# 直す\n\n欠陥を直すときに当たる。\n\n${rule("直す前に再現する", values, body)}`;
const review = (body = "[g](../principles/g/README.md) と [c](../concerns/c/) を読む。") => `# 調べる\n\n性質を | 調べるときに当たる。[記録](../principles/records/q.md) の監査を含む。\n\n${rule("性質を確かめる", {}, body)}`;
const means = (title, target, values) => claim(title, { 実現する: target, 判定: "兆候がある。", ...values });
const formation = (values) => `# formation\n\n## 概要\n\n概要。\n\n${means("型で封じる", "[a](../../principles/g/a.md)", values)}`;
const rdb = (values) => `# 関係データベース\n\n${means("行を一意にする", "[q](../principles/records/q.md)", values)}`;
const git = (target = "[観測](../process/README.md#観測で主張を支える)、[委譲](../CONTRIBUTING.md#委譲は四体までにする)") => `# Git\n\n${means("版を残す", target)}`;

const VOCABULARY = [
  "| 永続データ | なし / 作り直せる / 作り直せない | 残すデータ |",
  "| 利用者 | 所有者だけ / 不特定 | 使う人 |",
  "| 外部の利用者 | いない / いる | 形に依存する相手 |",
  "| 計画停止 | 許す / 許さない | 計画したメンテナンス |",
  "| 変更の性質 | 調べる / 直す | 変更の種類 |",
];
const rootReadme = (rows = VOCABULARY) => [
  "# 標準", "", "[主題](./principles/) [関心](./concerns/README.md) [外部](https://example.com/x.md) [節](#用語) [二つ目](#用語-1) [API](#api-の形を決める) [型](#型操作失敗を決める)",
  `[リンク付き](#x-と-y) [符号化](#${encodeURIComponent("用語")}) [フォルダの見出し](./principles/g/#問い) [md 以外](./skills/demo/scripts/run.sh#L1)`, "",
  "```markdown", "[壊れたリンクでも fence の中は見ない](./missing.md#無い)", "```", "", "`[inline code も見ない](./missing.md)`", "",
  "## 用語", "", "## API の形を決める", "", "### 型、操作、失敗を決める", "", "### [x](./principles/README.md) と `y`", "", "## 用語", "", "## 置き場", "",
  "### 前提の語彙", "", "`利用者: 誰か` と root の README に書いても照合しない。", "", "| 性質 | 値 | 意味 |", "|---|---|---|", ...rows, "",
].join("\n");
const LAYER_PROSE = "対象に当たる規範を表から引く。";
const GROUP_PROSE = "正しさを保ち、変更の手間を減らす。";
const layer = (slug, section) => `# ${slug}\n\n${LAYER_PROSE}\n\n## ${section}\n\n${MARKERS}`;
const group = (slug, { target = "対象の説明。", premise = null, section = "問い" } = {}) => `# ${slug}\n\n${GROUP_PROSE}\n\n${fields({ 対象: target, 前提: premise })}\n\n## ${section}\n\n${MARKERS}`;
const records = (options) => group("records", { target: "記録の | 形。", ...options });
const termTable = (term, meaning = "届いたままの記録") => `## 語\n\n| 語 | 意味 |\n|---|---|\n| ${term} | ${meaning} |\n\n`;
const concern = (premise = "`外部の利用者: いる`") => group("c", { target: "外との契約。", premise });
const TECH_ROWS = [
  "| Rust | [rust/](./rust/README.md) | Rust |",
  "| Git | [git.md](./git.md) | Git、commit |",
  "| 関係データベース | [rdb.md](./rdb.md) | 外部キー、SQL、トランザクション |",
  "| X | [x.md](./x.md) | |",
  "| 言語の選択 | [languages.md](./languages.md) | |",
];
const ADOPTION_TABLE = "| 用途 | 採用 | 前提 |\n|---|---|---|\n";
const meansReadme = (rows = TECH_ROWS, adoptionRows = "| 版を残す | [x](./x.md) | [手段](./rdb.md) を使う |\n") => `# means\n\n## 技術\n\n| 技術 | 置き場 | 語 |\n|---|---|---|\n${rows.join("\n")}\n\n## 採用\n\n### 開発\n\n${ADOPTION_TABLE}${adoptionRows}\n## 手段\n\n${MARKERS}`;
const rustReadme = (tail = "| HTTP | [axum](./axum.md) | サーバーがある |\n") => `# rust\n\n## 言語の採用\n\n- 前提: 言語を選んだとき。\n\n## 採用\n\n${ADOPTION_TABLE}${tail}`;
const adoption = (omit, extra = "") => `# 製品\n\n${["用途", "採用", "判断基準", "撤回の契機"].filter((heading) => heading !== omit).map((heading) => `## ${heading}\n\n本文。${heading === "採用" ? extra : ""}\n`).join("\n")}`;
// どの作業にも当たる規律（H3）。要点、`常に` でない前提、範囲の注、前提ごとの強さを持つ規律を含む。
const OBSERVE = `#${rule("観測で主張を支える", { 前提: "常に" })}`;
const COMMON = [
  OBSERVE,
  `#${claim("依頼の成果を類で書く", { 要点: "同じ原因で別の経路に出た欠陥は、[直す](./fix.md#直す前に再現する) の再現で見つけて類に入れる。", 前提: "`変更の性質: 直す`", 範囲の注: "一つの依頼の中に限る。", 強さ: "必須", 守るもの: "正しさ。同類の漏れが残る。", 判定: "兆候がある。" })}`,
  `#${claim("戻せない手順は許可を得てから行う", { 前提: "常に", 強さ: MIXED_ROWS, 守るもの: "正しさ。戻せない変更が届く。", トレードオフ: "待つ時間を払う。", 判定: "兆候がある。" })}`,
].join("\n");
const processReadme = (rules = COMMON) => `# process\n\n## どの作業にも当たる規律\n\n${rules}\n## 変更の性質\n\n当たる性質のファイルを読む。\n\n${MARKERS}`;
const HISTORY = (rows) => `旧パス\t新パス\t状態\t理由\n${rows.join("\n")}\n`;
const FACTS = "### 誤りやすい点\n\n本文。\n\n### 根拠となる事実\n\n- RFC 9110 は冪等の方法を定める\n  （RFC 9110 section 9.2.2、2026-12-01 確認）。\n\n### 例\n\n```text\n- 強さ: 不正\n### 見出しでもない\n```\n";
const skill = (name, description) => `---\nname: ${name}\ndescription: ${description}\n---\n\n# ${name}\n`;
// entry と points は二つの生成部分の中身（marker の間の文字）。
const applySkill = (entry = "", points = "") => `${skill("standard-apply", "標準を適用する。")}\n## 入口\n\n<!-- generated:begin -->\n${entry}<!-- generated:end -->\n\n## どの作業にも当たる規律の要点\n\n<!-- generated:begin -->\n${points}<!-- generated:end -->\n`;

function fixture() {
  return {
    "README.md": rootReadme(),
    [CONTRIBUTING]: revision(),
    "principles/README.md": layer("principles", "主題"),
    "concerns/README.md": layer("concerns", "関心"),
    [`${P}README.md`]: group("g"),
    [`${C}README.md`]: concern(),
    [`${Q}README.md`]: records(),
    [FIRST]: question("記録は一度だけ書く"),
    [SECOND]: mixed(),
    [THIRD]: question("訂正の履歴を残す", { 問い: "取消前の値をどう辿るか。", 前提: "常に" }),
    [A]: `${question("規範 a を言い切る", { 問い: "規範 a をどこまで言い切るか。" })}\n${FACTS}`,
    [E]: defaulted("規範 e を言い切る", { 問い: "利用者ごとに画面を分けるか。", 前提: "`利用者: 所有者だけ / 不特定`、`永続データ: なし`", 対立する: "[f](./f.md)" }),
    [F]: defaulted("規範 f を言い切る", { 問い: "a|b の形を選ぶ基準は何か。", 前提: "常に", 対立する: "[e](./e.md)" }),
    [B]: defaulted("保証 b を言い切る", { 問い: "外へ出す値の版を残すか。", 前提: "常に", 根拠: "[e](../../principles/g/e.md)、[q](../../principles/records/q.md)" }),
    [D]: question("保証 d を言い切る", { 問い: "外部の利用者に読ませる形を変えてよいか。", 前提: "`計画停止: 許さない`", 守るもの: "正しさ、契約。外部の利用者の読む値が変わる。", 根拠: "[a](../../principles/g/a.md)" }),
    [H]: defaulted("保証 h を言い切る", { 問い: "障害の通知を誰に送るか。", 前提: "常に" }),
    [MEANS]: meansReadme(),
    [RUST]: rustReadme(),
    [FORM]: `${formation()}\n${means("所有を分ける", "[a](../../principles/g/a.md)、[d](../../concerns/c/d.md)", { 前提: "共有がある。" })}`,
    "means/rust/axum.md": adoption(),
    "means/x.md": adoption(null, "\n\n現行の設定（2026-12-02 確認、x 1.2.3）:\n\n- 既定は無効。\n"),
    "means/languages.md": "# languages\n\n現行の設定は採用ファイルに置く。`計画停止: 許す` を選ぶ。\n",
    [RDB]: rdb(),
    [GIT]: git(),
    [PROCESS]: processReadme(),
    "process/review.md": review(),
    "process/fix.md": fix(),
    [MOVES]: HISTORY([`concerns/c/old.md\t${D}\t統合\t同じ保証`, "concerns/c/gone.md\t\t削除\t規範の外", `concerns/c/split.md\t${B}、${D}#保証-d-を言い切る\t分割\t二つに分けた`]),
    "skills/demo/SKILL.md": skill("demo", "あ".repeat(100)),
    "skills/demo/scripts/run.mjs": "export const ok = 1;\n",
    "skills/demo/scripts/run.sh": "#!/usr/bin/env bash\necho ok\n",
    [APPLY]: applySkill(),
    "skills/standard-update/SKILL.md": skill("standard-update", "標準を改訂する。"),
    "skills/standard-update/scripts/index.mjs": "export {};\n",
  };
}

function writeFiles(root, files) {
  for (const [file, content] of Object.entries(files)) {
    const target = path.join(root, file);
    if (content === null) { fs.rmSync(target, { force: true }); continue; }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  }
}

function withStandard(overrides, body, { generate = false, after = {} } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "standard-verify-test."));
  try {
    writeFiles(root, { ...fixture(), ...overrides });
    if (generate) writeIndexes(root);
    writeFiles(root, after);
    return body(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function run(script, root, ...args) {
  const command = script.endsWith(".mjs") ? "node" : "bash";
  const result = spawnSync(command, [path.join(SCRIPTS, script), "--standard-root", root, ...args], { encoding: "utf8" });
  if (result.error) throw result.error;
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}
const readFile = (root, file) => fs.readFileSync(path.join(root, file), "utf8");
const diagnostics = (root, check) => verifyStandard(root, { only: [check] }).results.get(check).join("\n");
function reject(check, overrides, pattern) {
  withStandard(overrides, (root) => assert.match(diagnostics(root, check), pattern));
}
function accept(check, overrides = {}) {
  withStandard(overrides, (root) => assert.equal(diagnostics(root, check), ""));
}

test("規範・手段・採用・作業の規律・生成部分を持つ標準全体を受理する", () => {
  withStandard({}, (root) => {
    const result = run("verify.sh", root);
    assert.equal(result.status, 0, result.output);
    assert.doesNotMatch(result.output, /FAIL/);
  }, { generate: true });
});

test("相対リンクの先とアンカーを照合し、コード中の例は見ない", () => {
  const doc = (body) => ({ "docs/guide.md": `# g\n\n${body}\n` });
  for (const [body, message] of [
    ["[x](./missing.md)", /docs\/guide\.md:3: リンク先がない: \.\/missing\.md/],
    ["[d](./nowhere/)", /リンク先がない: \.\/nowhere\//],
    ["## 手順\n\n[x](#手順-1)", /docs\/guide\.md:5: リンク先に見出しがない: #手順-1/],
    ["[x](../principles/g/#グループの中)", /リンク先に見出しがない: \.\.\/principles\/g\/#グループの中/],
    ["[x](../README.md#API-の形を決める)", /リンク先に見出しがない/],
  ]) reject("links", doc(body), message);
  reject("links", { ...doc("[x](../means/rust/#x)"), [RUST]: null }, /means\/rust\/README\.md がない/);
  accept("links", doc("## `型` と [語](../README.md)\n\n[x](#型-と-語) [y](../means/x.md#撤回の契機)"));
});

test("見出しのアンカーは描画した文字から作り、重なれば番号を進める", () => {
  const doc = "# g\n\n## _操作_\n\n## 操作\n\n## 操作-1\n\n## snake_case と `a_b` の __名__\n\n## A &#x110000; B &#9999999; C &#0; D &#xD800; E\n\n";
  accept("links", { "docs/guide.md": `${doc}[a](#操作) [b](#操作-1) [c](#操作-1-1) [d](#snake_case-と-a_b-の-名) [e](#a--b--c--d--e)\n` });
  reject("links", { "docs/guide.md": `${doc}[a](#_操作_)\n` }, /リンク先に見出しがない: #_操作_/);
  const section = (title) => means(title, "[a](../../principles/g/a.md)");
  withStandard({ [FORM]: `# formation\n\n${section("_型で封じる_")}\n${section("型で封じる")}\n${section("型で封じる-1")}` }, (root) => {
    const readme = readFile(root, MEANS);
    for (const anchor of ["型で封じる", "型で封じる-1", "型で封じる-1-1"]) assert.ok(readme.includes(`(./rust/formation.md#${anchor})`), readme);
    assert.equal(diagnostics(root, "links"), "");
  }, { generate: true });
});

test("主題・関心の README は slug の H1 と最初の H2 より前の対象を持つ", () => {
  const file = `${P}README.md`;
  reject("norms", { [file]: null }, /principles\/g\/README\.md: README\.md がない/);
  reject("norms", { [file]: group("別の題") }, /H1 は `# g` 一つにする/);
  reject("norms", { [file]: group("g", { target: "" }) }, /空でない `- 対象:` が必要/);
  reject("norms", { [file]: group("g").replace("## 問い", "- 対象: 二つ目。\n\n## 問い") }, /「g」に `- 対象:` が複数ある/);
  reject("norms", { [file]: `${group("g")}\n- 対象: 後置。\n` }, /`- 対象:` は最初の H2 より前に置く/);
  reject("norms", { [file]: group("g", { premise: "常に" }) }, /主題の README は `- 前提:` を持たない/);
  reject("norms", { [`${C}README.md`]: concern(null) }, /concerns\/c\/README\.md: 最初の H2 より前に `- 前提:` が必要/);
});

test("関心の前提は式か常にで、規範の前提が関心の前提と矛盾するか、関心の前提だけで成り立つ項を繰り返すと違反を報告する", () => {
  const doc = (premise) => ({ [`${C}README.md`]: concern(premise) });
  const norm = (premise) => ({ [B]: question("保証 b", { 前提: premise }) });
  reject("premises", doc("外の利用者がいる。"), /concerns\/c\/README\.md:\d+: 前提「外の利用者がいる。」に語彙の項でない文字がある/);
  reject("premises", norm("`外部の利用者: いない`"), /concerns\/c\/b\.md:\d+: 性質「外部の利用者」の値（いない）が concerns\/c\/README\.md の前提（いる）と矛盾する/);
  accept("premises", doc("常に"));
  const repeated = /concerns\/c\/b\.md:\d+: 前提の項 `外部の利用者: (いない \/ )?いる` は concerns\/c\/README\.md の前提が成り立てば成り立つ/;
  reject("premises", norm("`外部の利用者: いる`"), repeated);
  reject("premises", norm("`外部の利用者: いない / いる`、`計画停止: 許す`"), repeated);
  reject("premises", norm("`計画停止: 許す` か `外部の利用者: いる`"), /concerns\/c\/b\.md:\d+: 前提の式「`計画停止: 許す` か `外部の利用者: いる`」は concerns\/c\/README\.md の前提が成り立てば成り立つ/);
  const either = (premise) => ({ ...doc("`外部の利用者: いる` か `永続データ: 作り直せる / 作り直せない`"), ...norm(premise) });
  accept("premises", either("`外部の利用者: いる`"));
  accept("premises", either("`永続データ: 作り直せない` か `計画停止: 許す`"));
  reject("premises", either("`永続データ: 作り直せる / 作り直せない` か `外部の利用者: いる`"), /concerns\/c\/b\.md:\d+: 前提の式「.+」は concerns\/c\/README\.md の前提が成り立てば成り立つ/);
  accept("premises", { ...doc("`永続データ: 作り直せる / 作り直せない`"), ...norm("`永続データ: なし / 作り直せる`") });
});

test("問いを持たない規範は問いの欄の違反になる", () => {
  const answer = { 前提: "常に", 強さ: "必須", 守るもの: "正しさ。二重に記録すると残高が合わない。", 判定: "兆候がある。" };
  reject("norms", { [A]: claim("規範 a", answer) }, /principles\/g\/a\.md:1: 「規範 a」に `- 問い:` の欄がない/);
  reject("norms", { [B]: defaulted("保証 b", { 問い: null }) }, /concerns\/c\/b\.md:1: 「保証 b」に `- 問い:` の欄がない/);
});

test("規範の見出しの階層、出典の形、両層での slug の重複を照合する", () => {
  const a = question("規範 a");
  for (const [body, message] of [
    [`# 題\n\n${a}`, /principles\/g\/a\.md:1: H1 を置かない/],
    [`${a}\n## 二つ目\n`, /H2 はちょうど一つにする（2 個ある）/],
    [`${a}\n### 背景\n\n本文。`, /H3 は .*だけにする（「背景」がある）/],
    [`${a}\n### 例\n\n### 例\n`, /`### 例` が複数ある/],
    [`${a}\n### 例\n\n### 誤りやすい点\n`, /H3 は 誤りやすい点、根拠となる事実、例 の順に置く/],
  ]) reject("norms", { [A]: body }, message);
  reject("norms", { [`${C}a.md`]: question("別の規範") }, /識別子 a が .* と重なる/);
  const facts = (body) => ({ [A]: `${a}\n### 根拠となる事実\n\n${body}` });
  for (const text of ["- 出典のない事実。", "- 日付のない事実（RFC 9110）。", "- 括弧の入れ子（RFC（9110）、2026-12-01 確認）。", "- 事実（RFC 9110、2026-12-01 確認）。後に文が続く。"]) reject("norms", facts(text), /根拠となる事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える/);
  reject("norms", facts("事実を文で書く（RFC 9110、2026-12-01 確認）。"), /箇条（`- `）と字下げの続きだけにする/);
  accept("norms", facts("- 一つ目（RFC 9110、2026-12-01 確認）\n- 二つ目は\n  続きの行で終える（製品の文書 v2、2026-12-02 確認）。\n"));
});

test("問いの規範は問いの形、所定の欄、強さに応じた欄を持つ", () => {
  const q = (values) => ({ [FIRST]: question("記録は一度だけ書く", values) });
  for (const [values, message] of [
    [{ 問い: "記録は一度だけ書く。" }, /は「か。」で終える/],
    [{ 問い: "記録を一度だけ書くか？" }, /は「か。」で終える/],
    [{ 問い: "記録を一度だけ書くか" }, /は「か。」で終える/],
    [{ 問い: "" }, /は「か。」で終える/],
    [{ 前提: null }, /`- 前提:` の欄がない/],
    [{ 判定: null }, /`- 判定:` の欄がない/],
    [{ 強さ: null }, /`- 強さ:` の欄がない/],
    [{ 強さ: "既定" }, /強さに必須を含まない.* `- 守るもの:` を持たない/],
    [{ 強さ: "既定", 守るもの: null }, /強さに既定を含む.* `- トレードオフ:` がない/],
    [{ 守るもの: null }, /強さに必須を含む.* `- 守るもの:` がない/],
    [{ 対立する: "[r](./r.md)" }, /必須の規範は `- 対立する:` を持たない/],
    [{ 強さ: "推奨" }, /強さは `必須` か `既定` の一語にするか/],
    [{ 強さ: "" }, /強さが空で、前提ごとの行.*がない/],
    [{ 強さ: "\n  - `外部の利用者: いる`: 推奨" }, /強さの行は `  - <前提の式>: 必須` か `  - <前提の式>: 既定` にする/],
    [{ 強さ: "\n  - `外部の利用者: いる` 必須" }, /強さの行は/],
  ]) reject("norms", q(values), message);
  for (const name of ["実現する", "対象"]) reject("norms", q({ [name]: "値" }), new RegExp(`規範「記録は一度だけ書く」は \`- ${name}:\` を持たない`));
  reject("norms", { [FIRST]: `${question("記録は一度だけ書く")}- 判定: 二つ目。\n` }, /「記録は一度だけ書く」に `- 判定:` が複数ある/);
  reject("norms", q({ 強さ: "既定", 守るもの: "正しさ。壊れる。", トレードオフ: "費用を払う。" }), /強さに必須を含まない.* `- 守るもの:` を持たない/);
  reject("norms", { [SECOND]: mixed({ トレードオフ: null }) }, /強さに既定を含む.* `- トレードオフ:` がない/);
  accept("norms", q({ 問い: "同じ記録を二度書いたときにどうするか。", 範囲の注: "一つのシステムに限る。" }));
});

test("前提の式と強さの行を前提の語彙で照合する", () => {
  const q = (value) => ({ [FIRST]: question("記録は一度だけ書く", { 前提: value }) });
  for (const [value, message] of [
    ["`永続データ: 作り直せない` のシステム。", /に語彙の項でない文字がある/],
    ["永続データを作り直せない。", /に語彙の項でない文字がある/],
    ["`永続データ: 作り直せない`、`外部の利用者: いる` か `計画停止: 許す`", /は「、」と「か」を混ぜない/],
    ["`永続データ: ある`", /値「ある」は性質「永続データ」の値/],
    ["`保存: あり`", /性質「保存」が前提の語彙にない/],
  ]) reject("premises", q(value), message);
  accept("premises", q("`永続データ: 作り直せない` 、 `外部の利用者: いる`。"));
  accept("premises", q("`永続データ: 作り直せない`か`永続データ: 作り直せる`"));
  for (const [row, message] of [["常に", /強さの行の前提に `常に` は使えない/], ["外部の利用者がいる", /に語彙の項でない文字がある/], ["`外部の利用者: 全員`", /値「全員」は性質「外部の利用者」の値/]]) reject("premises", { [SECOND]: mixed({ 強さ: `\n  - ${row}: 必須` }) }, message);
  reject("premises", { [D]: question("保証 d", { 前提: "`外部の利用者: いる`\n  か `利用者: 誰でも`" }) }, /concerns\/c\/d\.md:\d+: `利用者: 誰でも` の値「誰でも」/);
  reject("premises", { [FORM]: formation({ 前提: "`共有: ある`。" }) }, /前提の `共有: ある` の性質「共有」が前提の語彙にない/);
  reject("premises", { [CONTRIBUTING]: revision({ 前提: "委譲する。" }) }, /CONTRIBUTING\.md:\d+: 前提「委譲する。」に語彙の項でない文字がある/);
  reject("premises", { "process/fix.md": fix({ 前提: "`変更の性質: 直す`、`変更の性質: 調べる` か `計画停止: 許す`" }) }, /process\/fix\.md:\d+: 前提「.*」は「、」と「か」を混ぜない/);
  reject("premises", { [F]: defaulted("規範 f", { 前提: "共有がある。" }) }, /principles\/g\/f\.md:\d+: 前提「共有がある。」に語彙の項でない文字がある/);
  accept("premises", { [RDB]: rdb({ 前提: "共有がある。" }) });
});

test("前提の語彙の表と性質の使用を照合し、欄の外では語彙にある性質の値だけを見る", () => {
  const rows = [...VOCABULARY, "| テナント | 一つ / 複数 | 顧客の単位 |"];
  reject("premises", { "README.md": rootReadme(rows) }, /性質「テナント」を CONTRIBUTING\.md、principles、concerns、means、process のどこも/);
  reject("premises", { "README.md": rootReadme().replace("| 性質 | 値 | 意味 |", "| 性質 | 値 |") }, /見出し `前提の語彙` の節に `\| 性質 \| 値 \| 意味 \|` の表がない/);
  reject("premises", { "process/review.md": review("\x60利用者: 不特定 / 全員\x60 に渡す。") }, /process\/review\.md:\d+: `利用者: 不特定 \/ 全員` の値「全員」/);
  accept("premises", { "README.md": rootReadme(rows), [RDB]: rdb({ 前提: "`テナント: 複数`" }) });
  accept("premises", { "means/languages.md": "# languages\n\n`key: value`。`計画停止: 許す`。\n\n```text\n`計画停止: 不明`\n```\n" });
});

test("技術の表は所定の節・列で、実在する置き場を使い means 直下の項目を一度ずつ載せる", () => {
  for (const [text, message] of [
    [meansReadme().replace("## 技術", "## 媒体"), /means\/README\.md: 見出し `## 技術` の節に/],
    [meansReadme().replace("| 技術 | 置き場 | 語 |", "| 技術 | 語 |"), /`\| 技術 \| 置き場 \| 語 \|` の表がない/],
    [meansReadme([...TECH_ROWS, "| 断片 | [formation.md](./rust/formation.md) |"]), /技術の表は技術名、置き場、語の三列/],
    [meansReadme([...TECH_ROWS, "| 素のパス | x.md | |"]), /置き場は means\/ の下の項目へのリンクにする/],
    [meansReadme([...TECH_ROWS, "| 不在 | [absent.md](./absent.md) | |"]), /置き場「absent\.md」は means\/ の下にある実在/],
    [meansReadme([...TECH_ROWS, "| 範囲外 | [x.md](../x.md) | |"]), /置き場「\.\.\/x\.md」は means\/ の下/],
    [meansReadme([...TECH_ROWS, "| 別の Rust | [rust](./rust/) | |"]), /置き場「rust」は技術の表に一度だけ載せる/],
    [meansReadme([...TECH_ROWS, "| Rust | [formation.md](./rust/formation.md) | |"]), /技術「Rust」が複数行にある/],
    [meansReadme(TECH_ROWS.filter((row) => !row.includes("rdb.md"))), /means\/rdb\.md が技術の表に載っていない/],
  ]) reject("technologies", { [MEANS]: text }, message);
});

test("規範と作業の規律から技術の語を検出し、例と出典の節・リンク先・語彙の項は除く", () => {
  const q = (body, values) => ({ [FIRST]: question("記録は一度だけ書く", values, body) });
  for (const [body, message] of [
    ["一意（SQL）にする。", /principles\/records\/q\.md:3: 技術「関係データベース」の語「SQL」がある/],
    ["外部キーで守る。", /語「外部キー」がある/],
    ["[SQL の手段](../../means/rdb.md) を見る。", /語「SQL」がある/],
    ["本文。\n\n```sql\nSELECT 1; -- SQL\n```", /語「SQL」がある/],
    ["`保存先: Git` のとき。", /技術「Git」の語「Git」がある/],
  ]) reject("technologies", q(body), message);
  reject("technologies", q("SQL のトランザクションを使う。"), /語「SQL」がある[\s\S]*語「トランザクション」がある/);
  reject("technologies", { [FIRST]: question("SQL で一意にする") }, /principles\/records\/q\.md:1: 技術「関係データベース」の語「SQL」がある/);
  reject("technologies", q("本文。", { 判定: "`git commit` の履歴が無い。" }), /技術「Git」の語「commit」がある/);
  reject("technologies", { [CONTRIBUTING]: revision({ 判定: "commit を分けない。" }) }, /CONTRIBUTING\.md:\d+: 技術「Git」の語「commit」がある/);
  reject("technologies", { "process/fix.md": `${fix()}\n### 記録する\n\ncommit に再現手順を書く。\n` }, /process\/fix\.md:\d+: 技術「Git」の語「commit」がある/);
  accept("technologies", q("SQLite、MySQL_x、GitHub と gitの話。\n\n[手段](../../means/SQL.md) と [版][git] を見る。\n\n[git]: ../../means/git.md#commit\n\n`計画停止: Git` のとき。"));
  accept("technologies", { [FIRST]: `${question("記録する")}\n### 根拠となる事実\n\n- SQL の規格（ISO 9075、2026-12-01 確認）。\n\n### 例\n\nSQL の一意制約。\n\n#### 外部キー\n\nトランザクション。\n` });
  accept("technologies", { "process/fix.md": `${fix()}\n## 範囲外\n\ncommit に書く。\n` });
});

test("手段の節には実現すると判定が必須、前提以外の欄を足せない", () => {
  for (const name of ["実現する", "判定"]) reject("means", { [FORM]: formation({ [name]: null }) }, new RegExp(`means/rust/formation\\.md:\\d+: 手段の節「型で封じる」に \x60- ${name}:\x60 がない`));
  for (const name of ["強さ", "守るもの", "トレードオフ", "対立する", "根拠", "問い", "対象"]) reject("means", { [FORM]: formation({ [name]: "値" }) }, new RegExp(`手段の節「型で封じる」は \x60- ${name}:\x60 を持たない`));
  accept("means", { [RDB]: rdb({ 前提: "`永続データ: 作り直せない`" }) });
});

test("手段の見出しの slug はファイルの中で一意にし、手段の根拠となる事実の項は出典と確認日で終える", () => {
  const unique = /の見出しの slug 行を一意にする がファイルの中で一意でない（\d+ 行の見出しと重なる。手段は `<ファイル>#<見出しのアンカー>` で識別する）/;
  reject("means", { [RDB]: `${rdb()}\n${means("行を一意にする", "[q](../principles/records/q.md)", { 判定: "別の兆候がある。" })}` }, unique);
  reject("means", { [RDB]: `${rdb()}\n${means("行を、一意にする", "[q](../principles/records/q.md)")}` }, unique);
  reject("means", { [RDB]: `${rdb()}\n### 行を一意にする\n\n補足。\n` }, unique);
  const facts = (body, level = "###") => ({ [RDB]: `${rdb()}\n${level} 根拠となる事実\n\n${body}` });
  reject("means", facts("- 出典のない事実。\n"), /means\/rdb\.md:\d+: 根拠となる事実の項は `（<出典>、YYYY-MM-DD 確認）` で終える/);
  reject("means", facts("事実を文で書く（RFC 9110、2026-12-01 確認）。\n", "####"), /`#### 根拠となる事実` の下は箇条（`- `）と字下げの続きだけにする/);
  accept("means", {
    [RDB]: `${rdb()}\n### 根拠となる事実\n\n- 一つ目（RFC 9110、2026-12-01 確認）\n\n${means("列を絞る", "[q](../principles/records/q.md)")}\n### 根拠となる事実\n\n- 二つ目は\n  続きの行で終える（SQL:2023、2026-12-02 確認）。\n`,
  });
});

test("手段の実現するのリンク先は規範か作業の規律の節にする", () => {
  accept("relations", { [GIT]: git("[直す](../process/fix.md#直す前に再現する)、[a](../principles/g/a.md)") });
  accept("relations", { [GIT]: git("[観測](../process/README.md#観測で主張を支える)") });
  for (const link of ["[process](../process/README.md)", "[調べる](../process/review.md#調べる)", "[変更の性質](../process/README.md#変更の性質)", "[手段](./rdb.md#行を一意にする)"]) reject("relations", { [GIT]: git(link) }, /means\/git\.md:\d+: `- 実現する:` の先 .* が規範でも、作業の規律の節へのアンカー付きリンクでもない/);
  reject("relations", { [GIT]: git("版を残す規範") }, /`- 実現する:` に規範か節へのリンクがない/);
});

test("根拠は規範を指し、主題から関心に向かわず、循環しない", () => {
  const q = (target) => ({ [FIRST]: question("記録は一度だけ書く", { 根拠: target }) });
  reject("relations", q("[b](../../concerns/c/b.md)"), /principles の規範は concerns の規範 concerns\/c\/b\.md を根拠にしない/);
  accept("relations", { [B]: question("保証 b", { 根拠: "[q](../../principles/records/q.md)" }) });
  reject("relations", q("[r](./r.md)"), /循環する: principles\/records\/(q|r)\.md → principles\/records\/(r|q)\.md → principles\/records\/\1\.md/);
  reject("relations", q("[q](./q.md)"), /`- 根拠:` が自分自身を指す/);
  reject("relations", q("[process](../../process/README.md)"), /が principles\/ または concerns\/ の規範ではない/);
  reject("relations", { [B]: defaulted("保証 b", { 根拠: "[d](./d.md)" }), [D]: question("保証 d", { 根拠: "[b](./b.md)" }) }, /`- 根拠:` が循環する: concerns\/c\/(b|d)\.md → concerns\/c\/(d|b)\.md → concerns\/c\/\1\.md/);
  reject("relations", { [B]: defaulted("保証 b", { 根拠: "[g](../../principles/g/README.md)" }) }, /`- 根拠:` の先 .*README\.md が principles\/ または concerns\/ の規範ではない/);
});

test("対立は両側に書き、必須を対立の先にしない", () => {
  reject("relations", { [F]: defaulted("規範 f") }, /principles\/g\/e\.md:\d+: 対立が片側だけにある/);
  reject("relations", { [E]: defaulted("規範 e", { 対立する: "[f](./f.md)、[a](./a.md)" }) }, /対立の先 principles\/g\/a\.md が必須/);
  reject("relations", { [SECOND]: mixed({ 対立する: "[q](./q.md)" }) }, /対立の先 principles\/records\/q\.md が必須/);
});

test("規範の本文ではリンク先を層ごとに制限し、関係の欄は除く", () => {
  for (const [file, target, message] of [
    [FIRST, RDB, /principles\/records\/q\.md:3: principles の本文は .*（\.\.\/\.\.\/means\/rdb\.md を指している/],
    [FIRST, B, /principles\/records\/q\.md:3: principles の本文は .*（\.\.\/\.\.\/concerns\/c\/b\.md を指している/],
    [B, RDB, /concerns\/c\/b\.md:3: concerns の本文は .*（\.\.\/\.\.\/means\/rdb\.md を指している/],
    [B, PROCESS, /concerns\/c\/b\.md:3: concerns の本文は .*（\.\.\/\.\.\/process\/README\.md を指している/],
  ]) reject("placement", { [file]: question("記録を残す", {}, `[参照](../../${target}) を読む。`) }, message);
  accept("placement", {
    [FIRST]: question("記録を残す", {}, "[規範](./r.md) と [標準](../../README.md#用語) を読む。"),
    [B]: question("外との契約を守る", {}, `[規範](../../${FIRST}) と [同じ関心の規範](./d.md) を読む。`),
  });
  accept("placement", { [FIRST]: question("記録を残す", { 根拠: "[保証の規範](../../concerns/c/b.md)、\n  [別の保証の規範](../../concerns/c/d.md)" }) });
  accept("placement", { [SECOND]: mixed({ 対立する: "[保証の規範](../../concerns/c/b.md)" }) });
});

test("README の本文にもリンクの向きを適用するが、生成部分のリンクは見ない", () => {
  const file = `${Q}README.md`;
  const link = "[対応する手段](../../means/rdb.md)";
  reject("placement", { [file]: records().replace("## 問い", `${termTable("原記録", link)}## 問い`) }, /principles\/records\/README\.md:\d+: principles の本文は .*（\.\.\/\.\.\/means\/rdb\.md を指している/);
  reject("placement", { "concerns/README.md": layer("concerns", "関心").replace(LAYER_PROSE, "[作業の規律](../process/README.md) を読む。") }, /concerns\/README\.md:\d+: concerns の本文は .*（\.\.\/process\/README\.md を指している/);
  accept("placement", { [file]: records().replace(MARKERS, MARKERS.replace("<!-- generated:end -->", `### 手段\n\n- ${link}\n\n<!-- generated:end -->`)) });
  accept("placement", { "concerns/README.md": layer("concerns", "関心").replace(LAYER_PROSE, "[主題](../principles/README.md) と合わせて読む。") });
});

test("主題の規範と README の本文は関心の名を挙げない", () => {
  const text = "外への通知と c の扱いを区別する。";
  reject("placement", { [FIRST]: question("記録を残す", {}, text) }, /principles\/records\/q\.md:3: principles の本文が関心 c を名指す/);
  reject("placement", { [`${Q}README.md`]: records().replace(GROUP_PROSE, text) }, /principles\/records\/README\.md:3: principles の本文が関心 c を名指す/);
});

test("置き場を述べる文は本文で拒否し、例と根拠となる事実の節では受理する", () => {
  for (const body of [
    "記録の形は `records` が扱う。",
    "記録の形は [別の規範](./r.md) で定める。",
    "記録の形は `records` にあり、本文では述べない。",
    "記録の形は `records` が必須として定める。",
    "記録の形には `records` だけが適用される。",
    "記録の形は [別の規範](./r.md)。",
  ]) {
    reject("placement", { [FIRST]: question("記録を残す", {}, body) }, /principles\/records\/q\.md:3: 置き場の文「.*」がある/);
    accept("placement", { [FIRST]: `${question("記録を残す")}\n### 例\n\n${body}\n` });
  }
  accept("placement", { [FIRST]: `${question("記録を残す")}\n### 根拠となる事実\n\n- records が扱うと規定されていた（仕様書、2026-12-01 確認）。\n` });
  reject("placement", { [`${Q}README.md`]: records().replace(GROUP_PROSE, "記録の形は `g` が扱う。") }, /principles\/records\/README\.md:3: 置き場の文「`g` が扱」がある/);
});

test("範囲の注は自分の言葉で範囲を書き、本文は規範自身を語らない", () => {
  reject("placement", { [FIRST]: question("記録を残す", { 範囲の注: "[別の規範](./r.md) の記録を除く。" }) }, /principles\/records\/q\.md:\d+: `- 範囲の注:` にリンクを置かない/);
  reject("placement", { [FIRST]: question("記録を残す", { 範囲の注: "`records` の訂正を除く。" }) }, /principles\/records\/q\.md:\d+: `- 範囲の注:` が records を名指す/);
  reject("placement", { [FIRST]: question("記録を残す", {}, "この規範は一つのシステムに限る。") }, /principles\/records\/q\.md:3: 規範が自分を語る文（「この規範」）がある/);
  accept("placement", { [FIRST]: question("記録を残す", { 範囲の注: "一つのシステムの中の記録に限る。" }) });
});

test("主題の README は原理の散文の後に所定の欄だけを置く", () => {
  const file = `${Q}README.md`;
  for (const [text, message] of [
    [records().replace(`${GROUP_PROSE}\n\n`, ""), /principles\/records\/README\.md:1: H1 の後に原理の段落.*がない/],
    [records().replace(GROUP_PROSE, "[標準](../../README.md) を読む。"), /原理の段落にリンクを置かない/],
    [records().replace(GROUP_PROSE, "- 正しさを保つ。"), /原理の段落は散文だけにする/],
    [records().replace(GROUP_PROSE, "記録の形もこの主題で決める。"), /principles\/records\/README\.md:3: 原理の段落が自分の範囲を語る（「この主題」）/],
    [records().replace(GROUP_PROSE, "記録の形もここで扱う。"), /原理の段落が自分の範囲を語る（「ここで」）/],
    [records().replace("\n\n## 問い", "\n- 補足: 本文。\n\n## 問い"), /README の欄は .* だけにする（`- 補足:` がある）/],
    [records().replace("\n\n## 問い", "\n\n欄の後の文。\n\n## 問い"), /欄の後に文を置かない/],
  ]) reject("placement", { [file]: text }, message);
});

test("主題の README は語の表と問いの生成部分だけをこの順で置く", () => {
  const file = `${Q}README.md`;
  const terms = termTable("原記録");
  const withTerms = records().replace("## 問い", `${terms}## 問い`);
  accept("placement", { [file]: withTerms });
  for (const [text, message] of [
    [`${records()}\n## 補足\n\n本文。\n`, /生成の外の見出しは .*（`## 補足` がある/],
    [`${records()}\n${terms}`, /生成の外の見出しは .* をこの順に.*（`## 語` がある/],
    [withTerms.replace("## 語\n\n", "## 語\n\n表の前の説明。\n\n"), /`## 語` には `\| 語 \| 意味 \|` の表だけを置く/],
    [withTerms.replace("| 語 | 意味 |", "| 語 | 説明 |"), /`## 語` の表は見出しの行を `\| 語 \| 意味 \|` にし/],
    [withTerms.replace("| 原記録 | 届いたままの記録 |", "| 原記録 | 届いたままの記録 | 別の列 |"), /語の表の行は語と意味の二列にする/],
    [`${records()}\n手で書いた問い。\n`, /`## 問い` には生成部分だけを置く/],
  ]) reject("placement", { [file]: text }, message);
});

test("一つの主題に置く規範は三本から十五本までとする", () => {
  reject("placement", { [THIRD]: null }, /principles\/records\/README\.md: 規範が 2 本ある.*3〜15 本/);
  const extras = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`${Q}extra-${i}.md`, question("記録を残す")]));
  accept("placement", extras);
  reject("placement", { ...extras, [`${Q}extra-12.md`]: question("記録を残す") }, /principles\/records\/README\.md: 規範が 16 本ある.*3〜15 本/);
});

test("層の README は役割と読み方の散文と、所定の見出しの生成部分だけを持つ", () => {
  const doc = layer("principles", "主題");
  for (const [text, message] of [
    [doc.replace(`${LAYER_PROSE}\n\n`, ""), /principles\/README\.md:1: H1 の後に層の役割と読み方の段落がない/],
    [`${doc}\n## 補足\n`, /生成の外の見出しは `## 主題` 一つにする（`## 補足` がある）/],
    [`${doc}\n手で加えた説明。\n`, /`## 主題` には生成部分だけを置く/],
  ]) reject("placement", { "principles/README.md": text }, message);
});

test("対象の欄はリンクを置かずに実在する名で境を示し、主題から関心は名指さない", () => {
  for (const [target, message] of [
    ["[記録の形](../records/README.md) を除く。", /principles\/g\/README\.md:\d+: `- 対象:` にリンクを置かない/],
    ["`missing-topic` を除く。", /`- 対象:` の「missing-topic」が主題・関心の名でない/],
    ["`c` を除く。", /主題の `- 対象:` が関心 c を名指す/],
  ]) reject("placement", { [`${P}README.md`]: group("g", { target }) }, message);
  accept("placement", { [`${C}README.md`]: group("c", { target: "記録の形は `records` の範囲。", premise: "常に" }) });
});

test("ルートの用語と主題・関心の語を照合し、同じ語を二か所で定めることを拒否する", () => {
  const terms = (text, section, term) => text.replace(`## ${section}`, `${termTable(term)}## ${section}`);
  const readme = { [`${Q}README.md`]: terms(records(), "問い", "原記録（保存前）、写し") };
  reject("placement", {
    ...readme,
    "README.md": rootReadme().replace("## 用語\n\n", "## 用語\n\n| 用語 | 意味 |\n|---|---|\n| 原記録 | 原本 |\n\n"),
  }, /principles\/records\/README\.md:\d+: 語「原記録」を README\.md:\d+ でも定めている/);
  reject("placement", { ...readme, [`${C}README.md`]: terms(concern(), "問い", "写し") }, /concerns\/c\/README\.md:\d+: 語「写し」を principles\/records\/README\.md:\d+ でも定めている/);
});

test("主題・関心の README は規範の表の生成部分を受け入れず、問いの生成部分を求める", () => {
  const legacy = { [`${Q}README.md`]: records({ section: "規範" }) };
  reject("placement", legacy, /principles\/records\/README\.md: 見出し `## 問い` がない/);
  reject("placement", legacy, /principles\/records\/README\.md:\d+: 生成の外の見出しは .*（`## 規範` がある/);
  reject("indexes", legacy, /principles\/records\/README\.md: 見出し `## 問い` がない/);
});

test("置き場の文は標準の中へのリンクだけが作り、外部の仕様を引く文は受理する", () => {
  accept("placement", {
    [FIRST]: question("記録を残す", {}, "冪等の方法は [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) が定める。"),
    [B]: question("外との契約を守る", {}, "時刻の形は [RFC 3339](<https://www.rfc-editor.org/rfc/rfc3339>)。"),
    "process/fix.md": fix({}, "版の付け方は [SemVer](https://semver.org/) で決める。"),
  });
  reject("placement", { [FIRST]: question("記録を残す", {}, "冪等の方法は [仕様](./r.md) が定める。") }, /principles\/records\/q\.md:3: 置き場の文「\[仕様\]\(\.\/r\.md\) が定め」がある/);
});

test("中身をほかの置き場へ預けるだけの文を拒否し、自分の主張が続く文と外部の仕様に従う文は受理する", () => {
  reject("placement", { [FIRST]: question("記録を残す", {}, "冪等の方法は [仕様](./r.md) に従う。") }, /principles\/records\/q\.md:3: 置き場の文「\[仕様\]\(\.\/r\.md\) に従う」がある/);
  reject("placement", { [B]: defaulted("保証 b を言い切る", { 問い: "外へ出す値の版を残すか。", 前提: "常に" }, "結果不明の扱いは [d](./d.md) の決定に従って扱う。") }, /concerns\/c\/b\.md:3: 置き場の文「\[d\]\(\.\/d\.md\) の決定に従って扱」がある/);
  reject("placement", { "process/fix.md": fix({}, "保管と更新は [q](../principles/records/q.md) と [r](../principles/records/r.md) に従わせる。") }, /process\/fix\.md:7: 置き場の文「\[q\]\(.*\) と \[r\]\(.*\) に従わせる」がある/);
  reject("placement", { [CONTRIBUTING]: revision({}, "版の扱いは `process` による。") }, /CONTRIBUTING\.md:5: 置き場の文「`process` による」がある/);
  reject("placement", { [RDB]: rdb().replace("何をするかを書く。", "[直す](../process/fix.md#直す前に再現する) の手順に従う。") }, /means\/rdb\.md:5: 手段の本文に置き場の文「\[直す\]\(.*\) の手順に従う」がある/);
  reject("placement", { "README.md": rootReadme().replace("## 置き場\n", "## 置き場\n\n改訂の扱いは [直す](./process/fix.md) に従います。\n") }, /README\.md:\d+: ルートの README に、中身をほかの置き場へ預けるだけの文「\[直す\]\(\.\/process\/fix\.md\) に従います」がある/);
  accept("placement", {
    [FIRST]: question("記録を残す", {}, "時刻の形は [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) に従う。"),
    "process/fix.md": fix({}, "見つけた欠陥は [q](../principles/records/q.md) に従って所有者へ伝える。"),
    "README.md": rootReadme().replace("## 置き場\n", "## 置き場\n\n主題は [principles](./principles/README.md) が扱う。\n"),
  });
});

test("作業の規律の文書は means を指さず、置き場の文と自分を語る文を置かない", () => {
  reject("placement", { "process/fix.md": fix({}, "[版の手段](../means/git.md#版を残す) で残す。") }, /process\/fix\.md:7: 作業の規律の本文は means\/ を指さない（\.\.\/means\/git\.md を指している/);
  reject("placement", { [CONTRIBUTING]: revision({}, "[版の手段](./means/git.md#版を残す) で残す。") }, /CONTRIBUTING\.md:5: 作業の規律の本文は means\/ を指さない（\.\/means\/git\.md を指している/);
  reject("placement", { [CONTRIBUTING]: revision({}, "版の扱いは `process` で定める。") }, /CONTRIBUTING\.md:5: 置き場の文「`process` で定め」がある/);
  reject("placement", { "process/review.md": review("直し方は [直す](./fix.md) が扱う。") }, /process\/review\.md:7: 置き場の文「\[直す\]\(\.\/fix\.md\) が扱」がある/);
  reject("placement", { "process/fix.md": fix({}, "この規律は直す変更に限る。") }, /process\/fix\.md:7: 作業の規律が自分を語る文（「この規律」）がある/);
  reject("placement", { [PROCESS]: processReadme(`#${rule("観測で主張を支える", { 前提: "常に" }, "この契約はどの変更でも守る。")}`) }, /process\/README\.md:7: 作業の規律が自分を語る文（「この契約」）がある/);
  reject("placement", { "process/fix.md": fix({ 範囲の注: "[q](../principles/records/q.md) の記録を除く。" }) }, /process\/fix\.md:\d+: `- 範囲の注:` にリンクを置かない/);
  reject("placement", { [CONTRIBUTING]: revision({ 範囲の注: "`records` の訂正を除く。" }) }, /CONTRIBUTING\.md:\d+: `- 範囲の注:` が records を名指す/);
  accept("placement", { "process/fix.md": fix({ 範囲の注: "利用者に届いた後の欠陥に限る。" }) });
  accept("placement", {
    "process/fix.md": fix({ 根拠: "[q](../principles/records/q.md)" }, "置き場は [README](../README.md#置き場) の手続きで決める。"),
    [CONTRIBUTING]: `${revision()}\n### 例\n\n版の扱いは \`process\` で定める。\n\n### 根拠となる事実\n\n- この規律は旧版にもあった（旧版の文書、2026-12-01 確認）。\n`,
    "process/review.md": review("\x60この規律\x60 という語を使わない。"),
  });
  accept("placement", { [CONTRIBUTING]: `${revision()}\n## 規律の型\n\n[means の README](./means/README.md) は技術の表を持つ。\n` });
});

test("手段の文書は置き場の文と自分の範囲を語る文を置かず、リンクの向きは制限しない", () => {
  reject("placement", { [GIT]: `# Git\n\n${claim("版を残す", { 実現する: "[a](../principles/g/a.md)", 判定: "兆候がある。" }, "表の扱いは [rdb](./rdb.md) が扱う。")}` }, /means\/git\.md:5: 手段の本文に置き場の文「\[rdb\]\(\.\/rdb\.md\) が扱」がある/);
  reject("placement", { [FORM]: formation().replace("概要。", "版の扱いは `process` で定める。") }, /means\/rust\/formation\.md:5: 手段の本文に置き場の文「`process` で定め」がある/);
  reject("placement", { [RDB]: `# 関係データベース\n\nここには表の設計だけを書く。\n\n${means("行を一意にする", "[q](../principles/records/q.md)")}` }, /means\/rdb\.md:3: 手段が自分の範囲を語る文（「ここに」）がある/);
  reject("placement", { [GIT]: `# Git\n\n${claim("版を残す", { 実現する: "[a](../principles/g/a.md)", 判定: "兆候がある。" }, "この手段は版の履歴に限る。")}` }, /means\/git\.md:5: 手段が自分の範囲を語る文（「この手段」）がある/);
  accept("placement", {
    [RDB]: `# 関係データベース\n\n[直す](../process/fix.md#直す前に再現する) の手順で再現してから表を変える。\n\n${means("行を一意にする", "[q](../principles/records/q.md) が定める一意性", { 前提: "[c](../concerns/c/README.md) にある前提を満たす。" })}\n### 例\n\nここには表の設計だけを書く。[rdb](./rdb.md) が扱う。\n`,
  });
});

test("採用の台帳とファイルを両方向に照合し、前提列のリンクは採用とみなさない", () => {
  reject("adoptions", { "means/x.md": adoption("用途") }, /means\/x\.md: 見出し `## 用途` がない/);
  reject("adoptions", { "means/rust/axum.md": adoption("判断基準") }, /means\/rust\/axum\.md: 見出し `## 判断基準` がない/);
  reject("adoptions", { "means/x.md": adoption(null, "\n\n現行の設定:\n") }, /means\/x\.md:\d+: 「現行の設定」に確かめた日付とバージョンを書く/);
  reject("adoptions", { [RUST]: rustReadme(""), [MEANS]: meansReadme(TECH_ROWS, "| 版を残す | [x](./x.md)、[axum](./rust/axum.md) | 条件 |\n") }, /means\/rust\/axum\.md: means\/rust\/README\.md の `## 採用` の表に載っていない/);
  reject("adoptions", { [RUST]: rustReadme("本文の [axum](./axum.md) は表でない。\n") }, /means\/rust\/axum\.md: .*表に載っていない/);
  reject("adoptions", { "means/x.md": null }, /means\/README\.md:\d+: 採用ファイル means\/x\.md がない/);
  reject("adoptions", { [RUST]: `${rustReadme()}\n## 採用するライブラリがない用途\n\n| 用途 | 満たし方 |\n|---|---|\n| API の禁止 | Clippy |\n` }, /means\/rust\/README\.md:\d+: 言語の README の見出しは `## 言語の採用` と `## 採用` の二つだけにする/);
  reject("adoptions", { [RUST]: rustReadme("| HTTP | [axum](./axum.md) | サーバーがある |\n\n言語の機構で満たす用途: 非同期のランタイム。\n") }, /means\/rust\/README\.md:\d+: 言語の README の `## 採用` には表だけを置く/);
  accept("adoptions");
});

test("process の README と性質のファイルは作業の規律の節を持ち、性質のファイルは H1 の直後に適用の行を持つ", () => {
  reject("processes", { [PROCESS]: processReadme("") }, /process\/README\.md: 作業の規律の節（`- 強さ:` を持つ節）がない/);
  reject("processes", { "process/review.md": "# 調べる\n\n調べるときに当たる。\n\n## 実践\n\n### 性質を確かめる\n\n本文。\n\n- 判定: 兆候がある。\n" }, /process\/review\.md: 作業の規律の節（`- 強さ:` を持つ節）がない/);
  const missing = /process\/fix\.md(?::\d+)?: H1 の直後の行に、当たる作業を「…に当たる。」で書く/;
  reject("processes", { "process/fix.md": `# 直す\n\n${rule("直す前に再現する")}` }, missing);
  reject("processes", { "process/fix.md": `# 直す\n\n欠陥を直すときに読む。\n\n${rule("直す前に再現する")}` }, /process\/fix\.md:3: H1 の直後の行に/);
  reject("processes", { "process/fix.md": `# 直す\n\n欠陥を直す。\n欠陥を直すときに当たる。\n\n${rule("直す前に再現する")}` }, /process\/fix\.md:3: H1 の直後の行に/);
  reject("processes", { "process/fix.md": `前置き。\n\n${rule("直す前に再現する")}` }, missing);
  accept("processes", { [PROCESS]: `${processReadme()}\n${rule("新しい規律")}` });
  accept("processes", { "process/fix.md": `# 直す\n\n欠陥を直すとき、検査が落ちたときに当たる。報告された不具合を含む。\n\n${rule("直す前に再現する")}` });
});

test("作業の規律では欄・強さ・前提・根拠を照合する", () => {
  for (const [values, message] of [
    [{ 前提: null }, /`- 前提:` の欄がない/],
    [{ 判定: null }, /`- 判定:` の欄がない/],
    [{ 強さ: "推奨" }, /強さは `必須` か `既定` の一語にするか/],
    [{ 強さ: MIXED_ROWS, 守るもの: "正しさ。壊れる。", トレードオフ: null }, /強さに既定を含む.* `- トレードオフ:` がない/],
    [{ 強さ: "必須" }, /強さに必須を含む.* `- 守るもの:` がない/],
    [{ 守るもの: "正しさ。壊れる。" }, /強さに必須を含まない.* `- 守るもの:` を持たない/],
    [{ 実現する: "[q](../principles/records/q.md)" }, /作業の規律.*は `- 実現する:` を持たない/],
    [{ 問い: "直すか。" }, /作業の規律.*は `- 問い:` を持たない/],
  ]) reject("processes", { "process/fix.md": fix(values) }, message);
  reject("relations", { [CONTRIBUTING]: revision({ 根拠: "[review](./process/review.md)" }) }, /CONTRIBUTING\.md:\d+: `- 根拠:` の先 .* が principles\/ または concerns\/ の規範ではない/);
  accept("relations", { "process/fix.md": fix({ 根拠: "[q](../principles/records/q.md)" }) });
  accept("processes", { "process/fix.md": fix({ 範囲の注: "利用者に届いた後の欠陥に限る。" }), [CONTRIBUTING]: revision({ 範囲の注: "一つのリポジトリの中の改訂に限る。" }) });
});

test("要点はどの作業にも当たる規律だけが持ち、「。」で終わる文で書き、本文で繰り返さない", () => {
  const observe = (values, body) => processReadme(`#${rule("観測で主張を支える", { 前提: "常に", ...values }, body)}`);
  reject("processes", { "process/fix.md": fix({ 要点: "再現してから直す。" }) }, /process\/fix\.md:\d+: 「直す前に再現する」は `- 要点:` を持たない（要点を持てるのは process\/README\.md の `## どの作業にも当たる規律` の規律だけ）/);
  reject("processes", { [PROCESS]: `${processReadme()}\n${rule("新しい規律", { 要点: "新しく決める。" })}` }, /process\/README\.md:\d+: 「新しい規律」は `- 要点:` を持たない/);
  reject("processes", { [PROCESS]: observe({ 要点: "確かめなかったことは未確認と書く" }) }, /process\/README\.md:\d+: 「観測で主張を支える」の `- 要点:` は「。」で終わる文で書く/);
  reject("processes", { [PROCESS]: observe({ 要点: "主張に観測を対応させる。確かめなかったことは未確認と書く。" }, "確かめなかったことは未確認と書く。報告に残す。") }, /^process\/README\.md:7: 「観測で主張を支える」の本文が要点の文を繰り返す（要点にだけ書く）: 確かめなかったことは未確認と書く。$/m);
  reject("processes", { [PROCESS]: observe({ 要点: "CI が通ったことは合格の根拠にしない。" }, "主張には観測を対応させる。\n次に CI\nが通ったことは合格の根拠にしない。") }, /^process\/README\.md:8: 「観測で主張を支える」の本文が要点の文を繰り返す（要点にだけ書く）: CI が通ったことは合格の根拠にしない。$/m);
  accept("processes", { [PROCESS]: observe({ 要点: "確かめなかったことは未確認と書く。" }, "主張には観測を対応させる。") });
});

test("どの作業にも当たる規律の節は、H3 ごとに強さを持つ規律を一つ置く", () => {
  reject("processes", { [PROCESS]: processReadme(`${COMMON}\n### 規律でない項\n\n本文。\n`) }, /^process\/README\.md:\d+: 「規律でない項」に `- 強さ:` がない（`## どの作業にも当たる規律` の H3 はどれも作業の規律として standard-apply の要点の一覧に載る）$/m);
  reject("processes", { [PROCESS]: processReadme(`${COMMON}\n##${rule("深い規律", { 前提: "常に" })}`) }, /^process\/README\.md:\d+: 「深い規律」は H4 に置いた作業の規律（`## どの作業にも当たる規律` の規律は H3 に置く/m);
});

test("生成部分へ写す process の文書に参照形式のリンクか脚注の定義があれば、生成しない", () => {
  const message = (file) => new RegExp(`^${file.replaceAll(/[/.]/g, "\\$&")}: process/fix\\.md:14 に参照形式のリンクか脚注の定義がある（生成部分へ写す文書は、リンクを \`\\[文\\]\\(先\\)\` の形で書く。定義は写らない）$`, "m");
  withStandard({ "process/fix.md": `${fix()}\n[再現]: ./README.md\n` }, (root) => {
    const result = diagnostics(root, "indexes");
    assert.match(result, message(PROCESS));
    assert.match(result, message(APPLY));
    const written = run("index.mjs", root, "--write");
    assert.equal(written.status, 2, written.output);
    assert.doesNotMatch(written.output, /WROTE/);
  });
  reject("indexes", { [PROCESS]: processReadme(`${COMMON}\n本文の注[^1]。\n\n[^1]: 注の本文。\n`) }, /^skills\/standard-apply\/SKILL\.md: process\/README\.md:\d+ に参照形式のリンクか脚注の定義がある/m);
  withStandard({ "process/fix.md": `${fix()}\n\x60\x60\x60markdown\n[再現]: ./README.md\n\x60\x60\x60\n` }, (root) => assert.equal(diagnostics(root, "indexes"), ""), { generate: true });
});

test("index.mjs --write は両層、問い、技術ごとの手段、変更の性質、standard-apply の入口と規律の要点を生成する", () => {
  const generated = (root, file) => readFile(root, file).split("<!-- generated:begin -->\n")[1].split("<!-- generated:end -->")[0];
  const outside = `## 索引の外\n\n残す本文。\n\n\x60\x60\x60markdown\n${MARKERS}\x60\x60\x60\n`;
  withStandard({ [`${P}README.md`]: `${group("g")}\n${outside}` }, (root) => {
    const result = run("index.mjs", root, "--write");
    assert.equal(result.status, 0, result.output);
    assert.equal(generated(root, "principles/README.md"), "\n| 主題 | 対象 |\n|---|---|\n| [g](./g/README.md) | 対象の説明。 |\n| [records](./records/README.md) | 記録の \\| 形。 |\n\n");
    assert.equal(generated(root, "concerns/README.md"), "\n| 関心 | 前提 | 対象 |\n|---|---|---|\n| [c](./c/README.md) | `外部の利用者: いる` | 外との契約。 |\n\n");
    assert.equal(generated(root, `${Q}README.md`), [
      "", "| 問い | 答え | 強さ | 前提 |", "|---|---|---|---|",
      "| 同じ記録を二度書いたときにどうするか。 | [記録は一度だけ書く](./q.md) | 必須 | `永続データ: 作り直せない` |",
      "| 取消前の値をどう辿るか。 | [訂正の履歴を残す](./t.md) | 必須 | 常に |",
      "| 記録の形をどこで決めるか。 | [記録の形は一つに決める](./r.md) | 混在 | 常に |",
      "", "### 手段", "", "- [q](./q.md)", "  - [行を一意にする](../../means/rdb.md#行を一意にする)（means/rdb.md）", "", "",
    ].join("\n"));
    assert.equal(generated(root, `${P}README.md`), [
      "", "| 問い | 答え | 強さ | 前提 |", "|---|---|---|---|",
      "| 規範 a をどこまで言い切るか。 | [規範 a を言い切る](./a.md) | 必須 | `永続データ: 作り直せない` |",
      "| 利用者ごとに画面を分けるか。 | [規範 e を言い切る](./e.md) | 既定 | `利用者: 所有者だけ / 不特定`、`永続データ: なし` |",
      "| a\\|b の形を選ぶ基準は何か。 | [規範 f を言い切る](./f.md) | 既定 | 常に |",
      "", "### 手段", "", "- [a](./a.md)",
      "  - [型で封じる](../../means/rust/formation.md#型で封じる)（means/rust/formation.md）",
      "  - [所有を分ける](../../means/rust/formation.md#所有を分ける)（means/rust/formation.md）", "", "",
    ].join("\n"));
    assert.match(generated(root, `${C}README.md`), /^- \[d\]\(\.\/d\.md\)\n {2}- \[所有を分ける\]\(\.\.\/\.\.\/means\/rust\/formation\.md#所有を分ける\)（means\/rust\/formation\.md）$/m);
    assert.equal(generated(root, MEANS), [
      "", "### Rust", "", "- [型で封じる](./rust/formation.md#型で封じる): [規範 a を言い切る](../principles/g/a.md)",
      "- [所有を分ける](./rust/formation.md#所有を分ける): [規範 a を言い切る](../principles/g/a.md)、[保証 d を言い切る](../concerns/c/d.md)",
      "", "### Git", "", "- [版を残す](./git.md#版を残す): [観測で主張を支える](../process/README.md#観測で主張を支える)、[委譲は四体までにする](../CONTRIBUTING.md#委譲は四体までにする)",
      "", "### 関係データベース", "", "- [行を一意にする](./rdb.md#行を一意にする): [記録は一度だけ書く](../principles/records/q.md)", "", "",
    ].join("\n"));
    assert.equal(generated(root, PROCESS), [
      "", "| 性質 | 当たる作業 | ファイル |", "|---|---|---|",
      "| 直す | 欠陥を直すときに当たる。 | [fix](./fix.md) |",
      "| 調べる | 性質を \\| 調べるときに当たる。[記録](../principles/records/q.md) の監査を含む。 | [review](./review.md) |", "", "",
    ].join("\n"));
    assert.ok(readFile(root, PROCESS).startsWith(`# process\n\n## どの作業にも当たる規律\n\n${COMMON}\n## 変更の性質\n\n当たる性質のファイルを読む。\n\n<!-- generated:begin -->\n`));
    assert.equal(readFile(root, APPLY), applySkill([
      "", "| 性質 | 当たる作業 | ファイル |", "|---|---|---|",
      "| 直す | 欠陥を直すときに当たる。 | `process/fix.md` |",
      "| 調べる | 性質を \\| 調べるときに当たる。`principles/records/q.md` の監査を含む。 | `process/review.md` |", "", "",
    ].join("\n"), [
      "",
      "1. 観測で主張を支える。",
      "2. （必須）依頼の成果を類で書く。同じ原因で別の経路に出た欠陥は、`process/fix.md#直す前に再現する` の再現で見つけて類に入れる。",
      "   - 前提: `変更の性質: 直す`",
      "   - 範囲の注: 一つの依頼の中に限る。",
      "3. 戻せない手順は許可を得てから行う。",
      "   - 強さ:",
      "     - `外部の利用者: いる`: 必須",
      "     - `外部の利用者: いない`: 既定", "", "",
    ].join("\n")));
    assert.ok(readFile(root, MEANS).includes("| 版を残す | [x](./x.md) | [手段](./rdb.md) を使う |"));
    assert.ok(readFile(root, `${P}README.md`).endsWith(outside));
    assert.equal(diagnostics(root, "indexes"), "");
    assert.equal(diagnostics(root, "links"), "");
  });
});

test("索引の欠落・不一致・marker の誤りを報告し、生成できないときと不正な引数では何も書かない", () => {
  withStandard({}, (root) => {
    const files = ["principles/README.md", "concerns/README.md", `${P}README.md`, `${Q}README.md`, MEANS, PROCESS, APPLY];
    assert.equal(run("index.mjs", root, "--write", "--unknown").status, 2);
    const stale = run("index.mjs", root);
    assert.equal(stale.status, 1, stale.output);
    for (const file of files) assert.ok(stale.output.includes(`STALE ${file}\n`), stale.output);
    const written = run("index.mjs", root, "--write");
    assert.equal(written.status, 0, written.output);
    for (const file of files) assert.ok(written.output.includes(`WROTE ${file}\n`), written.output);
    writeFiles(root, { [PROCESS]: readFile(root, PROCESS).replace("類に入れる。", "類に足す。") });
    const points = readFile(root, APPLY).split("\n").lastIndexOf("<!-- generated:begin -->") + 1;
    assert.equal(diagnostics(root, "indexes"), `${APPLY}:${points}: 生成部分が規範と合わない（node skills/standard-update/scripts/index.mjs --write で書き直す）`);
    assert.equal(run("index.mjs", root, "--write").status, 0);
    writeFiles(root, { [F]: defaulted("規範 f の新しい題") });
    assert.match(diagnostics(root, "indexes"), /principles\/g\/README\.md:\d+: 生成部分が規範と合わない（node skills\/standard-update\/scripts\/index\.mjs --write で書き直す）/);
    writeFiles(root, { "process/fix.md": fix().replace("欠陥を直すときに当たる。", "欠陥を直すとき、検査が落ちたときに当たる。"), "process/added.md": `# 足す\n\n足すときに当たる。\n\n${rule("足す前に確かめる")}` });
    assert.match(diagnostics(root, "indexes"), /process\/README\.md:\d+: 生成部分が規範と合わない/);
    assert.equal(run("index.mjs", root, "--write").status, 0);
    assert.equal(run("index.mjs", root).status, 0);
  });
  const readme = group("g");
  for (const [replacement, message] of [
    ["", /`<!-- generated:begin -->` と `<!-- generated:end -->` の行がない/],
    ["<!-- generated:begin -->\n", /`<!-- generated:end -->` の行がない/],
    [`<!-- generated:begin -->\n${MARKERS}`, /`<!-- generated:begin -->` の行が複数ある/],
    ["<!-- generated:end -->\n<!-- generated:begin -->\n", /`<!-- generated:end -->` が `<!-- generated:begin -->` より前にある/],
    [`## 別の節\n\n${MARKERS}`, /`<!-- generated:begin -->` が `## 問い` の節の外にある/],
    [`\x60\x60\x60markdown\n${MARKERS}\x60\x60\x60\n`, /行がない（`## 問い` の節の、code fence の外に置く）/],
  ]) reject("indexes", { [`${P}README.md`]: readme.replace(MARKERS, replacement) }, message);
  reject("indexes", { [APPLY]: null }, /^skills\/standard-apply\/SKILL\.md: SKILL\.md がない$/m);
  reject("indexes", { [PROCESS]: processReadme().replace("## どの作業にも当たる規律\n", "## 共通の規律\n") }, /^skills\/standard-apply\/SKILL\.md: process\/README\.md に見出し `## どの作業にも当たる規律` がない/m);
  withStandard({ [`${P}README.md`]: readme.replace(MARKERS, "") }, (root) => {
    const failed = run("index.mjs", root, "--write");
    assert.equal(failed.status, 2, failed.output);
    assert.match(failed.output, /FAIL principles\/g\/README\.md:/);
    assert.equal(readFile(root, MEANS), meansReadme());
    const checked = run("index.mjs", root);
    assert.equal(checked.status, 1, checked.output);
    assert.match(checked.output, /^STALE principles\/g\/README\.md: `<!-- generated:begin -->` と `<!-- generated:end -->` の行がない/m);
  });
  withStandard({}, (root) => assert.match(diagnostics(root, "indexes"), /concerns\/README\.md:.*見出し `## 関心` がない/), { generate: true, after: { "concerns/README.md": layer("concerns", "別の節") } });
});

test("問いの重複候補は同じディレクトリで前提が重なる対にだけ NOTE で示す", () => {
  const twin = (values = {}) => question("記録は二度書かない", { 問い: "同じ記録を二度書いたときにどうするか。", ...values });
  withStandard({ [`${Q}s.md`]: twin() }, (root) => {
    const result = run("verify.sh", root);
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /^NOTE 問いの重複候補: principles\/records\/q\.md と principles\/records\/s\.md（principles\/records、類似度 1\.00）$/m);
    assert.ok(result.output.indexOf("NOTE") > result.output.indexOf("PASS skills"), result.output);
    assert.doesNotMatch(run("verify.sh", root, "--only", "links").output, /NOTE/);
  }, { generate: true });
  for (const [overrides, expected] of [
    [{ [`${Q}s.md`]: twin({ 前提: "`永続データ: 作り直せる`" }) }, false],
    [{ [`${Q}s.md`]: twin({ 前提: "`永続データ: 作り直せる` か `永続データ: 作り直せない`" }) }, true],
    [{ [`${Q}s.md`]: twin({ 前提: "`永続データ: 作り直せない`、`外部の利用者: いる`" }) }, true],
    [{ [`${P}s.md`]: twin() }, false],
    [{ [`${Q}s.md`]: twin({ 問い: "保存の期限を誰が決めるか。" }) }, false],
  ]) withStandard(overrides, (root) => assert.equal(verifyStandard(root, { only: ["norms"] }).notes.length, Number(expected)));
});

test("移動先の種別は現行レイアウトに従う", () => {
  assert.equal(pathKind(FIRST), "規範");
  assert.equal(pathKind(`${D}#保証-d-を言い切る`), "規範");
  assert.equal(pathKind(`${P}README.md`), "それ以外");
  assert.equal(pathKind("norms/g/a.md"), "それ以外");
  assert.equal(pathKind(`${RDB}#行を一意にする`), "手段");
});

test("同じパスを再使用しても移動は表と行の時点順、本文のリンクは現在の実在で照合する", () => {
  const old = "norms/c/d.md";
  const overrides = {
    [MOVES]: HISTORY([`${D}\t${old}\t移動\t旧配置から移す`, `concerns/c/outbox.md\t${old}\t統合\t同じ保証`]),
    [NEXT_MOVES]: HISTORY([`${old}\t${D}\t移動\t新しい配置で同じパスを使う`]),
    "docs/guide.md": `# g\n\n[いまの保証](../${D}#保証-d-を言い切る)\n`,
  };
  accept("moves", overrides);
  accept("links", overrides);
  withStandard(overrides, (root) => {
    const traced = run("moves.mjs", root, "concerns/c/outbox.md");
    assert.equal(traced.status, 0, traced.output);
    assert.match(traced.output, /docs\/moves-20261215\.tsv:2 移動: norms\/c\/d\.md → concerns\/c\/d\.md/);
    assert.match(traced.output, /LEAF 規範 ある concerns\/c\/d\.md/);
  });
  reject("links", { ...overrides, "docs/guide.md": `# g\n\n[古いパス](../${old})\n` }, /リンク先がない: \.\.\/norms\/c\/d\.md/);
  reject("moves", { ...overrides, [NEXT_MOVES]: null }, /古いパス concerns\/c\/d\.md がまだある[\s\S]*新しいパス norms\/c\/d\.md がない/);
  const vacate = `${D}\t${B}\t統合\t同じ保証`;
  const reuse = `${old}\t${D}\t移動\t空いたパスを使う`;
  accept("moves", { [MOVES]: HISTORY([vacate, reuse]) });
  reject("moves", { [MOVES]: HISTORY([reuse, vacate]) }, /docs\/moves-20261202\.tsv:3: 古いパス concerns\/c\/d\.md がまだある/);
});

test("移動表の欠落、理由、状態と現存する古い識別子を拒否する", () => {
  for (const [row, message] of [
    [`${B}\t${D}\t統合\t重複`, /古いパス concerns\/c\/b\.md がまだある/],
    ["concerns/c/old.md\tconcerns/c/none.md\t移動\t置き場", /新しいパス concerns\/c\/none\.md がない/],
    [`concerns/c/old.md\t${D}\t改名\t置き場`, /状態「改名」は 移動・統合・分割・削除 のどれかにする/],
    [`concerns/c/old.md\t${D}\t移動\t`, /理由がない/],
    ["concerns/c/old.md\t\t移動\t置き場", /新しいパスがない/],
  ]) reject("moves", { [MOVES]: HISTORY([row]) }, message);
  reject("moves", { [MOVES]: "old\tnew\nold.md\tnew.md\n" }, /見出しの行は/);
  accept("moves", { [MOVES]: HISTORY([`${B}\t${D}\t分割\t前提の違う判断を分けた`]) });
});

test("同じ表の後の行と後の移動表だけが、失われた移動先を移動・分割・削除で解決する", () => {
  const early = "norms/c/old.md\tnorms/c/mid.md\t移動\t置き場";
  const later = (target, state = "移動") => `norms/c/mid.md\t${target}\t${state}\t置き場`;
  const tables = (a, b) => ({ [MOVES]: HISTORY([a]), [NEXT_MOVES]: HISTORY([b]) });
  accept("moves", tables(early, later(D)));
  accept("moves", tables(early, later("", "削除")));
  accept("moves", { ...tables(early, later(`norms/c/last.md、${B}`, "分割")), "docs/moves-20261220.tsv": HISTORY([`norms/c/last.md\t${D}\t移動\t置き場`]) });
  reject("moves", tables(early, later("norms/c/none.md")), /docs\/moves-20261202\.tsv:2: 新しいパス norms\/c\/mid\.md がない/);
  reject("moves", tables(later(D), early), /docs\/moves-20261215\.tsv:2: 新しいパス norms\/c\/mid\.md がない/);
  accept("moves", { [MOVES]: HISTORY([early, later(`${D}、${B}`, "分割")]) });
  reject("moves", { [MOVES]: HISTORY([later(D), early]) }, /docs\/moves-20261202\.tsv:3: 新しいパス norms\/c\/mid\.md がない/);
});

test("移動表はアンカーを照合し、節だけを移す行も後の表で辿る", () => {
  const early = (anchor) => `norms/c/old.md\tmeans/x.md#${anchor}\t移動\t置き場`;
  const maps = (anchor, renamed = anchor) => ({ [MOVES]: HISTORY([early(anchor)]), [NEXT_MOVES]: HISTORY([`means/x.md#${renamed}\tmeans/x.md#撤回の契機\t移動\t節の名を変えた`]) });
  reject("moves", { [MOVES]: HISTORY([early("無い節")]) }, /新しいパス means\/x\.md#無い節 がない/);
  accept("moves", { [MOVES]: HISTORY([early("撤回の契機")]) });
  accept("moves", maps("古い節"));
  reject("moves", maps("古い節", "別の節"), /docs\/moves-20261202\.tsv:2: 新しいパス means\/x\.md#古い節 がない/);
  reject("moves", { [MOVES]: HISTORY([`means/x.md#撤回の契機\t${D}\t移動\t規範にした`]) }, /古いパス means\/x\.md#撤回の契機 がまだある/);
});

test("moves.mjs は同じ表の分割、節だけの移動、削除を辿り、葉を種類で示す", () => {
  const source = "norms/c/older.md";
  withStandard({
    [MOVES]: HISTORY([`${source}\tnorms/c/old.md\t統合\t同じ保証`]),
    [NEXT_MOVES]: HISTORY([`norms/c/old.md\t${D}\t移動\t置き場`, `${D}\t${D}、${A}\t分割\t判断ごとに分けた`, "means/x.md#古い規律\tprocess/review.md\t移動\t作業の実践にした", "norms/c/gone.md\t\t削除\t規範の外"]),
  }, (root) => {
    const trace = (...paths) => run("moves.mjs", root, ...paths);
    const traced = trace(source);
    assert.equal(traced.status, 0, traced.output);
    assert.match(traced.output, /docs\/moves-20261202\.tsv:2 統合: norms\/c\/older\.md → norms\/c\/old\.md\n.*docs\/moves-20261215\.tsv:2 移動: norms\/c\/old\.md → concerns\/c\/d\.md\n.*docs\/moves-20261215\.tsv:3 分割: concerns\/c\/d\.md → concerns\/c\/d\.md、principles\/g\/a\.md/);
    assert.match(traced.output, /LEAF 規範 ある concerns\/c\/d\.md（分割の元に残る部分）\n {2}LEAF 規範 ある principles\/g\/a\.md\n {2}SPLIT 行き先が 2 つある/);
    assert.match(trace(D).output, /SPLIT 行き先が 2 つある/);
    assert.match(trace("means/x.md").output, /LEAF それ以外 ある process\/review\.md\n {2}LEAF 手段 ある means\/x\.md（分割の元に残る部分）[\s\S]+OUTSIDE 規範でも、規範を実現する手段でもない行き先が 2 つある/);
    assert.match(trace("norms/c/gone.md").output, /LEAF 削除 norms\/c\/gone\.md\n {2}RETIRED/);
    const missing = trace("norms/c/missing.md");
    assert.equal(missing.status, 1, missing.output);
    assert.match(missing.output, /MISSING 今の標準に無く、移動表にも行き先が無い行き先が 1 つある/);
    assert.equal(trace().status, 2);
  });
});

test("moves.mjs は規則の形と見出しを節として辿り、手段の葉には実現する規範を、--norms には照合の範囲の規範を示す", () => {
  withStandard({
    [NEXT_MOVES]: HISTORY([
      `norms/c/x.md#旧い見出し\t${FORM}#型で封じる\t移動\t手段にした`,
      `norms/c/y.md#旧い-見出し\t${FORM}\t移動\t手段にした`,
      `norms/c/z.md\t${B}、norms/c/z2.md\t分割\t判断を分けた`,
      "norms/c/z2.md\t\t削除\t規範の外",
    ]),
  }, (root) => {
    const trace = (...paths) => run("moves.mjs", root, ...paths);
    const rule = "norms/c/x.md「旧い見出し」: 「判定の文。」";
    assert.match(trace(rule).output, /^TRACE norms\/c\/x\.md#旧い見出し（入力: norms\/c\/x\.md「旧い見出し」: 「判定の文。」）\n.*\n {2}LEAF 手段 ある means\/rust\/formation\.md#型で封じる\n {4}REALIZES means\/rust\/formation\.md#型で封じる → principles\/g\/a\.md\n {2}MEANS 規範を実現する手段の行き先が 1 つある/);
    assert.match(trace("norms/c/y.md#旧い 見出し").output, /LEAF 手段 ある means\/rust\/formation\.md\n {4}REALIZES means\/rust\/formation\.md#型で封じる → principles\/g\/a\.md\n {4}REALIZES means\/rust\/formation\.md#所有を分ける → principles\/g\/a\.md、concerns\/c\/d\.md\n/);
    assert.match(trace("./concerns/c/split.md").output, /^TRACE concerns\/c\/split\.md（入力: \.\/concerns\/c\/split\.md）\n.*\n {2}LEAF 規範 ある concerns\/c\/b\.md\n {2}LEAF 規範 ある concerns\/c\/d\.md\n {2}SPLIT 行き先が 2 つある/);
    assert.match(trace("norms/c/z.md").output, /LEAF 規範 ある concerns\/c\/b\.md\n {2}LEAF 削除 norms\/c\/z2\.md\n {2}SPLIT 行き先が 2 つある[^\n]*\n {2}RETIRED 削除した行き先が 1 つある/);
    const norms = trace("--norms", "concerns/c/split.md", rule, "norms/c/y.md#旧い-見出し", "means/x.md", "norms/c/z.md");
    assert.equal(norms.status, 0, norms.output);
    assert.equal(norms.output, "concerns/c/b.md\nconcerns/c/d.md\nprinciples/g/a.md\n");
    const missing = trace("--norms", D, "norms/c/missing.md");
    assert.equal(missing.status, 1, missing.output);
    assert.match(missing.output, /^MISSING norms\/c\/missing\.md（norms\/c\/missing\.md から）/m);
  });
});

test("moves.mjs は分割で元に残った部分を後の表で辿り、合流しても行き先を失わない", () => {
  const src = "norms/c/a.md";
  const dest = "norms/c/b.md";
  for (const [later, leaf, absent] of [
    [D, /LEAF 規範 ある principles\/g\/a\.md\n {2}LEAF 規範 ある concerns\/c\/d\.md（分割の元に残る部分）\n {2}SPLIT 行き先が 2 つある/, /MISSING|LEAF .* norms\/c\/b\.md/],
    [dest, /LEAF 規範 ある principles\/g\/a\.md（分割の元に残る部分）/, /MISSING|SPLIT|LEAF .* norms\/c\/b\.md/],
  ]) {
    withStandard({ [MOVES]: HISTORY([`${src}\t${dest}\t分割\t判断を分けた`]), [NEXT_MOVES]: HISTORY([`${src}\t${later}\t移動\t置き場`, `${dest}\t${A}\t移動\t置き場`]) }, (root) => {
      const traced = run("moves.mjs", root, src);
      assert.equal(traced.status, 0, traced.output);
      assert.match(traced.output, leaf);
      assert.doesNotMatch(traced.output, absent);
      assert.equal(traced.output.match(/docs\/moves-20261215\.tsv:3 /g)?.length, 1, traced.output);
    });
  }
  withStandard({ [MOVES]: HISTORY([`${src}\t${A}\t分割\t全てを分けた`]) }, (root) => {
    const traced = run("moves.mjs", root, src);
    assert.equal(traced.status, 0, traced.output);
    assert.doesNotMatch(traced.output, /分割の元に残る部分|SPLIT/);
  });
});

test("skill の frontmatter、名前、説明の長さと script の構文を照合する", () => {
  reject("skills", { "skills/demo/SKILL.md": skill("other", "短い説明。") }, /name（other）がディレクトリ名 demo と一致しない/);
  reject("skills", { "skills/demo/SKILL.md": skill("demo", "あ".repeat(101)) }, /description が 101 字ある（100 字以内）/);
  reject("skills", { "skills/demo/SKILL.md": `---\nname: demo\ndescription: >\n  ${"い".repeat(60)}\n  ${"う".repeat(60)}\n---\n` }, /description が 121 字ある/);
  reject("skills", { "skills/demo/SKILL.md": "# demo\n" }, /YAML frontmatter がない/);
  withStandard({}, (root) => {
    const valid = run("skill-package-check.sh", root);
    assert.equal(valid.status, 0, valid.output);
    assert.match(valid.output, /PASS skills[\s\S]*PASS syntax/);
    writeFiles(root, { "skills/demo/scripts/run.mjs": "export const = ;\n", "skills/demo/scripts/run.sh": "if then\n" });
    const broken = run("skill-package-check.sh", root);
    assert.equal(broken.status, 1, broken.output);
    assert.match(broken.output, /構文エラー: .*run\.mjs/);
    assert.match(broken.output, /構文エラー: .*run\.sh/);
  });
});

test("verify.sh は --only で検査を絞り、違反は終了 status 1、不正な引数や root は 2 で報告する", () => {
  withStandard({ "README.md": "# 標準\n\n[x](./missing.md)\n" }, (root) => {
    const result = run("verify.sh", root, "--only", "norms,relations");
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /PASS norms[\s\S]*PASS relations/);
    assert.doesNotMatch(result.output, /links/);
    const failed = run("verify.sh", root, "--only", "links");
    assert.equal(failed.status, 1, failed.output);
    assert.match(failed.output, /FAIL links[\s\S]*README\.md:3: リンク先がない: \.\/missing\.md/);
    for (const args of [["--unknown"], ["--strict"], ["--only", "nope"], ["--standard-root", root]]) assert.equal(run("verify.sh", root, ...args).status, 2, args.join(" "));
    assert.equal(run("verify.sh", path.join(root, "missing")).status, 2);
    fs.rmSync(path.join(root, "principles"), { recursive: true });
    const invalid = run("verify.sh", root);
    assert.equal(invalid.status, 2, invalid.output);
    assert.match(invalid.output, /標準の root に principles がない/);
  });
});

test("skill のフォルダへの symlink を通して呼んでも、検査を実行して結果を報告する", () => {
  withStandard({}, (root) => {
    const linked = path.join(root, "linked");
    fs.symlinkSync(SCRIPTS, linked);
    const viaLink = (command, script, ...args) => spawnSync(command, [path.join(linked, script), "--standard-root", root, ...args], { encoding: "utf8" });
    assert.match(viaLink("bash", "verify.sh", "--only", "norms").stdout, /PASS norms/);
    assert.match(viaLink("node", "index.mjs").stdout, /(PASS|FAIL) indexes/);
    assert.notEqual(viaLink("node", "moves.mjs", "--unknown").status, 0);
  });
});

test("ファイルから呼ばれずに import したときは、検査を実行しない", () => {
  for (const script of ["index.mjs", "moves.mjs", "verify.mjs"]) {
    const imported = spawnSync("node", ["--input-type=module", "-", "unused"], { encoding: "utf8", input: `await import(${JSON.stringify(path.join(SCRIPTS, script))});` });
    assert.deepEqual([script, imported.status, imported.stdout, imported.stderr], [script, 0, "", ""]);
  }
});
