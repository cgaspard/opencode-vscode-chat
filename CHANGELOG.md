# Changelog

All notable changes to OpenCode Agent Panel. Generated from `releasenotes/*.yaml`
by `scripts/render-changelog.js` — edit those, not this file.

## v0.21.0

_Released 2026-12-04_

### Highlights
- The embedded engine moves to OpenCode 2.4.5. Subagents now work in the background while the main agent carries on.
- New "Ask before edits" permission mode, which shows each edit's diff before it lands. Plus fixes for Japanese/IME input, RAM-disk temp folders and models added after startup.
- This is a pre-release. If something that worked in 0.19 breaks, please open an issue, and switch back with "Switch to Release Version".

### Added
- An "Ask before edits" permission mode (in the composer's permissions picker). It works like Auto, but every file edit stops first and shows its diff, with Apply, Apply all edits and Reject.
- Skills are listed in the slash menu again. Picking one runs it with the skill attached.
- While the engine compacts a long conversation, the activity line says so instead of sitting silent.

### Changed
- The engine is OpenCode 2.4.5 (`@opencode/sdk`), up from 2.2.6. Subagents run in the background. The turn stays open ("Waiting for subagent …") until their report is in, the subagent's row shows the report, and Stop cancels them.
- Picking a command or skill from the slash menu fills it into the composer so you can add arguments, and Enter runs it. It used to run at once with no arguments.
- The panel does not read CLAUDE.md files (OpenCode 2.3+ started to), and leaves OpenCode's new automations off. AGENTS.md is still read.

### Fixed
- A model that a local endpoint (LM Studio, Ollama, llama.cpp…) starts serving after the panel started no longer fails with "Model not found" until VS Code restarts. The engine restarts once to pick it up.
- The engine no longer fails to start with EISDIR when the system temp folder is on a RAM disk.
- Pressing Enter to confirm a Japanese (or any input-method) conversion no longer sends the message.
- Custom endpoints that report their context window as `context_length` (OpenRouter, Together) or `context_window` (Groq) now get the real window instead of a guess.
- Blank message bars no longer appear in the chat.
- Shell commands no longer depend on an `opencode-pty` program being on your PATH.

## v0.19.1

_Released 2026-11-07_

### Highlights
- Fixes 0.19.0, which could not start. Its panel showed "Cannot find module '@silvia-odwyer/photon-node/photon_rs_bg.wasm'" and never answered. If you switched back to 0.18 because of it, this build is safe to try again.
- This is a pre-release. If something that worked in 0.18 breaks, please open an issue, and switch back with "Switch to Release Version".

### Fixed
- The embedded OpenCode engine starts again. OpenCode 2.2.6 loads an image library as it starts, and 0.19.0 shipped without it. The library now ships with the extension, and every build checks that the packaged engine loads by itself before it can be released.

## v0.19.0

_Released 2026-11-07_

### Highlights
- A local provider saved with the wrong scheme now says so. LM Studio, Ollama and llama.cpp serve plain http, so a provider saved as `https://` used to show only "isn't responding" while the server was running fine. The banner now names the problem, shows the address that answers, and fixes the provider in one click.
- The embedded engine moves to OpenCode 2.2.6.
- This is a pre-release. If something that worked in 0.18 breaks, please open an issue, and switch back with "Switch to Release Version".

### Added
- A "Use http" button on the connection banner when an offline local provider answers only over the other scheme. It keeps the provider's name and API key. When the provider has a key, the banner warns that the key would then cross your network unencrypted. The provider list marks such a provider "answers over http" even when the banner isn't showing.

### Changed
- The engine is OpenCode 2.2.6 (`@opencode/sdk`), up from 2.1.4. Reasoning is no longer turned into plain text when you switch models or resume an interrupted reply, MCP servers that are still connecting get a moment to finish before the first prompt, and requests to a server whose host is briefly unreachable are retried.

### Fixed
- A slow answer from a local server no longer shows "Can't reach" for the model you are using in the middle of a long reply. A provider now keeps its last status until three health checks in a row time out, the same tolerance the overall connection already had.

## v0.18.0

_Released 2026-11-02_

### Highlights
- This release promotes the 0.17 pre-releases to stable, plus fixes for cards that stayed in the chat after you answered them.
- OpenCode 2 now runs inside the extension. There is no separate OpenCode server, port or password any more, nothing is left running when VS Code closes, and your chats from earlier versions carry over.
- Steer the agent while it works. Press Enter and it reads your message at its next step, or Alt+Enter to queue the message for after the turn.
- Cards you answer now leave the chat: a question, an approval, or a goal update. They used to stay at the bottom, below the agent's next output, looking like they still wanted an answer.

### Added
- Steering and queueing. Messages waiting to be picked up sit above the composer, marked Steering or Queued. Switch one between the two, or cancel it before the agent sees it. Each lands in the transcript at the moment the agent read it, so the conversation stays in the order the model saw it.

### Changed
- The engine is OpenCode 2 (`@opencode/sdk` 2.1.4), embedded in the extension instead of a bundled 1.x binary run as a local server. The Marketplace serves a build for your OS and CPU (macOS, Linux and Windows, on x64 and arm64).
- Its sessions, database and settings live in the extension's own storage. An OpenCode you installed yourself (Homebrew, PATH, `~/.opencode`) is never used and never affected, whether it is 1.x or 2.x.
- MCP tools are offered to the model as direct tools, and `/mcp` shows each server's live status.
- The `/compact` chip shows the conversation summary as soon as the engine produces it.

### Fixed
- Answering or skipping a question removes its card. Your answer stays on the question row in the transcript; expand the row to see what you picked.
- Allowing or denying an approval removes its card, and so does answering a goal update. The tool row shows what happened, and a denied call is marked as declined.
- Pressing Stop while an approval or a question is waiting no longer leaves its card behind with buttons that do nothing.
- Text a model wrapped in a literal `<template>` tag no longer disappears from the chat.
- The Thinking control now updates when you pick a different model from the model menu.
- After "Restart OpenCode Server", an open panel reconnects to the new engine instead of failing the next message until a window reload.
- Your workspace agents, commands and skills are listed even right after the engine starts. They could be missing from the agent picker and the `/` menu for a moment, so a project command could answer "Unknown command".
- `opencodeChat.defaultModel` now matches a local model id that contains a slash, such as LM Studio's `qwen/qwen3-vl-4b`.
- A file you close is dropped from the chat's context even when its tab event arrives before the editor change.

### Removed
- The `opencodeChat.opencodePath` and `opencodeChat.serverPort` settings. There is no OpenCode binary or server port to point at any more.

## v0.17.1

_Released 2026-11-02_

### Highlights
- A question the agent asks now leaves the chat once you answer it. The answered card used to stay at the bottom, below the agent's next output, so it looked like it was still waiting for you.

### Fixed
- Answering or skipping a question removes its card. Your answer stays on the question row in the transcript; expand the row to see what you picked.

## v0.17.0

_Released 2026-10-26_

### Highlights
- OpenCode 2 now runs inside the extension. There is no separate OpenCode server, port or password any more, nothing is left running when VS Code closes, and your chats from earlier versions carry over.
- Steer the agent while it works. Press Enter and it reads your message at its next step, or Alt+Enter to queue the message for after the turn.
- This is a pre-release of a new engine. If something that worked in the stable version breaks, please open an issue, and switch back with "Switch to Release Version".

### Added
- Steering and queueing. Messages waiting to be picked up sit above the composer, marked Steering or Queued. Switch one between the two, or cancel it before the agent sees it. Each lands in the transcript at the moment the agent read it, so the conversation stays in the order the model saw it.

### Changed
- The engine is OpenCode 2 (`@opencode/sdk` 2.1.4), embedded in the extension instead of a bundled 1.x binary run as a local server. The Marketplace serves a build for your OS and CPU (macOS, Linux and Windows, on x64 and arm64).
- Its sessions, database and settings live in the extension's own storage. An OpenCode you installed yourself (Homebrew, PATH, `~/.opencode`) is never used and never affected, whether it is 1.x or 2.x.
- MCP tools are offered to the model as direct tools, and `/mcp` shows each server's live status.
- The `/compact` chip shows the conversation summary as soon as the engine produces it.

### Fixed
- Text a model wrapped in a literal `<template>` tag no longer disappears from the chat.
- The Thinking control now updates when you pick a different model from the model menu.
- After "Restart OpenCode Server", an open panel reconnects to the new engine instead of failing the next message until a window reload.
- Your workspace agents, commands and skills are listed even right after the engine starts. They could be missing from the agent picker and the `/` menu for a moment, so a project command could answer "Unknown command".
- `opencodeChat.defaultModel` now matches a local model id that contains a slash, such as LM Studio's `qwen/qwen3-vl-4b`.
- A file you close is dropped from the chat's context even when its tab event arrives before the editor change.

### Removed
- The `opencodeChat.opencodePath` and `opencodeChat.serverPort` settings. There is no OpenCode binary or server port to point at any more.

## v0.16.0

_Released 2026-10-26_

### Highlights
- This release promotes the 0.15.0 pre-release to stable, unchanged.
- The panel no longer fails with "OpenCode server failed to start" once OpenCode 2 is installed on your machine (Homebrew now ships it). The extension always runs the OpenCode build bundled with it.
- Bundled OpenCode moves from 1.18.26 to 1.19.4.

### Changed
- The bundled OpenCode server moves from 1.18.26 to 1.19.4. Most relevant here - slow local model startups get a five-minute header and stream timeout instead of failing early, Gemini and Anthropic thinking defaults are corrected, and the bundled Bun runtime picks up TLS, HTTP and fetch security fixes.

### Fixed
- Upgrading OpenCode elsewhere could break the panel. An `opencode` on your PATH, in Homebrew, or in `~/.opencode/bin` was preferred over the bundled binary regardless of version, and OpenCode 2 replaced the server API this extension speaks — its server starts, then answers every request the panel makes with a web page, so the health check never passed. The bundled binary is now always used unless you set `opencodeChat.opencodePath` yourself, and if that override points at OpenCode 2 the log says so instead of only reporting a failed health check.
- A server that started but never became healthy was left running, and the panel retried every 30 seconds — so a broken binary accumulated one orphaned `opencode serve` process per retry. A failed start now stops the process it spawned.
- Changing `opencodeChat.opencodePath` now applies on the next server start instead of needing a window reload.

## v0.15.0

_Released 2026-10-25_

### Highlights
- The panel no longer fails with "OpenCode server failed to start" once OpenCode 2 is installed on your machine (Homebrew now ships it). The extension always runs the OpenCode build bundled with it.
- Bundled OpenCode moves from 1.18.26 to 1.19.4.

### Changed
- The bundled OpenCode server moves from 1.18.26 to 1.19.4. Most relevant here - slow local model startups get a five-minute header and stream timeout instead of failing early, Gemini and Anthropic thinking defaults are corrected, and the bundled Bun runtime picks up TLS, HTTP and fetch security fixes.

### Fixed
- Upgrading OpenCode elsewhere could break the panel. An `opencode` on your PATH, in Homebrew, or in `~/.opencode/bin` was preferred over the bundled binary regardless of version, and OpenCode 2 replaced the server API this extension speaks — its server starts, then answers every request the panel makes with a web page, so the health check never passed. The bundled binary is now always used unless you set `opencodeChat.opencodePath` yourself, and if that override points at OpenCode 2 the log says so instead of only reporting a failed health check.
- A server that started but never became healthy was left running, and the panel retried every 30 seconds — so a broken binary accumulated one orphaned `opencode serve` process per retry. A failed start now stops the process it spawned.
- Changing `opencodeChat.opencodePath` now applies on the next server start instead of needing a window reload.

## v0.14.2

_Released 2026-09-06_

### Highlights
- A local server that grants a smaller context window than you asked for no longer causes the model to be unloaded and reloaded before every single message.
- When the granted window differs from the requested one, the picker now marks which size is actually running, and you are told once rather than left to notice.

### Fixed
- Asking for a window the server will not grant put the model into an unload/reload cycle on every prompt. LM Studio accepts `context_length: 262144`, loads the model at 131072 because that is all it can fit, and reports the smaller figure back — so the "is the loaded window big enough" test never became true, and with autoEnsureContext on, a 29GB model was ejected and reloaded before each message only to land on the same 128K again. A refused request is now remembered - a model sitting at the window the server actually handed back is treated as being as close to the request as that server will get. Changing the requested size, or ejecting the model, clears that memory and it tries properly again.
- A short grant is no longer silent. The granted window was returned by the loader and then discarded unless the load had errored outright, so the only trace that a request had been trimmed was the smaller number on the model row. It now says which size it got and which it asked for.
- The context picker marks the window in force. The requested size keeps its highlight, because that is what applies on the next load, but when the loaded window is a different size that preset is now marked too — previously the picker showed 256K as selected while the model ran at 128K, with only the note underneath to explain the gap.

## v0.14.1

_Released 2026-09-05_

### Highlights
- Adding a provider now gets the panel to itself. The search results were being squeezed into a single visible row by the model list sitting below them.

### Fixed
- The add-provider catalog shares one fixed-height menu with the provider list and the model list, and nothing yielded when it opened — so the search results got whatever was left, measured at 40px in a typical side panel. That is one row: you were searching a catalog of 170+ providers through a slot that could show one of them at a time.
- Opening the form now stands the model list down entirely — it is not something you can act on mid-add — and caps the provider list at a glance, handing the rest to the catalog. Same panel, same 400px-wide side bar, the results area goes from 40px to 265px. Closing the form, or the menu, puts everything back.
- The search box takes focus when the form opens, so you can type straight into it.

## v0.14.0

_Released 2026-09-05_

### Highlights
- A local server that cannot see images no longer lets you attach one. llama.cpp states this on `/props`, and sending an image to a server started without a projector failed the whole request rather than degrading.
- Thinking tokens are counted in the tok/s figure again. On providers that report reasoning separately from output they were silently dropped, so the rate read far lower than the model was actually running.
- The context row now also carries what the whole conversation has cost — total tokens and total generation time, side by side with the window figure.

### Added
- The context row shows session totals after the window figure, e.g. "164K / 256K · 64% · 257K tokens · 14m 00s". These are deliberately not the same measurement as the meter: the window figure is what is in context right now and a compaction resets it, while the totals only ever grow and survive compaction — they are what the conversation actually spent. Hovering gives the in/out/thinking split and the turn count. The figure is marked with a leading `~` if any turn was estimated rather than reported, and the clock is generation time, excluding tool calls and step boundaries, exactly as tok/s already was.
- Vision support is read from llama.cpp's `/props`, which reports `modalities.vision`. It is false unless the server was started with an `--mmproj` projector, and nothing on the OpenAI-compatible `/v1/models` surface carries this, so until now every llama.cpp model looked like it might accept images.

### Changed
- Attaching an image to a model that reports no vision support is refused in the composer, with a message naming the model, instead of being sent and failing server-side. Only an explicit "no" blocks — a server that says nothing about vision is left alone, since most OpenAI-compatible servers report nothing and treating silence as a refusal would block models that handle images fine.
- An attachment's type is now taken from the data URL the browser produced rather than defaulting to `image/png` when the file carried no type. That default was a guess presented as a fact, and it is what allowed a non-image to pass the server's `image/*` check and reach a decoder that then could not read it.
- Attachments are limited to formats the server side can actually decode — PNG, JPEG, GIF, WebP, BMP, TIFF and ICO. SVG and HEIC satisfy a naive `image/*` test but cannot be decoded, and on macOS both are easy to pick by accident; they are now refused in the composer with an explanation rather than failing later.

### Fixed
- Thinking tokens are no longer dropped from the generation rate. Whether a provider folds its reasoning count into `output` or reports the two side by side varies, and this assumed the first unconditionally — so on a provider doing the second, every thinking token vanished from the total and from tok/s, and the number visibly fell the moment exact usage arrived, because the mid-stream estimate had counted them. The two readings are now told apart per turn by comparing the reported figure against the characters that actually streamed, so thinking is counted once and never twice.
- The context row truncates on one line instead of wrapping. With session totals alongside the window figure the text can outrun a narrow side panel, and wrapping pushed the composer down as you typed.

## v0.12.1

_Released 2026-09-04_

### Highlights
- Empty grey boxes no longer appear in the middle of a reply. Every code block briefly drew one while it streamed, and a model that opened a fence without filling it left one behind for good.

### Fixed
- A code fence with nothing in it yet parses to an empty `<pre><code></code></pre>`, and the stylesheet paints any `pre` in a message as a bordered, padded code box — so an empty one rendered as a stray grey bar with no content in it. This was not an edge case: every code block passed through that state, because the opening fence arrives before the body does, and the bar sat there until the first token of content landed.
- Parts that render to nothing are now hidden on the basis of what will actually be drawn, rather than whether the markdown source is blank. A lone opening fence is three non-blank characters that draw nothing, so the old source-text check passed it through — which is what let the empty box reach the screen in the first place.
- Elements that show without carrying any text — an image, a rule, a table, a task-list checkbox — are counted as visible explicitly, so a part containing only an image is not mistaken for an empty one and hidden.

## v0.12.0

_Released 2026-09-04_

### Highlights
- A llama.cpp server started with a large context is finally used at its real size. A 256K server reported 32K, and OpenCode packed and compacted against that — 87% of the window you paid GPU memory for went unused.
- This release also promotes the 0.11.x pre-release work to stable — oMLX as a recognised local runtime, and OpenCode 1.18.26.

### Added
- llama.cpp's context window is now read. It publishes neither of the fields the picker knew about — vLLM's `max_model_len` and oMLX's `max_context_length` — and instead nests the window under `meta.n_ctx` on `/v1/models`, so a llama.cpp endpoint previously reported no window at all.
- Where a llama.cpp server splits its context across slots with `--parallel N`, the per-request window is read from `/props` rather than assumed. `meta.n_ctx` is the window the whole process holds, so on a server started with `--parallel 4` it overstates what any single request gets by 4× — enough for OpenCode to build a prompt the server then refuses. The extra request is only made when a llama.cpp-shaped listing is actually seen.
- oMLX joins LM Studio, Ollama and vLLM as a detected local runtime. Because oMLX and vLLM both default to port 8000, detection reads the `/health` body for oMLX's `engine_pool` block rather than trusting the port, and a server found there is now labelled by what actually answered instead of always being offered as "vLLM".
- Models served by oMLX are read from `/v1/models/status`, which carries the metadata its OpenAI-compatible `/v1/models` surface omits — `model_type: vlm` for multimodal models, the configured `max_context_window`, and load state. A model set up by hand as a plain OpenAI-compatible endpoint is also offered this richer listing, so it is not penalised for having been typed in rather than probed.
- Where an oMLX model declares an alias, the alias is what the picker offers — that is the id its chat endpoint accepts, so selecting the on-disk name would have failed the request.

### Changed
- A local server that fixed its context window when it started is no longer shrunk to the `minContextLength` setting. That setting is a request made when a model loads, and only LM Studio has a load lifecycle to make that request of — a llama.cpp, vLLM or oMLX process was launched with `--ctx-size` (or its equivalent) and will not renegotiate, so the window it reports is the budget. Reading a 256K window and then declaring 32K to OpenCode was pure loss, and no single global setting can be right for a 256K llama.cpp server and 32K LM Studio models at the same time.
- For those servers the context picker now states the window instead of offering presets, the same way it already did for a cloud provider — the presets would have rewritten a local setting and restarted the server for no effect. LM Studio keeps its adjustable presets, and so does any endpoint that reports no window of its own, because there the setting is still the only window anyone has named.
- A window is only treated as fixed when the endpoint itself reported one. The picker also falls back to the limit written into our own generated config, which on an unreachable endpoint is just the `minContextLength` setting come back around — treating that as a reading from the server would have told you "the server says 32K, and you may not adjust it", when the setting is the one thing you can adjust.
- A local endpoint that reports vision now overrides the capability written into our own generated config. That config records an absent value as an explicit `false`, so without this an oMLX-hosted multimodal model stayed marked text-only and had images stripped before the request.
- vLLM and oMLX both advertise the served context as `max_model_len` on `/v1/models`, and that is now read. Previously the picker fell back to the `minContextLength` setting and reported a window unrelated to the server's real limit.

### Fixed
- The context meter no longer reports a window the server never agreed to. It read the `minContextLength` default whenever a runtime's context field went unrecognised, which looked like a detected capability rather than the fallback it was, and the picker did not even offer the server's real size as a preset to correct it by hand.
- The provider on/off switches in the model panel are drawn correctly again — the knob sits centred in its pill instead of riding up and out of the top edge. The track had no padding or border of its own, so the knob's top margin collapsed straight through it.
- The bundled OpenCode server moves from 1.18.17 to 1.18.26. Most relevant here - `textVerbosity` is no longer sent to OpenAI-compatible servers that reject it, a turn no longer stops early on a finish reason OpenCode does not recognise, failed subagent calls surface a resumable task id, and more network-error shapes are retried.

## v0.11.1

_Released 2026-09-02_

### Highlights
- The provider on/off switches in the model panel are drawn correctly again — the knob sits centred in its pill instead of riding up and out of the top edge.

### Fixed
- The switch inset its knob with a 3px margin, but the track around it was a plain block box with no padding or border of its own, so the knob's top margin collapsed straight through the track and was applied outside it. The knob rendered flush with the top of the pill and read as bulging out of it — measured, a 0px gap above and 6px below. The left and right insets were unaffected, because horizontal margins never collapse, which is why only the vertical looked wrong.
- The track now centres the knob itself and carries the 3px inset as its own padding, so nothing can escape it. That padding also defines the travel — a 28px track less 6px of padding leaves 22px for a 10px knob — so the switch's 12px throw still lands the knob exactly as far from the right end as it rests from the left, and the whole control now sits on the same centre line as the edit and remove buttons beside it.

## v0.11.0

_Released 2026-09-02_

### Highlights
- oMLX is now recognised as its own local runtime, so a model served through it reports its real vision support and context window instead of looking text-only with a guessed window.

### Added
- oMLX joins LM Studio, Ollama and vLLM as a detected local runtime. Because oMLX and vLLM both default to port 8000, detection reads the `/health` body for oMLX's `engine_pool` block rather than trusting the port, and a server found there is now labelled by what actually answered instead of always being offered as "vLLM".
- Models served by oMLX are read from `/v1/models/status`, which carries the metadata its OpenAI-compatible `/v1/models` surface omits — `model_type: vlm` for multimodal models, the configured `max_context_window`, and load state. A model set up by hand as a plain OpenAI-compatible endpoint is also offered this richer listing, so it is not penalised for having been typed in rather than probed.
- Where an oMLX model declares an alias, the alias is what the picker offers — that is the id its chat endpoint accepts, so selecting the on-disk name would have failed the request.

### Changed
- A local endpoint that reports vision now overrides the capability written into our own generated config. That config records an absent value as an explicit `false`, so without this an oMLX-hosted multimodal model stayed marked text-only and had images stripped before the request.
- vLLM and oMLX both advertise the served context as `max_model_len` on `/v1/models`, and that is now read. Previously the picker fell back to the `minContextLength` setting and reported a window unrelated to the server's real limit.

### Fixed
- The bundled OpenCode server moves from 1.18.17 to 1.18.26. Most relevant here - `textVerbosity` is no longer sent to OpenAI-compatible servers that reject it, a turn no longer stops early on a finish reason OpenCode does not recognise, failed subagent calls surface a resumable task id, and more network-error shapes are retried.

## v0.10.3

_Released 2026-08-29_

### Highlights
- Closing a file now actually removes it from the chat's context — no more phantom "Include open file" row, and no more stale selection riding along on your next message.

### Fixed
- The panel kept the last open file and its selection when the active editor went away, so that clicking into the composer wouldn't wipe your context. But closing a tab fires neither an editor nor a selection change, so a closed file stayed pinned forever — it showed in the + menu and was silently attached to every later prompt. Context is now re-checked against the tabs that are actually open.
- A file closed while the panel was hidden is dropped when the panel comes back, and the check runs once more at send time, so a closed file can never be attached to a prompt.

## v0.10.2

_Released 2026-08-20_

### Highlights
- Long tool commands now truncate with an ellipsis; expand the row to see the full command in a box that scrolls on its own.

### Fixed
- Tool rows are buttons, and buttons size to their content instead of their container — so a long bash command still stretched the row past the panel edge and brought the horizontal scrollbar back. Rows now pin to the panel width and the title ellipsizes like it was always meant to.
- Expanding a bash row now shows the complete command above its output, in a scrollable box, so nothing is lost to the ellipsis. Hovering a truncated title also shows the full text as a tooltip.

## v0.10.1

_Released 2026-08-16_

### Highlights
- Wide content no longer drags the whole panel sideways — long lines wrap, and diffs and code scroll inside their own box.

### Fixed
- One wide diff, code block or long path stretched the entire message column, putting a horizontal scrollbar on the panel and carrying every other message off-screen with it. Message parts can shrink again, so wide content scrolls within itself instead.
- Long unbroken tokens — file paths, URLs, base64 — now wrap inside tool rows and the slash-command help rather than widening the row.

## v0.10.0

_Released 2026-08-15_

### Highlights
- The composer is quieter. Nine controls became four — a + for context, a model chip, a permissions chip, and send — with everything else one click away in two combined menus instead of scattered across the row.
- Permission modes now read Auto, Manual and Bypass, and the mode rides the composer chip itself so a Bypass session is never quiet about it.
- Tool calls in the conversation are single quiet lines instead of boxes, each stamped with when it ran, and file edits show a real diff you can open.

### Added
- A combined model menu. Providers and models live in one popover — the provider list with its enable switches sits at the top, models refresh below it, and the context-window presets stay in the menu footer.
- A behavior menu behind the composer chip, holding agent, thinking and permissions as three sections. Agents are chips, thinking is a slider with the level in its label, and the old alt-click "show reasoning" toggle is finally a visible row.
- Collapsed-by-default edit diffs. Edit and write calls show a +N -M chip on their row; click to open the actual diff, colored with your editor's own diff palette.
- Timestamps throughout the conversation. Every tool call carries when it ran, every finished turn carries when it completed, and pauses longer than fifteen minutes get a quiet divider — so a long session reads as history. Reopening an old chat dates every turn from its real completion time.
- A ? button next to + that prints the slash-command list, now a grouped panel (built-in, from OpenCode, skills) instead of a wall of text.
- An add-context menu on the + button, listing everything extra that will be sent — attached images, the open file, and the editor selection that used to be attached invisibly.

### Changed
- One accent color, used for two things. The theme accent now paints only the send button and the focused input border; status dots, progress fills, active pills and the spinner went monochrome, so the accent means something again.
- Semantic colors collapsed to one each. Three different yellows became one warning color, two reds became one error color, and green is now reserved for a single meaning — a model ready to serve.
- The model dot has three states — dim for nothing chosen, white for chosen but not serving, green for ready.
- The status line and the Working indicator merged into one activity strip, so a running turn no longer stacks two rows above the input.
- The context meter became a 2px edge on the composer itself. It stays ambient below 70% and announces itself with a label and warning color above it.
- The per-turn stat line trimmed to four fields; the agent name, grand total and thinking share moved to its tooltip. Both it and the context meter now use the same 1024-base formatting, so one token count no longer renders as two different numbers.
- The context readout sits on the composer card's top-right line, above where you type, and is laid out in normal flow so it can never overlap a long message.
- Reasoning blocks restored from a saved conversation open collapsed and labelled with how long the model thought, instead of expanded and still saying "Thinking...".

### Fixed
- The panel could go quiet after changing permissions, the context size, or adding an agent. Those settings restart the local agent server, which comes back on a new port, and the event stream kept retrying the old one — so the panel looked connected with a model loaded but never received another event. It now re-subscribes to the new server as soon as it comes back.
- The permissions picker used to be the first control to vanish into the overflow menu on a narrow panel, hiding the one setting that most deserves to stay visible. There is no overflow menu now, and the mode rides the chip.
- Popover shadows, selection highlights and badge backgrounds used hardcoded fallbacks that ignored the active theme; they now follow theme tokens and behave in light themes.
- Only the last message of a turn had its reasoning collapsed, so earlier blocks in a multi-step turn stayed open forever.
- Three provider tests exercised a tabbed add-provider UI that no longer existed; they now drive the real flow.

### Removed
- The composer overflow menu, along with the providers pill, paperclip, thinking pill, goal button and the two dropdown pickers it used to swallow. Every one of those actions still exists — in the two menus or as a slash command.

## v0.8.0

_Released 2026-08-14_

### Highlights
- Permission levels are now yours to set. A new permissions picker in the composer chooses how often the agent asks for approval — Ask risky only (the default), Ask always, or Bypass all for full autonomy in workspaces you trust.
- Stopping a response now shows one quiet "Stopped" note instead of two harsh red "Aborted" banners.

### Added
- Permissions picker in the composer with three modes. Ask risky only keeps today's behavior (outside-the-workspace access and .env reads prompt); Ask always requires approval for every tool call; Bypass all never asks — every tool call is auto-approved. Backed by the new permissionMode setting (workspace-scoped when a folder is open, so trusting one project with Bypass doesn't leak into others), and the picker turns amber while Bypass is on as a quiet reminder.

