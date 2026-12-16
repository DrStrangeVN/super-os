#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PROJECTS_ROOT = path.resolve(ROOT, "..");
const REGISTRY_PATH = path.join(ROOT, "registry.json");
const MACROS_PATH = path.join(ROOT, "skills/super-os/companions/macros.json");
const PLIST_LABEL = "com.drstrange.super-os-sync";

function getRealHome() {
  if (process.env.REAL_HOME) return process.env.REAL_HOME;
  try { return os.userInfo().homedir; } catch { return os.homedir(); }
}

function normalize(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9:\s/.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripSuperPrefix(qNorm) {
  return qNorm.replace(/^\/?super(?:-os)?\s+/, "").trim();
}

function loadRegistry() {
  return JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
}

function loadMacros() {
  if (!fs.existsSync(MACROS_PATH)) return { schemaVersion: 1, macros: [] };
  return JSON.parse(fs.readFileSync(MACROS_PATH, "utf8"));
}

function gitInfo(repoPath) {
  if (!fs.existsSync(path.join(repoPath, ".git"))) return { exists: fs.existsSync(repoPath), branch: "-", sha: "-", dirty: -1, origin: false };
  const runGit = (args) => {
    try { return execFileSync("git", ["-C", repoPath, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim(); }
    catch { return ""; }
  };
  const branch = runGit(["rev-parse", "--abbrev-ref", "HEAD"]) || "-";
  const sha = (runGit(["rev-parse", "--short", "HEAD"]) || "-").slice(0, 7);
  const statusLines = runGit(["status", "--porcelain"]);
  const dirty = statusLines ? statusLines.split(/\r?\n/).filter(Boolean).length : 0;
  const origin = Boolean(runGit(["remote", "get-url", "origin"]));
  return { exists: true, branch, sha, dirty, origin };
}

function countEngines(repoPath) {
  const lock = path.join(repoPath, "sources.lock.json");
  if (!fs.existsSync(lock)) return "-";
  try {
    const j = JSON.parse(fs.readFileSync(lock, "utf8"));
    return j.engines ? Object.keys(j.engines).length : "-";
  } catch { return "?"; }
}

function checkSkillLinks(realHome, hub) {
  const agentsLink = path.join(realHome, ".agents/skills", hub.skillName, "SKILL.md");
  const geminiLink = path.join(realHome, ".gemini/config/skills", hub.skillName, "SKILL.md");
  return fs.existsSync(agentsLink) && fs.existsSync(geminiLink);
}

export function cmdStatus(opts = {}) {
  const reg = loadRegistry();
  const realHome = getRealHome();
  const rows = reg.hubs.map((hub) => {
    const repoPath = path.join(PROJECTS_ROOT, hub.repoDir);
    const git = gitInfo(repoPath);
    const engines = countEngines(repoPath);
    const linked = checkSkillLinks(realHome, hub);
    return { id: hub.id, category: hub.category, exists: git.exists, branch: git.branch, sha: git.sha, dirty: git.dirty, origin: git.origin, engines, linked, recommendBin: hub.recommendBin };
  });
  if (opts.json) {
    console.log(JSON.stringify({ projectsRoot: PROJECTS_ROOT, hubs: rows }, null, 2));
    return rows;
  }
  console.log(`=== super-os ${rows.length}-Hub Fleet Status (${PROJECTS_ROOT}) ===`);
  console.log("HUB            CATEGORY               GIT    SHA      DIRTY  ENGINES  LINK");
  for (const r of rows) {
    const gitStr = r.exists ? (r.origin ? "ok" : "local") : "MISS";
    const dirtyStr = r.dirty === 0 ? "clean" : r.dirty > 0 ? `${r.dirty}chg` : "-";
    console.log(
      `${r.id.padEnd(14)} ${r.category.padEnd(22)} ${gitStr.padEnd(6)} ${String(r.sha).padEnd(8)} ${dirtyStr.padEnd(6)} ${String(r.engines).padEnd(8)} ${r.linked ? "OK" : "MISS"}`
    );
  }
  return rows;
}

export function detectMacro(query) {
  const { macros } = loadMacros();
  if (!macros.length) return null;
  const qNorm = stripSuperPrefix(normalize(query));
  if (!qNorm) return null;

  const hasActionOverride = /\b(nang cap|cai thien app|len doi|bo sung tinh nang|sua loi|khac phuc loi|dong goi|xuat dmg|deploy production|len app store|len google play|len play store|len store|store check|store-check|preflight|app store|google play)\b/.test(qNorm);

  let best = null;
  for (const m of macros) {
    let score = 0;
    let matchType = "prose";
    const matchedPatterns = [];

    for (const trig of m.exactTriggers || []) {
      const tN = normalize(trig);
      if (!tN) continue;
      if (qNorm === tN || qNorm.startsWith(`${tN} `)) {
        if (m.id === "audit" && hasActionOverride) continue;
        score += 20;
        matchType = "exact";
        matchedPatterns.push(`exact:${trig}`);
        break;
      }
    }

    for (const pat of m.prosePatterns || []) {
      const pN = normalize(pat);
      if (!pN) continue;
      const esc = pN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`(?:^|\\s)${esc}(?:$|\\s)`).test(qNorm)) {
        score += pN.includes(" ") ? 8 : 5;
        matchedPatterns.push(pat);
      } else if (pN.length >= 6 && qNorm.includes(pN)) {
        score += 3;
        matchedPatterns.push(pat);
      }
    }

    if (score >= 5 && (!best || score > best.score)) {
      best = { ...m, score, matchType, matchedPatterns };
    }
  }
  return best;
}

function resolveHubRecommendation(hub, query, realHome) {
  const skillPrefix = `~/.agents/skills/${hub.skillName}`;
  const item = {
    hubId: hub.id,
    skillFile: `${skillPrefix}/SKILL.md`,
    recommendCmd: hub.recommendBin ? `${hub.recommendBin} --query "${query.replace(/"/g, "'")}"` : null,
    archetype: null,
    playbookOrPreset: null,
    readFirst: [`${skillPrefix}/SKILL.md`],
    engineRefs: [],
  };
  if (!hub.recommendBin) return item;
  try {
    const raw = execFileSync(hub.recommendBin, ["--query", query, "--json"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, HOME: realHome, PATH: `${realHome}/.local/bin:${process.env.PATH}` },
    });
    const parsed = JSON.parse(raw);
    if (parsed.archetype) {
      item.archetype = { id: parsed.archetype.id, title: parsed.archetype.title };
    }
    const pb = parsed.primaryPlaybook || parsed.primaryPreset;
    if (pb) {
      item.playbookOrPreset = { id: pb.id, name: pb.name, file: pb.file ? `${skillPrefix}/${pb.file}` : null };
    }
    if (Array.isArray(parsed.readFirst)) {
      item.readFirst = [...new Set([`${skillPrefix}/SKILL.md`, ...parsed.readFirst.map((f) => `${skillPrefix}/${f}`)])];
    }
    if (Array.isArray(parsed.engineRefs)) {
      item.engineRefs = parsed.engineRefs.slice(0, 3).map((f) => `${skillPrefix}/${f}`);
    }
  } catch { /* fallback cleanly when sub-bin unavailable in CI */ }
  return item;
}

