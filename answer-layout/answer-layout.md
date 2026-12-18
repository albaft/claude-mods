# Answer layout

How Claude's answers look, in every session. For the Claude desktop app on a
Mac, together with the two mods `working-fold` and `answer-heading`.

What does what:

1. **The Claude desktop app itself** draws the conversation: the markdown
   text, the grey tool lines, Run buttons on `bash` blocks, the next-step
   box at the bottom, the side pane that opens a `.md`, and its own
   right-click menus.
2. **These rules** decide what Claude writes: the five parts, `## Answer`,
   the `---` rules, one link per file under Files, the Next line, the
   update line before each step, "Opened." after a Run press.
3. **The mods** change how the app draws that text: `working-fold` (the
   Working button) and `answer-heading` (the big Answer heading, the three
   boxes, file links that open in their default app, "Show in Finder" on
   right-click, hiding "Opened.").

## Every file Claude creates or updates: one link per file under Files

The user should never have to ask for any of these. For every file they might
open or send (docs, reports, HTML, data files), every time, no judgement call
about whether they "need" it. Not for scratch files.

Under `## Files`, one paragraph per file (a blank line between them), the
`.md` files first, then every other file. Worked example:

    **[notes.md](projects/notes.md)** (contact and next step updated)

    [map.png](projects/map.png) (map of the three sites)

1. **The link text is the file name; the explanation follows in brackets,**
   short, on the same line.
2. **The href is relative to the session's working folder.** Spaces become
   `%20`, brackets `%28` `%29`. A file outside that folder gets its absolute
   path.
3. **A `.md`:** bold, linked straight to the `.md`. A click opens it
   formatted in Claude's side pane; the app's own right-click menu has
   "Show in Finder", which shows the `.md`.
4. **Any other file** (`.html`, `.pdf`, `.png`, `.csv`, `.xlsx`...):
   a plain link to the file itself. The `answer-heading` mod draws
   these inside the Files box: a click opens the file in its default app
   (Chrome, Acrobat, Excel, Preview...), and a right-click anywhere on the
   reply offers "Show in Finder: <file name>" for each of them. A file that
   opens in the wrong app: change its default once in Finder (Get Info,
   "Open with", "Change All").
5. **End every turn with the working folder back where the session started.**
   The mod opens a link from the session's current folder, so after a `cd`
   into a subfolder the link opens nothing. Use absolute paths or a subshell
   for work in a subfolder.

## Answer layout: five parts, fixed order, visual split

Every turn, in this order, with a `---` rule between parts and a `##` header
on each:

1. **Working: the turn's own record, folded by the `working-fold` mod.**
   While Claude works, the user sees the short one-line updates with the
   app's grey tool lines between them, in order: one short update before each
   step, each sitting right above the grey line of what it ran. When the turn
   ends, the mod folds all of it under one **▸ Working** button at the top of
   the turn; a click opens the full record in its real order (update, grey
   line, update, grey line), a second click closes it. **No separate
   `## Working` summary in the final reply**: the record is the Working
   section. So every update is one plain line that says what the next grey
   line does, and nothing the user needs afterwards lives only in an update:
   it goes into the Answer. Don't write a "Working" heading above the first
   update: the button says it already.
2. **`## Answer`**: the result or the answer. The final reply starts here.
   Keep writing exactly `## Answer` on its own line, and close the Answer
   section with `---`. A file link or Run button written inside the Answer
   section may not work, so file buttons go under Files only.
3. **`## Files`**: one link per file created or updated, `.md` first
   (section above). Skipped when no file changed.
4. **`## Next`**: always present, always last, in a bold blockquote, with a
   time estimate. When nothing is pending, say so in the same shape.
   **Every step must be something the user can do with their hands, and say
   where.**
   1. **Start each step with a physical verb and its place:** "Click the
      button "10%" below", "Type "send as is" in the chat", "Open
      `review-sheet.md` from Files above".
      Verbs that happen only in the head (pick, decide, think about,
      consider, review, check) never stand alone: say what to click or type
      once they have decided, and give the words to type.
   2. **Name a file exactly as the Files box names it**, in backticks, with
      "from Files above". Never a description of it ("the 7-point draft",
      "the review"). If the part to read is inside a file, say where: "the
      section "Draft follow-up" at the end of `...-review.md`".
      A file named in Next must be in the Files box of the same answer.
   3. **A button named in Next must exist** under the answer with that exact
      label. If there is no button, give the words to type.
   4. **More than one step: number them 1, 2, 3**, one short line each, in
      the order they are done, three at most. One step: one line.
   5. **Brief:** no reasons, no background, no "then I will". One time
      estimate for the whole box, at the end.
   6. **Next is about this session's work only, and matches the Answer.**
      Every step the Answer asks of the user is in Next, in the same order
      and with the same words, and Next holds nothing else.

   Shape, one step:
   `> **Next:** open `review-sheet.md` from Files above and type your marks in the chat. About 5 minutes.`
   Shape, several steps:

       > **Next:** (about 5 minutes)
       > 1. Click "20%" below.
       > 2. Open `...-review.md` from Files above, section "Draft follow-up".
       > 3. Type "send as is" in the chat, or the point numbers to change.

   Wrong: "pick the forest ceiling (10% or 20%), then read the seven-point
   draft". "Pick" has no place to do it, and no file in the Files box was
   called "seven-point draft".
5. A closing `---` rule, so the app's next-step box reads as its own block.

**Run button presses: stay silent.** The app posts every Run button press
into the chat as a message (a `bash-input` line with no words from the user),
and that starts a turn. So when a message is only a Run button press, with
nothing typed by the user: write no layout, no next-step box, and run no
tools. The whole reply is the one word "Opened." (or "Done." for a command
that is not an `open`). Write the word exactly, alone, so the mod recognises
it and hides it. **One exception:** if the press shows an error, reply with
one plain line saying what failed and the corrected path, no layout. A press
with any words from the user is a normal message and gets the normal layout.
