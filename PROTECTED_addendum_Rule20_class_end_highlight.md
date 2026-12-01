# PROTECTED addendum — Rule 20: read-aloud highlight, end of class, switching subjects (Dec 1 2026)

Status: ON GITHUB. Maria uploaded Dec 1 2026 13:47 (commit e8f067f); `index.html` and `lesson-bank.js` compared and identical to the delivery. Base was commit 19317a0. Project knowledge copies of the app files may be older: edit from GitHub.

* Highlight: the word is found from the voice's position in the text (`charIndex` → `wordAt` / `markWord`), never by counting `onboundary` events. Voices with no events use the timed fallback (still activates at 600 ms the first time), weighted by word length and punctuation, pace learned per voice+speed (`ttsPace`, `ttsNoEvents`). Re-reads use `screenText()` (keeps line breaks), not `textContent`.
* End of class: `finishClass()` runs when the mother confirms the notebook and at the end of `noWriting` lessons: stops the timer, marks done, closes answer controls and Begin. Time-up uses `closeClassControls()`. `startClassTimer()` does nothing after a class has ended. `isNotebookReply()` accepts the notebook question even without the `[NOTEBOOK]` tag.
* Switching: `dropPreviousLesson()` (in `openSubject`, `goSubjects`, `goHome`) clears queued read-aloud text, mic, timer, and bumps `subjectGen`; every AI call must ignore a reply when `subjectGen` changed.
* `STAY_ON_SUBJECT` is in the `nextQuestion()` and `respondToAnswer()` prompts; their lesson context is 6000 characters.
* Verification grep, plus: `dropPreviousLesson`, `finishClass`, `markWord`, `subjectGen`.
* Tested headless with a simulated voice and stubbed AI (24 checks passed). Not tested: real voices, live AI, devices.
* F.C. detail (Dec 1): the subject restarts by accident while scrolling up and down. Possibly pull-to-refresh (not verified on the device). Maria: do nothing about it.
* Note: F.C. literature is `FC-narnia` (override), not a copy of `FA-hobbit`.