export function routeTask(query, opts = {}) {
  const reg = loadRegistry();
  const realHome = getRealHome();
  const qNorm = stripSuperPrefix(normalize(query));
  const macro = detectMacro(query);

  const scored = reg.hubs.map((hub) => {
    let score = 0;
    const matched = [];
    for (const kw of hub.keywords || []) {
      const kwN = normalize(kw);
      const esc = kwN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (new RegExp(`(?:^|\\s)${esc}(?:$|\\s)`).test(qNorm)) {
        score += kwN.includes(" ") ? 7 : 4;
        matched.push(kw);
      } else if (kwN.length >= 5 && qNorm.includes(kwN)) {
        score += 2;
        matched.push(kw);
      }
    }
    if (macro && macro.primaryHub === hub.id) {
      score += macro.matchType === "exact" ? 12 : 5;
      matched.push(`macro:${macro.id}`);
    }
    return { hub, score, matched };
  }).sort((a, b) => b.score - a.score);

  const primary = scored[0].score > 0 ? scored[0] : { hub: reg.hubs.find((h) => h.id === "super-ceo"), score: 0, matched: [] };
  const organicSecondary = scored.slice(1, 7).filter((x) => x.score >= 4).map((x) => x.hub.id);
  const macroChain = macro ? (macro.chainHubs || []) : [];
  const maxChain = Math.max(6, macroChain.length);
  const chainHubs = [...new Set([...macroChain, ...organicSecondary, ...(primary.hub.chainWith || [])])]
    .filter((id) => id !== primary.hub.id)
    .slice(0, maxChain);

  const secondaryHubs = chainHubs
    .map((id) => reg.hubs.find((h) => h.id === id))
    .filter(Boolean)
    .map((h) => ({ id: h.id, category: h.category, role: h.role, skillFile: `~/.agents/skills/${h.skillName}/SKILL.md` }));

  const resolvedSkills = [];
  if (opts.run !== false) {
    resolvedSkills.push(resolveHubRecommendation(primary.hub, query, realHome));
    for (const secId of chainHubs) {
      const secHub = reg.hubs.find((h) => h.id === secId);
      if (secHub) resolvedSkills.push(resolveHubRecommendation(secHub, query, realHome));
    }
  }

  const executionSteps = macro
    ? macro.steps
    : [
        `1. Read ${primary.hub.id} entry skill (~/.agents/skills/${primary.hub.skillName}/SKILL.md)${resolvedSkills[0]?.playbookOrPreset?.file ? ` and playbook ${resolvedSkills[0].playbookOrPreset.file}` : ""}.`,
        chainHubs.length
          ? `2. Chain secondary hub(s): ${chainHubs.map((c) => `/${c}`).join(", ")} for supporting design/audit/verification.`
          : `2. Execute task using the primary engine files only (progressive disclosure).`,
        `3. Verify output/build/runtime before reporting completion.`,
      ];

  return {
    query,
    detectedMacro: macro ? { id: macro.id, title: macro.title, matchType: macro.matchType, matchedPatterns: macro.matchedPatterns } : null,
    primaryHub: {
      id: primary.hub.id,
      category: primary.hub.category,
      role: primary.hub.role,
      skillFile: `~/.agents/skills/${primary.hub.skillName}/SKILL.md`,
      repoSkillFile: `~/Projects/${primary.hub.repoDir}/skills/${primary.hub.skillName}/SKILL.md`,
      recommendCmd: primary.hub.recommendBin ? `${primary.hub.recommendBin} --query "${query.replace(/"/g, "'")}"` : null,
      matched: primary.matched,
      score: primary.score,
    },
    chainHubs,
    secondaryHubs,
    resolvedSkills,
    executionSteps,
  };
}

