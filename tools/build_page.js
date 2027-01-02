#!/usr/bin/env node
/* Builds the site that menucaptain.com sends: everything in this repo as it is, and index.html with its code translated.

   WHY. index.html holds the whole app as it is written (JSX), and a browser can't run JSX. So every phone downloaded Babel and
   translated 3.5 MB of code at every start: about 2 seconds on a fast computer, about 10 on a slow phone. The translation is
   the same every time, so it is made once, here, before the page is sent.

   RULES
   - index.html in the repo stays the source and still runs by itself. It is edited there, the tests and the phone apps read
     it there, and sending the repo as it is again is the way back at any moment.
   - The translation is the one the page makes itself: the same file of Babel (address and sha384 are read from the page's own
     script tag) and the same setting (preset react, nothing else).
   - Names stay. Comments go: they are a quarter of the download, and the source has them.
   - Every line of code keeps its line number, so "line 14890" in an error is line 14890 of index.html in the repo.
   - Anything odd stops the build, with the reason and exit code 1. A stopped build writes nothing.
   - Same input, same bytes: no date, no random name, nothing about the computer.

   Use (Node 18 or newer, nothing to install):
     node tools/build_page.js                         writes _site
     node tools/build_page.js --out <folder>          writes another folder (new, empty, or an earlier build)
     node tools/build_page.js --check <folder or https address>
                                                      builds in memory and says if every file there is the same. Only reads.
     --babel <file>                                   with any of them: this copy of Babel, no download. The sha384 still decides.

   Road not taken: the code in a file of its own. The page's watchdog ("the second source"), the saved copy in sw.js and the
   server's copy all rest on the page being one file that is whole or not there. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto"), { execFileSync } = require("child_process");

const REPO = path.dirname(__dirname);
const REST_MARK = "<!-- mc: the rest of the page -->";             // sw.js sends everything before this line from the saved copy
const SOURCE_TAG = '<script type="text/babel" data-presets="react">';
const BUILT_TAG = (line) => '<script type="text/mc-app" data-line="' + line + '">';   // index.html starts it (search "text/mc-app")
const IS_BUILT = /<script type="text\/mc-app" data-line="\d+">/;
const VERSION = /const APP_VERSION\s*=\s*"([\d.]+)"/;              // the app's update check and the server read the page with this

class Stop extends Error {}
const stop = (why) => { throw new Stop("BUILD STOPPED: " + why); };
const differ = (what) => { throw new Stop("NOT THE SAME: " + what); };
const lines = (text) => text.split("\n").length - 1;
const sha = (bytes, kind, as) => crypto.createHash(kind).update(bytes).digest(as);
const count = (text, re) => (text.match(re) || []).length;

/* ---- what the site is made of --------------------------------- */

// Everything git knows, except .github: that is what GitHub Pages sends for this repo (looked up 2027-01-01: .claude, .nojekyll
// and tools are there, .github is not). Git's list and not the folder's, so nobody's stray file is ever published.
function siteFiles() {
  let list;
  try { list = execFileSync("git", ["-C", REPO, "ls-files", "-z"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 1 << 26 }); }
  catch (e) { stop("git can't list the files of " + REPO + ". Run this in the repo, not in a copy without git."); }
  const names = list.split("\0").filter((n) => n && !n.startsWith(".github/")).sort();
  for (const n of names) {
    const st = fs.lstatSync(path.join(REPO, n), { throwIfNoEntry: false });
    if (!st) stop(n + " is in git but not in the folder.");
    if (!st.isFile()) stop(n + " is not an ordinary file. GitHub Pages refuses links.");
  }
  if (!names.includes("index.html")) stop("there is no index.html in git.");
  return names;
}

/* ---- Babel, exactly the one the page names -------------------- */

