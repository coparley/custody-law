# custody-law

US child custody law for all 50 states, for Claude and other AI agents. It answers from [coparley.com's custody pages](https://coparley.com/custody/): 16 topics in every state (custody decisions, parenting plans, schedules, relocation, modification, child support, enforcement, emergency custody, 50/50, a child's preference and more), in plain English, with Spanish for 35 states. Every statement of law links to its source, each page was checked by a second reviewer, and each answer gives the page's "last checked" date.

It is general legal information, not legal advice. Check the cited statutes and current case law before relying on an answer.

## Install

**Claude Code (plugin: the connector and the skill):**

```
/plugin marketplace add coparley/custody-law
/plugin install custody-law@coparley
```

**Claude (claude.ai, desktop):** add a custom connector named "Custody Law by Coparley" with the address `https://coparley.com/mcp` ([steps](https://coparley.com/guide/professionals/how-do-i-use-the-custody-pages-in-claude/)).

**Any MCP client:** the server is listed in the [MCP Registry](https://registry.modelcontextprotocol.io) as `io.github.coparley/custody-law`, at `https://coparley.com/mcp` (streamable HTTP, no sign-in).

**Other agents (skill only):**

```
npx skills add coparley/custody-law
```

Without the connector, the skill fetches the pages' Markdown copies from coparley.com, so the agent needs network access.

## Example

> Compare how California, Florida and New York set a parenting schedule.

The agent fetches the `schedules` page for each state and sets them side by side, each with its own statute links, page address and "last checked" date.

## What it contains

- `skills/custody-law/SKILL.md`: the states, topics, page addresses and the rules for answering (only from the pages, conditions kept, every statement cited, no advice on how to win).
- `.mcp.json`: the connector at `https://coparley.com/mcp`, public and read-only, no sign-in.
- `server.json`: the MCP Registry entry, published by `.github/workflows/publish-mcp.yml` when a `v*` tag is pushed (the tag must match the version in `server.json` and `plugin.json`).
- No copy of the pages: they are read live, so a corrected page is current the same minute.

## Privacy

The connector receives only which tool was called and the state, topic and language asked for. It never receives your chat and never stores your IP address. [Privacy policy](https://coparley.com/privacy/).

## Support

Found a mistake in a page? Write to hello@coparley.com or open an issue.

Maintained by Coparley, a co-parenting app ([coparley.com](https://coparley.com)). MIT licence for this repository; the pages it reads are under coparley.com's terms.