function cmdDoctor(onlyHub) {
  const reg = loadRegistry();
  const targets = onlyHub ? reg.hubs.filter((h) => h.id === onlyHub) : reg.hubs;
  if (targets.length === 0) { console.error(`Unknown hub: ${onlyHub}`); process.exit(1); }
  let failures = 0;
  console.log(`=== super-os Fleet Doctor (${targets.length} hubs) ===`);
  for (const hub of targets) {
    const script = path.join(PROJECTS_ROOT, hub.repoDir, hub.doctorScript);
    if (!fs.existsSync(script)) {
      console.log(`[MISSING] ${hub.id.padEnd(14)} missing ${hub.doctorScript}`);
      failures += 1;
      continue;
    }
    try {
      const realHome = getRealHome();
      execFileSync("bash", [script], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, HOME: realHome, PATH: `${realHome}/.local/bin:${process.env.PATH}` } });
      console.log(`[PASS]    ${hub.id.padEnd(14)} ${hub.category}`);
    } catch (err) {
      console.log(`[FAIL]    ${hub.id.padEnd(14)} exit=${err.status}`);
      failures += 1;
    }
  }
  if (failures > 0) process.exit(1);
  console.log(`\nAll ${targets.length} hubs passed doctor checks cleanly.`);
}

function cmdUpdate(syncFlag, onlyHub) {
  const reg = loadRegistry();
  const targets = onlyHub ? reg.hubs.filter((h) => h.id === onlyHub) : reg.hubs;
  const realHome = getRealHome();
  const env = { ...process.env, HOME: realHome, PATH: `${realHome}/.local/bin:${process.env.PATH}` };
  let failures = 0;
  for (const hub of targets) {
    console.log(`--- Updating ${hub.id} ---`);
    try {
      if (hub.id === "super-os") {
        // Pull super-os directly without re-invoking scripts/update.sh (avoids recursion)
        const git = gitInfo(ROOT);
        if (git.exists && git.dirty === 0 && git.origin) {
          execFileSync("git", ["-C", ROOT, "pull", "--ff-only"], { stdio: "inherit", env });
        } else if (git.exists && git.dirty > 0) {
          console.log(`WARN: ${ROOT} has local changes; skipping git pull`);
        }
        execFileSync("bash", [path.join(ROOT, hub.doctorScript)], { stdio: "inherit", env });
        continue;
      }
      const script = path.join(PROJECTS_ROOT, hub.repoDir, hub.updateScript);
      if (!fs.existsSync(script)) continue;
      let args = [script];
      if (syncFlag) {
        args = hub.id === "super-crawl" ? [script, "--sync-upstreams"] : [script, "--sync"];
      }
      execFileSync("bash", args, { stdio: "inherit", env });
    } catch { failures += 1; }
  }
  if (failures > 0) process.exit(1);
}

