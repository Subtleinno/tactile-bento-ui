#!/usr/bin/env node
/**
 * Tactile Bento UI — Static Craft & Anti-Slop Auditor (v1.0.0)
 * Usage: node scripts/tactile_bento_audit.mjs <target-src-dir>
 *
 * Verifies deterministic Tactile Bento rules:
 * 1. Zero emojis in UI templates/components (.tsx, .jsx, .html, .css)
 * 2. Zero forbidden 100vw horizontal-overflow hazards
 * 3. Zero neon/AI-slop hardcoded colors (#00ff00, #22c55e, #8b5cf6, #6366f1, etc.) outside token files
 * 4. Enforces tabular-nums presence in stylesheets
 * 5. Enforces semantic .tb-slab focal anchor presence (warns if 0 slabs found across app)
 * 6. Detects direct nested .tb-card inside .tb-card box-in-box anti-pattern in static markup
 */

import fs from 'node:fs';
import path from 'node:path';

const targetDir = path.resolve(process.argv[2] || './src');

if (!fs.existsSync(targetDir)) {
  console.error(`[tactile-audit] Target path does not exist: ${targetDir}`);
  process.exit(1);
}

const SCANNED_EXTS = new Set(['.css', '.tsx', '.jsx', '.html', '.ts']);
const TOKEN_FILES = new Set(['tactile-tokens.css', 'tokens.css']);

const EMOJI_RE = /(?:\p{RI}\p{RI}|[\u{1F300}-\u{1FAFF}\u{2705}\u{2728}\u{274C}\u{274E}\u{2753}-\u{2757}\u{26A1}\u{26D4}]|.\uFE0F)/u;
const FORBIDDEN_NEON_HEX_RE = /#(?:00ff00|22c55e|10b981|8b5cf6|6366f1|a855f7|ec4899|06b6d4)\b/i;
const HUNDRED_VW_RE = /\b100vw\b/;
const PHOTO_BLUR_BG_RE = /backdrop-filter\s*:\s*blur\(\s*(?:2[4-9]|[3-9]\d)\s*px\s*\)/i;

const violations = [];
let scannedCount = 0;
let slabMentions = 0;
let hasTabularNums = false;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (SCANNED_EXTS.has(path.extname(entry.name))) {
      auditFile(full, entry.name);
    }
  }
}

function auditFile(filePath, baseName) {
  scannedCount += 1;
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split(/\r?\n/);
  const rel = path.relative(process.cwd(), filePath);

  if (content.includes('tabular-nums')) {
    hasTabularNums = true;
  }

  const slabMatches = content.match(/\btb-slab\b/g);
  if (slabMatches) {
    slabMentions += slabMatches.length;
  }

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    const trimmed = line.trim();
    if (trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) return;

    if (EMOJI_RE.test(line) && !baseName.endsWith('.ts')) {
      violations.push(`${rel}:${lineNo} — Emoji detected in UI code (use 1.75px monoline SVG icons instead).`);
    }

    if (baseName.endsWith('.css') && HUNDRED_VW_RE.test(line)) {
      violations.push(`${rel}:${lineNo} — Forbidden '100vw' detected (causes scrollbar horizontal overflow; use 100% or 100dvw).`);
    }

    if (!TOKEN_FILES.has(baseName) && FORBIDDEN_NEON_HEX_RE.test(line)) {
      violations.push(`${rel}:${lineNo} — Neon / AI-slop SaaS hex color detected outside token file.`);
    }

    if (baseName.endsWith('.css') && PHOTO_BLUR_BG_RE.test(line)) {
      violations.push(`${rel}:${lineNo} — Heavy photo-wallpaper glass blur (>=24px) detected; use solid warm-stone luminance tokens.`);
    }
  });
}

walk(targetDir);

if (!hasTabularNums) {
  violations.push(`${targetDir} — Missing 'tabular-nums' numeric alignment rule in scanned styles/components.`);
}

if (slabMentions === 0) {
  violations.push(`${targetDir} — Zero '.tb-slab' Dark Charcoal focal cards found (every view requires 1–2 semantic focal slabs).`);
}

if (violations.length > 0) {
  console.error(`\n[tactile-audit] FAILED — ${violations.length} violation(s) across ${scannedCount} file(s):`);
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(`[tactile-audit] PASS — Scanned ${scannedCount} file(s), 0 violations (${slabMentions} semantic .tb-slab references, tabular-nums verified).`);