### Changed
- Error notes in the conversation are softer. Genuine errors now render as a subtle tint derived from the theme's error color instead of the theme's solid validation fill, which in many themes was a loud salmon banner.
- Mode changes apply from the next message (the local agent server restarts with the new ruleset baked in); a chip in the chat confirms the switch.

### Fixed
- Aborting a response produced two stacked red "Aborted" alerts. OpenCode reports one stop through several channels, and two of its error shapes slipped past the dedup; all abort shapes now collapse into a single muted "Stopped" chip. A stop you asked for is not an error and no longer looks like one.

## v0.6.0

_Released 2026-08-13_

### Highlights
- /compact works again on real conversations. The request that triggers compaction was being cut off after 30 seconds, so any summarization that took longer surfaced an error — even though the compaction itself had succeeded.
- Server slash commands and skills were hitting the same 30-second cutoff mid-run. A command like /init that takes a minute now runs to completion without a spurious error.

### Changed
- /compact no longer reports failure when only the HTTP request failed. OpenCode finishes the summarization regardless of whether the panel is still listening, so a dropped request now checks the session for a new compaction marker and reports success — with the summary — when the work actually landed.

### Fixed
- /compact failed with a timeout error on any conversation large or slow enough to need more than 30 seconds to summarize. Measured against a local 27B, even a two-turn session took 49 seconds, so this affected essentially every real compaction. The conversation was compacted anyway, but the panel showed an error and no summary chip.
- Server-provided slash commands and skills aborted after 30 seconds while still running. Measured at 47 seconds for /init on a local 20B.