export function buildLaunchdPlist({ hour = 8, minute = 30, sync = true, realHome = getRealHome() } = {}) {
  const h = Number(hour);
  const m = Number(minute);
  if (!Number.isInteger(h) || h < 0 || h > 23) throw new Error(`Invalid hour: ${hour} (0..23)`);
  if (!Number.isInteger(m) || m < 0 || m > 59) throw new Error(`Invalid minute: ${minute} (0..59)`);
  const daemonPath = path.join(ROOT, "scripts/auto-sync-daemon.sh");
  const modeFlag = sync ? "--sync" : "--pull-only";
  const stdoutLog = path.join(realHome, "Library/Logs/super-os-sync.stdout.log");
  const stderrLog = path.join(realHome, "Library/Logs/super-os-sync.stderr.log");
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>${PLIST_LABEL}</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>${daemonPath}</string>
    <string>${modeFlag}</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key>
    <integer>${h}</integer>
    <key>Minute</key>
    <integer>${m}</integer>
  </dict>
  <key>RunAtLoad</key>
  <false/>
  <key>WorkingDirectory</key>
  <string>${ROOT}</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>HOME</key>
    <string>${realHome}</string>
    <key>PATH</key>
    <string>${realHome}/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:${realHome}/.local/bin:/usr/bin:/bin:/usr/sbin:/sbin</string>
  </dict>
  <key>StandardOutPath</key>
  <string>${stdoutLog}</string>
  <key>StandardErrorPath</key>
  <string>${stderrLog}</string>
</dict>
</plist>
`;
}

function getPlistPath(realHome = getRealHome()) {
  return path.join(realHome, "Library/LaunchAgents", `${PLIST_LABEL}.plist`);
}

function getUid() {
  return typeof process.getuid === "function" ? process.getuid() : Number(execFileSync("id", ["-u"], { encoding: "utf8" }).trim());
}

function parseNumFlag(args, name, fallback) {
  const idx = args.indexOf(name);
  if (idx < 0 || args[idx + 1] === undefined) return fallback;
  const val = Number(args[idx + 1]);
  return Number.isInteger(val) ? val : fallback;
}

function cmdSchedule(subCmd, args) {
  const realHome = getRealHome();
  const plistPath = getPlistPath(realHome);
  const statePath = path.join(realHome, ".config/super-os/last-sync.json");
  const uid = getUid();
  const domain = `gui/${uid}`;

  if (subCmd === "install") {
    if (process.platform !== "darwin") {
      console.error("super schedule install only supports macOS launchd (Darwin).");
      process.exit(1);
    }
    const hour = parseNumFlag(args, "--hour", 8);
    const minute = parseNumFlag(args, "--minute", 30);
    const sync = !args.includes("--pull-only");
    const xml = buildLaunchdPlist({ hour, minute, sync, realHome });

    fs.mkdirSync(path.dirname(plistPath), { recursive: true });
    fs.mkdirSync(path.join(realHome, "Library/Logs"), { recursive: true });
    fs.writeFileSync(plistPath, xml, "utf8");
    execFileSync("plutil", ["-lint", plistPath], { stdio: "inherit" });

    try { execFileSync("launchctl", ["bootout", domain, plistPath], { stdio: "ignore" }); } catch { /* not loaded */ }
    try {
      execFileSync("launchctl", ["bootstrap", domain, plistPath], { stdio: "pipe" });
      execFileSync("launchctl", ["enable", `${domain}/${PLIST_LABEL}`], { stdio: "ignore" });
      console.log(`[OK] Installed & loaded LaunchAgent: ${plistPath}`);
      console.log(`     Schedule: daily at ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} (${sync ? "--sync" : "--pull-only"})`);
    } catch (err) {
      const msg = err.stderr ? String(err.stderr).trim() : err.message;
      console.error(`[ERR] Wrote valid plist to ${plistPath}, but launchctl bootstrap failed (${msg}).`);
      console.error(`      Load manually in GUI session: launchctl bootstrap ${domain} "${plistPath}"`);
      process.exit(1);
    }
    return;
  }

  if (subCmd === "status" || !subCmd) {
    const exists = fs.existsSync(plistPath);
    let loadedLine = "not-loaded";
    if (process.platform === "darwin") {
      try {
        const list = execFileSync("launchctl", ["list"], { encoding: "utf8" });
        const match = list.split(/\r?\n/).find((l) => l.includes(PLIST_LABEL));
        if (match) loadedLine = match.trim();
      } catch { /* ignore */ }
    }
    let lastSync = null;
    if (fs.existsSync(statePath)) {
      try { lastSync = JSON.parse(fs.readFileSync(statePath, "utf8")); } catch { /* ignore */ }
    }
    console.log(`=== super-os LaunchAgent Status ===`);
    console.log(`Label:     ${PLIST_LABEL}`);
    console.log(`Plist:     ${exists ? plistPath : "NOT INSTALLED"}`);
    console.log(`Launchctl: ${loadedLine}`);
    if (lastSync) {
      console.log(`Last Run:  ${lastSync.lastRunAt} (mode=${lastSync.mode}, exit=${lastSync.exitCode}, ${lastSync.durationMs}ms)`);
      console.log(`Log:       ${lastSync.logFile}`);
    } else {
      console.log(`Last Run:  never (run 'super schedule run' to test immediately)`);
    }
    return;
  }

  if (subCmd === "run") {
    const syncFlag = args.includes("--pull-only") ? "--pull-only" : "--sync";
    const daemonPath = path.join(ROOT, "scripts/auto-sync-daemon.sh");
    execFileSync("bash", [daemonPath, syncFlag], { stdio: "inherit", env: { ...process.env, HOME: realHome } });
    return;
  }

  if (subCmd === "uninstall") {
    if (process.platform === "darwin") {
      try { execFileSync("launchctl", ["bootout", domain, plistPath], { stdio: "ignore" }); } catch { /* ignore */ }
    }
    if (fs.existsSync(plistPath)) fs.unlinkSync(plistPath);
    console.log(`[OK] Uninstalled LaunchAgent: ${PLIST_LABEL}`);
    return;
  }

  console.error(`Unknown schedule action '${subCmd}'. Use: install | status | run | uninstall`);
  process.exit(1);
}

async function cmdAuditAll(args) {
  const auditPath = path.join(PROJECTS_ROOT, "super-sec/scripts/audit.mjs");
  if (!fs.existsSync(auditPath)) {
    console.error(`Missing super-sec audit script at ${auditPath}`);
    process.exit(1);
  }
  const { scanDirectory } = await import(pathToFileURL(auditPath).href);
  const reg = loadRegistry();
  let totalCritical = 0;
  let totalHigh = 0;
  let totalMed = 0;
  console.log(`=== super-os ${reg.hubs.length}-Hub Security Audit (skipping vendored engines/) ===`);
  console.log("HUB            FILES   CRIT  HIGH  MED   STATUS");
  const allFindings = [];
  for (const hub of reg.hubs) {
    const repoPath = path.join(PROJECTS_ROOT, hub.repoDir);
    if (!fs.existsSync(repoPath)) {
      console.log(`${hub.id.padEnd(14)} -       -     -     -     MISSING`);
      continue;
    }
    const res = scanDirectory(repoPath, { skipDirs: ["engines"] });
    totalCritical += res.summary.CRITICAL;
    totalHigh += res.summary.HIGH;
    totalMed += res.summary.MEDIUM;
    const status = res.summary.CRITICAL + res.summary.HIGH > 0 ? "FAIL" : "CLEAN";
    console.log(
      `${hub.id.padEnd(14)} ${String(res.scannedFiles).padEnd(7)} ${String(res.summary.CRITICAL).padEnd(5)} ${String(res.summary.HIGH).padEnd(5)} ${String(res.summary.MEDIUM).padEnd(5)} ${status}`
    );
    for (const f of res.findings) allFindings.push({ hub: hub.id, ...f });
  }
  console.log(`\nTotal: CRITICAL=${totalCritical} HIGH=${totalHigh} MEDIUM=${totalMed}`);
  if (allFindings.length > 0) {
    for (const f of allFindings.slice(0, 20)) {
      console.log(`  [${f.severity}] ${f.hub}/${f.file}:${f.line} (${f.rule}) — ${f.detail}`);
    }
  }
  if (args.includes("--fail-on-high") && (totalCritical > 0 || totalHigh > 0)) process.exit(2);
}

function cmdCleanDupes(dryRun) {
  const realHome = getRealHome();
  const dirs = [
    path.join(realHome, ".agents/skills"),
    path.join(realHome, ".gemini/config/skills"),
    path.join(realHome, ".claude/skills"),
  ];
  const switchRoot = path.join(realHome, "Library/Application Support/SwitchAntigravity/profiles");
  if (fs.existsSync(switchRoot)) {
    for (const p of fs.readdirSync(switchRoot)) {
      const candidate = path.join(switchRoot, p, "agy-home/.gemini/config/skills");
      if (fs.existsSync(candidate)) dirs.push(candidate);
    }
  }
  let removed = 0;
  for (const dir of [...new Set(dirs)]) {
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      let lst;
      try { lst = fs.lstatSync(full); } catch { continue; }
      const isBrokenLink = lst.isSymbolicLink() && !fs.existsSync(full);
      const isBak = /\.bak-[0-9]+$/.test(entry) && entry.startsWith("super");
      if (isBrokenLink || isBak) {
        console.log(`${dryRun ? "[DRY-RUN]" : "[REMOVE]"} ${full} (${isBrokenLink ? "broken symlink" : "stale backup"})`);
        if (!dryRun) fs.rmSync(full, { recursive: true, force: true });
        removed += 1;
      }
    }
  }
  console.log(removed === 0 ? "Skill directories clean: 0 broken symlinks or stale backups found." : `${dryRun ? "Would remove" : "Removed"} ${removed} stale entries.`);
}

function cmdMacros() {
  const macrosPath = path.join(ROOT, "skills/super-os/companions/command-macros.md");
  if (!fs.existsSync(macrosPath)) {
    console.error(`Missing command macros at ${macrosPath}`);
    process.exit(1);
  }
  console.log(fs.readFileSync(macrosPath, "utf8").trim());
}

function printCheatsheet() {
  const reg = loadRegistry();
  const { macros } = loadMacros();
  console.log(`=== BỘ ${reg.hubs.length} SUPER-* HUBS (Chỉ cần nhớ lệnh \`super\` hoặc \`/super\`) ===`);
  for (const h of reg.hubs) {
    const cmd = h.recommendBin || (h.id === "super-crawl" ? "super-crawl" : h.id === "super-os" ? "super" : `/${h.id}`);
    console.log(`  /${h.id.padEnd(14)} | ${cmd.padEnd(24)} | ${h.role}`);
  }
  console.log("\nQuản trị 1 chạm:");
  console.log(`  super macros                        In ${macros.length} mẫu lệnh ngắn & cách gõ tiếng Việt tự nhiên`);
  console.log("  super route \"<câu tiếng Việt>\"      Phân tích câu tự nhiên -> chọn hub + chain + file SKILL.md");
  console.log(`  super status                        Xem tình trạng git, engine & symlink cả ${reg.hubs.length} bộ`);
  console.log(`  super doctor                        Kiểm tra sức khỏe toàn bộ ${reg.hubs.length} bộ cùng lúc`);
  console.log("  super update [--sync]               Cập nhật + đồng bộ upstream toàn bộ dàn");
  console.log("  super schedule install|status|run   Cài & quản lý LaunchAgent tự động sync hằng ngày");
  console.log(`  super audit-all                     Quét secret & SAST toàn bộ ${reg.hubs.length} super-* repos`);
  console.log("  super clean-dupes [--dry-run]       Dọn symlink hỏng / bản backup cũ trong agent dirs");
}

