/**
 * 洛恩工具网 · 本地开发服务器
 * API:
 *   POST /api/upload-image    → 上传图片，返回路径
 *   POST /api/add-resource    → 追加网站到 data.js
 *   POST /api/add-category    → 新建分类
 *   POST /api/rename-category → 重命名分类（改名+改图标）
 *   POST /api/delete-category → 删除分类（含所有网站）
 *   GET  /api/categories      → 获取当前所有分类列表
 *
 * 启动：node server.js
 * 访问：http://localhost:3000
 */

const http = require('http');
const fs   = require('fs');
const path = require('path');
const url  = require('url');

const PORT    = 3000;
const ROOT    = __dirname;
const DATA_JS = path.join(ROOT, 'js', 'data.js');
const IMG_DIR = path.join(ROOT, 'images', 'user');

if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });

// ── MIME ──────────────────────────────────────────
const MIME = {
  '.html':'text/html; charset=utf-8', '.css':'text/css',
  '.js':'application/javascript',     '.json':'application/json',
  '.png':'image/png',  '.jpg':'image/jpeg', '.jpeg':'image/jpeg',
  '.gif':'image/gif',  '.webp':'image/webp', '.svg':'image/svg+xml',
  '.ico':'image/x-icon', '.woff2':'font/woff2', '.woff':'font/woff', '.ttf':'font/ttf',
};

// ── 读 data.js 源码 ───────────────────────────────
function readSrc() { return fs.readFileSync(DATA_JS, 'utf8'); }
function writeSrc(src) { fs.writeFileSync(DATA_JS, src, 'utf8'); }
function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

// ── 解析当前所有分类 ──────────────────────────────
function parseCategories() {
  const src  = readSrc();
  const cats = [];
  const re   = /cat:\s*['"](.+?)['"]\s*,\s*[\s\S]*?icon:\s*['"](.+?)['"]/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    if (!cats.find(c => c.cat === m[1])) {
      cats.push({ cat: m[1], icon: m[2] });
    }
  }
  return cats;
}

// ── 追加网站 ──────────────────────────────────────
// ── 字符串感知的括号匹配查找 ─────────────────────
// 从 startPos 开始，跳过字符串/注释，找到与 openChar 配对的 closeChar 位置
function findMatchingClose(src, startPos, openChar, closeChar) {
  let depth = 0;
  let i = startPos;
  while (i < src.length) {
    const ch = src[i];
    // 跳过单引号字符串
    if (ch === "'" ) { i++; while (i < src.length && src[i] !== "'")  { if (src[i] === '\\') i++; i++; } i++; continue; }
    // 跳过双引号字符串
    if (ch === '"')  { i++; while (i < src.length && src[i] !== '"')  { if (src[i] === '\\') i++; i++; } i++; continue; }
    // 跳过反引号字符串
    if (ch === '`')  { i++; while (i < src.length && src[i] !== '`')  { if (src[i] === '\\') i++; i++; } i++; continue; }
    if (ch === openChar)  depth++;
    if (ch === closeChar) { depth--; if (depth === 0) return i; }
    i++;
  }
  return -1;
}

function appendSite(site) {
  let src = readSrc();

  const siteEntry = `
      {
        name: ${JSON.stringify(site.name)},
        url:  ${JSON.stringify(site.url)},
        desc: ${JSON.stringify(site.desc || '')},
        img:  ${JSON.stringify(site.img  || '')},
        tags: ${JSON.stringify(Array.isArray(site.tags) ? site.tags : (site.tags||'').split(/[,，]/).map(t=>t.trim()).filter(Boolean))},
      },`;

  const catMarker = new RegExp(`cat:\\s*['"]${escapeRegex(site.cat)}['"]`);
  const catPos = src.search(catMarker);

  if (catPos !== -1) {
    // 从 cat 位置向后找 sites: [
    const sitesLabel = src.indexOf('sites:', catPos);
    if (sitesLabel === -1) throw new Error('找不到 sites 字段');
    const bracketOpen = src.indexOf('[', sitesLabel);
    if (bracketOpen === -1) throw new Error('找不到 sites 数组起始 [');

    // 用字符串感知的括号匹配找结束 ]
    const bracketClose = findMatchingClose(src, bracketOpen, '[', ']');
    if (bracketClose === -1) throw new Error('sites 数组括号不匹配');

    // 找 ] 之前最后一个非空白字符，如果不是逗号就补一个（防止 "}\n    {" 语法错误）
    let lastNonSpace = bracketClose - 1;
    while (lastNonSpace >= 0 && /\s/.test(src[lastNonSpace])) lastNonSpace--;
    const needComma = lastNonSpace >= 0 && src[lastNonSpace] !== ',' && src[lastNonSpace] !== '[';

    // 在结束 ] 之前插入新条目
    const comma = needComma ? ',' : '';
    src = src.slice(0, lastNonSpace + 1) + comma + siteEntry + '\n    ' + src.slice(bracketClose);
  } else {
    // 没有此分类，新建
    const icon = site.icon || '🌐';
    const newCat = `
  {
    cat: ${JSON.stringify(site.cat)},
    icon: ${JSON.stringify(icon)},
    sites: [${siteEntry}
    ]
  },`;
    src = insertIntoWorkResources(src, newCat);
  }
  writeSrc(src);
}