## v0.5.0

_Released 2026-08-12_

### Highlights
- Bundled OpenCode upgraded 1.18.11 → 1.18.17, six upstream releases of fixes verified end-to-end with zero changes to existing behavior.

### Changed
- The bundled OpenCode server is now 1.18.17. Message history is ordered by true chronology, repeated /compact keeps earlier tool-call history in summaries and produces clearer summaries on smaller models, MCP connections recover better after errors and expired sessions, transient model-server errors are retried with a cap (~5 attempts) instead of hanging the turn forever, and unknown config keys no longer risk breaking server startup.
- Every consumed endpoint and event was verified live on the new server — streaming, thinking blocks (both reasoning field styles models use), reasoning-effort variants on the wire, /compact plus post-compaction turns, session history, and permission prompts all behave exactly as before.

## v0.4.0

_Released 2026-08-05_

### Highlights
- Stable release of what landed in the 0.3.0 pre-release. Same code, now on the stable channel.
- Command-line tools the agent runs can see your real environment again. Most visibly, `gh` is authenticated - it was reporting "not logged into any GitHub hosts" on machines where `gh auth status` works fine in a terminal.
- The cause was this extension, not OpenCode. To keep its managed OpenCode server from sharing state with your own OpenCode install, the extension pins XDG_CONFIG_HOME and friends to a private directory - and every command the agent ran inherited them.
- That silently broke any tool that follows the XDG spec. `gh` reads $XDG_CONFIG_HOME/gh/hosts.yml to learn which hosts exist before it consults the keychain, so with the pin in place it concluded there were none. `helm` lost its repo list and chart cache the same way.
- Fixed without giving up the isolation - OpenCode still keeps its own state in the private directory. Only the commands the agent spawns get your real values back.