// The page's own tag says which file and which sha384. Returns where the tag stands too: it is taken out of the built page.
function babelTag(html) {
  const tags = [...html.matchAll(/<script\b[^>]*\bsrc="[^"]*babel[^"]*"[^>]*>\s*<\/script>/gi)];
  if (tags.length !== 1) stop("expected one script tag for Babel in index.html, found " + tags.length + ".");
  const tag = tags[0][0], url = tag.match(/src="([^"]+)"/)[1], hash = (tag.match(/integrity="sha384-([A-Za-z0-9+/=]{64})"/) || [])[1];
  if (!/^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/babel-standalone\/[\d.]+\/babel\.min\.js$/.test(url)) stop("Babel's address is not the one from cdnjs: " + url);
  if (!hash) stop("Babel's script tag has no sha384 integrity, so there is nothing to check the file against.");
  return { tag, at: tags[0].index, url, hash };
}

async function getBabel(tag, given) {
  const right = (bytes) => sha(bytes, "sha384", "base64") === tag.hash;
  let bytes;
  if (given) {
    bytes = fs.existsSync(given) ? fs.readFileSync(given) : stop("there is no file " + given + ".");
    if (!right(bytes)) stop(given + " is not the Babel that index.html names (" + tag.url + "). Its sha384 is " + sha(bytes, "sha384", "base64") + ", the page says " + tag.hash + ".");
  } else {
    const kept = path.join(REPO, ".cache", "babel-" + Buffer.from(tag.hash, "base64").toString("hex").slice(0, 16) + ".js");
    if (fs.existsSync(kept)) bytes = fs.readFileSync(kept);
    if (!bytes || !right(bytes)) {
      bytes = await download(tag.url);
      if (!right(bytes)) stop("the file at " + tag.url + " does not match the sha384 in index.html. Its sha384 is " + sha(bytes, "sha384", "base64") + ", the page says " + tag.hash + ".");
      fs.mkdirSync(path.dirname(kept), { recursive: true });
      fs.writeFileSync(kept, bytes);
    }
  }
  // Run from the very bytes that were checked, not from the file again.
  const mod = { exports: {} };
  new Function("module", "exports", bytes.toString("utf8"))(mod, mod.exports);
  return mod.exports;
}

async function download(url) {
  let why = "";
  for (let i = 0; i < 3; i++) {
    if (i) await new Promise((r) => setTimeout(r, 4000));
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      why = "http " + r.status;
    } catch (e) { why = e.message; }
  }
  stop("could not get " + url + " (" + why + ").");
}

/* ---- the page ------------------------------------------------- */

