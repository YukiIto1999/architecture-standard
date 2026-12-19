// 標準本文の読み取り。verify.mjs（検査）と index.mjs（索引の生成）が共有する。
// Markdown の行と見出し、相対リンク、節の欄、見出しのアンカー、逆引用符の項、前提の語彙と前提の式、強さの欄、
// README の前提の語彙、技術の表、主題・関心の対象と前提、規範と手段の集まりを読む。
import fs from "node:fs";
import path from "node:path";

export const PRINCIPLES_DIR = "principles";
export const CONCERNS_DIR = "concerns";
export const NORM_AREAS = [PRINCIPLES_DIR, CONCERNS_DIR];
export const PROCESS_DIR = "process";
export const PROCESS_README = `${PROCESS_DIR}/README.md`;
// process/README.md の、どの作業にも当たる規律を H3 で並べる節。`- 要点:` を持てるのはこの節の規律だけで、節の規律はどれも H3 に置く。
export const COMMON_RULES = "どの作業にも当たる規律";
export const MEANS_DIR = "means";
export const TECHNOLOGY_README = `${MEANS_DIR}/README.md`;
export const TECHNOLOGY_TABLE_ERROR = "見出し `## 技術` の節に `| 技術 | 置き場 | 語 |` の表がない";
export const FIELDS = ["強さ", "前提", "守るもの", "トレードオフ", "実現する", "対立する", "判定", "問い", "範囲の注", "根拠", "対象", "要点"];
// 強さの値。規範と作業の規律では、前提ごとの行の強さが両方あれば要約を混在とする。
export const STRENGTHS = ["必須", "既定"];
export const MIXED_STRENGTH = "混在";
const VOCABULARY_HEADING = "前提の語彙";
const VOCABULARY_HEADER = ["性質", "値", "意味"];
const TECHNOLOGY_HEADER = ["技術", "置き場", "語"];

/**
 * Markdown を code fence の外の行と見出しに分ける。lines は書いたままの行、body は fence の行と中身を空にした行。
 * fence は行頭 0〜3 個の空白に続く 3 文字以上の ` か ~ で、閉じは同じ文字で同じ長さ以上、後ろは空白だけ。
 * 閉じのない fence は文書末尾まで続く。
 */
export function parseMarkdown(text) {
  const lines = text.split(/\r?\n/);
  const body = [];
  const headings = [];
  let open = "";
  lines.forEach((line, index) => {
    const fence = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      if (open === "") {
        if (!(fence[1][0] === "`" && line.slice(fence[0].length).includes("`"))) open = fence[1];
      } else if (fence[1][0] === open[0] && fence[1].length >= open.length && line.slice(fence[0].length).trim() === "") {
        open = "";
      }
      body.push("");
      return;
    }
    if (open !== "") {
      body.push("");
      return;
    }
    body.push(line);
    const heading = line.match(/^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/);
    if (heading) headings.push({ level: heading[1].length, text: (heading[2] ?? "").trim(), line: index + 1 });
  });
  return { lines, body, headings };
}

const LINK = /!?\[(?:[^\]\\]|\\.)*\]\(\s*(<[^>\n]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
const REFERENCE_DEFINITION = /^ {0,3}\[(?!\^)[^\]]+\]:\s*(<[^>]*>|\S+)/;
const FOOTNOTE_DEFINITION = /^ {0,3}\[\^[^\]]+\]:/;

/**
 * code fence の外にある、参照形式のリンクか脚注の定義の最初の行番号。無ければ 0。
 * 本文を別の文書へ写すとき、定義は写らないので、写した文の `[文][名]` と `[^名]` はリンクにならない。
 */
export function firstDefinitionLine(doc) {
  return doc.body.findIndex((line) => REFERENCE_DEFINITION.test(line) || FOOTNOTE_DEFINITION.test(line)) + 1;
}

/**
 * リンクの先の文字を { target, anchor } に読む。target は query と anchor を除いて decodeURI したパス（同じファイルの `#x` では空）、
 * anchor は `#` の後（無ければ null）。空、絶対パス、scheme を持つ先と、target も anchor も空の先は null。
 */