// ── 往 workResources 数组末尾追加内容（字符串感知，不用正则） ──
function insertIntoWorkResources(src, content) {
  const wrStart = src.indexOf('const workResources');
  if (wrStart === -1) throw new Error('找不到 workResources');
  const bracketOpen = src.indexOf('[', wrStart);
  if (bracketOpen === -1) throw new Error('找不到 workResources 数组起始 [');
  const bracketClose = findMatchingClose(src, bracketOpen, '[', ']');
  if (bracketClose === -1) throw new Error('workResources 数组括号不匹配');
  // 在结束 ] 之前、最后一个非空白字符之后插入（保证前面有逗号）
  let lastNonSpace = bracketClose - 1;
  while (lastNonSpace >= 0 && /\s/.test(src[lastNonSpace])) lastNonSpace--;
  const needComma = lastNonSpace >= 0 && src[lastNonSpace] !== ',' && src[lastNonSpace] !== '[';
  const comma = needComma ? ',' : '';
  return src.slice(0, lastNonSpace + 1) + comma + content + '\n' + src.slice(bracketClose);
}

// ── 新建分类 ──────────────────────────────────────
function addCategory(cat, icon) {
  let src = readSrc();
  if (new RegExp(`cat:\\s*['"]${escapeRegex(cat)}['"]`).test(src)) {
    throw new Error(`分类"${cat}"已存在`);
  }
  const newCat = `
  {
    cat: ${JSON.stringify(cat)},
    icon: ${JSON.stringify(icon || '🌐')},
    sites: []
  },`;
  src = insertIntoWorkResources(src, newCat);
  writeSrc(src);
}

// ── 重命名/改图标分类 ──────────────────────────────
function renameCategory(oldCat, newCat, newIcon) {
  let src = readSrc();
  if (!new RegExp(`cat:\\s*['"]${escapeRegex(oldCat)}['"]`).test(src)) {
    throw new Error(`分类"${oldCat}"不存在`);
  }
  if (oldCat !== newCat && new RegExp(`cat:\\s*['"]${escapeRegex(newCat)}['"]`).test(src)) {
    throw new Error(`分类"${newCat}"已存在`);
  }
  // 替换 cat 字段
  src = src.replace(
    new RegExp(`(cat:\\s*['"])${escapeRegex(oldCat)}(['"])`, 'g'),
    (_, pre, post) => pre + newCat + post
  );
  // 替换紧邻的 icon 字段（找到该分类块后的第一个 icon）
  if (newIcon) {
    // 在分类块内替换 icon
    const blockRe = new RegExp(
      `(cat:\\s*['"]${escapeRegex(newCat)}['"][\\s\\S]*?icon:\\s*['"])([^'"]+)(['"])`,
      'm'
    );
    src = src.replace(blockRe, (_, pre, _old, post) => pre + newIcon + post);
  }
  writeSrc(src);
}