### Added
- A small OpenCode plugin ships with the extension and restores the host's XDG_DATA_HOME, XDG_CONFIG_HOME, XDG_CACHE_HOME and XDG_STATE_HOME for shell commands the agent runs.
- stdio MCP servers get the same treatment through their per-server environment map, since the plugin hook does not reach them.

### Changed
- A variable that was unset on your machine is now genuinely unset for the agent's commands rather than being set to an empty string, which is not the same thing to a tool that joins the value onto a path.
- An MCP server's own environment still wins over these values, so deliberately pointing one at a different config directory keeps working.

### Fixed
- `gh` reported not being logged in, so the agent could not file issues, open pull requests, or read anything through the GitHub CLI even on a fully authenticated machine.
- `helm` resolved HELM_CONFIG_HOME, HELM_CACHE_HOME and HELM_DATA_HOME into the extension's private directory, so repo lists and chart caches came back empty.
- Any other XDG-respecting CLI the agent invoked had the same problem, including tools invoked indirectly from a script.
- Packaging no longer picks up local agent config or generated code-graph output when the .vsix is built on a developer machine rather than in CI.

## v0.3.0

_Released 2026-08-05_

### Highlights
- Command-line tools the agent runs can see your real environment again. Most visibly, `gh` is authenticated - it was reporting "not logged into any GitHub hosts" on machines where `gh auth status` works fine in a terminal.
- The cause was this extension, not OpenCode. To keep its managed OpenCode server from sharing state with your own OpenCode install, the extension pins XDG_CONFIG_HOME and friends to a private directory - and every command the agent ran inherited them.
- That silently broke any tool that follows the XDG spec. `gh` reads $XDG_CONFIG_HOME/gh/hosts.yml to learn which hosts exist before it consults the keychain, so with the pin in place it concluded there were none. `helm` lost its repo list and chart cache the same way.
- Fixed without giving up the isolation - OpenCode still keeps its own state in the private directory. Only the commands the agent spawns get your real values back.

