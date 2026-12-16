#!/usr/bin/env node
// Checks that every manifest says the same thing, and that the skills only name
// tools the server has. Run: node scripts/check.mjs
import { cpSync, existsSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { NOW, PUBLIC, REPO, URL_ } from "./links.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const json = (p) => JSON.parse(readFileSync(root + p, "utf8"));
const problems = [];
const ok = (cond, text) => { if (!cond) problems.push(text); };

// Every tool on the server.
const TOOLS = ["search_jobs", "get_job", "search_companies", "get_company", "hiring_trends", "design_salaries", "search_videos", "get_video", "search_learning", "get_learning", "search_events", "search_news", "the_daily", "search_podcasts", "search_communities", "search_projects", "find_mentors", "help_center"];

const plugin = json("plugin.json");
const others = ["claude/.claude-plugin/plugin.json", ".cursor-plugin/plugin.json", "gemini-extension.json"];
for (const f of others) {
  const m = json(f);
  ok(m.name === plugin.name, `${f}: name is ${m.name}, plugin.json says ${plugin.name}`);
  ok(m.version === plugin.version, `${f}: version is ${m.version}, plugin.json says ${plugin.version}`);
}
const server = json("server.json");
ok(server.version === plugin.version, `server.json: version is ${server.version}`);
ok(server.description.length <= 100, "server.json: the registry allows 100 characters of description");
ok(server.remotes[0].url === URL_, "server.json: wrong server address");
for (const f of ["mcp.json", "claude/.mcp.json", "gemini-extension.json"]) ok(json(f).mcpServers.designed.url === URL_, `${f}: wrong server address`);
for (const f of ["plugin.json", "claude/.claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) ok(String(json(f).repository).includes(REPO), `${f}: repository is not ${REPO}`);
ok(json(".agents/plugins/marketplace.json").plugins[0].source.url === `https://github.com/${REPO}.git`, "Codex marketplace: source is not the repository");

const ui = plugin.extensions["com.openai"].interface;
ok(ui.displayName.length <= 30 && ui.shortDescription.length <= 30, "plugin.json: OpenAI allows 30 characters of name and short description");
ok(ui.defaultPrompt.length <= 3 && ui.defaultPrompt.every((p) => p.length <= 128), "plugin.json: OpenAI allows 3 prompts of 128 characters");
ok(existsSync(root + ui.logo), "plugin.json: logo file missing");

for (const dir of readdirSync(root + "skills")) {
  if (dir.startsWith(".")) continue;
  const text = readFileSync(`${root}skills/${dir}/SKILL.md`, "utf8");
  ok(new RegExp(`^---\\nname: ${dir}\\ndescription: .{20,1024}\\n---`).test(text), `skills/${dir}: the name must be the folder's, with a description`);
  for (const [, name] of text.matchAll(/`([a-z]+(?:_[a-z]+)+)`/g)) ok(TOOLS.includes(name) || name === "posted_within", `skills/${dir}: no tool called ${name}`);
}
// Claude's directory takes only a folder with nothing but the plugin in it, so claude/ holds a
// copy of skills/. `--sync` writes the copy again.
if (process.argv.includes("--sync")) {
  rmSync(`${root}claude/skills`, { recursive: true, force: true });
  cpSync(`${root}skills`, `${root}claude/skills`, { recursive: true, filter: (f) => !f.endsWith(".DS_Store") });
}
const files = (dir) => readdirSync(root + dir, { recursive: true }).filter((f) => /\.\w+$/.test(f) && !f.endsWith(".DS_Store")).sort();
ok(files("skills").join() === files("claude/skills").join() && files("skills").every((f) => readFileSync(`${root}skills/${f}`, "utf8") === readFileSync(`${root}claude/skills/${f}`, "utf8")), "claude/skills differs from skills: run node scripts/check.mjs --sync");
for (const link of [...Object.values(NOW), ...Object.values(PUBLIC)]) ok(!/undefined|\s{2}/.test(link), `bad link: ${link}`);

if (problems.length) { console.error(problems.map((p) => `- ${p}`).join("\n")); process.exit(1); }
console.log("Everything agrees.");