// ── 重排分类顺序 ──────────────────────────────────
function reorderCategories(order) {
  let src = readSrc();

  // 提取所有分类块（保留完整文本块）
  const cats = [];
  const lines = src.split('\n');

  let i = 0;
  while (i < lines.length) {
    // 检测分类块起始行（包含 cat: '...' 的行）
    const catMatch = lines[i].match(/cat:\s*['"](.+?)['"]/);
    if (catMatch) {
      const catName = catMatch[1];
      // 往前找 { 行
      let blockStart = i - 1;
      while (blockStart >= 0 && !lines[blockStart].trim().startsWith('{')) blockStart--;
      // 往后找匹配的 }
      let depth = 0;
      let blockEnd = blockStart;
      for (let j = blockStart; j < lines.length; j++) {
        for (const ch of lines[j]) {
          if (ch === '{') depth++;
          if (ch === '}') depth--;
        }
        if (depth === 0) { blockEnd = j; break; }
      }
      // 包含末尾的逗号行
      if (lines[blockEnd + 1] && lines[blockEnd + 1].trim() === ',') blockEnd++;
      // 包含前面的空行
      let realStart = blockStart;
      while (realStart > 0 && lines[realStart - 1].trim() === '') realStart--;

      cats.push({
        cat: catName,
        lines: lines.slice(realStart, blockEnd + 1)
      });
      i = blockEnd + 1;
    } else {
      i++;
    }
  }

  // 按 order 排序
  const sorted = [];
  for (const name of order) {
    const found = cats.find(c => c.cat === name);
    if (found) sorted.push(found);
  }
  // 追加未在 order 中的分类（保险处理）
  for (const c of cats) {
    if (!sorted.find(s => s.cat === c.cat)) sorted.push(c);
  }

  // 重建 workResources 内容
  const bodyLines = sorted.map(c => ['', ...c.lines].join('\n')).join('\n');
  src = src.replace(
    /(const workResources\s*=\s*\[)([\s\S]*?)(\n\];)/,
    (_, open, _body, close) => open + bodyLines + '\n' + close
  );
  writeSrc(src);
}

// ── 删除分类 ──────────────────────────────────────
function deleteCategory(cat) {
  let src = readSrc();
  if (!new RegExp(`cat:\\s*['"]${escapeRegex(cat)}['"]`).test(src)) {
    throw new Error(`分类"${cat}"不存在`);
  }
  // 删除整个分类块（从 { cat: ... } 到对应的结束 },）
  // 策略：找到 cat 行位置，然后找到匹配的外层 {} 对
  const lines = src.split('\n');
  const result = [];
  let skipDepth = 0;
  let skipping   = false;
  let skipStarted = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (!skipping) {
      // 检测分类块的起始（包含 cat: 'xxx' 的行，往上找 {）
      if (new RegExp(`cat:\\s*['"]${escapeRegex(cat)}['"]`).test(line)) {
        // 往前找到这个分类块的 {
        let blockStart = result.length - 1;
        while (blockStart >= 0 && !result[blockStart].includes('{')) blockStart--;
        // 移除已加入 result 的分类块开头（空行 + {）
        while (result.length > blockStart) result.pop();
        skipping     = true;
        skipStarted  = true;
        skipDepth    = 1;
        // 计算本行的括号
        for (const ch of line) {
          if (ch === '{') skipDepth++;
          if (ch === '}') skipDepth--;
        }
        continue;
      }
    } else {
      for (const ch of line) {
        if (ch === '{') skipDepth++;
        if (ch === '}') skipDepth--;
      }
      if (skipDepth <= 0) {
        skipping = false;
        // 跳过末尾的 , 行
        continue;
      }
      continue;
    }
    result.push(line);
  }

  writeSrc(result.join('\n'));
}

// ── multipart 解析 ────────────────────────────────
function parseMultipart(req, cb) {
  const ct = req.headers['content-type'] || '';
  const bm = ct.match(/boundary=(.+)$/);
  if (!bm) { cb(new Error('No boundary'), null); return; }
  const boundary = '--' + bm[1];
  const chunks = [];
  req.on('data', c => chunks.push(c));
  req.on('end', () => {
    const buf = Buffer.concat(chunks);
    const parts = [];
    let start = buf.indexOf(boundary);
    while (start !== -1) {
      const end = buf.indexOf(boundary, start + boundary.length);
      if (end === -1) break;
      const part = buf.slice(start + boundary.length, end);
      const he = part.indexOf('\r\n\r\n');
      if (he === -1) { start = end; continue; }
      const hs = part.slice(2, he).toString();
      const body = part.slice(he + 4, part.length - 2);
      const nm = hs.match(/name="([^"]+)"/);
      const fm = hs.match(/filename="([^"]*)"/);
      const cm = hs.match(/Content-Type:\s*([^\r\n]+)/i);
      if (nm) parts.push({ name: nm[1], filename: fm?.[1]||null, contentType: cm?.[1]?.trim()||'text/plain', data: body });
      start = end;
    }
    cb(null, parts);
  });
  req.on('error', e => cb(e, null));
}

function parseJSON(req, cb) {
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => { try { cb(null, JSON.parse(body)); } catch(e) { cb(e, null); } });
}

// ── HTTP 响应辅助 ─────────────────────────────────
function json(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type':'application/json', 'Access-Control-Allow-Origin':'*' });
  res.end(body);
}