### Added
- A small OpenCode plugin ships with the extension and restores the host's XDG_DATA_HOME, XDG_CONFIG_HOME, XDG_CACHE_HOME and XDG_STATE_HOME for shell commands the agent runs.
- stdio MCP servers get the same treatment through their per-server environment map, since the plugin hook does not reach them.

### Changed
- A variable that was unset on your machine is now genuinely unset for the agent's commands rather than being set to an empty string, which is not the same thing to a tool that joins the value onto a path.
- An MCP server's own environment still wins over these values, so deliberately pointing one at a different config directory keeps working.

### Fixed
- `gh` reported not being logged in, so the agent could not file issues, open pull requests, or read anything through the GitHub CLI even on a fully authenticated machine.
- `helm` resolved HELM_CONFIG_HOME, HELM_CACHE_HOME and HELM_DATA_HOME into the extension's private directory, so repo lists and chart caches came back empty.
- Any other XDG-respecting CLI the agent invoked had the same problem, including tools invoked indirectly from a script.

## v0.2.1

_Released 2026-08-01_

### Highlights
- The provider on/off switch now responds the moment you click it, instead of appearing stuck while the agent restarts.
- OpenCode Zen can take a paid API key. Previously it could only ever run on its free tier.

### Added
- A paid OpenCode Zen key can be entered from the Providers panel. The row shows whether Zen is running on the free tier or your paid account, and removing the key drops back to free.

