// 標準本文の読み取り。verify.mjs（検査）と index.mjs（索引の生成）が共有する。
// Markdown の行と見出し、相対リンク、節の欄、見出しの anchor、逆引用符の項、前提の語彙、規範と手段の集まりを読む。
import fs from "node:fs";
import path from "node:path";

// 規範は norms/<群>/<slug>.md、作業の規律は process/rules/<slug>.md に一つずつ置き、書式は同じ。
export const NORMS_DIR = "norms";
export const PROCESS_DIR = "process";
export const RULES_DIR = "process/rules";
export const MEANS_AREAS = ["structure", "tools", "languages"];
export const FIELDS = ["強さ", "前提", "守るもの", "引き換え", "実現する", "詳細化する", "対立する", "判定", "適用"];
const VOCABULARY_HEADING = "前提の語彙";
const VOCABULARY_HEADER = ["性質", "値", "意味"];

/**
 * Markdown を code fence の外の行と見出しに分ける。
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
  return { body, headings };
}

const LINK = /!?\[(?:[^\]\\]|\\.)*\]\(\s*(<[^>\n]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
const REFERENCE_DEFINITION = /^ {0,3}\[(?!\^)[^\]]+\]:\s*(<[^>]*>|\S+)/;

/**
 * code fence と inline code の外にある、scheme も絶対パスも持たないリンクを返す。
 * target は query と anchor を除いて decodeURI したパス（同じファイルの `#x` では空）、anchor は `#` の後（無ければ null）。
 */
export function markdownLinks(body, firstLine = 1) {
  const links = [];
  body.forEach((line, index) => {
    const text = line.replace(/(`+)[\s\S]*?\1/g, "");
    const targets = [...text.matchAll(LINK)].map((match) => match[1]);
    const definition = text.match(REFERENCE_DEFINITION);
    if (definition) targets.push(definition[1]);
    for (let raw of targets) {
      if (raw.startsWith("<")) raw = raw.slice(1, -1);
      if (raw === "" || raw.startsWith("/") || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) continue;
      const hash = raw.indexOf("#");
      const anchor = hash < 0 ? null : raw.slice(hash + 1);
      let target = (hash < 0 ? raw : raw.slice(0, hash)).replace(/\?.*$/, "");
      try {
        target = decodeURI(target);
      } catch {
        // 不正な percent-encoding は書かれたまま照合する。
      }
      if (target === "" && !anchor) continue;
      links.push({ target, anchor, line: firstLine + index });
    }
  });
  return links;
}

/** code fence と inline code の外にある、他のファイルかフォルダへの相対リンク（target が空でないもの）。 */
export function relativeLinks(body, firstLine = 1) {
  return markdownLinks(body, firstLine).filter((link) => link.target !== "");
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
 * 見出しの inline Markdown を、描いた後の文字にする（GitHub が anchor を作る元の文字）。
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
 * 見出しの文字列を GitHub 式の anchor にする（github-slugger の slug）。
 * inline Markdown を描いた後の文字を小文字にし、文字、結合文字、数字、連結子と半角空白と `-` 以外を除き、半角空白を `-` に替える。
 */
export function headingSlug(text) {
  return renderInline(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "")
    .replaceAll(" ", "-");
}

/**
 * 見出しごとの anchor（doc.headings と同じ順）。github-slugger と同じく、すでに割り当てた anchor と重なれば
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

/** 一つの逆引用符で囲んだ項のうち `性質: 値1 / 値2` の形のもの。二つ以上の逆引用符で囲めば語彙の項として読まない。 */
export function vocabularyItems(text) {
  return codeSpans(text).flatMap(({ run, content }) => {
    const match = run === 1 && content.match(/^([^`:]+): (.+)$/);
    return match ? [{ raw: content, property: match[1], values: match[2].split(" / ") }] : [];
  });
}

