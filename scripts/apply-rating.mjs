// 把评分 Issue 写进 ratings.json，评论并关闭 Issue。
// 由 .github/workflows/rating.yml 在 issues: opened 时调用：
//   node scripts/apply-rating.mjs
// 需要的环境变量：ISSUE_NUMBER、ISSUE_AUTHOR、ISSUE_BODY、GH_TOKEN
import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { loadSearchConfig } from "./search-pages.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const RATINGS_FILE = path.join(ROOT, "ratings.json");
const MARKER = /<!--\s*rating:v1\s*\r?\n([\s\S]*?)\r?\n\s*-->/;
const MIN_SCORE = 1;
const MAX_SCORE = 5;

const issueNumber = (process.env.ISSUE_NUMBER ?? "").trim();
const author = (process.env.ISSUE_AUTHOR ?? "").trim();
const issueBody = process.env.ISSUE_BODY ?? "";

if (!issueNumber || !author) {
  console.error("缺少 ISSUE_NUMBER 或 ISSUE_AUTHOR");
  process.exit(1);
}

const gh = (...args) => execFileSync("gh", args, { cwd: ROOT, encoding: "utf8" });
const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" });

const finish = (message, label, { close = true } = {}) => {
  gh("issue", "comment", issueNumber, "--body", message);
  if (label) gh("issue", "edit", issueNumber, "--add-label", label);
  if (close) gh("issue", "close", issueNumber);
};

const reject = (reason) => {
  finish(`评分没有计入：${reason}`, "rating-rejected");
  console.log(`忽略 #${issueNumber}：${reason}`);
  process.exit(0);
};

const parseMarker = (text) => {
  const match = text.match(MARKER);
  if (!match) return null;
  const fields = {};
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(":");
    if (index < 0) continue;
    fields[line.slice(0, index).trim().toLowerCase()] = line.slice(index + 1).trim();
  }
  return fields;
};

const fields = parseMarker(issueBody);
if (!fields) {
  console.log(`#${issueNumber} 不是评分提交，跳过`);
  process.exit(0);
}

const config = await loadSearchConfig();
const entryNames = new Set(config.siteConfig.entries.map((entry) => entry.name));
const site = fields.site ?? "";
const score = Number(fields.score);
const visitor = (fields.visitor ?? "").toLowerCase();

if (!entryNames.has(site)) reject(`站点「${site}」不在当前目录里`);
if (!Number.isInteger(score) || score < MIN_SCORE || score > MAX_SCORE) reject(`分数必须是 ${MIN_SCORE}-${MAX_SCORE} 的整数`);
if (!/^[0-9a-f]{64}$/.test(visitor)) reject("浏览器指纹哈希格式不对");

const loadRatings = async () => {
  let text;
  try {
    text = await readFile(RATINGS_FILE, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return { version: 1, updatedAt: null, sites: {} };
    throw error;
  }
  const data = JSON.parse(text);
  data.sites ??= {};
  return data;
};

const ratings = await loadRatings();
const record = ratings.sites[site] ?? { total: 0, count: 0, fingerprints: [], github: [] };
record.total = Number(record.total) || 0;
record.count = Number(record.count) || 0;
record.fingerprints = Array.isArray(record.fingerprints) ? record.fingerprints : [];
record.github = Array.isArray(record.github) ? record.github : [];

if (record.github.some((login) => String(login).toLowerCase() === author.toLowerCase())) {
  reject(`@${author} 已经给「${site}」评过分，每站每个 GitHub 账号只计 1 票`);
}
if (record.fingerprints.includes(visitor)) {
  reject(`这个浏览器已经给「${site}」评过分，每站每个浏览器只计 1 票`);
}

record.total += score;
record.count += 1;
record.fingerprints.push(visitor);
record.github.push(author);
ratings.sites[site] = record;
ratings.version = 1;
ratings.updatedAt = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");

const sortedSites = Object.fromEntries(
  Object.entries(ratings.sites).sort(([left], [right]) => left.localeCompare(right, "zh-Hans-CN")),
);
const output = `${JSON.stringify({ version: 1, updatedAt: ratings.updatedAt, sites: sortedSites }, null, 2)}\n`;
await writeFile(RATINGS_FILE, output, "utf8");

git("config", "user.name", "github-actions[bot]");
git("config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com");
git("add", "ratings.json");
git("commit", "-m", `chore(ratings): ${site} ${score}★ from @${author} (#${issueNumber})`);
git("push", "origin", "HEAD:main");

const average = (record.total / record.count).toFixed(1);
finish(`已记录：**${site} ${score}★**。当前平均 ${average} 分（${record.count} 人评分）。`, "rating-accepted");
console.log(`#${issueNumber} 已计入：${site} ${score}★（${record.count} 人，平均 ${average}）`);
