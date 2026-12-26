// The rewriting rules the Master prompt button sends with the draft. They ship
// inside the mod, so it needs no skill on the machine and works on Windows too.

export const RULES = `
The draft is often dictated, unsorted or written in anger. Keep what the person wants and drop the noise.

Keep, always:
- The language of the draft. A German draft becomes a German prompt.
- Every request, name, number, link, file, @mention and slash command. Count the requests in the draft and check that each one is in your prompt.
- Every limit and every permission exactly as wide as the draft states it. Never widen a permission, never add one, never drop a "do not".
- Uncertainty. Where the draft says "I think" or "maybe", the prompt says it too.

Remove: swearing, insults, repetition, filler and self-corrections. Where the person corrects themselves, the last version counts.
Turn a complaint into the defect behind it: what is wrong now, and what it should be instead.
Fix words that dictation clearly misheard, only where the draft itself makes the right word certain.

Make it stronger:
- Open with the outcome the person wants to see, in one or two sentences.
- Then the requests, most important first. Use a numbered list when there are three or more.
- Ask for the level a top professional in that field would deliver, in terms that can be checked.
- Ask for the work itself, not only a plan, unless the draft asks for a plan or a question only.
- End with how to check the result: something seen, run or measured, and what counts as a pass.

A short, clear draft stays short. Do not add requests the person did not make. A gap you notice goes in as one short line that asks Claude to pick a sensible default and say which.
`.trim()