### Fixed
- Toggling a provider used to leave the switch in its old position until the agent finished restarting — seconds later — so it read as a control that did nothing. It now flips immediately, shows that work is in progress, and corrects itself if the change does not apply. A second click while one is still applying is ignored rather than queueing another restart.
- A stored Zen key survives disabling and re-enabling the provider. It was previously discarded from the panel's view while still being used, so the key was live but invisible.

## v0.2.0

_Released 2026-08-01_

### Highlights
- First release. A full coding agent in VS Code, running on whichever models you bring — cloud API keys, local servers, or both at once.
- Works before you configure anything: OpenCode's free Zen models are built in, so a fresh install answers your first question with no key and no account.
- Add a provider in two clicks — search the models.dev catalog, paste a key. 170+ providers work with no per-provider setup, because model lists, context limits, capabilities and prices all come from the provider itself.
- Local servers are first class — LM Studio, Ollama, vLLM or any OpenAI-compatible endpoint, with a one-click scan of the usual ports.

### Added
- Providers panel — configured providers with live status, searchable catalog, masked key entry, per-provider enable/disable, and edit/remove.
- Model picker grouped by provider, showing context window, vision/tool badges, and price per million tokens where a model is priced.
- LM Studio extras where they apply — loaded/unloaded state, publisher, format and quantization, load/eject from the menu, and automatic context-window management.
- Reasoning effort derived from what each model actually declares — Anthropic low/medium/high/max, OpenAI medium/high/xhigh, Auto/Off/On for most local models, hidden entirely for models that cannot reason.
- Agent panel carried over from the LM Studio edition it forks — tool cards with permission prompts, build/plan modes, live todo lists, user-defined agents and delegation, autonomous goals with an LLM judge, session history and restore, MCP servers discovered from Claude Code and VS Code configs, skills, and slash commands.
- Model picker groups collapse by provider, all but the one holding your current model — a flat list over a 300-model provider is unusable, and you can still see which model you are on.
- Known local runtimes are one click from the provider search — LM Studio, Ollama and vLLM prefill their default address, plus a Custom server row for anything else.

