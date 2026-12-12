{/* ── Git (simulated, local only) — Saarthi, 10 Dec 2026 ──────────────────────────
   A teaching version of git inside ShellLab: init, config, status, add, rm, mv, commit,
   log, diff, show, branch, checkout / switch, merge (fast-forward, 3-way, conflicts),
   restore, reset, tag, stash, remote / push / pull (simulated, no network).
   The repository lives in <repo>/.git/saarthi.json on the same virtual disk. Commit ids
   are deterministic, so the same steps always give the same state (the grader compares
   file-system state). */
// Linux test cases may carry a "check": commands run after the student's commands; only the
// check's printed output is compared (robust grading for git, files, permissions, …).
var gCk = (s) => { const M = "@@SAARTHI-CHECK@@\n"; s = String(s || ""); const k = s.lastIndexOf(M); return k < 0 ? "" : s.slice(k + M.length); };
const GDB = "saarthi.json", GVER = "git version 2.43.0", GDATE = "Tue Sep 29 10:00:00 2026 +0530";
const gHash = (s) => {
  let out = "", seed = 0x811c9dc5 >>> 0;
  for (let k = 0; k < 5; k++) {
    let h = (seed ^ Math.imul(k + 1, 0x9e3779b1)) >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    out += h.toString(16).padStart(8, "0"); seed = h;
  }
  return out;
};
const gS = (h) => String(h || "").slice(0, 7);
const gLines = (s) => { if (!s) return []; const a = String(s).split("\n"); if (a[a.length - 1] === "") a.pop(); return a; };
function gDiffOps(a, b) {
  const n = a.length, m = b.length;
  if (n * m > 250000) return a.map((x) => ["-", x]).concat(b.map((x) => ["+", x]));
  const L = []; for (let i = 0; i <= n; i++) L.push(new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { out.push([" ", a[i]]); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) out.push(["-", a[i++]]); else out.push(["+", b[j++]]); }
  while (i < n) out.push(["-", a[i++]]); while (j < m) out.push(["+", b[j++]]);
  return out;
}
function gHunks(B, S) {
  const H = []; let bi = 0, cur = null;
  for (const [k, l] of gDiffOps(B, S)) {
    if (k === " ") { if (cur) { H.push(cur); cur = null; } bi++; }
    else { if (!cur) cur = { s: bi, e: bi, lines: [] }; if (k === "-") { bi++; cur.e = bi; } else cur.lines.push(l); }
  }
  if (cur) H.push(cur);
  return H;
}
// Line-based 3-way merge; conflicting regions get <<<<<<< / ======= / >>>>>>> markers.
function gMerge3(b, o, t, lo, lt) {
  const B = gLines(b), O = gLines(o), T = gLines(t);
  const all = gHunks(B, O).map((h) => ({ ...h, side: "o" })).concat(gHunks(B, T).map((h) => ({ ...h, side: "t" }))).sort((x, y) => x.s - y.s || x.e - y.e);
  const out = []; let pos = 0, conflict = false, i = 0;
  while (i < all.length) {
    const grp = [all[i]]; const s = all[i].s; let e = all[i].e; i++;
    while (i < all.length && all[i].s <= e) { grp.push(all[i]); e = Math.max(e, all[i].e); i++; }
    for (; pos < s; pos++) out.push(B[pos]);
    const side = (hs) => { const r = []; let p = s; for (const h of hs) { for (; p < h.s; p++) r.push(B[p]); r.push(...h.lines); p = h.e; } for (; p < e; p++) r.push(B[p]); return r; };
    const go = grp.filter((h) => h.side === "o"), gt = grp.filter((h) => h.side === "t");
    if (!gt.length) out.push(...side(go));
    else if (!go.length) out.push(...side(gt));
    else { const a = side(go), c = side(gt); if (a.join("\n") === c.join("\n")) out.push(...a); else { conflict = true; out.push("<<<<<<< " + lo, ...a, "=======", ...c, ">>>>>>> " + lt); } }
    pos = e;
  }
  for (; pos < B.length; pos++) out.push(B[pos]);
  return { text: out.length ? out.join("\n") + "\n" : "", conflict };
}
function gRootOf(fs, cwd) {
  const parts = fs.norm("/", cwd);
  for (let i = parts.length; i >= 0; i--) {
    const dir = "/" + parts.slice(0, i).join("/");
    const g = fs.tryGet("/", (dir === "/" ? "" : dir) + "/.git");
    if (g && g.t === "d") return dir;
  }
  return null;
}
const gJoin = (root, rel) => (root === "/" ? "" : root) + "/" + rel;
function gLoad(fs, root) { try { return JSON.parse(fs.readFile("/", gJoin(root, ".git/" + GDB))); } catch (e) { return null; } }
function gSave(fs, root, db) {
  fs.writeFile("/", gJoin(root, ".git/" + GDB), JSON.stringify(db));
  fs.writeFile("/", gJoin(root, ".git/HEAD"), db.detached ? db.detached + "\n" : "ref: refs/heads/" + db.head + "\n");
}
function gWork(fs, root) {
  const base = fs.get("/", root === "/" ? "/" : root), m = {};
  const walk = (node, rel) => {
    for (const [name, ch] of node.c) {
      if (!rel && (name === ".git" || (root === "/" && name === ".hdfs"))) continue;
      const p = rel ? rel + "/" + name : name;
      if (ch.t === "d") walk(ch, p); else if (ch.t === "f") m[p] = ch.data;
    }
  };
  walk(base, "");
  return m;
}
function gWrite(fs, root, rel, data) {
  const parts = rel.split("/"); let dir = root === "/" ? "" : root;
  for (const p of parts.slice(0, -1)) { dir += "/" + p; const n = fs.tryGet("/", dir); if (!n) fs.mkdir("/", dir); }
  fs.writeFile("/", gJoin(root, rel), data);
}
function gRemove(fs, root, rel) {
  try { fs.unlink("/", gJoin(root, rel)); } catch (e) { return; }
  const parts = rel.split("/"); parts.pop();
  while (parts.length) { const d = gJoin(root, parts.join("/")); const n = fs.tryGet("/", d); if (n && n.t === "d" && n.c.size === 0) { fs.unlink("/", d); parts.pop(); } else break; }
}
const gHead = (db) => db.detached || db.branches[db.head] || null;
const gTree = (db, h) => (h && db.commits[h] ? db.commits[h].tree : {});
function gResolve(db, ref) {
  if (!ref) return null;
  const m = /^(.*?)((?:[~^]\d*)*)$/.exec(String(ref)); const base = m[1], suf = m[2];
  let h = base === "HEAD" || base === "@" ? gHead(db) : db.branches[base] || (db.tags[base] && db.tags[base].c) || null;
  if (!h && /^[0-9a-f]{4,40}$/.test(base)) { const c = Object.keys(db.commits).filter((k) => k.startsWith(base)); if (c.length === 1) h = c[0]; }
  if (!h) return null;
  const re = /([~^])(\d*)/g; let x;
  while ((x = re.exec(suf))) {
    const k = x[2] === "" ? 1 : parseInt(x[2], 10);
    if (x[1] === "~") { for (let i = 0; i < k && h; i++) h = (db.commits[h].parents || [])[0] || null; }
    else if (k > 0) h = (db.commits[h].parents || [])[k - 1] || null;
    if (!h) return null;
  }
  return h;
}
function gAnc(db, h) { const s = new Set(), st = [h]; while (st.length) { const x = st.pop(); if (!x || s.has(x) || !db.commits[x]) continue; s.add(x); for (const p of db.commits[x].parents || []) st.push(p); } return s; }
function gBase(db, a, b) { const A = gAnc(db, a); let best = null; for (const x of gAnc(db, b)) if (A.has(x) && (!best || db.commits[x].n > db.commits[best].n)) best = x; return best; }
function gChanges(a, b) {
  const add = [], mod = [], del = [];
  for (const p of Object.keys(b)) { if (!(p in a)) add.push(p); else if (a[p] !== b[p]) mod.push(p); }
  for (const p of Object.keys(a)) if (!(p in b)) del.push(p);
  return { add: add.sort(), mod: mod.sort(), del: del.sort(), any: add.length + mod.length + del.length > 0 };
}
function gStat(a, b) {
  let ins = 0, dels = 0; const files = [];
  const c = gChanges(a, b);
  for (const p of [...c.add, ...c.mod, ...c.del].sort()) {
    let i = 0, d = 0; for (const [k] of gDiffOps(gLines(a[p]), gLines(b[p]))) { if (k === "+") i++; else if (k === "-") d++; }
    ins += i; dels += d; files.push({ p, i, d });
  }
  return { files, ins, dels, c };
}
function gStatText(st, withModes) {
  const n = st.files.length; if (!n) return "";
  let s = ` ${n} file${n === 1 ? "" : "s"} changed`;
  if (st.ins) s += `, ${st.ins} insertion${st.ins === 1 ? "" : "s"}(+)`;
  if (st.dels) s += `, ${st.dels} deletion${st.dels === 1 ? "" : "s"}(-)`;
  if (!st.ins && !st.dels) s += ", 0 insertions(+), 0 deletions(-)";
  s += "\n";
  if (withModes) { for (const p of st.c.add) s += ` create mode 100644 ${p}\n`; for (const p of st.c.del) s += ` delete mode 100644 ${p}\n`; }
  return s;
}
function gStatLines(st) {
  const w = Math.max(...st.files.map((f) => f.p.length), 1);
  return st.files.map((f) => ` ${f.p.padEnd(w)} | ${String(f.i + f.d).padStart(2)} ${"+".repeat(Math.min(f.i, 40))}${"-".repeat(Math.min(f.d, 40))}\n`).join("") + gStatText(st, !1);
}
function gUnified(a, b, nameOnly) {
  const c = gChanges(a, b); let out = "";
  for (const p of [...c.add, ...c.mod, ...c.del].sort()) {
    if (nameOnly) { out += p + "\n"; continue; }
    const A = gLines(a[p]), B = gLines(b[p]);
    out += `diff --git a/${p} b/${p}\n`;
    if (!(p in a)) out += "new file mode 100644\n"; else if (!(p in b)) out += "deleted file mode 100644\n";
    out += `--- ${p in a ? "a/" + p : "/dev/null"}\n+++ ${p in b ? "b/" + p : "/dev/null"}\n`;
    out += `@@ -${A.length ? 1 : 0},${A.length} +${B.length ? 1 : 0},${B.length} @@\n`;
    for (const [k, l] of gDiffOps(A, B)) out += k + l + "\n";
  }
  return out;
}
const GHOME = "/home/student/.gitconfig";
function gIni(text) { const o = {}; let sec = ""; for (const raw of String(text || "").split("\n")) { const l = raw.trim(); let m; if ((m = /^\[([^\]\s]+)\]$/.exec(l))) sec = m[1]; else if ((m = /^([\w.-]+)\s*=\s*(.*)$/.exec(l)) && sec) o[sec + "." + m[1]] = m[2]; } return o; }
function gIniText(o) { const by = {}; for (const [k, v] of Object.entries(o)) { const i = k.indexOf("."); const s = k.slice(0, i), n = k.slice(i + 1); (by[s] = by[s] || []).push(`\t${n} = ${v}`); } return Object.entries(by).map(([s, ls]) => `[${s}]\n${ls.join("\n")}\n`).join(""); }
function gGlobal(fs) { try { return gIni(fs.readFile("/", GHOME)); } catch (e) { return {}; } }
function gCfg(fs, db, key) { const v = db && db.config[key]; return v != null ? v : gGlobal(fs)[key]; }
function gRel(fs, cwd, root, p) {
  const abs = fs.str(fs.norm(cwd, p));
  if (root === "/") return abs === "/" ? "" : abs.slice(1);
  if (abs === root) return ""; if (abs.startsWith(root + "/")) return abs.slice(root.length + 1);
  return null;
}
const gMatch = (rel, p) => rel === "" || p === rel || p.startsWith(rel + "/");
function gDirty(db, work) {
  const head = gTree(db, gHead(db)), set = new Set();
  for (const p of new Set([...Object.keys(head), ...Object.keys(db.index)])) { if (db.index[p] !== head[p]) set.add(p); if (p in db.index && work[p] !== db.index[p]) set.add(p); }
  return set;
}
// Moves the working tree and index from tree `from` to tree `to`; refuses when local changes would be lost.
function gSwitchTree(n, fs, root, db, to, what) {
  const from = gTree(db, gHead(db)), work = gWork(fs, root), dirty = gDirty(db, work), c = gChanges(from, to);
  const touched = [...c.add, ...c.mod, ...c.del];
  const lost = touched.filter((p) => dirty.has(p));
  if (lost.length) { n.err(`error: Your local changes to the following files would be overwritten by ${what}:\n${lost.map((p) => "\t" + p).join("\n")}\nPlease commit your changes or stash them before you ${what === "checkout" ? "switch branches" : what}.\nAborting\n`); return !1; }
  const untr = c.add.filter((p) => p in work && !(p in db.index) && work[p] !== to[p]);
  if (untr.length) { n.err(`error: The following untracked working tree files would be overwritten by ${what}:\n${untr.map((p) => "\t" + p).join("\n")}\nPlease move or remove them before you ${what === "checkout" ? "switch branches" : what}.\nAborting\n`); return !1; }
  for (const p of c.del) { gRemove(fs, root, p); delete db.index[p]; }
  for (const p of [...c.add, ...c.mod]) { gWrite(fs, root, p, to[p]); db.index[p] = to[p]; }
  return !0;
}
function gNewCommit(fs, db, tree, parents, msg) {
  db.seq = (db.seq || 0) + 1;
  const author = `${gCfg(fs, db, "user.name") || "student"} <${gCfg(fs, db, "user.email") || "student@saarthi.lab"}>`;
  const h = gHash(JSON.stringify([tree, parents, msg, author, db.seq]));
  db.commits[h] = { tree: { ...tree }, parents, msg, author, n: db.seq };
  return h;
}
function gDecor(db, h) {
  const d = [];
  if (!db.detached && db.branches[db.head] === h) d.push("HEAD -> " + db.head); else if (db.detached === h) d.push("HEAD");
  for (const b of Object.keys(db.branches).sort()) if (db.branches[b] === h && !(b === db.head && !db.detached)) d.push(b);
  for (const [r, v] of Object.entries(db.remoteRefs || {}).sort()) if (v === h) d.push(r);
  for (const t of Object.keys(db.tags).sort()) if (db.tags[t].c === h) d.push("tag: " + t);
  return d.length ? ` (${d.join(", ")})` : "";
}
function gShowCommit(db, h, oneline) {
  const c = db.commits[h];
  if (oneline) return `${gS(h)}${gDecor(db, h)} ${c.msg.split("\n")[0]}\n`;
  let s = `commit ${h}${gDecor(db, h)}\n`;
  if (c.parents.length > 1) s += `Merge: ${c.parents.map(gS).join(" ")}\n`;
  return s + `Author: ${c.author}\nDate:   ${GDATE}\n\n${c.msg.split("\n").map((l) => "    " + l).join("\n")}\n`;
}
const gNoRepo = (n) => (n.err("fatal: not a git repository (or any of the parent directories): .git\n"), 128);
const GHELP = "usage: git [--version] [--help] <command> [<args>]\n\nThese are the git commands available in this practice lab:\n   init, clone, config, status, add, rm, mv, restore, commit, log, show, diff,\n   branch, checkout, switch, merge, reset, tag, stash, remote, push, pull, fetch\n";
A.git = (n) => {
  const fs = n.fs, cwd = n.sh.cwd, quiet = n.args.includes("-q") || n.args.includes("--quiet");
  const args = n.args.filter((a) => a !== "-q" && a !== "--quiet");
  const O = (t) => (quiet ? 0 : n.out(t));
  while (args[0] === "-C" && args[1]) { args.shift(); args.shift(); }
  const cmd = args.shift();
  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h") return O(GHELP), cmd ? 0 : 1;
  if (cmd === "--version" || cmd === "version") return O(GVER + "\n"), 0;
  const has = (...f) => f.some((x) => args.includes(x));
  const val = (short, long) => { for (let i = 0; i < args.length; i++) { if ((args[i] === short || args[i] === long) && i + 1 < args.length) return args[i + 1]; if (long && args[i].startsWith(long + "=")) return args[i].slice(long.length + 1); } return null; };
  const pos = (skipVals) => { const r = []; for (let i = 0; i < args.length; i++) { if (args[i] === "--") { r.push(...args.slice(i + 1)); break; } if (args[i].startsWith("-")) { if (skipVals.includes(args[i])) i++; continue; } r.push(args[i]); } return r; };

  if (cmd === "clone") return n.err("fatal: network access is not available in the practice lab — use 'git init' to start a repository\n"), 128;
  if (cmd === "init") {
    const dirArg = pos(["-b", "--initial-branch"])[0];
    const dir = fs.str(fs.norm(cwd, dirArg || "."));
    if (!fs.tryGet("/", dir)) { const parts = fs.norm("/", dir); let d = ""; for (const p of parts) { d += "/" + p; if (!fs.tryGet("/", d)) fs.mkdir("/", d); } }
    const gd = (dir === "/" ? "" : dir) + "/.git";
    if (fs.tryGet("/", gd)) { O(`Reinitialized existing Git repository in ${gd}/\n`); return 0; }
    fs.mkdir("/", gd);
    const head = val("-b", "--initial-branch") || gGlobal(fs)["init.defaultBranch"] || "main";
    const db = { v: 1, head, detached: null, branches: {}, commits: {}, index: {}, config: {}, tags: {}, stash: [], remotes: {}, remoteRefs: {}, merging: null, seq: 0 };
    gSave(fs, dir, db);
    O(`Initialized empty Git repository in ${gd}/\n`);
    return 0;
  }
  if (cmd === "config") {
    const root = gRootOf(fs, cwd), db = root ? gLoad(fs, root) : null;
    const global = has("--global"); const rest = args.filter((a) => !["--global", "--local", "--list", "-l", "--unset", "--get"].includes(a));
    if (has("--list", "-l")) { const all = { ...gGlobal(fs), ...(db && !global ? db.config : {}) }; O(Object.entries(all).map(([k, v]) => `${k}=${v}`).join("\n") + (Object.keys(all).length ? "\n" : "")); return 0; }
    const key = rest[0]; if (!key) return n.err("usage: git config [--global] <name> [<value>]\n"), 129;
    if (!/^[\w-]+\.[\w.-]+$/.test(key)) return n.err(`error: invalid key: ${key}\n`), 1;
    const useGlobal = global || !db;
    if (has("--unset")) { if (useGlobal) { const g = gGlobal(fs); delete g[key]; fs.writeFile("/", GHOME, gIniText(g)); } else { delete db.config[key]; gSave(fs, root, db); } return 0; }
    if (rest.length < 2) { const v = useGlobal ? gGlobal(fs)[key] : gCfg(fs, db, key); if (v == null) return 1; O(v + "\n"); return 0; }
    const value = rest.slice(1).join(" ");
    if (useGlobal) { const g = gGlobal(fs); g[key] = value; fs.writeFile("/", GHOME, gIniText(g)); } else { db.config[key] = value; gSave(fs, root, db); }
    return 0;
  }

  const root = gRootOf(fs, cwd); if (!root) return gNoRepo(n);
  const db = gLoad(fs, root); if (!db) return n.err("fatal: the repository data is damaged — run 'rm -rf .git' and 'git init' again\n"), 128;
  const done = (code) => (gSave(fs, root, db), code);
  const head = gHead(db), headTree = gTree(db, head);
  const rel = (p) => gRel(fs, cwd, root, p);
  const branchLine = () => db.detached ? `HEAD detached at ${gS(db.detached)}\n` : `On branch ${db.head}\n`;

  switch (cmd) {
    case "status": {
      const work = gWork(fs, root), short = has("-s", "--short");
      const staged = gChanges(headTree, db.index), unst = gChanges(Object.fromEntries(Object.keys(db.index).map((p) => [p, db.index[p]])), Object.fromEntries(Object.keys(db.index).filter((p) => p in work).map((p) => [p, work[p]])));
      const unDel = Object.keys(db.index).filter((p) => !(p in work)).sort();
      const untracked = Object.keys(work).filter((p) => !(p in db.index)).sort();
      const conflicts = db.merging ? db.merging.conflicts : [];
      if (short) {
        const rows = {};
        for (const p of staged.add) rows[p] = "A "; for (const p of staged.mod) rows[p] = "M "; for (const p of staged.del) rows[p] = "D ";
        for (const p of unst.mod) rows[p] = (rows[p] || " ")[0] + "M"; for (const p of unDel) rows[p] = (rows[p] || " ")[0] + "D";
        for (const p of conflicts) rows[p] = "UU";
        let s = ""; for (const p of Object.keys(rows).sort()) s += `${rows[p]} ${p}\n`; for (const p of untracked) s += `?? ${p}\n`;
        O(s); return 0;
      }
      let s = branchLine();
      if (!head) s += "\nNo commits yet\n";
      if (db.merging) s += conflicts.length ? `You have unmerged paths.\n  (fix conflicts and run "git commit")\n  (use "git merge --abort" to abort the merge)\n\nUnmerged paths:\n  (use "git add <file>..." to mark resolution)\n${conflicts.map((p) => `\tboth modified:   ${p}\n`).join("")}` : `\nAll conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)\n`;
      const st = [...staged.add.map((p) => ["new file", p]), ...staged.mod.map((p) => ["modified", p]), ...staged.del.map((p) => ["deleted", p])].filter(([, p]) => !conflicts.includes(p)).sort((a, b) => a[1].localeCompare(b[1]));
      if (st.length) s += `\nChanges to be committed:\n  (use "git ${head ? "restore --staged" : "rm --cached"} <file>..." to unstage)\n${st.map(([k, p]) => `\t${(k + ":").padEnd(12)}${p}\n`).join("")}`;
      const us = [...unst.mod.map((p) => ["modified", p]), ...unDel.map((p) => ["deleted", p])].filter(([, p]) => !conflicts.includes(p)).sort((a, b) => a[1].localeCompare(b[1]));
      if (us.length) s += `\nChanges not staged for commit:\n  (use "git add${unDel.length ? "/rm" : ""} <file>..." to update what will be committed)\n  (use "git restore <file>..." to discard changes in working directory)\n${us.map(([k, p]) => `\t${(k + ":").padEnd(12)}${p}\n`).join("")}`;
      if (untracked.length) s += `\nUntracked files:\n  (use "git add <file>..." to include in what will be committed)\n${untracked.map((p) => `\t${p}\n`).join("")}`;
      if (!st.length && !us.length && !conflicts.length) {
        if (untracked.length) s += `\nnothing added to commit but untracked files present (use "git add" to track)\n`;
        else s += head ? "nothing to commit, working tree clean\n" : `\nnothing to commit (create/copy files and use "git add" to track)\n`;
      } else if (!st.length && us.length && !conflicts.length) s += `\nno changes added to commit (use "git add" and/or "git commit -a")\n`;
      O(s); return 0;
    }
    case "add": {
      const work = gWork(fs, root), all = has("-A", "--all") ; const specs = pos([]);
      if (!specs.length && !all) return n.err("Nothing specified, nothing added.\nhint: Maybe you wanted to say 'git add .'?\n"), 0;
      const rels = all && !specs.length ? [""] : specs.map(rel);
      for (let k = 0; k < rels.length; k++) {
        const r = rels[k]; if (r === null) return n.err(`fatal: ${specs[k]}: '${specs[k]}' is outside repository at '${root}'\n`), 128;
        const hit = [...new Set([...Object.keys(work), ...Object.keys(db.index)])].filter((p) => gMatch(r, p));
        if (!hit.length) return n.err(`fatal: pathspec '${specs[k]}' did not match any files\n`), 128;
        for (const p of hit) { if (p in work) db.index[p] = work[p]; else delete db.index[p]; if (db.merging) db.merging.conflicts = db.merging.conflicts.filter((x) => x !== p); }
      }
      return done(0);
    }
    case "rm": {
      const cached = has("--cached"), rec = has("-r"), specs = pos([]);
      if (!specs.length) return n.err("usage: git rm [--cached] [-r] <file>...\n"), 129;
      for (const sp of specs) {
        const r = rel(sp), hit = Object.keys(db.index).filter((p) => r !== null && gMatch(r, p));
        if (!hit.length) return n.err(`fatal: pathspec '${sp}' did not match any files\n`), 128;
        if (hit.length > 1 || (hit[0] !== r && !rec)) { if (!rec) return n.err(`fatal: not removing '${sp}' recursively without -r\n`), 128; }
        for (const p of hit) { delete db.index[p]; if (!cached) gRemove(fs, root, p); O(`rm '${p}'\n`); }
      }
      return done(0);
    }
    case "mv": {
      const [a, b] = pos([]); if (!a || !b) return n.err("usage: git mv <source> <destination>\n"), 129;
      const ra = rel(a); let rb = rel(b); if (ra === null || rb === null) return n.err("fatal: bad source or destination\n"), 128;
      if (!(ra in db.index)) return n.err(`fatal: not under version control, source=${a}, destination=${b}\n`), 128;
      const dn = fs.tryGet("/", gJoin(root, rb)); if (dn && dn.t === "d") rb = rb + "/" + ra.split("/").pop();
      const work = gWork(fs, root); gWrite(fs, root, rb, work[ra] ?? db.index[ra]); gRemove(fs, root, ra);
      db.index[rb] = db.index[ra]; delete db.index[ra];
      return done(0);
    }
    case "commit": {
      const msgs = []; for (let i = 0; i < args.length; i++) { if ((args[i] === "-m" || args[i] === "--message" || args[i] === "-am" || args[i] === "-ma") && i + 1 < args.length) msgs.push(args[++i]); else if (args[i].startsWith("--message=")) msgs.push(args[i].slice(10)); }
      const all = has("-a", "--all", "-am", "-ma"), amend = has("--amend"), allowEmpty = has("--allow-empty");
      if (db.merging && db.merging.conflicts.length) return n.err("error: Committing is not possible because you have unmerged files.\nhint: Fix them up in the work tree, and then use 'git add <file>'\nhint: as appropriate to mark resolution and make a commit.\nfatal: Exiting because of an unresolved conflict.\n"), 128;
      if (all) { const work = gWork(fs, root); for (const p of Object.keys(db.index)) { if (p in work) db.index[p] = work[p]; else delete db.index[p]; } }
      let msg = msgs.join("\n\n");
      if (!msg && db.merging) msg = db.merging.msg;
      if (!msg && amend && head) msg = db.commits[head].msg;
      if (!msg) return n.err("error: there is no text editor in the practice lab — use: git commit -m \"your message\"\n"), 1;
      const base = amend && head ? gTree(db, (db.commits[head].parents || [])[0]) : headTree;
      if (!amend && !allowEmpty && !db.merging && !gChanges(headTree, db.index).any) {
        const work = gWork(fs, root), untr = Object.keys(work).some((p) => !(p in db.index)), mod = Object.keys(db.index).some((p) => work[p] !== db.index[p]);
        O(branchLine() + (mod ? "Changes not staged for commit — use \"git add\" first\nno changes added to commit (use \"git add\" and/or \"git commit -a\")\n" : untr ? "nothing added to commit but untracked files present (use \"git add\" to track)\n" : head ? "nothing to commit, working tree clean\n" : "\nNo commits yet\n\nnothing to commit (create/copy files and use \"git add\" to track)\n"));
        return 1;
      }
      if (amend && !head) return n.err("fatal: You have nothing to amend.\n"), 128;
      const parents = amend ? [...db.commits[head].parents] : db.merging ? [head, db.merging.theirs] : head ? [head] : [];
      const h = gNewCommit(fs, db, db.index, parents, msg);
      if (db.detached) db.detached = h; else db.branches[db.head] = h;
      const root1 = !parents.length;
      O(`[${db.detached ? "detached HEAD" : db.head}${root1 ? " (root-commit)" : ""} ${gS(h)}] ${msg.split("\n")[0]}\n` + gStatText(gStat(base, db.index), !0));
      db.merging = null;
      return done(0);
    }
    case "log": {
      if (!head && !has("--all")) return n.err(`fatal: your current branch '${db.head}' does not have any commits yet\n`), 128;
      const oneline = has("--oneline"); let max = parseInt(val("-n", "--max-count") || "0", 10) || 0;
      for (const a of args) { const m = /^-(\d+)$/.exec(a); if (m) max = parseInt(m[1], 10); }
      const refs = pos(["-n", "--max-count"]); let starts = refs.length ? refs.map((r) => gResolve(db, r)) : [head];
      if (has("--all")) starts = [...Object.values(db.branches), ...(head ? [head] : [])];
      if (starts.some((x) => !x)) return n.err(`fatal: ambiguous argument '${refs[starts.indexOf(null)]}': unknown revision or path not in the working tree.\n`), 128;
      const set = new Set(); for (const s of starts) for (const x of gAnc(db, s)) set.add(x);
      let list = [...set].sort((a, b) => db.commits[b].n - db.commits[a].n); if (max) list = list.slice(0, max);
      const graph = has("--graph");
      O(list.map((h) => { const t = gShowCommit(db, h, oneline); return graph ? t.split("\n").map((l, i) => (l === "" && i > 0 ? l : (i === 0 ? "* " : "| ") + l)).join("\n") : t; }).join(oneline ? "" : "\n"));
      return 0;
    }
    case "show": {
      const r = pos([])[0] || "HEAD", h = gResolve(db, r);
      if (!h) return n.err(`fatal: ambiguous argument '${r}': unknown revision or path not in the working tree.\n`), 128;
      const c = db.commits[h], before = gTree(db, c.parents[0]);
      O(gShowCommit(db, h, !1) + "\n" + (has("--stat") ? gStatLines(gStat(before, c.tree)) : gUnified(before, c.tree, has("--name-only"))));
      return 0;
    }
    case "diff": {
      const work = gWork(fs, root), staged = has("--staged", "--cached"), refs = pos([]).map((r) => [r, gResolve(db, r)]);
      let a, b;
      if (refs.length >= 2) { if (!refs[0][1] || !refs[1][1]) return n.err("fatal: bad revision\n"), 128; a = gTree(db, refs[0][1]); b = gTree(db, refs[1][1]); }
      else if (refs.length === 1 && refs[0][1]) { a = gTree(db, refs[0][1]); b = staged ? db.index : Object.fromEntries(Object.keys({ ...db.index, ...a }).filter((p) => p in work).map((p) => [p, work[p]])); }
      else if (staged) { a = headTree; b = db.index; }
      else { a = db.index; b = Object.fromEntries(Object.keys(db.index).filter((p) => p in work).map((p) => [p, work[p]])); }
      const filt = refs.length === 1 && !refs[0][1] ? rel(refs[0][0]) : null;
      if (filt !== null) { const f = (o) => Object.fromEntries(Object.entries(o).filter(([p]) => gMatch(filt, p))); a = f(a); b = f(b); }
      O(has("--stat") ? (gChanges(a, b).any ? gStatLines(gStat(a, b)) : "") : gUnified(a, b, has("--name-only")));
      return 0;
    }
    case "branch": {
      const del = has("-d", "--delete"), force = has("-D"), mv = has("-m", "-M"), listAll = has("-a", "--all"), verbose = has("-v", "-vv");
      if (has("--show-current")) return O(db.detached ? "" : db.head + "\n"), 0;
      const names = pos([]);
      if (del || force) {
        if (!names.length) return n.err("fatal: branch name required\n"), 128;
        for (const b of names) {
          if (!(b in db.branches)) return n.err(`error: branch '${b}' not found\n`), 1;
          if (b === db.head && !db.detached) return n.err(`error: Cannot delete branch '${b}' checked out at '${root}'\n`), 1;
          if (!force && head && !gAnc(db, head).has(db.branches[b])) return n.err(`error: The branch '${b}' is not fully merged.\nhint: If you are sure you want to delete it, run 'git branch -D ${b}'\n`), 1;
          O(`Deleted branch ${b} (was ${gS(db.branches[b])}).\n`); delete db.branches[b];
        }
        return done(0);
      }
      if (mv) {
        const [o, nn] = names.length >= 2 ? names : [db.head, names[0]];
        if (!nn) return n.err("fatal: branch name required\n"), 128;
        if (nn in db.branches && !has("-M")) return n.err(`fatal: a branch named '${nn}' already exists\n`), 128;
        if (o in db.branches) { db.branches[nn] = db.branches[o]; delete db.branches[o]; } else if (o !== db.head) return n.err(`error: refname refs/heads/${o} not found\n`), 1;
        if (db.head === o) db.head = nn;
        return done(0);
      }
      if (!names.length) {
        let s = ""; if (db.detached) s += `* (HEAD detached at ${gS(db.detached)})\n`;
        for (const b of Object.keys(db.branches).sort()) s += `${b === db.head && !db.detached ? "* " : "  "}${b}${verbose ? " " + gS(db.branches[b]) + " " + db.commits[db.branches[b]].msg.split("\n")[0] : ""}\n`;
        if (listAll) for (const r of Object.keys(db.remoteRefs).sort()) s += `  remotes/${r}\n`;
        O(s); return 0;
      }
      const [nb, start] = names;
      if (!/^[\w][\w./-]*$/.test(nb) || nb.includes("..")) return n.err(`fatal: '${nb}' is not a valid branch name\n`), 128;
      if (nb in db.branches) return n.err(`fatal: a branch named '${nb}' already exists\n`), 128;
      const at = start ? gResolve(db, start) : head;
      if (!at) return n.err(`fatal: not a valid object name: '${start || db.head}'\n`), 128;
      db.branches[nb] = at;
      return done(0);
    }
    case "checkout": case "switch": {
      const isSwitch = cmd === "switch", create = val(isSwitch ? "-c" : "-b", isSwitch ? "--create" : null) || val(isSwitch ? "-C" : "-B", null);
      const ddash = args.indexOf("--"), names = pos(["-b", "-B", "-c", "-C", "--create"]);
      if (!isSwitch && (ddash >= 0 || (names.length && !create && !(names[0] in db.branches) && !gResolve(db, names[0])))) {
        // git checkout [--] <file>...: discard changes from the index
        const specs = ddash >= 0 ? args.slice(ddash + 1) : names;
        for (const sp of specs) { const r = rel(sp), hit = Object.keys(db.index).filter((p) => r !== null && gMatch(r, p)); if (!hit.length) return n.err(`error: pathspec '${sp}' did not match any file(s) known to git\n`), 1; for (const p of hit) gWrite(fs, root, p, db.index[p]); }
        return 0;
      }
      if (create) {
        if (create in db.branches && !val(isSwitch ? "-C" : "-B", null)) return n.err(`fatal: a branch named '${create}' already exists\n`), 128;
        const at = names[0] ? gResolve(db, names[0]) : head;
        if (names[0] && !at) return n.err(`fatal: '${names[0]}' is not a commit and a branch '${create}' cannot be created from it\n`), 128;
        if (at && at !== head && !gSwitchTree(n, fs, root, db, gTree(db, at), "checkout")) return 1;
        if (at) db.branches[create] = at; else delete db.branches[create];
        db.head = create; db.detached = null;
        n.err(`Switched to a new branch '${create}'\n`);
        return done(0);
      }
      const target = names[0]; if (!target) return n.err(isSwitch ? "fatal: missing branch or commit argument\n" : "fatal: you must specify a branch to checkout\n"), 128;
      if (target in db.branches) {
        if (target === db.head && !db.detached) return n.err(`Already on '${target}'\n`), 0;
        if (!gSwitchTree(n, fs, root, db, gTree(db, db.branches[target]), "checkout")) return 1;
        db.head = target; db.detached = null; n.err(`Switched to branch '${target}'\n`); return done(0);
      }
      const h = gResolve(db, target);
      if (!h) return n.err(isSwitch ? `fatal: invalid reference: ${target}\n` : `error: pathspec '${target}' did not match any file(s) known to git\n`), isSwitch ? 128 : 1;
      if (isSwitch && !has("--detach", "-d")) return n.err(`fatal: a branch is expected, got commit '${target}'\nhint: If you want to detach HEAD at the commit, try again with the --detach option.\n`), 128;
      if (!gSwitchTree(n, fs, root, db, gTree(db, h), "checkout")) return 1;
      db.detached = h;
      n.err(`Note: switching to '${target}'.\n\nYou are in 'detached HEAD' state. You can look around, make experimental\nchanges and commit them. Switch back with: git switch ${db.head}\n\nHEAD is now at ${gS(h)} ${db.commits[h].msg.split("\n")[0]}\n`);
      return done(0);
    }
    case "merge": {
      if (has("--abort")) {
        if (!db.merging) return n.err("fatal: There is no merge to abort (MERGE_HEAD missing).\n"), 128;
        const work = gWork(fs, root);
        for (const p of new Set([...Object.keys(work), ...Object.keys(db.index), ...Object.keys(headTree)])) { if (p in headTree) { gWrite(fs, root, p, headTree[p]); db.index[p] = headTree[p]; } else if (p in db.index) { gRemove(fs, root, p); delete db.index[p]; } }
        db.merging = null; return done(0);
      }
      if (db.merging) return n.err("error: Merging is not possible because you have unmerged files.\nfatal: Exiting because of an unresolved conflict.\n"), 128;
      const name = pos(["-m"])[0]; if (!name) return n.err("fatal: No remote for the current branch.\n"), 128;
      const theirs = gResolve(db, name); if (!theirs) return n.err(`merge: ${name} - not something we can merge\n`), 1;
      if (!head) return n.err("fatal: your current branch has no commits yet — commit something first\n"), 128;
      if (gAnc(db, head).has(theirs)) return O("Already up to date.\n"), 0;
      const label = db.branches[name] ? name : gS(theirs);
      if (gAnc(db, theirs).has(head) && !has("--no-ff")) {
        const st = gStat(headTree, gTree(db, theirs));
        if (!gSwitchTree(n, fs, root, db, gTree(db, theirs), "merge")) return 1;
        if (db.detached) db.detached = theirs; else db.branches[db.head] = theirs;
        O(`Updating ${gS(head)}..${gS(theirs)}\nFast-forward\n` + gStatLines(st));
        return done(0);
      }
      const bse = gBase(db, head, theirs), B = gTree(db, bse), OT = headTree, T = gTree(db, theirs), out = {}, conflicts = [], notes = [];
      for (const p of [...new Set([...Object.keys(B), ...Object.keys(OT), ...Object.keys(T)])].sort()) {
        const b = B[p], o = OT[p], t = T[p];
        if (o === t) { if (o !== undefined) out[p] = o; continue; }
        if (o === b) { if (t !== undefined) out[p] = t; continue; }
        if (t === b) { if (o !== undefined) out[p] = o; continue; }
        if (o === undefined || t === undefined) { out[p] = o !== undefined ? o : t; conflicts.push(p); notes.push(`CONFLICT (modify/delete): ${p} deleted in ${o === undefined ? "HEAD" : label} and modified in ${o === undefined ? label : "HEAD"}.`); continue; }
        notes.push(`Auto-merging ${p}`);
        const m = gMerge3(b || "", o, t, "HEAD", label);
        out[p] = m.text; if (m.conflict) { conflicts.push(p); notes.push(`CONFLICT (content): Merge conflict in ${p}`); }
      }
      const work = gWork(fs, root), dirty = gDirty(db, work), touched = Object.keys(gChanges(OT, out)).length ? [...gChanges(OT, out).add, ...gChanges(OT, out).mod, ...gChanges(OT, out).del] : [];
      const lost = touched.filter((p) => dirty.has(p));
      if (lost.length) return n.err(`error: Your local changes to the following files would be overwritten by merge:\n${lost.map((p) => "\t" + p).join("\n")}\nPlease commit your changes or stash them before you merge.\nAborting\n`), 1;
      const ch = gChanges(OT, out);
      for (const p of ch.del) { gRemove(fs, root, p); delete db.index[p]; }
      for (const p of [...ch.add, ...ch.mod]) { gWrite(fs, root, p, out[p]); if (!conflicts.includes(p)) db.index[p] = out[p]; }
      const msg = val("-m", "--message") || `Merge branch '${label}'${db.detached || db.head === "main" || db.head === "master" ? "" : " into " + db.head}`;
      if (conflicts.length) {
        db.merging = { theirs, conflicts, msg };
        O(notes.join("\n") + "\nAutomatic merge failed; fix conflicts and then commit the result.\n");
        return done(1);
      }
      const h = gNewCommit(fs, db, out, [head, theirs], msg);
      if (db.detached) db.detached = h; else db.branches[db.head] = h;
      O((notes.length ? notes.join("\n") + "\n" : "") + "Merge made by the 'ort' strategy.\n" + (ch.any ? gStatLines(gStat(OT, out)) : ""));
      return done(0);
    }
    case "restore": {
      const stagedOnly = has("--staged", "-S"), worktree = has("--worktree", "-W") || !stagedOnly, src = val("-s", "--source");
      const specs = pos(["-s", "--source"]); if (!specs.length) return n.err("fatal: you must specify path(s) to restore\n"), 128;
      const srcTree = src ? gTree(db, gResolve(db, src)) : null; if (src && !gResolve(db, src)) return n.err(`fatal: could not resolve ${src}\n`), 128;
      for (const sp of specs) {
        const r = rel(sp), pool = new Set([...Object.keys(db.index), ...Object.keys(headTree), ...Object.keys(srcTree || {})]), hit = [...pool].filter((p) => r !== null && gMatch(r, p));
        if (!hit.length) return n.err(`error: pathspec '${sp}' did not match any file(s) known to git\n`), 1;
        for (const p of hit) {
          if (stagedOnly) { const from = srcTree || headTree; if (p in from) db.index[p] = from[p]; else delete db.index[p]; }
          if (worktree && !stagedOnly) { const from = srcTree || db.index; if (p in from) gWrite(fs, root, p, from[p]); else gRemove(fs, root, p); }
          else if (worktree && stagedOnly && has("--worktree", "-W")) { const from = srcTree || headTree; if (p in from) gWrite(fs, root, p, from[p]); else gRemove(fs, root, p); }
        }
      }
      return done(0);
    }
    case "reset": {
      const mode = has("--hard") ? "hard" : has("--soft") ? "soft" : "mixed", list = pos([]);
      const asRef = list.length && gResolve(db, list[0]);
      if (list.length && !asRef && mode === "mixed") {   // git reset <file>: unstage
        for (const sp of list) { const r = rel(sp); for (const p of Object.keys({ ...db.index, ...headTree }).filter((x) => r !== null && gMatch(r, x))) { if (p in headTree) db.index[p] = headTree[p]; else delete db.index[p]; } }
        return done(0);
      }
      if (list.length && !asRef) return n.err(`fatal: ambiguous argument '${list[0]}': unknown revision or path not in the working tree.\n`), 128;
      const to = asRef || head; if (!to) return done(0);
      const tree = gTree(db, to), work = gWork(fs, root);
      if (mode === "hard") {
        for (const p of new Set([...Object.keys(db.index), ...Object.keys(headTree)])) if (!(p in tree)) gRemove(fs, root, p);
        for (const p of Object.keys(tree)) if (work[p] !== tree[p]) gWrite(fs, root, p, tree[p]);
      }
      if (mode !== "soft") db.index = { ...tree };
      if (db.detached) db.detached = to; else db.branches[db.head] = to;
      db.merging = null;
      if (mode === "hard") O(`HEAD is now at ${gS(to)} ${db.commits[to].msg.split("\n")[0]}\n`);
      else if (mode === "mixed") { const w2 = gWork(fs, root), ch = gChanges(db.index, Object.fromEntries(Object.keys(db.index).filter((p) => p in w2).map((p) => [p, w2[p]]))), dl = Object.keys(db.index).filter((p) => !(p in w2)); const rows = [...ch.mod.map((p) => "M\t" + p), ...dl.map((p) => "D\t" + p)].sort((a, b) => a.slice(2).localeCompare(b.slice(2))); if (rows.length) O("Unstaged changes after reset:\n" + rows.join("\n") + "\n"); }
      return done(0);
    }
    case "tag": {
      const del = has("-d", "--delete"), names = pos(["-m", "-a"]), msg = val("-m", "--message");
      const ann = val("-a", null);
      const list = names.length ? names : ann ? [ann] : [];
      if (del) { for (const t of list) { if (!db.tags[t]) return n.err(`error: tag '${t}' not found.\n`), 1; O(`Deleted tag '${t}' (was ${gS(db.tags[t].c)})\n`); delete db.tags[t]; } return done(0); }
      if (!list.length) return O(Object.keys(db.tags).sort().map((t) => t + "\n").join("")), 0;
      const t = list[0], at = list[1] ? gResolve(db, list[1]) : head;
      if (!at) return n.err(`fatal: Failed to resolve '${list[1] || "HEAD"}' as a valid ref.\n`), 128;
      if (db.tags[t]) return n.err(`fatal: tag '${t}' already exists\n`), 128;
      db.tags[t] = { c: at, msg: msg || null };
      return done(0);
    }
    case "stash": {
      const sub = args[0] && !args[0].startsWith("-") ? args[0] : "push";
      if (sub === "list") return O(db.stash.map((s, i) => `stash@{${i}}: ${s.label}\n`).join("")), 0;
      if (sub === "push" || sub === "save") {
        const work = gWork(fs, root), dirty = gDirty(db, work);
        if (!dirty.size) return O("No local changes to save\n"), 0;
        if (!head) return n.err("You do not have the initial commit yet\n"), 1;
        const m = val("-m", "--message");
        const label = m ? `On ${db.head}: ${m}` : `WIP on ${db.detached ? "(no branch)" : db.head}: ${gS(head)} ${db.commits[head].msg.split("\n")[0]}`;
        const wk = {}; for (const p of dirty) wk[p] = p in work ? work[p] : null;
        db.stash.unshift({ label, index: { ...db.index }, work: wk });
        for (const p of dirty) { if (p in headTree) gWrite(fs, root, p, headTree[p]); else gRemove(fs, root, p); }
        db.index = { ...headTree };
        O(`Saved working directory and index state ${label}\n`);
        return done(0);
      }
      if (sub === "pop" || sub === "apply" || sub === "drop") {
        if (!db.stash.length) return n.err("No stash entries found.\n"), 1;
        const s = db.stash[0];
        if (sub !== "drop") { for (const [p, v] of Object.entries(s.work)) { if (v === null) gRemove(fs, root, p); else gWrite(fs, root, p, v); } for (const [p, v] of Object.entries(s.index)) db.index[p] = v; for (const p of Object.keys(db.index)) if (!(p in s.index) && !(p in s.work)) { /* keep */ } }
        if (sub !== "apply") { db.stash.shift(); O(`Dropped refs/stash@{0}\n`); }
        return done(0);
      }
      if (sub === "clear") { db.stash = []; return done(0); }
      return n.err(`error: unknown subcommand: ${sub}\n`), 129;
    }
    case "remote": {
      const sub = args[0];
      if (!sub || sub === "-v") return O(Object.entries(db.remotes).map(([k, u]) => sub === "-v" ? `${k}\t${u} (fetch)\n${k}\t${u} (push)\n` : k + "\n").join("")), 0;
      if (sub === "add") { const [nm, url] = args.slice(1); if (!nm || !url) return n.err("usage: git remote add <name> <url>\n"), 129; if (db.remotes[nm]) return n.err(`error: remote ${nm} already exists.\n`), 3; db.remotes[nm] = url; return done(0); }
      if (sub === "remove" || sub === "rm") { const nm = args[1]; if (!db.remotes[nm]) return n.err(`error: No such remote: '${nm}'\n`), 2; delete db.remotes[nm]; for (const r of Object.keys(db.remoteRefs)) if (r.startsWith(nm + "/")) delete db.remoteRefs[r]; return done(0); }
      if (sub === "set-url") { const [nm, url] = args.slice(1); if (!db.remotes[nm]) return n.err(`error: No such remote '${nm}'\n`), 2; db.remotes[nm] = url; return done(0); }
      return n.err(`error: unknown subcommand: ${sub}\n`), 129;
    }
    case "push": {
      const p = pos([]), remote = p[0] || Object.keys(db.remotes)[0], br = (p[1] || (db.detached ? "" : db.head)).replace(/^HEAD$/, db.head);
      if (!remote) return n.err("fatal: No configured push destination.\nEither specify the URL from the command-line or configure a remote repository using\n\n    git remote add <name> <url>\n"), 128;
      if (!db.remotes[remote]) return n.err(`fatal: '${remote}' does not appear to be a git repository\n`), 128;
      const h = db.branches[br]; if (!h) return n.err(`error: src refspec ${br} does not match any\n`), 1;
      const key = remote + "/" + br, old = db.remoteRefs[key];
      if (old && old !== h && !gAnc(db, h).has(old) && !has("-f", "--force")) return n.err(` ! [rejected]        ${br} -> ${br} (non-fast-forward)\nerror: failed to push some refs to '${db.remotes[remote]}'\n`), 1;
      db.remoteRefs[key] = h;
      n.err(`To ${db.remotes[remote]}\n${old === h ? "Everything up-to-date" : old ? `   ${gS(old)}..${gS(h)}  ${br} -> ${br}` : ` * [new branch]      ${br} -> ${br}`}\n` + (has("-u", "--set-upstream") ? `branch '${br}' set up to track '${key}'.\n` : "") + "(simulated push — nothing leaves the practice lab)\n");
      return done(0);
    }
    case "pull": case "fetch": {
      if (!Object.keys(db.remotes).length) return n.err("fatal: No remote repository specified.\n"), 128;
      O(cmd === "pull" ? "Already up to date.\n" : ""); return 0;
    }
    default:
      n.err(`git: '${cmd}' is not a git command in this practice lab. See 'git --help'.\n`);
      return 1;
  }
};
}