// ── 服务器主体 ────────────────────────────────────
const server = http.createServer((req, res) => {
  const { pathname } = url.parse(req.url);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

  // ── GET /api/categories ──────────────────────────
  if (pathname === '/api/categories' && req.method === 'GET') {
    try { json(res, 200, { categories: parseCategories() }); }
    catch(e) { json(res, 500, { error: e.message }); }
    return;
  }

  // ── POST /api/upload-image ───────────────────────
  if (pathname === '/api/upload-image' && req.method === 'POST') {
    parseMultipart(req, (err, parts) => {
      if (err) return json(res, 400, { error: err.message });
      const fp = parts.find(p => p.name === 'image' && p.filename);
      if (!fp) return json(res, 400, { error: 'No image' });
      const ext = path.extname(fp.filename) || '.png';
      const name = `user_${Date.now()}${ext}`;
      fs.writeFileSync(path.join(IMG_DIR, name), fp.data);
      json(res, 200, { path: `images/user/${name}` });
    });
    return;
  }

  // ── POST /api/add-resource ───────────────────────
  if (pathname === '/api/add-resource' && req.method === 'POST') {
    parseJSON(req, (err, body) => {
      if (err) return json(res, 400, { error: 'Invalid JSON' });
      const { name, url: u, desc, cat, tags, img, icon } = body || {};
      if (!name || !u || !cat) return json(res, 400, { error: '名称、链接、分类为必填' });
      try { appendSite({ name, url: u, desc, cat, tags, img, icon }); json(res, 200, { ok: true }); }
      catch(e) { json(res, 500, { error: e.message }); }
    });
    return;
  }

  // ── POST /api/add-category ───────────────────────
  if (pathname === '/api/add-category' && req.method === 'POST') {
    parseJSON(req, (err, body) => {
      if (err) return json(res, 400, { error: 'Invalid JSON' });
      const { cat, icon } = body || {};
      if (!cat) return json(res, 400, { error: '分类名称为必填' });
      try { addCategory(cat, icon); json(res, 200, { ok: true }); }
      catch(e) { json(res, 400, { error: e.message }); }
    });
    return;
  }

  // ── POST /api/rename-category ────────────────────
  if (pathname === '/api/rename-category' && req.method === 'POST') {
    parseJSON(req, (err, body) => {
      if (err) return json(res, 400, { error: 'Invalid JSON' });
      const { oldCat, newCat, newIcon } = body || {};
      if (!oldCat || !newCat) return json(res, 400, { error: '旧名称和新名称为必填' });
      try { renameCategory(oldCat, newCat, newIcon); json(res, 200, { ok: true }); }
      catch(e) { json(res, 400, { error: e.message }); }
    });
    return;
  }

  // ── POST /api/reorder-categories ────────────────────
  if (pathname === '/api/reorder-categories' && req.method === 'POST') {
    parseJSON(req, (err, body) => {
      if (err) return json(res, 400, { error: 'Invalid JSON' });
      const { order } = body || {};
      if (!Array.isArray(order) || order.length === 0) return json(res, 400, { error: 'order 数组为必填' });
      try { reorderCategories(order); json(res, 200, { ok: true }); }
      catch(e) { json(res, 500, { error: e.message }); }
    });
    return;
  }

  // ── POST /api/delete-category ────────────────────
  if (pathname === '/api/delete-category' && req.method === 'POST') {
    parseJSON(req, (err, body) => {
      if (err) return json(res, 400, { error: 'Invalid JSON' });
      const { cat } = body || {};
      if (!cat) return json(res, 400, { error: '分类名称为必填' });
      try { deleteCategory(cat); json(res, 200, { ok: true }); }
      catch(e) { json(res, 400, { error: e.message }); }
    });
    return;
  }

  // ── 静态文件 ─────────────────────────────────────
  let fp = path.join(ROOT, pathname === '/' ? 'index.html' : pathname);
  if (!fp.startsWith(ROOT)) { res.writeHead(403); res.end('Forbidden'); return; }
  if (fs.existsSync(fp) && fs.statSync(fp).isDirectory()) fp = path.join(fp, 'index.html');
  if (!fs.existsSync(fp)) { res.writeHead(404); res.end('404'); return; }
  const ext = path.extname(fp).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(fp));
});

server.listen(PORT, () => {
  console.log(`\n✅  洛恩工具网本地服务器已启动`);
  console.log(`   http://localhost:${PORT}/work.html\n`);
});