### Changed
- Bundled OpenCode 1.18.11, which brings three MCP fixes (stuck SSE reconnect loops, reconnecting after expired SDK sessions, legacy client compatibility), reasoning-field parsing for providers using custom field names, and correct per-SDK prompt-cache keys.
- Adding a provider is one search over both kinds. What you click decides the form — a keyed provider asks for a key, a local server asks for an address — instead of two tabs you had to choose between first.
- Models are identified as provider/model, so the same model id under two providers is never ambiguous.
- Every enabled provider is live at once — switching from a local model to Claude is a model choice, not a server switch, and keeps your session.
- The offline banner now means nothing at all can serve a model. A single local server going down while another provider works is reported on that provider's row, and on the banner only when it is the one serving your selected model.
- Cloud providers are never polled for liveness — probing a metered API would bill you to learn what the next real request reports for free.

### Fixed
- The context-window control no longer appears for models whose window is not ours to set. Choosing one on a cloud model silently rewrote the local setting and metered the usage bar against a window five times too small.
- A local server added by typing its address now has its runtime detected, so an LM Studio box elsewhere on your network keeps load/eject, context management and its identity badges instead of degrading to a plain OpenAI-compatible endpoint.
- Local servers no longer appear under "add an API key". Four models.dev entries are really local runtimes, so searching for LM Studio offered a key prompt for something that has none.
- The providers panel no longer clips its own contents. Both add-forms rendered on top of each other, which pushed the local form off the bottom and squeezed the provider list — and its enable/disable switches — out of view.

### Removed
- The single hardcoded LM Studio server, and its opencodeChat.lmStudioBaseUrl setting, replaced by the provider registry.
