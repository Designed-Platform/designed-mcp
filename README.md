# Designed.org for AI assistants

Ask your AI assistant about design work, and it answers from [Designed.org](https://designed.org), a nonprofit community for designers. This plugin connects your assistant to Designed.org's MCP server and adds a few skills that help it use the data well.

Try asking:

- Find remote senior product design jobs posted this week.
- What do UX researchers get paid?
- Which companies have the most open design jobs?
- Which design specialties are hiring the most right now?
- Find me a mentor who moved from graphic to product design.
- Plan four weeks of learning Figma, two hours a week.
- What is in The Daily today?

You need a free Designed.org account. The first time, your browser opens designed.org so you can sign in and allow the connection.

## Install

### One click

| Assistant | Link |
|---|---|
| Claude (web and desktop) | [Add to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Designed&connectorUrl=https%3A%2F%2Fapi.designed.org%2Fmcp), then choose Add and Connect |
| Cursor | [Add to Cursor](https://cursor.com/en/install-mcp?name=designed&config=eyJ1cmwiOiJodHRwczovL2FwaS5kZXNpZ25lZC5vcmcvbWNwIn0%3D) |
| VS Code with GitHub Copilot | [Add to VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522designed%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fapi.designed.org%252Fmcp%2522%257D), or [with the skills](https://vscode.dev/redirect?url=vscode%3A%2F%2Fchat-plugin%2Finstall%3Fsource%3DDesigned-Platform%252Fdesigned-mcp%26plugin%3Ddesigned) |
| Kiro | [Add to Kiro](https://kiro.dev/launch/mcp/add?name=designed&config=%7B%22url%22%3A%22https%3A%2F%2Fapi.designed.org%2Fmcp%22%7D) |

These add the tools. The skills come with the plugin, below.

### One command, with the skills

| Assistant | Command |
|---|---|
| Claude Code, in a session | `/plugin install Designed-Platform/designed-mcp` |
| Claude Code, in a terminal | `claude plugin install designed --marketplace Designed-Platform/designed-mcp` |
| Codex | `codex plugin marketplace add Designed-Platform/designed-mcp`, then `codex plugin add designed@designed-org` |
| GitHub Copilot CLI | `copilot plugin marketplace add Designed-Platform/designed-mcp`, then `copilot plugin install designed@designed-org` |
| Gemini CLI | `gemini extensions install https://github.com/Designed-Platform/designed-mcp` |
| Google Antigravity | `agy plugin install https://github.com/Designed-Platform/designed-mcp` |
| Devin | `devin plugins install Designed-Platform/designed-mcp` |

### Everything else

In ChatGPT, Gemini, Grok, Perplexity, Zed, Raycast and any other assistant that takes a custom or remote MCP server, add this address and sign in when asked:

```
https://api.designed.org/mcp
```

Steps for each one are at [designed.org/mcp](https://designed.org/mcp).

## What is in it

**Tools**, from the server. It decides which ones you see, so new ones arrive without an update here.

| About | Tools |
|---|---|
| Work | `search_jobs`, `get_job`, `search_companies`, `get_company`, `hiring_trends`, `design_salaries` |
| Learning | `search_videos`, `get_video`, `search_learning`, `get_learning`, `search_podcasts` |
| People and community | `find_mentors`, `search_communities`, `search_projects`, `search_events` |
| News and help | `search_news`, `the_daily`, `help_center` |

**Skills**, from this repository:

| Skill | What it helps with |
|---|---|
| `find-design-job` | A short list of open jobs that fit you |
| `check-design-pay` | What a role pays, with each source kept apart |
| `research-design-employer` | A company's profile, open jobs and filed pay |
| `design-job-market` | Which specialties, places and companies are hiring |
| `find-design-mentor` | A volunteer mentor for your goal |
| `learn-design-skill` | A study plan from free videos and learning paths |

## What it can see and do

- It only reads. It cannot apply for a job, send a message or change your account.
- It answers with information that is already public on designed.org. It does not read your profile, saved items or messages.
- Your assistant sends Designed.org the question it wants answered, such as a job title and a city, along with your sign-in. We count how many times each tool is used, never what was asked. Do not put anything private in a search.
- Nothing runs on your computer. There are no scripts or hooks in the plugin.
- To disconnect, remove it in your assistant. Connections end by themselves after 90 days without use.

[Privacy policy](https://designed.org/legal/privacy-policy) · [Terms of service](https://designed.org/legal/terms-of-service) · [Help](https://designed.org/help)

## For maintainers

The repository root is the plugin for every assistant but Claude, and `skills/` is the one to edit. Claude's plugin is the `claude/` folder: its directory accepts a folder with nothing but the plugin in it, so `claude/skills/` is a copy.

| File | Read by |
|---|---|
| `plugin.json`, `mcp.json` | The [Agent Plugins](https://agent-plugins.org) standard: Codex, ChatGPT, VS Code, Antigravity, Devin |
| `claude/` | Claude (submit this folder to its directory) |
| `.claude-plugin/marketplace.json` | Claude Code and Copilot CLI, to find `claude/` |
| `.cursor-plugin/plugin.json` | Cursor |
| `.agents/plugins/marketplace.json` | Codex |
| `gemini-extension.json` | Gemini CLI |
| `server.json` | The MCP Registry |

- `node scripts/check.mjs` checks that the manifests agree and the skills name real tools. After editing a skill, run it with `--sync` to copy it into `claude/`.
- `node scripts/links.mjs` prints every install link and command.
- `claude plugin validate --strict --profile directory ./claude` and `gemini extensions validate .` are the vendors' own checks.

To release, change the version in `plugin.json`, `claude/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.cursor-plugin/plugin.json`, `gemini-extension.json` and `server.json`, then run the checks.

### Where each route is documented

[Claude](https://claude.com/docs/connectors/building/directory-vs-custom) · [Claude Code](https://code.claude.com/docs/en/plugins) · [ChatGPT and Codex](https://developers.openai.com/plugins/build/plugins) · [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-plugins) · [Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing) · [Gemini CLI](https://github.com/google-gemini/gemini-cli) · [Antigravity](https://antigravity.google/docs/plugins/) · [Devin](https://docs.devin.ai/cli/extensibility/plugins/overview) · [Kiro](https://kiro.dev/docs/mcp/share/) · [LM Studio](https://lmstudio.ai/docs/app/mcp/deeplink) · [MCP Registry](https://github.com/modelcontextprotocol/registry)

## License

The code and text here are under the [MIT license](LICENSE). The Designed.org name and logo are not.
