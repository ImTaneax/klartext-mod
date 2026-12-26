# klartext-mod

A mod for Claude Code. It adds one bar above your prompt box:

- **Rings** for how full the context window is and how much of the 5-hour and 7-day limits you have used.
- **Prompt cache**: warm, with the minutes left (one hour after the last request), or cold.
- **Master prompt**: turns an angry, dictated or messy draft into a clear prompt and puts it back in the box. You read it, then you send it.
- **Original**: swaps your own draft back in. Press again for the rewritten one.
- **Compact**: runs `/compact`.

The bar reads Claude Code's own numbers and makes no model calls. Only a press of **Master prompt** calls a model (Claude Sonnet 5.6), and it counts toward your usage. It sees the draft alone, not the chat.

## What the rewrite does

It keeps the language of the draft, every request, every limit and every permission exactly as wide as you wrote it. It removes swearing, repetition and filler, turns a complaint into the defect behind it, sorts the requests and adds a check at the end. A short, clear draft stays short.

## Install

In a shell:

```text
claude plugin install klartext-mod --marketplace ImTaneax/klartext-mod
```

Or at the prompt of a terminal session:

```text
/plugin install klartext-mod --marketplace ImTaneax/klartext-mod
```

Then start a new session. It works in the terminal and in the Desktop app, on Windows, Mac and Linux.

In the terminal: `ctrl+x`, then `tab` moves to the bar; `0` is Master prompt, `8` Original, `9` Compact.

`/ultra` runs your next message at `xhigh` effort. Type it again to cancel.

## Test

```text
claude plugin test .
```

## Credits

Based on [master-prompt-mod](https://github.com/ydarwish1/master-prompt-mod) by Yusif Darwish (MIT). Changes: own rewriting rules shipped inside the mod, so it needs no extra skill and runs on Windows, the Original button, and another model.