function runSelfTest(opts = {}) {
  const isCi = Boolean(opts.ci || process.env.CI === "true");
  const reg = loadRegistry();
  const { macros } = loadMacros();
  if (!Array.isArray(reg.hubs) || reg.hubs.length !== 14) {
    throw new Error(`Expected 14 hubs in registry.json, got ${reg.hubs?.length}`);
  }
  if (!Array.isArray(macros) || macros.length !== 19) {
    throw new Error(`Expected 19 macros in macros.json, got ${macros?.length}`);
  }
  const hubIds = new Set(reg.hubs.map((h) => h.id));
  for (const h of reg.hubs) {
    if (!h.recommendBin && h.id !== "super-os") {
      throw new Error(`Expected recommendBin configured for sub-hub ${h.id}`);
    }
  }
  for (const m of macros) {
    if (!hubIds.has(m.primaryHub)) throw new Error(`Macro ${m.id} references unknown primaryHub: ${m.primaryHub}`);
    for (const c of m.chainHubs || []) {
      if (!hubIds.has(c)) throw new Error(`Macro ${m.id} references unknown chainHub: ${c}`);
    }
  }

  const probes = [
    { q: "super status cheatsheet route", expect: "super-os" },
    { q: "xây chiến lược marketing TikTok Shop và OKR CFO LTV CAC", expect: "super-ceo" },
    { q: "soạn công văn Nghị định 30 hợp đồng lao động Excel P&L", expect: "super-office" },
    { q: "code app macOS SwiftUI và Next.js Supabase debug", expect: "super-dev" },
    { q: "viết app desktop macOS bằng Rust Tauri GPUI Liquid Glass và Axum WASM", expect: "super-rust" },
    { q: "chuyển app Electron và web của tôi sang Rust dùng rust-anything cho nhẹ RAM", expect: "super-rust" },
    { q: "dùng rust viết tool CLI và tối ưu hiệu năng PGO", expect: "super-rust" },
    { q: "tạo MCP server workflow n8n và Playwright tự động hóa", expect: "super-auto" },
    { q: "audit bảo mật SAST tìm rò rỉ secret key và RLS", expect: "super-sec" },
    { q: "thiết kế giao diện Liquid Glass Tahoe 26 tối giản", expect: "super-ui" },
    { q: "vẽ sơ đồ mermaid, app icon và ảnh sản phẩm", expect: "super-visual" },
    { q: "tạo video mới từ code bằng Remotion HyperFrames Veo", expect: "super-video" },
    { q: "edit video cắt khoảng lặng thêm phụ đề CapCut", expect: "super-edit" },
    { q: "cào comment tiktok x.com threads và OSINT không cần login", expect: "super-crawl" },
    { q: "deep research tìm ngách micro-saas kiểm định ý tưởng và báo cáo đề xuất", expect: "super-research" },
    { q: "reverse engineer dịch ngược APK Mach-O và Electron ASAR", expect: "super-rea" },
    // 10 natural Vietnamese prose probes
    { q: "app T-Mix trên thanh menu bar bị đen thui chỉnh lại giao diện cho rõ đẹp hơn", expect: "super-ui" },
    { q: "tối ưu lại app T-App chạy đang bị lag với kiểm tra xem có rò rỉ bộ nhớ không", expect: "super-dev" },
    { q: "cào hết comment trên tiktok đối thủ để phân tích thị trường", expect: "super-crawl" },
    { q: "soạn giúp tôi hợp đồng cộng tác viên chuẩn luật Việt Nam và file excel tính hoa hồng", expect: "super-office" },
    { q: "cắt bỏ đoạn im lặng trong video quay màn hình này rồi gắn vietsub xuất sang capcut", expect: "super-edit" },
    { q: "tạo một video giới thiệu sản phẩm mới từ đầu bằng code hiệu ứng đẹp", expect: "super-video" },
    { q: "viết bot telegram gắn n8n tự động báo cáo doanh thu mỗi sáng", expect: "super-auto" },
    { q: "kiểm tra xem repo này có lộ api key hay lỗ hổng bảo mật nào không", expect: "super-sec" },
    { q: "lên kế hoạch chiến dịch bán hàng tiktok shop và tính ltv cac quý tới", expect: "super-ceo" },
    { q: "mổ file binary app này xem nó gọi endpoint api ẩn nào", expect: "super-rea" },
    { q: "tìm ngách app macOS ít cạnh tranh kiểm định ý tưởng rồi viết báo cáo tổng hợp đề xuất", expect: "super-research" },
  ];

  const errs = [];
  if (!isCi) {
    for (const h of reg.hubs) {
      if (!fs.existsSync(path.join(PROJECTS_ROOT, h.repoDir))) errs.push(`Missing local repo dir: ${h.repoDir}`);
    }
  }
  for (const p of probes) {
    const out = routeTask(p.q, { run: false });
    if (out.primaryHub.id !== p.expect) errs.push(`Route probe "${p.q}" expected ${p.expect}, got ${out.primaryHub.id} (score=${out.primaryHub.score}, matched=${out.primaryHub.matched.join(",")})`);
  }

  for (const upQ of [
    "nâng cấp app T-Mix",
    "kiểm tra và nâng cấp app T-Mix cho xịn hơn",
    "đánh giá app rồi nâng cấp theo đối thủ",
  ]) {
    const upgradeOut = routeTask(upQ, { run: !isCi });
    if (upgradeOut.detectedMacro?.id !== "upgrade") {
      errs.push(`Upgrade probe "${upQ}" expected macro 'upgrade', got ${upgradeOut.detectedMacro?.id}`);
    }
    for (const reqHub of ["super-crawl", "super-ceo", "super-rea", "super-ui", "super-sec", "super-auto"]) {
      if (!upgradeOut.chainHubs.includes(reqHub)) {
        errs.push(`Upgrade probe "${upQ}" missing chainHub ${reqHub}; got ${upgradeOut.chainHubs.join(",")}`);
      }
      if (!isCi && !upgradeOut.resolvedSkills.some((r) => r.hubId === reqHub)) {
        errs.push(`Upgrade probe "${upQ}" missing resolvedSkills entry for ${reqHub}`);
      }
    }
  }

  const multi = routeTask("nâng cấp lại app T-Mix sửa giao diện bị đen thui và kiểm tra bảo mật luôn", { run: false });
  const involved = new Set([multi.primaryHub.id, ...multi.chainHubs]);
  const overlap = ["super-dev", "super-ui", "super-sec"].filter((x) => involved.has(x));
  if (overlap.length < 2) {
    errs.push(`Multi-intent probe expected >=2 hubs among super-dev/super-ui/super-sec, got ${[...involved].join(",")}`);
  }

  const macrosPath = path.join(ROOT, "skills/super-os/companions/command-macros.md");
  if (!fs.existsSync(macrosPath) || fs.statSync(macrosPath).size < 100) {
    errs.push("Missing or empty skills/super-os/companions/command-macros.md");
  }
  if (!fs.existsSync(path.join(ROOT, "scripts/auto-sync-daemon.sh"))) {
    errs.push("Missing scripts/auto-sync-daemon.sh");
  }
  const tmpPlist = path.join(os.tmpdir(), `super-os-test-${process.pid}.plist`);
  try {
    fs.writeFileSync(tmpPlist, buildLaunchdPlist({ hour: 8, minute: 30, sync: true }), "utf8");
    if (process.platform === "darwin") {
      execFileSync("plutil", ["-lint", tmpPlist], { stdio: "pipe" });
    }
  } finally {
    fs.rmSync(tmpPlist, { force: true });
  }
  const rustifyOut = routeTask("chuyển app Electron sang Rust dùng rust-anything", { run: !isCi });
  if (rustifyOut.detectedMacro?.id !== "rustify" || rustifyOut.primaryHub.id !== "super-rust") {
    errs.push(`Rustify probe expected macro 'rustify' + primary 'super-rust', got macro=${rustifyOut.detectedMacro?.id} primary=${rustifyOut.primaryHub.id}`);
  }
  const rustBuildOut = routeTask("viết app bằng Rust cho macOS dùng GPUI Liquid Glass", { run: !isCi });
  if (rustBuildOut.detectedMacro?.id !== "rust" || rustBuildOut.primaryHub.id !== "super-rust") {
    errs.push(`Rust build probe expected macro 'rust' + primary 'super-rust', got macro=${rustBuildOut.detectedMacro?.id} primary=${rustBuildOut.primaryHub.id}`);
  }
  const storeCheckOut = routeTask("kiểm tra app trước khi lên App Store và Google Play cho đủ chuẩn", { run: !isCi });
  if (storeCheckOut.detectedMacro?.id !== "store-check" || storeCheckOut.primaryHub.id !== "super-dev") {
    errs.push(`Store-check probe expected macro 'store-check' + primary 'super-dev', got macro=${storeCheckOut.detectedMacro?.id} primary=${storeCheckOut.primaryHub.id}`);
  }

  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  console.log(`super-os self-test passed: ${reg.hubs.length} hubs, ${macros.length} macros, ${probes.length}/${probes.length} routing probes + upgrade/rust/rustify resolvers, daemon & LaunchAgent plist verified.`);
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isEntry) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) { runSelfTest({ ci: args.includes("--ci") }); process.exit(0); }
  const cmd = args[0] || "cheatsheet";
  if (cmd === "--help" || cmd === "-h" || cmd === "help") { printCheatsheet(); process.exit(0); }
  if (cmd === "status") cmdStatus({ json: args.includes("--json") });
  else if (cmd === "macros" || cmd === "templates") cmdMacros();
  else if (cmd === "cheatsheet") printCheatsheet();
  else if (cmd === "doctor") {
    const hIdx = args.indexOf("--hub");
    cmdDoctor(hIdx >= 0 ? args[hIdx + 1] : null);
  } else if (cmd === "update") {
    const hIdx = args.indexOf("--hub");
    cmdUpdate(args.includes("--sync"), hIdx >= 0 ? args[hIdx + 1] : null);
  } else if (cmd === "schedule") {
    cmdSchedule(args[1] || "status", args.slice(2));
  } else if (cmd === "audit-all") {
    await cmdAuditAll(args.slice(1));
  } else if (cmd === "clean-dupes") {
    cmdCleanDupes(args.includes("--dry-run"));
  } else if (cmd === "route" || cmd === "plan" || cmd === "resolve") {
    const runSub = !args.includes("--no-run");
    const q = args.slice(1).filter((a) => !a.startsWith("-")).join(" ");
    const out = routeTask(q, { run: runSub });
    if (args.includes("--json")) console.log(JSON.stringify(out, null, 2));
    else {
      console.log(`=== super Execution Blueprint ===`);
      if (out.detectedMacro) {
        console.log(`Detected Macro: ${out.detectedMacro.id} (${out.detectedMacro.title}) [${out.detectedMacro.matchType}]`);
      }
      console.log(`Primary Hub:    /${out.primaryHub.id} (${out.primaryHub.category})`);
      console.log(`Role:           ${out.primaryHub.role}`);
      if (out.chainHubs.length) console.log(`Chain Hubs:     ${out.chainHubs.map((x) => `/${x}`).join(" -> ")}`);
      if (out.resolvedSkills.length) {
        console.log(`\nExact Files To Load:`);
        for (const rs of out.resolvedSkills) {
          const archStr = rs.archetype ? ` (${rs.archetype.id})` : "";
          console.log(`  [${rs.hubId}]${archStr}`);
          for (const f of rs.readFirst) console.log(`    - ${f}`);
          for (const e of rs.engineRefs) console.log(`    * ${e}`);
        }
      }
      if (out.executionSteps.length) {
        console.log(`\nOrdered Execution Steps:`);
        for (const s of out.executionSteps) console.log(`  ${s}`);
      }
    }
  } else {
    console.error(`Unknown command: ${cmd}. Run 'super --help'.`);
    process.exit(1);
  }
}