function buildPage(html, tag, Babel) {
  if (!/<\/html>\s*$/i.test(html)) stop("index.html does not end in </html>. Is it cut off?");
  if (html.split(REST_MARK).length !== 2) stop('index.html must have the line "' + REST_MARK + '" once. sw.js needs it.');

  // One block of code, written exactly as the page's watchdog looks for it.
  const blocks = count(html, /<script\b[^>]*\btype\s*=\s*["']?text\/(babel|jsx)\b[^>]*>/gi);
  if (blocks !== 1) stop("expected one text/babel block in index.html, found " + blocks + ".");
  const at = html.indexOf(SOURCE_TAG);
  if (at < 0) stop("the text/babel block must start with exactly " + SOURCE_TAG + ". Another setting would be another translation.");
  const from = at + SOURCE_TAG.length, to = html.indexOf("</script", from);
  if (to < 0) stop("the text/babel block has no end.");
  if (tag.at > at || tag.at < html.indexOf(REST_MARK)) stop("Babel's script tag must stand between the opening screen and the code.");
  const source = html.slice(from, to), firstLine = lines(html.slice(0, at)) + 1;
  const [versionLine, version] = source.match(VERSION) || [];
  if (!version) stop('the code has no line const APP_VERSION = "1.2.3". Phones find a new version by it.');

  let code, plain, again;
  const run = (text, how) => Babel.transform(text, Object.assign({ presets: ["react"], comments: false, compact: true }, how)).code;
  try { code = run(source, { compact: false, retainLines: true }); plain = run(source); }
  catch (e) {
    const where = e.loc ? "index.html line " + (e.loc.line + firstLine - 1) + ", column " + (e.loc.column + 1) + ": " : "";
    stop("the code has a mistake. " + where + String(e.message).replace(/^unknown: /, "").replace(/\s*\(\d+:\d+\)[\s\S]*$/, ""));
  }
  // Keeping the line numbers must not change the program: both ways, written out tightly, are the same text. Babel's option
  // for it has had mistakes before (a line break after "return" ends the statement).
  try { again = run(code); } catch (e) { stop("the translated code can't be read again: " + e.message); }
  if (again !== plain) {
    let i = 0; while (again[i] === plain[i]) i++;
    stop("the code with its line numbers is not the same program. First difference near: " + JSON.stringify(plain.slice(Math.max(0, i - 80), i + 80)));
  }

  // The line with the version stays letter by letter (Babel takes its extra spaces out): people, tests and tools search for it.
  code = code.replace(VERSION, () => versionLine);

  // The browser ends the block at the first "</script", also inside a text. In a text "<\/script" says the same.
  code = code.replace(/<\/(script)/gi, "<\\/$1");
  if (/<\/script/i.test(code)) stop('the translated code still has "</script" in it. The browser would end the code there.');
  if (/<!--[\s\S]*<script/i.test(code)) stop('the translated code has "<!--" and then "<script" in it. The browser would not find the end of the code.');
  try { new vm.Script(code); } catch (e) { stop("the translated code does not run as a script: " + e.message); }
  if (code.length < source.length * 0.5 || code.length > source.length * 1.1) stop("the translated code is " + code.length + " characters, from " + source.length + ". That is too far apart.");

  // Babel's tag gives way to a remark with as many line breaks, so the lines below it keep their numbers.
  const note = "<!-- Babel is not needed here: tools/build_page.js translated the code below. -->" + "\n".repeat(lines(tag.tag));
  const head = html.slice(0, tag.at) + note + html.slice(tag.at + tag.tag.length, at) + BUILT_TAG(firstLine);
  const page = head + code + html.slice(to);

  // The result, read the way the phones and the server read it.
  if ((page.match(VERSION) || [])[1] !== version) stop("the built page does not say const APP_VERSION = \"" + version + '".');
  if (!/<\/html>\s*$/i.test(page)) stop("the built page does not end in </html>.");
  if (page.indexOf("</script", head.length) !== head.length + code.length) stop("the code in the built page does not end where it should.");
  if (lines(head) !== firstLine - 1) stop("the code in the built page does not start on its line.");
  if (/<script\b[^>]*text\/babel|babel\.min\.js/i.test(page.slice(0, head.length))) stop("the built page still asks for Babel.");
  return { page, version, firstLine, source: source.length, code: code.length };
}

async function build(given) {
  const names = siteFiles(), files = new Map(), raw = fs.readFileSync(path.join(REPO, "index.html")), html = raw.toString("utf8");
  if (!Buffer.from(html, "utf8").equals(raw)) stop("index.html is not clean UTF-8.");
  const tag = babelTag(html), made = buildPage(html, tag, await getBabel(tag, given));
  for (const n of names) files.set(n, n === "index.html" ? Buffer.from(made.page, "utf8") : fs.readFileSync(path.join(REPO, n)));
  return Object.assign(made, { files, raw });
}

/* ---- write it ------------------------------------------------- */

// Only an earlier build is ever replaced: a slip in --out must not empty somebody's folder.
function write(files, out) {
  const inside = path.relative(out, REPO);
  if (!inside || !(inside.startsWith("..") || path.isAbsolute(inside))) stop("the folder " + out + " holds this repo. Choose another one.");
  if (fs.existsSync(out)) {
    const page = path.join(out, "index.html");
    const ours = !fs.existsSync(path.join(out, ".git")) && fs.existsSync(page) && IS_BUILT.test(fs.readFileSync(page, "utf8"));
    if (!ours && fs.readdirSync(out).length) stop("the folder " + out + " is not empty and not an earlier build. Nothing was changed there.");
  }
  const fresh = out + ".new-" + process.pid;                       // whole first, then in place: never half a site
  for (const [n, bytes] of files) {
    fs.mkdirSync(path.dirname(path.join(fresh, n)), { recursive: true });
    fs.writeFileSync(path.join(fresh, n), bytes);
  }
  fs.rmSync(out, { recursive: true, force: true });
  fs.renameSync(fresh, out);
}

/* ---- compare it ----------------------------------------------- */

async function check(made, where) {
  const web = /^https?:\/\//.test(where), bad = [];
  if (web && !/^https:|^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(where)) stop("the address must start with https://");
  const stamp = "?check=" + Date.now();                            // past the ten minutes GitHub's network keeps a file
  const read = async (n) => {
    if (!web) { const f = path.join(where, n); return fs.existsSync(f) ? fs.readFileSync(f) : null; }
    const r = await fetch(where.replace(/\/*$/, "/") + n.split("/").map(encodeURIComponent).join("/") + stamp, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(120000) });
    return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
  };
  // "/" is the address people open. On the web it is asked for by itself, because it can lag behind /index.html.
  const list = [...made.files].concat(web ? [["", made.files.get("index.html")]] : []), todo = list.slice();
  const say = (n, got, want) => {
    if (!got) return "is not there";
    if (n && n !== "index.html") return got.length + " bytes, the build has " + want.length;
    if (got.equals(made.raw)) return "is the source page " + made.version + ", not translated (the way back is on, or the switch is not made yet)";
    return "version " + ((got.toString("utf8").match(VERSION) || [])[1] || "unknown") + (IS_BUILT.test(got.toString("utf8")) ? ", translated" : ", not translated") + ", the build is " + made.version;
  };
  await Promise.all([1, 2, 3, 4].map(async () => {
    for (let x; (x = todo.shift());) {
      let got = null, why = "";
      try { got = await read(x[0]); } catch (e) { why = "could not be read (" + ((e.cause && e.cause.message) || e.message) + ")"; }
      if (!got || !got.equals(x[1])) bad.push("  " + (x[0] || "/") + ": " + (why || say(x[0], got, x[1])));
    }
  }));
  if (!web) {
    if (!fs.existsSync(where)) stop("there is no folder " + where + ".");
    for (const e of fs.readdirSync(where, { recursive: true, withFileTypes: true })) {
      const n = path.relative(where, path.join(e.parentPath || e.path, e.name)).split(path.sep).join("/");
      if (!e.isDirectory() && !made.files.has(n)) bad.push("  " + n + ": is not part of the build");
    }
  }
  if (bad.length) differ(bad.length + " of " + list.length + " files at " + where + " differ from the build of " + made.version + ":\n" + bad.sort().join("\n"));
  console.log("SAME: all " + list.length + " files at " + where + " equal the build of " + made.version + ".");
}

/* ---- start ---------------------------------------------------- */

async function main(args) {
  const opt = {};
  while (args.length) {
    const a = args.shift();
    if (!["--out", "--check", "--babel"].includes(a) || !args.length) stop("unknown or unfinished: " + a + ". See the top of tools/build_page.js.");
    opt[a.slice(2)] = args.shift();
  }
  if (opt.out && opt.check) stop("--out writes and --check only reads. Use one of them.");
  const made = await build(opt.babel);
  if (opt.check) return check(made, opt.check);
  const out = path.resolve(opt.out || path.join(REPO, "_site"));
  write(made.files, out);
  console.log("BUILT " + made.version + ": " + made.files.size + " files in " + out + ". Code " + made.source + " -> " + made.code + " characters, page " +
    made.raw.length + " -> " + made.files.get("index.html").length + " bytes, sha256 " + sha(made.files.get("index.html"), "sha256", "hex").slice(0, 16) + ".");
}

main(process.argv.slice(2)).catch((e) => {
  console.error(e instanceof Stop ? e.message : "BUILD STOPPED: " + e.stack);
  process.exit(1);
});