function parseDestination(raw) {
  const destination = raw.startsWith("<") ? raw.slice(1, -1) : raw;
  if (destination === "" || destination.startsWith("/") || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(destination)) return null;
  const hash = destination.indexOf("#");
  const anchor = hash < 0 ? null : destination.slice(hash + 1);
  let target = (hash < 0 ? destination : destination.slice(0, hash)).replace(/\?.*$/, "");
  try {
    target = decodeURI(target);
  } catch {
    // 不正な percent-encoding は書かれたまま照合する。
  }
  return target === "" && !anchor ? null : { target, anchor };
}

/** code fence と inline code の外にある、scheme も絶対パスも持たないリンク（parseDestination の { target, anchor } と行番号）を返す。 */
export function markdownLinks(body, firstLine = 1) {
  const links = [];
  body.forEach((line, index) => {
    const text = line.replace(/(`+)[\s\S]*?\1/g, "");
    const targets = [...text.matchAll(LINK)].map((match) => match[1]);
    const definition = text.match(REFERENCE_DEFINITION);
    if (definition) targets.push(definition[1]);
    for (const raw of targets) {
      const destination = parseDestination(raw);
      if (destination) links.push({ ...destination, line: firstLine + index });
    }
  });
  return links;
}

/** code span を同じ長さの空白に替える。位置を保ったまま、code span の中の `[x](y)` をリンクとして読まないために使う。 */
function maskCodeSpans(text) {
  let masked = text;
  for (const span of codeSpans(text)) masked = `${masked.slice(0, span.start)}${" ".repeat(span.end - span.start)}${masked.slice(span.end)}`;
  return masked;
}

/**
 * `file` の中の文のリンクを、標準のルートからのパスの code span（`<パス>#<アンカー>`）に置き換える。リンクの文字は落とす。
 * 標準の外へ配る文書（skill）に本文を写すときに使う。code span の中と、parseDestination が null を返す先のリンクは残す。
 */
export function rootPathLinks(text, file) {
  let result = "";
  let cursor = 0;
  for (const match of maskCodeSpans(text).matchAll(LINK)) {
    const destination = parseDestination(match[1]);
    if (!destination) continue;
    const anchor = destination.anchor ? `#${destination.anchor}` : "";
    result += `${text.slice(cursor, match.index)}\`${resolveFrom(file, destination.target)}${anchor}\``;
    cursor = match.index + match[0].length;
  }
  return result + text.slice(cursor);
}

/** code fence と inline code の外にある、他のファイルかフォルダへの相対リンク（target が空でないもの）。 */
export function relativeLinks(body, firstLine = 1) {
  return markdownLinks(body, firstLine).filter((link) => link.target !== "");
}

/**
 * 行の中のリンクの先（`](…)` の括弧の中と、参照定義の先）を同じ長さの空白に替える。リンクの文字は残す。
 * code span の中の `[x](y)` はリンクでないので替えない。
 */
export function blankLinkDestinations(text) {
  const masked = maskCodeSpans(text);
  const chars = text.split("");
  const blank = (start, end) => {
    for (let index = start; index < end; index++) chars[index] = " ";
  };
  for (const match of masked.matchAll(LINK)) {
    const head = match[0].match(/^!?\[(?:[^\]\\]|\\.)*\]\(/)[0].length;
    blank(match.index + head, match.index + match[0].length - 1);
  }
  const definition = masked.match(REFERENCE_DEFINITION);
  if (definition) blank(definition[0].length - definition[1].length, definition[0].length);
  return chars.join("");
}

const ASCII_PUNCTUATION = /[!-/:-@[-`{-~]/;
const isWhitespace = (char) => char === undefined || /\s/u.test(char);
const isPunctuation = (char) => char !== undefined && /[\p{P}\p{S}]/u.test(char);
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

/** 数値文字参照の文字。cmark と同じく、0、surrogate（U+D800〜U+DFFF）、U+10FFFF を超える値は U+FFFD にする。 */
function referencedChar(codePoint) {
  return String.fromCodePoint(codePoint === 0 || (codePoint >= 0xd800 && codePoint <= 0xdfff) || codePoint > 0x10ffff ? 0xfffd : codePoint);
}

/**
 * 見出しの inline Markdown を、描いた後の文字にする（GitHub がアンカーを作る元の文字）。
 * code span の中身はそのまま、バックスラッシュの escape は後ろの文字に、リンクと画像は表示の文字に、autolink は URL に、HTML のタグは除き、
 * `*` と `_` の強調は CommonMark の delimiter run の規則（左右の flanking、`_` の語中、3 の倍数の規則）で対になったものだけを除く。
 */
export function renderInline(text) {
  const tokens = [];
  const pushText = (value) => {
    if (value !== "") tokens.push({ type: "text", value });
  };
  const spans = codeSpans(text);
  let index = 0;
  while (index < text.length) {
    const span = spans.find((candidate) => candidate.start === index);
    if (span) {
      pushText(span.content);
      index = span.end;
      continue;
    }
    const char = text[index];
    if (char === "\\" && ASCII_PUNCTUATION.test(text[index + 1] ?? "")) {
      pushText(text[index + 1]);
      index += 2;
      continue;
    }
    if (char === "&") {
      const entity = text.slice(index).match(/^&(?:#(\d{1,7})|#[xX]([0-9a-fA-F]{1,6})|([a-zA-Z]+));/);
      const decoded = entity && (entity[1] ? referencedChar(Number(entity[1])) : entity[2] ? referencedChar(parseInt(entity[2], 16)) : ENTITIES[entity[3]]);
      if (decoded) {
        pushText(decoded);
        index += entity[0].length;
        continue;
      }
    }
    if (char === "<") {
      const autolink = text.slice(index).match(/^<([a-zA-Z][a-zA-Z0-9+.-]{1,31}:[^\s<>]*|[^\s<>@]+@[^\s<>]+)>/);
      if (autolink) {
        pushText(autolink[1]);
        index += autolink[0].length;
        continue;
      }
      const tag = text.slice(index).match(/^<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?\/?>/);
      if (tag) {
        index += tag[0].length;
        continue;
      }
    }
    if (char === "[" || (char === "!" && text[index + 1] === "[")) {
      const link = text.slice(index).match(/^!?\[((?:[^\]\\]|\\.)*)\]\((?:<[^>\n]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/);
      if (link) {
        pushText(renderInline(link[1]));
        index += link[0].length;
        continue;
      }
    }
    if (char === "*" || char === "_") {
      let run = 1;
      while (text[index + run] === char) run++;
      const before = text[index - 1];
      const after = text[index + run];
      const left = !isWhitespace(after) && (!isPunctuation(after) || isWhitespace(before) || isPunctuation(before));
      const right = !isWhitespace(before) && (!isPunctuation(before) || isWhitespace(after) || isPunctuation(after));
      const canOpen = char === "*" ? left : left && (!right || isPunctuation(before));
      const canClose = char === "*" ? right : right && (!left || isPunctuation(after));
      tokens.push({ type: "delimiter", char, count: run, original: run, canOpen, canClose });
      index += run;
      continue;
    }
    pushText(char);
    index++;
  }
  // CommonMark の process emphasis: 閉じられる delimiter ごとに、前の開ける同じ文字の delimiter を探して対にする。
  for (let closer = 0; closer < tokens.length; closer++) {
    const close = tokens[closer];
    if (close.type !== "delimiter" || !close.canClose) continue;
    while (close.count > 0) {
      let opener = closer - 1;
      for (; opener >= 0; opener--) {
        const open = tokens[opener];
        if (open.type !== "delimiter" || open.char !== close.char || !open.canOpen || open.count === 0) continue;
        const oddMatch = (open.canClose || close.canOpen) && (open.original + close.original) % 3 === 0 && !(open.original % 3 === 0 && close.original % 3 === 0);
        if (!oddMatch) break;
      }
      if (opener < 0) break;
      const open = tokens[opener];
      const used = open.count >= 2 && close.count >= 2 ? 2 : 1;
      open.count -= used;
      close.count -= used;
      // 対の間に残った delimiter は強調にならず、書いたままの文字として残る。
      for (let between = opener + 1; between < closer; between++) {
        const token = tokens[between];
        if (token.type === "delimiter") Object.assign(token, { canOpen: false, canClose: false });
      }
    }
  }
  return tokens.map((token) => (token.type === "text" ? token.value : token.char.repeat(token.count))).join("");
}

/**
 * 見出しの文字列を GitHub 式のアンカーにする（github-slugger の slug）。
 * inline Markdown を描いた後の文字を小文字にし、文字、結合文字、数字、連結子と半角空白と `-` 以外を除き、半角空白を `-` に替える。
 */
export function headingSlug(text) {
  return renderInline(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replaceAll(" ", "-");
}

/**
 * 見出しごとのアンカー（doc.headings と同じ順）。github-slugger と同じく、すでに割り当てたアンカーと重なれば
 * 元の slug の回数を一つ進めて `slug-n` を作り、それも割り当て済みならさらに進める。
 */
export function headingAnchors(doc) {
  const occurrences = new Map();
  return doc.headings.map((heading) => {
    const base = headingSlug(heading.text);
    let anchor = base;
    while (occurrences.has(anchor)) {
      occurrences.set(base, occurrences.get(base) + 1);
      anchor = `${base}-${occurrences.get(base)}`;
    }
    occurrences.set(anchor, 0);
    return anchor;
  });
}

/** 行の中の code span（CommonMark の逆引用符の連なりの対）。start と end は逆引用符を含む範囲、content は中身。 */
export function codeSpans(text) {
  const spans = [];
  let index = 0;
  while (index < text.length) {
    const char = text[index];
    if (char === "\\") {
      index += 2;
      continue;
    }
    if (char !== "`") {
      index++;
      continue;
    }
    let run = 1;
    while (text[index + run] === "`") run++;
    let close = -1;
    for (let search = index + run; search < text.length; ) {
      const next = text.indexOf("`", search);
      if (next < 0) break;
      let length = 1;
      while (text[next + length] === "`") length++;
      if (length === run) {
        close = next;
        break;
      }
      search = next + length;
    }
    if (close < 0) {
      index += run;
      continue;
    }
    let content = text.slice(index + run, close).replace(/\r?\n/g, " ");
    if (/^ [\s\S]* $/.test(content) && content.trim() !== "") content = content.slice(1, -1);
    spans.push({ start: index, end: close + run, run, content });
    index = close + run;
  }
  return spans;
}

/** code span が語彙の項（一つの逆引用符で囲んだ `性質: 値1 / 値2`）なら項を、そうでなければ null を返す。start と end は span の範囲。 */
function vocabularyItem({ run, content, start, end }) {
  const match = run === 1 && content.match(/^([^`:]+): (.+)$/);
  return match ? { raw: content, property: match[1], values: match[2].split(" / "), start, end } : null;
}

/** 一つの逆引用符で囲んだ項のうち `性質: 値1 / 値2` の形のもの。二つ以上の逆引用符で囲めば語彙の項として読まない。 */
export function vocabularyItems(text) {
  return codeSpans(text).flatMap((span) => {
    const item = vocabularyItem(span);
    return item ? [item] : [];
  });
}

/**
 * 前提の式を読む。式は語彙の項を `、`（全部）か `か`（どれか）でつないだもので、区切りの前後の空白と末尾の `。` を許し、
 * 一つの式で二つの区切りを混ぜない。値 `常に` だけの前提（末尾の `。` を許す）はどの場合にも当てはまる。
 * 返り値は { always: true }、{ operator: "、" | "か", items }（項が一つなら operator は "、"）、
 * { error: "free" }（語彙の項でない文字が残る）、{ error: "mixed" }（区切りが混ざる）のどれか。
 */
export function parsePremise(text) {
  const expression = text.trim().replace(/。$/, "").trim();
  if (expression === "常に") return { always: true };
  const items = [];
  const separators = new Set();
  let cursor = 0;
  for (const span of codeSpans(expression)) {
    const gap = expression.slice(cursor, span.start).trim();
    if (items.length === 0 ? gap !== "" : gap !== "、" && gap !== "か") return { error: "free" };
    if (items.length > 0) separators.add(gap);
    const item = vocabularyItem(span);
    if (!item) return { error: "free" };
    items.push(item);
    cursor = span.end;
  }
  if (items.length === 0 || expression.slice(cursor).trim() !== "") return { error: "free" };
  if (separators.size > 1) return { error: "mixed" };
  return { operator: separators.has("か") ? "か" : "、", items };
}

/**
 * 強さの欄を読む。値があれば { value, rows: [] }。値が空なら { value: null, rows } で、rows は続く字下げの行ごとの
 * { line, text, expression, value }。行が `- <前提の式>: <強さ>` の形（最後の `: ` で分ける）でなければ expression と value は null。
 */
export function readStrength(field) {
  if (field.value !== "") return { value: field.value, rows: [] };
  const rows = field.lines.slice(1).map((text, offset) => {
    const match = text.match(/^\s+- (.+): (.+)$/);
    return { line: field.line + 1 + offset, text, expression: match ? match[1].trim() : null, value: match ? match[2].trim() : null };
  });
  return { value: null, rows };
}

/** 強さが含む `必須` と `既定`。値の形ならその値、行の形なら形の正しい行の値から集める。 */
export function strengthLevels(strength) {
  const values = strength.value !== null ? [strength.value] : strength.rows.map((row) => row.value);
  return new Set(values.filter((value) => STRENGTHS.includes(value)));
}

/** 強さの要約。全部が必須なら `必須`、全部が既定なら `既定`、両方あれば `混在`。どちらも無ければ値の形の値（無ければ null）。 */
export function strengthSummary(strength) {
  const levels = strengthLevels(strength);
  if (levels.size === 2) return MIXED_STRENGTH;
  if (levels.size === 1) return [...levels][0];
  return strength.value;
}

/** 欄の最初の出現の文字（fieldText）。欄が無ければ空。 */
export function firstFieldText(fields, name) {
  const field = fields.get(name)?.[0];
  return field ? fieldText(field) : "";
}

export function isDirectory(file) {
  try {
    return fs.statSync(file).isDirectory();
  } catch {
    return false;
  }
}

export function markdownFiles(root, dir) {
  const result = [];
  const walk = (relative) => {
    for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
      const child = path.posix.join(relative, entry.name);
      if (entry.isDirectory()) walk(child);
      else if (entry.isFile() && entry.name.endsWith(".md")) result.push(child);
    }
  };
  if (isDirectory(path.join(root, dir))) walk(dir);
  return result.sort();
}

export function childDirectories(root, dir) {
  if (!isDirectory(path.join(root, dir))) return [];
  return fs
    .readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.posix.join(dir, entry.name))
    .sort();
}

/** `<dir>/*.md` のうち README.md 以外。 */
export function memberFiles(root, dir) {
  if (!isDirectory(path.join(root, dir))) return [];
  return fs
    .readdirSync(path.join(root, dir), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && entry.name !== "README.md")
    .map((entry) => path.posix.join(dir, entry.name))
    .sort();
}

/**
 * 性質のファイルの適用の行: 最初の H1 の後の、最初の空でない行（{ text, line }）。
 * 見出しが先に来るか、H1 が無ければ null。process/README.md の `## 変更の性質` の表はこの行から生成する。
 */
export function applicationLine(doc) {
  const title = doc.headings.find((heading) => heading.level === 1);
  if (!title) return null;
  for (let index = title.line; index < doc.body.length; index++) {
    const text = doc.body[index].trim();
    if (text === "") continue;
    if (doc.headings.some((heading) => heading.line === index + 1)) return null;
    return { text, line: index + 1 };
  }
  return null;
}

/** process/README.md の `## どの作業にも当たる規律` の見出しと、その節の中の深さを問わない見出し。節が無ければ null。 */
export function commonSectionHeadings(doc) {
  const section = doc.headings.findIndex((heading) => heading.level === 2 && heading.text === COMMON_RULES);
  if (section < 0) return null;
  const end = doc.headings.findIndex((heading, index) => index > section && heading.level <= 2);
  return doc.headings.slice(section, end < 0 ? doc.headings.length : end);
}

/** process/README.md の `## どの作業にも当たる規律` の節の直下の H3 の見出し。節が無ければ null。 */
export function commonRuleHeadings(doc) {
  return commonSectionHeadings(doc)?.filter((heading) => heading.level === 3) ?? null;
}

/** 見出しの直下（次の見出しより前）の行。 */
export function sectionLines(doc, heading) {
  const next = doc.headings.find((candidate) => candidate.line > heading.line);
  const end = next ? next.line - 1 : doc.body.length;
  return doc.body.slice(heading.line, end).map((text, offset) => ({ text, line: heading.line + 1 + offset }));
}

/**
 * 節の欄を読む。欄は行頭の `- <名前>:` で始まり、続く字下げした行までを値に含む。
 * 返り値は名前ごとの出現の配列（値の行、行番号、値の中の相対リンク）。
 */
export function sectionFields(doc, heading) {
  return collectFields(sectionLines(doc, heading));
}

function collectFields(lines) {
  const fields = new Map();
  let current = null;
  for (const entry of lines) {
    const match = entry.text.match(/^- ([^:：\s]+):(.*)$/);
    if (match && FIELDS.includes(match[1])) {
      current = { name: match[1], line: entry.line, value: match[2].trim(), lines: [entry.text] };
      if (!fields.has(current.name)) fields.set(current.name, []);
      fields.get(current.name).push(current);
      continue;
    }
    if (current && /^\s+\S/.test(entry.text)) {
      current.lines.push(entry.text);
      continue;
    }
    current = null;
  }
  for (const occurrences of fields.values()) {
    for (const field of occurrences) field.links = markdownLinks(field.lines, field.line);
  }
  return fields;
}

/** 欄の値と続く字下げ行を、半角空白一つでつないだ文字列。 */
export function fieldText(field) {
  return [field.value, ...field.lines.slice(1).map((line) => line.trim())].filter((part) => part !== "").join(" ");
}

export function makeReader(root) {
  const cache = new Map();
  return (file) => {
    if (!cache.has(file)) cache.set(file, parseMarkdown(fs.readFileSync(path.join(root, file), "utf8")));
    return cache.get(file);
  };
}

export const resolveFrom = (file, target) => target === "" ? file : path.posix.normalize(path.posix.join(path.posix.dirname(file), target)).replace(/\/$/, "");

export function decodeAnchor(anchor) {
  if (!anchor) return anchor;
  try {
    return decodeURIComponent(anchor);
  } catch {
    return anchor;
  }
}

/**
 * docs/moves-*.tsv をファイル名順に読む。行は { at（1 始まりの行番号）, raw（行の文字）, oldPath, targets, state, reason }。
 * 新パスの欄は `、` か `;` で区切る。docs が無ければ空の配列。
 */
export function readMoveTables(root) {
  const dir = path.join(root, "docs");
  if (!isDirectory(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((entry) => /^moves-.*\.tsv$/.test(entry))
    .sort()
    .map((name) => {
      const file = `docs/${name}`;
      const lines = fs.readFileSync(path.join(root, file), "utf8").split(/\r?\n/);
      const rows = lines.slice(1).flatMap((line, index) => {
        if (line === "") return [];
        const cells = line.split("\t");
        const [oldPath, newPaths = "", state = "", reason = ""] = cells;
        const targets = newPaths.split(/[、;]\s*/).map((entry) => entry.trim()).filter(Boolean);
        return [{ at: index + 2, raw: line, columns: cells.length, oldPath, targets, state, reason }];
      });
      return { file, header: lines[0], rows };
    });
}

/**
 * 移動表のパス（`file` か `file#anchor`）が今の標準にあるか。アンカーがあれば、そのファイルの見出しのアンカーと照合する。
 */
export function movePathExists(root, read, target) {
  const hash = target.indexOf("#");
  const file = hash < 0 ? target : target.slice(0, hash);
  if (!fs.existsSync(path.join(root, file))) return false;
  if (hash < 0) return true;
  if (!file.endsWith(".md") || isDirectory(path.join(root, file))) return false;
  return headingAnchors(read(file)).includes(target.slice(hash + 1));
}

/** 今のレイアウトで規範を置くパスか（README は含まない）。 */
export function isNormFile(file) {
  const parts = file.split("/");
  return NORM_AREAS.includes(parts[0]) && parts.length === 3 && parts[2] !== "README.md" && parts[2].endsWith(".md");
}

/**
 * 主題・関心と README を読む。fields は最初の H2 より前の欄（対象・前提）、norms はそのディレクトリの規範。
 * README が無ければ doc は null。どちらの層にも同じ slug の規範を置けない。
 */
export function collectNormDirectories(root, read) {
  return new Map(NORM_AREAS.map((area) => [area, childDirectories(root, area).map((dir) => {
    const file = `${dir}/README.md`;
    const doc = fs.existsSync(path.join(root, file)) ? read(file) : null;
    const firstH2 = doc?.headings.find((heading) => heading.level === 2);
    const lines = doc ? doc.body.slice(0, firstH2 ? firstH2.line - 1 : doc.body.length) : [];
    return { area, dir, slug: path.posix.basename(dir), file, doc, fields: collectFields(lines.map((text, index) => ({ text, line: index + 1 }))), norms: [] };
  })]));
}

/**
 * 一規範一ファイル。欄は最初の H2 の節から読む。strength は強さの要約で、欄が無ければ null。
 */
export function collectNorms(root, read, directories = collectNormDirectories(root, read)) {
  const norms = new Map();
  for (const groups of directories.values()) {
    for (const group of groups) {
      for (const file of memberFiles(root, group.dir)) {
        const doc = read(file);
        const h2s = doc.headings.filter((heading) => heading.level === 2);
        const heading = h2s[0] ?? null;
        const fields = heading ? sectionFields(doc, heading) : new Map();
        const field = fields.get("強さ")?.[0];
        const strength = field ? strengthSummary(readStrength(field)) : null;
        const norm = { file, group, doc, h2s, heading, fields, strength };
        group.norms.push(norm);
        norms.set(file, norm);
      }
    }
  }
  return norms;
}

/**
 * means/ の手段の節（欄を持つ H2 以下の見出し）を README を含め再帰的に集める。
 * 層の README は台帳、技術の README の `## 言語の採用` は言語を使う前提を記す採用の節。
 */
export function collectMeans(root, read) {
  const means = [];
  for (const file of markdownFiles(root, MEANS_DIR)) {
    if (file === TECHNOLOGY_README) continue;
    const doc = read(file);
    for (const heading of doc.headings) {
      if (heading.level < 2) continue;
      const fields = sectionFields(doc, heading);
      if (file.endsWith("/README.md") && heading.level === 2 && heading.text === "言語の採用" && fields.size === 1 && fields.has("前提")) continue;
      if (fields.size > 0) means.push({ file, heading, fields });
    }
  }
  return means;
}

/** 表の行をセルに分ける。`\|` はセルの区切りにしない。 */
export function tableCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll("\\|", "|"));
}

/**
 * `file` の見出しのうち `accept` に合う最初のものの節（次の同じか浅い見出しまで）にある最初の表の、ヘッダーと区切りの後の行。
 * 要素は { cells, line }。ファイルか見出しか表が無いか、ヘッダーが `header` でなければ null。
 */
function readTable(root, read, file, accept, header) {
  if (!fs.existsSync(path.join(root, file))) return null;
  const doc = read(file);
  const heading = doc.headings.find(accept);
  if (!heading) return null;
  const next = doc.headings.find((candidate) => candidate.line > heading.line && candidate.level <= heading.level);
  const lines = doc.body.slice(heading.line, next ? next.line - 1 : doc.body.length);
  const start = lines.findIndex((line) => /^\s*\|/.test(line));
  if (start < 0) return null;
  const cells = tableCells(lines[start]);
  if (cells.length !== header.length || cells.some((cell, index) => cell !== header[index])) return null;
  const separator = lines[start + 1] ? tableCells(lines[start + 1]) : [];
  if (separator.length !== header.length || separator.some((cell) => !/^:?-+:?$/.test(cell))) return null;
  const rows = [];
  for (let index = start + 2; index < lines.length && /^\s*\|/.test(lines[index]); index++) {
    rows.push({ cells: tableCells(lines[index]), line: heading.line + 1 + index });
  }
  return rows;
}

/**
 * root の README.md の見出し `前提の語彙` の節にある最初の表を読む。
 * 返り値は性質から値の配列への Map（表の順）。README か表が無いか、表のヘッダーが `| 性質 | 値 | 意味 |` でなければ null。
 */
export function readVocabulary(root, read) {
  const rows = readTable(root, read, "README.md", (heading) => heading.text === VOCABULARY_HEADING, VOCABULARY_HEADER);
  if (!rows) return null;
  return new Map(rows.map(({ cells: [property, values = ""] }) => [property, values.split(" / ").map((value) => value.trim())]));
}

/**
 * means/README.md の `## 技術` の節にある最初の表を読む。
 * 行は { name, place, words, line, columns }。place は means/ からの相対パス（末尾の `/` を除く）、words は `、` 区切り。
 * 表が無いかヘッダーが `| 技術 | 置き場 | 語 |` でなければ null。
 */
export function readTechnologies(root, read) {
  const rows = readTable(root, read, TECHNOLOGY_README, (heading) => heading.level === 2 && heading.text === "技術", TECHNOLOGY_HEADER);
  return rows?.map(({ cells: [name, place = "", words = ""], cells, line }) => {
    // 置き場はリンク `[rust/](./rust/README.md)` で、先が means/ の下の項目（ディレクトリは README.md を指す）。リンクでなければ place は null。
    const target = place.match(/^\[[^\]]+\]\(([^)\s]+)\)$/)?.[1];
    return {
      name,
      place: target === undefined ? null : target.replace(/^\.\//, "").replace(/\/README\.md$/, "").replace(/\/$/, ""),
      words: words.split("、").map((word) => word.trim()).filter(Boolean),
      line,
      columns: cells.length,
    };
  }) ?? null;
}