/** 逆引用符の外の最初の `。` まで（含む）。無ければ全体。 */
export function firstSentence(text) {
  const spans = codeSpans(text);
  let span = 0;
  for (let index = 0; index < text.length; index++) {
    while (span < spans.length && spans[span].end <= index) span++;
    if (span < spans.length && spans[span].start <= index) {
      index = spans[span].end - 1;
      continue;
    }
    if (text[index] === "。") return text.slice(0, index + 1);
  }
  return text;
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
  const lines = sectionLines(doc, heading);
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
    for (const field of occurrences) field.links = relativeLinks(field.lines, field.line);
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

export const resolveFrom = (file, target) => path.posix.normalize(path.posix.join(path.posix.dirname(file), target)).replace(/\/$/, "");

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
        const [oldPath, newPaths = "", state = "", reason = ""] = line.split("\t");
        const targets = newPaths.split(/[、;]\s*/).map((entry) => entry.trim()).filter(Boolean);
        return [{ at: index + 2, raw: line, oldPath, targets, state, reason }];
      });
      return { file, header: lines[0], rows };
    });
}

/**
 * 移動表のパス（`file` か `file#anchor`）が今の標準にあるか。anchor があれば、そのファイルの見出しの anchor と照合する。
 */
export function movePathExists(root, read, target) {
  const hash = target.indexOf("#");
  const file = hash < 0 ? target : target.slice(0, hash);
  if (!fs.existsSync(path.join(root, file))) return false;
  if (hash < 0) return true;
  if (!file.endsWith(".md") || isDirectory(path.join(root, file))) return false;
  return headingAnchors(read(file)).includes(target.slice(hash + 1));
}

/**
 * norms の各群の規範と、process/rules の作業の規律を集める。両者は書式が同じなので同じ記録にする。
 * 識別子はファイルのパスで、slug（basename）は両者をまたいで一意にする。
 */
export function collectNorms(root, read) {
  const norms = new Map();
  for (const dir of [...childDirectories(root, NORMS_DIR), RULES_DIR]) {
    for (const file of memberFiles(root, dir)) {
      const doc = read(file);
      const h2s = doc.headings.filter((heading) => heading.level === 2);
      const heading = h2s[0] ?? null;
      const fields = heading ? sectionFields(doc, heading) : new Map();
      const strength = fields.get("強さ")?.[0]?.value ?? null;
      norms.set(file, { file, doc, h2s, heading, fields, strength });
    }
  }
  return norms;
}

/** structure、tools、languages の手段の節（README.md 以外のファイルで、欄を一つでも持つ見出し）を集める。 */
export function collectMeans(root, read) {
  const means = [];
  for (const area of MEANS_AREAS) {
    for (const file of markdownFiles(root, area)) {
      if (path.posix.basename(file) === "README.md") continue;
      const doc = read(file);
      for (const heading of doc.headings) {
        if (heading.level < 2) continue;
        const fields = sectionFields(doc, heading);
        if (fields.size > 0) means.push({ file, heading, fields });
      }
    }
  }
  return means;
}

/** 表の行をセルに分ける。`\|` はセルの区切りにしない。 */
function tableCells(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .split(/(?<!\\)\|/)
    .map((cell) => cell.trim().replaceAll("\\|", "|"));
}

/**
 * root の README.md の見出し `前提の語彙` の節にある最初の表を読む。
 * 返り値は性質から値の配列への Map（表の順）。README か表が無いか、表のヘッダーが `| 性質 | 値 | 意味 |` でなければ null。
 */
export function readVocabulary(root, read) {
  if (!fs.existsSync(path.join(root, "README.md"))) return null;
  const doc = read("README.md");
  const heading = doc.headings.find((candidate) => candidate.text === VOCABULARY_HEADING);
  if (!heading) return null;
  const next = doc.headings.find((candidate) => candidate.line > heading.line && candidate.level <= heading.level);
  const lines = doc.body.slice(heading.line, next ? next.line - 1 : doc.body.length);
  const start = lines.findIndex((line) => /^\s*\|/.test(line));
  if (start < 0) return null;
  const header = tableCells(lines[start]);
  if (header.length !== VOCABULARY_HEADER.length || header.some((cell, index) => cell !== VOCABULARY_HEADER[index])) return null;
  const vocabulary = new Map();
  for (const line of lines.slice(start + 2)) {
    if (!/^\s*\|/.test(line)) break;
    const [property, values = ""] = tableCells(line);
    vocabulary.set(property, values.split(" / ").map((value) => value.trim()));
  }
  return vocabulary;
}
