#!/usr/bin/env node
// Prints the install link or command for every assistant. Run: node scripts/links.mjs
// Forms read from each tool's own docs on 2026-12-15 (see README.md, "Where each route is documented").
export const URL_ = "https://api.designed.org/mcp";
export const REPO = "Designed-Platform/designed-mcp"; // change here, then in the manifests, if the repo is published elsewhere
const enc = encodeURIComponent;
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64");

/** Work today, with nothing published. */
export const NOW = {
  "Claude": `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Designed&connectorUrl=${enc(URL_)}`,
  "Claude (organization owner)": `https://claude.ai/admin-settings/connectors?modal=add-custom-connector&connectorName=Designed&connectorUrl=${enc(URL_)}`,
  "Cursor": `https://cursor.com/en/install-mcp?name=designed&config=${enc(b64({ url: URL_ }))}`,
  "Cursor (app link)": `cursor://anysphere.cursor-deeplink/mcp/install?name=designed&config=${enc(b64({ url: URL_ }))}`,
  "VS Code": `https://vscode.dev/redirect?url=${enc(`vscode:mcp/install?${enc(JSON.stringify({ name: "designed", type: "http", url: URL_ }))}`)}`,
  "Kiro": `https://kiro.dev/launch/mcp/add?name=designed&config=${enc(JSON.stringify({ url: URL_ }))}`,
  "LM Studio": `https://lmstudio.ai/install-mcp?name=designed&config=${enc(b64({ url: URL_ }))}`,
  "Goose": `goose://extension?url=${enc(URL_)}&type=streamable_http&timeout=300&id=designed&name=Designed&description=${enc("Design jobs, pay and employers from Designed.org")}`,
  "Claude Code": `claude mcp add --transport http designed ${URL_}`,
  "Codex": `codex mcp add designed --url ${URL_}`,
  "Gemini CLI": `gemini mcp add --transport http designed ${URL_}`,
  "Antigravity CLI": `agy mcp add --type http designed ${URL_}`,
  "Grok Build": `grok mcp add --transport http designed ${URL_}`,
};

/** Work once the repository is public on GitHub. */
export const PUBLIC = {
  "Claude Code": `/plugin install ${REPO}`,
  "Claude Code (opens it with the command typed)": `claude-cli://open?q=${enc(`/plugin install ${REPO}`)}`,
  "Claude Code (shell)": `claude plugin install designed --marketplace ${REPO}`,
  "VS Code": `https://vscode.dev/redirect?url=${enc(`vscode://chat-plugin/install?source=${enc(REPO)}&plugin=designed`)}`,
  "Copilot CLI": `copilot plugin marketplace add ${REPO} && copilot plugin install designed@designed-org`,
  "Codex": `codex plugin marketplace add ${REPO} && codex plugin add designed@designed-org`,
  "Gemini CLI": `gemini extensions install https://github.com/${REPO}`,
  "Antigravity CLI": `agy plugin install https://github.com/${REPO}`,
  "Devin": `devin plugins install ${REPO}`,
};

if (import.meta.url === `file://${process.argv[1]}`) {
  for (const [title, links] of [["Now", NOW], ["After the repository is public", PUBLIC]]) {
    console.log(`\n${title}`);
    for (const [k, v] of Object.entries(links)) console.log(`  ${k}\n    ${v}`);
  }
}
