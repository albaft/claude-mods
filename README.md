# Two packages for Claude on a Mac

Made for the Claude desktop app (Code tab). Take one or both: neither needs the other.

| Package | What it does | What's in it |
|---|---|---|
| **1. Answer layout** | Every reply in the same order: a **▸ Working** button that folds away the progress, a bigger **Answer**, then **Files** and **Next**, each in its own box. Files are clickable: a `.md` opens inside Claude, anything else (PDF, HTML, Excel, image) in your Mac's default app, and a right-click offers "Show in Finder" | Rules: [answer-layout.md](answer-layout/answer-layout.md). Mods: `working-fold` and `answer-heading` |
| **2. Clickable next steps** | Every next step and to-do starts with a click: the right page, the right chat with the draft typed in, a search already filled in | Rules: [SKILL.md](clickable-next-steps/SKILL.md). Plugin `clickable-next-steps`: the same rules as a skill, and a mod that opens the links in WhatsApp or your browser |

## What they look like

### 1. Answer layout

![A Claude reply in the answer layout: a folded Working button, then Answer, Files and Next each in a box, with a right-click menu "Show in Finder" on a file](examples/answer-layout.png)

### 2. Clickable next steps

![Three to-dos without and with clickable next steps: each one becomes a link that opens the chat, the flight search or the email already filled in](examples/clickable-next-steps.png)

Both pictures are drawn examples with made-up content.

## Install: paste a prompt into Claude

Open a new session in the Claude desktop app (Code tab, on your Mac, not in the cloud), and paste the prompt for the package you want. Start a new session afterwards.

### 1. Answer layout

```text
Set up the "Answer layout" package from https://github.com/albaft/claude-mods for me.
1. Download the repo into a temporary folder, read the answer-layout rules and the two mods (working-fold and answer-heading), and tell me in a few lines what they do and whether anything looks unsafe. Wait for my yes.
2. Save answer-layout/answer-layout.md, word for word, as ~/.claude/rules/answer-layout.md. If my CLAUDE.md or rules already say how answers should look, show me the conflict first.
3. Install the two mods for my user: claude plugin marketplace add albaft/claude-mods, then claude plugin install working-fold@alba-mods and claude plugin install answer-heading@alba-mods. If "claude" isn't found, use the newest one inside ~/Library/Application Support/Claude/claude-code/.
4. Check that all three are in place and tell me to open a new session.
```

### 2. Clickable next steps

```text
Set up the "Clickable next steps" package from https://github.com/albaft/claude-mods for me.
1. Download the repo into a temporary folder, read everything in clickable-next-steps, and tell me in a few lines what it does and whether anything looks unsafe. Wait for my yes.
2. Save clickable-next-steps/SKILL.md, word for word, as ~/.claude/rules/clickable-next-steps.md, so it applies in every session.
3. Install the plugin for my user, so links open in WhatsApp or my browser: claude plugin marketplace add albaft/claude-mods, then claude plugin install clickable-next-steps@alba-mods. If "claude" isn't found, use the newest one inside ~/Library/Application Support/Claude/claude-code/.
4. Ask me if I have a to-do list, a board (artifact) or a skill it should apply to as well. If I do, show me what you'd change there before changing it.
5. Check that the rules file and the plugin are in place and tell me to open a new session.
```

**Only for one thing, not for every session?** Paste this instead: `Read clickable-next-steps/SKILL.md in https://github.com/albaft/claude-mods and apply it to <my to-do list, board or skill>.` Or install only the plugin: Claude then uses the rules when a task needs them.

## Good to know

- **Package 1:** the mods draw the layout and the rules make Claude write it, so you need both. `working-fold` also works alone.
- **Package 2** opens links in WhatsApp or your browser by itself, with or without package 1. A web link in the same paragraph as a file link or a code block, or between two of them, opens in the app's side panel.

## Known limits of the mods

- A grey line that groups several steps ("Ran 2 commands") stays visible under a closed Working on the desktop app: the app draws it whatever the mod returns.
- A turn whose context is compacted partway through does not fold: its updates and grey lines stay visible.
- Changing a mod during a turn can upset that turn's fold. Update between turns, then restart.
- WhatsApp and web links open outside the Claude app on a Mac only, and only links up to 2,048 characters. Links to Claude artifacts stay in the app.

Hidden rows are drawn as zero-height boxes, a technique from the "textless" mod in [HeyCubit/effortless](https://github.com/HeyCubit/effortless). That is what removes the empty gaps under a closed Working.

## Update

Paste into Claude: `Update the packages I have from https://github.com/albaft/claude-mods: the rules files in ~/.claude/rules and the mods. Show me what changed first.`

By hand, for the mods: `claude plugin marketplace update alba-mods`, then `claude plugin update <name>@alba-mods` for each one you have, then restart the session.
