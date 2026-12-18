---
name: clickable-next-steps
description: Makes every next step and to-do start with one click, filled in as far as possible. Use whenever writing a next step, a to-do, a task or an action for the user, in a chat reply, an artifact (board, dashboard, checklist), a skill's output, a file or a message draft, and when asked to make an existing to-do list or board clickable.
---

# Clickable next steps

The goal is to make the next action as automated and easy as possible to
complete. This holds wherever a next step or a to-do is written: the end of a
reply, a board or another artifact, a skill's output, a file. It needs no
particular answer layout.

## The rule

1. **Every step with a place is a clickable link.** The step's own words are
   a link to the most direct thing known: a web page
   (`[Open claude.ai/code](https://claude.ai/code)`), a payment or booking
   link, a chat with the draft typed in, a file. Never "in your browser, open
   X" as plain text.
2. **Every to-do opens with the first physical action and its place:** "Open
   Skyscanner, Madrid to Lisbon, Fri 5 to Sun 7 Mar (link)", not "book the
   flights". Verbs that happen only in the head (pick, decide, think about,
   consider, review, check) never stand alone: say what to click or type once
   they have decided, and give the words to type.
3. **Prefill the link with what is known:** airports, dates, passengers, the
   search term, the recipient and subject of an email. Use only what the user
   gave or what is in their files; leave out what is unknown rather than
   guess.
4. **A next step must be one click or one paste.** Work for Claude carries
   the exact text to paste into a session, naming the file to open.
5. **No link exists** (a shop visit, a call with no number): plain words.
6. **No personal data in a link** beyond what the action needs (no ID, card
   or account numbers ever).

## What each kind of step carries

Every step that is the user's carries everything needed, so they never look
anything up.

| The act | What the step carries |
|---|---|
| Send a message | A link that opens the right chat with the draft typed in (below), and the draft text itself |
| Send an email | A link that opens a new email with the recipient, subject and text filled in, and the draft text itself |
| Call | An online form, a chat or an email route first, if there is one. For the call: the number, the opening hours, a script in the right language, what they will ask for (contract number, reference), and what to say if the first route fails |
| Pay | The exact page, the amount, the reference. The user enters the payment themselves |
| Book | A search link with places and dates filled in, the option Claude would take with its price and when it was seen, and one alternative |
| Fill in a form | The link and a cheat sheet: field by field what to type (secrets as "from your password manager") |
| Decide | The options, Claude's pick first, and what each choice starts |
| Read or approve | The file as a link, the exact section, the minutes it takes |
| Go somewhere | The address as a map link, opening hours, what to bring |
| Put in the calendar | An `.ics` file: one click adds it |

## A message to send is one tap from sent

Whenever a step asks the user to send something, the step's own words are a
link that opens the right chat or mail with the draft already typed in, and
their only act is pressing send:

- **WhatsApp, one person:** `[Open chat with <name>, draft typed in](https://api.whatsapp.com/send/?phone=<digits, country code first>&text=<draft, UTF-8 url-encoded>)`.
  The number comes from the user or their contacts, never a guess. Not
  `wa.me` (turns emoji into "?") and not `whatsapp://` (often not drawn as a
  link).
- **WhatsApp group** (no link opens a group with text): `[Open WhatsApp with the draft, pick "<group name>"](https://api.whatsapp.com/send/?text=<draft>)`,
  which opens WhatsApp's chat picker with the text filled in. Name it that
  way in the step: "tick "<group name>" in the pop-up, then Send".
- **Brackets in a draft are always encoded: `(` as `%28`, `)` as `%29`.** A
  raw bracket breaks the markdown link. Check every send link for `(` and `)`
  before writing it.
- **Email:** Gmail:
  `https://mail.google.com/mail/?authuser=<the user's Gmail address>&view=cm&fs=1&to=<to>&su=<subject>&body=<body>`
  (or the link to a draft already saved in Gmail); Hotmail or Outlook:
  `https://outlook.live.com/mail/0/deeplink/compose?to=...&subject=...&body=...`.
  Label: "Open the email to <name>, draft typed in".
- The draft text is also shown next to the link, so the user can read it
  first, in their voice and the chat's language.
- **A to-do inside the draft is actionable for its reader too.** When the
  message asks the recipient to do something online, the draft gives the
  direct link to the page and the clicks in order, numbered, with the exact
  button names and any reference number. Never a menu path alone.

## In a Claude session

**A place inside Claude (a Terminal tab, the browser pane): open it for the
user and say where it is, every time.** Whenever a step sends them to a
Terminal tab or the browser pane, Claude in that same turn: (a) brings it to
the front itself (`mcp__ccd_view__show_pane`, with the `tab_id`); (b) writes
in the step that it is a panel inside the Claude window, not the Mac's
Terminal app, with the tab's exact title and the line they will see there;
(c) gives a clickable link to the tab
(`[Terminal tab "<title>"](#terminal/<tab_id>)`).

**With the `answer-layout` package:** a file, and the link to a tab, stay
links under Files, and Next names them.

## In an artifact (a board, a checklist, a dashboard)

1. Each task has its click as a button or link, with a label that says what
   it opens ("Open chat with <name>", "Write in Outlook"), and a "Copy draft"
   button when there is a message to send.
2. Use `https:` links. `whatsapp://`, `mailto:`, `tel:` and `claude://` links
   may do nothing from an artifact.
3. A step for Claude gets a button that copies the exact prompt to paste into
   a new session.
