# PROTECTED addendum — Rule 20: read-aloud highlight, end of class, switching subjects (Dec 1 2026)

Status: delivered in chat Dec 1 2026 (`index.html` + `lesson-bank.js`, based on GitHub commit 19317a0). Upload by Maria NOT yet confirmed: after she says "listo", compare GitHub with these rules.

* Highlight: the word is found from the voice's position in the text (`charIndex` → `wordAt` / `markWord`), never by counting `onboundary` events. Voices with no events use the timed fallback (still activates at 600 ms the first time), weighted by word length and punctuation, pace learned per voice+speed (`ttsPace`, `ttsNoEvents`). Re-reads use `screenText()` (keeps line breaks), not `textContent`.
* End of class: `finishClass()` runs when the mother confirms the notebook and at the end of `noWriting` lessons: stops the timer, marks done, closes answer controls and Begin. Time-up uses `closeClassControls()`. `startClassTimer()` does nothing after a class has ended. `isNotebookReply()` accepts the notebook question even without the `[NOTEBOOK]` tag.
* Switching: `dropPreviousLesson()` (in `openSubject`, `goSubjects`, `goHome`) clears queued read-aloud text, mic, timer, and bumps `subjectGen`; every AI call must ignore a reply when `subjectGen` changed.
* `STAY_ON_SUBJECT` is in the `nextQuestion()` and `respondToAnswer()` prompts; their lesson context is 6000 characters.
* Verification grep, plus: `dropPreviousLesson`, `finishClass`, `markWord`, `subjectGen`.
* Tested headless with a simulated voice and stubbed AI (24 checks passed). Not tested: real voices, live AI, devices.
* Open: confirm with Maria what F.C. sees when he "leaves the subject" (jumps to subject list / page reloads / tutor changes topic), on which device and subject.
* Note: F.C. literature is `FC-narnia` (override), not a copy of `FA-hobbit`.
