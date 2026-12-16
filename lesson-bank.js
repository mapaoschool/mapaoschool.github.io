// ══════════════════════════════════════════════
// LESSON BANK ENGINE (added Nov 26 2026)
// Teaches from the teacher's own manuals/workbooks instead of AI-invented lessons.
// Data lives in bank-*.js files (window.LESSON_BANKS[subjectId]). A subject with no
// bank, or whose bank lessons are all completed, uses the normal AI tutor unchanged.
// Tapped answers are graded locally; typed/spoken answers are graded by the AI
// against the manual's answer.
// GENERAL (Nov 26 2026): works for any student and subject. Wording lives in the bank
// file (student, unit, sections, grader, gradeNote, writingStart, checkLine, notYet,
// writingHint, readOptions, sayBlank); the values below are only fallbacks.
// ══════════════════════════════════════════════
let bankState = { active:false, bank:null, lesson:null, i:0 };

// Spanish banks (Bible History, Dec 16 2026): bank.lang = 'es'
function bankIsEs(){ return !!(bankState.active && bankState.bank && bankState.bank.lang === 'es'); }
function bankT(en, es){ return bankIsEs() ? es : en; }

function bankReset(){ bankState = { active:false, bank:null, lesson:null, i:0 }; }

// lastLesson format: "Aquinas Fable 2 — Title (in progress|completed)".
// The teacher can type e.g. "Aquinas Fable 2 completed" on the Dashboard to jump ahead.
function bankPick(){
  const bank = window.LESSON_BANKS && curSubject && window.LESSON_BANKS[curSubject.id];
  if(!bank) return null;
  const last = getSession(curStudent, curSubject.id).lastLesson || '';
  const m = last.match(new RegExp(bank.marker + '\\s*(\\d+)', 'i'));
  let n = bank.lessons[0].n;
  if(m) n = /in progress/i.test(last) ? Number(m[1]) : Number(m[1]) + 1;
  const lesson = bank.lessons.find(function(l){ return l.n === n; });
  return lesson ? { bank:bank, lesson:lesson } : null;
}

function bankPosKey(){ return 'bankpos-' + curStudent + '-' + curSubject.id; }
function bankSavePos(){
  try{ localStorage.setItem(bankPosKey(), JSON.stringify({ n:bankState.lesson.n, i:bankState.i })); }catch(e){}
}
function bankLoadPos(n, max){
  try{ const p = JSON.parse(localStorage.getItem(bankPosKey())); if(p && p.n === n) return Math.min(p.i, max); }catch(e){}
  return 0;
}

function bankEsc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function bankFeedback(html, good){
  const style = good ? 'background:#1a3a22;color:#d4f0dc;border:1px solid #2d6b3a' : 'background:#2A0A08;color:#FFBBB0;border:1px solid #8B3A30';
  document.getElementById('fb-area').innerHTML = '<div class="feedback" style="' + style + ';line-height:1.7">' + html + '</div>';
  if(!good) document.getElementById('fb-area').scrollIntoView({block:'nearest'});
}
function bankTracker(){
  const sess = getSession(curStudent, curSubject.id);
  const t = 'Session ' + sess.sessionCount + ' · Last: ' + sess.lastLesson;
  ['tracker-text','tracker-text-right'].forEach(function(id){ const el = document.getElementById(id); if(el) el.textContent = t; });
}
function bankSetLastLesson(status){
  const sess = getSession(curStudent, curSubject.id);
  if(!sessionCountedThisOpen){ sess.sessionCount++; sessionCountedThisOpen = true; }
  const l = bankState.lesson;
  sess.lastLesson = bankState.bank.marker + ' ' + l.n + ' — ' + l.title + ' (' + status + ')';
  saveSession(curStudent, curSubject.id, sess);
  bankTracker();
}

// Default order of the lesson text: [heading, lesson field]. Missing fields are skipped.
const BANK_SECTIONS = [['','story'],['Moral','moral'],['Words','words'],['What Aristotle teaches','aristotle'],['What St. Thomas teaches','thomas'],['What the Bible teaches','bible'],['Then and now','thenNow']];
const BANK_GRADERS = { AL:'a high school student', FA:'an elementary student', FC:'a young elementary student', LJ:'a kindergarten student' };
function bankInitials(){ return curStudent.charAt(0) + '.' + curStudent.charAt(1) + '.'; }
function bankUnit(){ return bankState.bank.unit || 'Lesson'; }
// A wording field from the bank (or the fallback), with {n} replaced by the lesson number.
function bankWord(key, fallback){
  return String(bankState.bank[key] || fallback).replace(/\{n\}/g, bankState.lesson.n);
}
function bankLessonText(){
  const b = bankState.bank, l = bankState.lesson;
  const parts = [bankT('Hello, ', 'Hola, ') + (b.student || bankInitials()) + bankT(' Today: ', ' Hoy: ') + bankUnit() + ' ' + l.n + ', ' + l.title + '.'];
  (b.sections || BANK_SECTIONS).forEach(function(s){
    if(l[s[1]]) parts.push((s[0] ? s[0] + ': ' : '') + l[s[1]]);
  });
  // Maps (Dec 7 2026): the tutor says where each place in the lesson is (maps.js); the map shows under the lesson
  if(!bankIsEs() && typeof mapSpokenText === 'function' && typeof mapSubjectOk === 'function' && mapSubjectOk(curSubject)){
    const mt = mapSpokenText(bankMapSource(), b.student === 'L.J.' ? 2 : 3);
    if(mt) parts.push(mt);
    // Dec 11 2026: the country's language, money, government, leader and a compass tip (countries.js)
    const ct = typeof countrySpokenText === 'function' ? countrySpokenText(bankMapSource(), b.student, l.n) : '';
    if(ct) parts.push(ct);
  }
  if(typeof needsTeacherKey === 'function' && needsTeacherKey()) parts.push(teacherKeyIntro());
  return parts.join('\n\n');
}
// All the words of the lesson the student hears (title + each section): used to find places for the map.
function bankMapSource(){
  const b = bankState.bank, l = bankState.lesson;
  return [l.title].concat((b.sections || BANK_SECTIONS).map(function(s){ return l[s[1]] || ''; })).join('. ');
}
function bankNotYetText(){
  if(!workbookOn()) return "That's okay! Finish today's activity, then show it to your teacher.";
  return bankWord('notYet', "That's okay! Finish your writing, then show your workbook to your mother so she can check it.");
}

// Shows question number bankState.i with its answer buttons; returns the text to read aloud.
function bankShowQuestion(){
  const qs = bankState.lesson.questions;
  const q = qs[bankState.i];
  const label = bankT('Question ', 'Pregunta ') + (bankState.i + 1) + bankT(' of ', ' de ') + qs.length + (!workbookOn() && /^Workbook/i.test(q.part) ? '' : ' (' + q.part + ')');
  const box = document.getElementById('ai-question-box');
  // TEACH BEFORE ASKING: show the concept this question needs; read it aloud only the first time in a row
  const prev = bankState.i > 0 ? qs[bankState.i - 1].concept : '';
  const learn = q.concept ? '<div style="background:#FFF6D6;border:1px solid #E8C870;border-radius:8px;padding:10px 12px;margin-bottom:8px;font-size:13px;color:#1A1A1A;line-height:1.7;font-family:\'Lato\',sans-serif;"><strong>📘 ' + bankT('Learn first', 'Aprende primero') + '</strong><br>' + bankEsc(q.concept) + '</div>' : '';
  box.innerHTML = learn + '<div style="background:rgba(60,120,240,0.12);border:1px solid rgba(80,140,240,0.25);border-radius:8px;padding:10px 12px;margin-bottom:8px;font-size:13px;color:#1A1A1A;line-height:1.7;font-family:\'Lato\',sans-serif;"><strong>' + bankEsc(label) + '</strong><br>' + bankEsc(q.q) + '</div>';
  lastQuestion = q.q;
  const panel = document.querySelector('.tutor-right');
  if(panel) panel.scrollTop = 0;
  mcGen++; // cancels any pending AI-generated choices
  mcState = { key:mcNormalize(q.q), question:q.q, options:mcShuffle(q.options), correct:q.options[0], wrong:[], fixed:false };
  mcRender();
  bankSavePos();
  // Young students: say "blank" for the gap and read the choices in the order shown
  let spokenQ = q.q;
  if(bankState.bank.sayBlank) spokenQ = spokenQ.replace(/_{2,}/g, 'blank');
  if(bankState.bank.readOptions) spokenQ += bankT(' Your choices are: ', ' Tus opciones son: ') + mcState.options.map(function(o){ return o.replace(/\.$/,''); }).join(bankT('. Or: ', '. O: ')) + '.';
  return ((q.concept && q.concept !== prev) ? bankT('Learn first. ', 'Aprende primero. ') + q.concept + ' ' : '') + label + '. ' + spokenQ;
}

// After the last question: the written work, checked by the mother.
function bankWritingText(){
  const l = bankState.lesson;
  // Before Feb 1, 2027 only Science 2 gets here (experiment + teacher key), without the workbook
  if(!workbookOn()) return "Now do today's activity: " + l.writing + ' Show it to your teacher.';
  return (l.writingConcept ? 'Learn first. ' + l.writingConcept + ' ' : '')
    + bankWord('writingStart', 'Now open your workbook, ' + bankUnit() + ' {n}:') + ' ' + l.writing
    + (l.memorize ? ' Then memorize this: ' + l.memorize : '')
    + ' ' + bankWord('checkLine', 'Show your workbook to your mother so she can correct it.') + ' ' + bankT(NOTEBOOK_CONFIRM_Q, '¿Ya revisó tu mamá tu hoja?');
}
// Subjects with noWriting (History of Christendom, Nov 27 2026): teach and multiple choice only.
// The lesson is completed right after the last question: answer key, no mother check.
function bankFinish(prefix){
  notebookStage = 2;
  // Mark the subject done for today first, so the save below also records it in the cloud
  try{ localStorage.setItem(getDoneKey(curStudent, curSubject.id), '1'); }catch(e){}
  bankComplete();
  finishClass(); // stops the timer, shows the subject as done and closes the answer buttons
  lastQuestion = '';
  const done = keyWrapUp();
  const msg = (prefix ? prefix + ' ' : '') + done;
  document.getElementById('ai-question-box').innerHTML = '<div style="font-size:14px;color:#1A1A1A;line-height:1.8;">✅ ' + bankEsc(done) + '</div>';
  bankFeedback('✅ ' + bankEsc(msg), true);
  keyShow();
  safeReadAloud(keyReminder() ? msg + ' ' + keyReminder() : msg);
}
function bankStartWriting(prefix){
  if(bankState.bank.noWriting || (!workbookOn() && !needsTeacherKey())){ bankFinish(prefix); return; }
  notebookStage = 1;
  mcClear();
  bankSavePos();
  const needsKey = typeof needsTeacherKey === 'function' && needsTeacherKey();
  if(needsKey){
    clearInterval(classTimerInterval); classTimerInterval = null; // the experiment has no time limit
  }
  if(workbookKeyOn() && teacherKeyWaiting()){ showTeacherKeyStep(); return; }
  const text = (prefix ? prefix + ' ' : '') + bankWritingText() + (needsKey ? ' ' + teacherKeyIntro() : '');
  showNotebookMessage(text);
}

function bankAdvance(prefix){
  bankState.i++;
  if(bankState.i >= bankState.lesson.questions.length){ bankStartWriting(prefix); return; }
  const spoken = bankShowQuestion();
  safeReadAloud((prefix ? prefix + ' ' : '') + spoken);
}

// Called by handleNotebookReply() when the mother has checked the written work.
function bankComplete(){
  bankSetLastLesson('completed');
  try{ localStorage.removeItem(bankPosKey()); }catch(e){}
}

async function bankBegin(){
  const pick = bankPick();
  if(!pick) return;
  stopMicSilently();
  stopRead();
  const l = pick.lesson;
  bankState = { active:true, bank:pick.bank, lesson:l, i:bankLoadPos(l.n, l.questions.length) };
  const resuming = bankState.i > 0; // left in the middle: go straight to the pending question
  notebookStage = 0;
  sessionAskedQuestions = [];
  const lessonText = bankLessonText();
  currentLessonText = lessonText;

  const body = document.getElementById('ai-response');
  let wordIdx = 0;
  body.innerHTML = lessonText.split(/(\s+)/).map(function(part){
    if(/\S/.test(part)) return '<span class="hl-word" id="hw' + (wordIdx++) + '">' + bankEsc(part) + '</span>';
    return part.replace(/\n/g,'<br>');
  }).join('');
  document.getElementById('ai-cite').textContent = 'Source: ' + (!workbookOn() && /workbook/i.test(pick.bank.cite) ? curSubject.name : pick.bank.cite) + ', ' + bankUnit() + ' ' + l.n;
  document.getElementById('fb-area').innerHTML = '';
  document.getElementById('book-page-btn-wrap').style.display = 'none';
  document.getElementById('diag-banner').style.display = 'none';

  bankSetLastLesson('in progress');
  enableAnswerButtons();

  clearInterval(classTimerInterval); classTimerInterval = null;
  classTimerTotal = pick.bank.minutes * 60;
  classTimerSeconds = classTimerTotal;
  updateClassTimerDisplay();
  startClassTimer();

  const topBtn = document.getElementById('btn-begin-top');
  topBtn.disabled = false;
  topBtn.innerHTML = '✦ Begin Today\'s Lesson';

  if(bankState.i >= l.questions.length){ bankStartWriting(); }
  else {
    const question = bankShowQuestion();
    const spoken = resuming ? question : lessonText + '\n\n' + question;
    if(!NEEDS_GESTURE_FOR_TTS) readAloud(spoken); else promptTapToListen(spoken);
  }
  fetchImagesForLesson(bankMapSource());
}

// "Next →" button
function bankNext(){
  if(sessionEndedByTimer) return;
  // FIX (Dec 16 2026): Next cannot skip a question. A correct answer moves on by itself.
  if(notebookStage === 0 && bankState.lesson.questions[bankState.i]){
    mcRender();
    const first = bankT('Answer this question first. If you do not know it, press Reteach.', 'Primero contesta esta pregunta. Si no la sabes, presiona Reteach.');
    bankFeedback(first, false);
    safeReadAloud(first);
    return;
  }
  stopMicSilently();
  stopRead();
  answerGeneration++; // discard any answer still being graded
  document.getElementById('fb-area').innerHTML = '';
  enableAnswerButtons();
  if(notebookStage === 1){ bankStartWriting(); return; }
  if(notebookStage === 2){
    bankFeedback('✅ This lesson is finished. Well done!', true);
    return;
  }
  bankAdvance();
}

function bankHint(){
  const q = bankState.lesson.questions[bankState.i];
  if(notebookStage === 2 && bankState.bank.noWriting){ bankFeedback('✅ This lesson is finished. Well done!', true); return; }
  const hint = (notebookStage === 0 && q) ? q.hint : bankWord('writingHint', 'Look back at today’s lesson, then answer in your own words.');
  document.getElementById('fb-area').innerHTML = '<div class="feedback" style="background:#0D2040;color:#A8D0FF"><strong>' + bankT('Hint ', 'Pista ') + sessionHints + ':</strong> ' + bankEsc(hint) + '</div>';
  safeReadAloud(hint);
}

// FIX (Dec 16 2026): Reteach teaches even before the student answers. The AI explains the idea behind
// the question; without a connection, the manual's concept and reteach note are shown.
let bankReteachGen = 0;
function bankTries(q, add){
  if(!bankState.tries) bankState.tries = {};
  return (bankState.tries[bankState.i] = (bankState.tries[bankState.i] || 0) + (add || 0));
}
async function bankReteach(){
  const q = bankState.lesson.questions[bankState.i];
  if(!q || notebookStage !== 0) return;
  stopMicSilently();
  stopRead();
  enableAnswerButtons();
  mcRender();
  const myReteach = ++bankReteachGen, myAnswer = answerGeneration, mySubject = subjectGen;
  bankFeedback('<span class="spinner"></span> Preparing a different explanation...', false);
  let text = '';
  try{
    const res = await fetchWithTimeout(MC_WORKER_URL, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ model:'claude-sonnet-4-6', max_tokens:500, messages:[{role:'user',content:
`You are teaching ${bankState.bank.grader || BANK_GRADERS[curStudent] || 'a student'}, who does not know the answer to the question below and pressed Reteach, possibly before trying to answer.

LESSON:
"${currentLessonText.substring(0,6000)}"
${q.concept ? '\nCONCEPT TAUGHT: ' + q.concept : ''}
QUESTION: "${q.q}"
MANUAL ANSWER (for you only): "${q.options[0]}"
TEACHER'S RETEACH NOTE: "${q.reteach}"

The note may contain the answer: do not repeat that part.
${bankIsEs() ? 'Write in simple Latin American Spanish, addressing the student as tú.\n' : ''}In 3 to 6 short plain sentences suited to this student, teach the idea needed to answer the question: define any hard word, point to where it is in the lesson, and give one concrete example. Do not state the manual answer. Do not ask them to try first. Do not ask any question. No markdown. Stay within Traditional Catholic classical content.` }] })
    }, 30000);
    const data = await res.json();
    if(data.error) throw new Error(data.error.message);
    text = stripDirectiveTags((data.content.find(function(b){ return b.type === 'text'; }) || {}).text || '').trim();
  }catch(e){}
  // the student answered, moved on, left the subject or pressed Reteach again meanwhile
  if(myReteach !== bankReteachGen || myAnswer !== answerGeneration || mySubject !== subjectGen
     || sessionEndedByTimer || !bankState.active || bankState.lesson.questions[bankState.i] !== q || notebookStage !== 0) return;
  if(!text) text = (q.concept ? q.concept + ' ' : '') + (bankTries(q) >= 3 ? q.reteach : (q.hint || ''));
  const again = bankT('Now try the same question.', 'Ahora intenta la misma pregunta.');
  bankFeedback('<strong>📖 ' + bankT('Let me explain it another way:', 'Te lo explico de otra manera:') + '</strong><br><br>' + bankEsc(text) + '<br><br>' + again, false);
  safeReadAloud(text + ' ' + again);
}

async function bankRespond(answer, mcInfo, myGen){
  const q = bankState.lesson.questions[bankState.i];
  if(!q || notebookStage !== 0){ enableAnswerButtons(); return; }
  let verdict, comment = '';
  const canDiscuss = curSubject.id === 'AL-aesop';
  if(mcInfo){
    verdict = mcInfo.correct ? 'CORRECT' : 'WRONG';
  } else {
    bankFeedback('<span class="spinner"></span> Thinking...', true);
    ['btn-send','btn-correct','btn-partial','btn-wrong','btn-hint','btn-next','mic-btn'].forEach(function(id){
      const el = document.getElementById(id); if(el) el.disabled = true;
    });
    try{
      const res = await fetchWithTimeout(MC_WORKER_URL, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ model:'claude-sonnet-4-6', max_tokens: canDiscuss ? 700 : 300, messages:[{role:'user',content:
`Grade ${bankState.bank.grader || BANK_GRADERS[curStudent] || 'a student'}'s answer. The teacher's manual answer is the standard.

LESSON:
"${currentLessonText.substring(0,6000)}"
${q.concept ? '\nCONCEPT TAUGHT: ' + q.concept : ''}

QUESTION: "${q.q}"
MANUAL ANSWER: "${q.options[0]}"
STUDENT ANSWER: "${answer}"

Judge by meaning, not exact wording: a synonym or paraphrase of the manual answer is CORRECT.
Line 1 must be exactly one of: VERDICT: CORRECT / VERDICT: PARTIAL / VERDICT: WRONG
Then 1–2 warm sentences to the student in plain text. If PARTIAL or WRONG, do NOT reveal the manual answer. Do not ask any question. Do not start with "I".${bankState.bank.gradeNote ? '\n' + bankState.bank.gradeNote : ''}${canDiscuss ? '\n' + AESOP_DISCUSSION_RULES + '\nEXCEPTION: if the student is asking a question, objecting or giving an opinion instead of trying to answer, line 1 must be VERDICT: DISCUSS, followed by your answer in 4 to 8 plain sentences. Do not reveal the manual answer and do not ask any question.' : ''}` }] })
      }, 30000);
      const data = await res.json();
      if(myGen !== answerGeneration || sessionEndedByTimer) return;
      if(data.error) throw new Error(data.error.message);
      const txt = (data.content.find(function(b){ return b.type === 'text'; }) || {}).text || '';
      const m = txt.match(/VERDICT:\s*(CORRECT|PARTIAL|WRONG|DISCUSS)/i);
      if(!m) throw new Error('no verdict');
      verdict = m[1].toUpperCase();
      comment = stripDirectiveTags(txt.replace(/^.*VERDICT:.*$/im,'')).trim();
    }catch(e){
      if(myGen !== answerGeneration || sessionEndedByTimer) return;
      enableAnswerButtons();
      mcRender();
      bankFeedback(bankT('Connection error. You can tap an answer below — tapped answers work without the AI.', 'No hay conexión. Puedes tocar una respuesta abajo: eso funciona sin la IA.'), false);
      return;
    }
  }
  enableAnswerButtons();
  if(verdict === 'DISCUSS'){
    const reply = comment + bankT(' Now, back to our question.', ' Ahora volvamos a nuestra pregunta.');
    mcRender();
    bankFeedback('💬 ' + bankEsc(reply), true);
    safeReadAloud(reply);
    return;
  }
  if(verdict === 'CORRECT'){
    const praise = bankT('Correct! ', '¡Correcto! ') + (comment || bankT('The answer is: ', 'La respuesta es: ') + q.options[0].replace(/\.$/,'') + '.');
    bankFeedback('✅ ' + bankEsc(praise), true);
    bankAdvance(praise);
  } else {
    const msg = (verdict === 'PARTIAL' ? bankT('Almost. ', 'Casi. ') : bankT('Not quite. ', 'Todavía no. ')) + (comment ? comment + ' ' : '') + (bankTries(q, 1) >= 3 ? q.reteach : (q.hint ? bankT('Hint: ', 'Pista: ') + q.hint : '')) + bankT(' Try the same question again, or press Reteach.', ' Intenta otra vez la misma pregunta, o presiona Reteach.');
    mcRender();
    bankFeedback(bankEsc(msg), false);
    safeReadAloud(msg);
  }
}

// ══════════════════════════════════════════════
// LITERARY CONCEPTS (Dec 2 2026): every English Literature class (all students) teaches
// one concept, from easy to hard. The next concept comes on a new day, only after the
// class with the current one was finished. After the last one: a second, deeper round.
// Progress is saved to the cloud (row 'XX' + 'litconcept'), so it follows the student. [name, simple meaning, high school meaning]
// ══════════════════════════════════════════════
const LIT_CONCEPTS = [
  ['Story','A story tells what happens to someone.','A narrative is an account of connected events told by a narrator.'],
  ['Author','The author is the person who wrote the story.','The author writes the work and is not the same as the narrator, who tells it.'],
  ['Character','A character is a person or animal in the story.','Characters are revealed by what they say, do and choose, and by what others say of them.'],
  ['Setting','The setting is where and when the story happens.','Setting is time, place and custom, and it shapes what characters can do.'],
  ['Beginning, middle and end','A story starts, then things happen, then it finishes.','Aristotle teaches that a whole plot has a beginning, a middle and an end.'],
  ['Plot','The plot is what happens, in order, and why.','Plot is the arrangement of events by cause and effect.'],
  ['Main character','The main character is the one the story is mostly about.','The protagonist is the central character whose choices drive the action.'],
  ['Problem and solution','The problem is the trouble; the solution is how it gets fixed.','Conflict is the struggle that drives the plot: with another person, with nature, or within oneself.'],
  ['Helper and enemy','Some characters help the main character and some work against him.','The antagonist opposes the protagonist; a foil shows a character by contrast.'],
  ['Feelings and traits','A trait is what someone is like, such as brave or kind.','Characterization may be direct (stated) or indirect (shown).'],
  ['Virtue and vice','A virtue is a good habit; a vice is a bad habit.','Virtue is a habit of choosing well, a mean between excess and defect.'],
  ['Lesson of the story','The moral is the good thing a story teaches us.','Theme is the central truth about human life a work shows, said as a full sentence, not one word.'],
  ['Narrator','The narrator is the voice that tells the story.','Point of view may be first person, third person limited or omniscient.'],
  ['Description','Describing words help us see the story in our mind.','Imagery is language that appeals to the senses.'],
  ['Comparison with like or as','A simile says one thing is like another.','A simile compares with like or as; an epic (Homeric) simile is long and developed.'],
  ['Metaphor','A metaphor says one thing is another to show how they are alike.','A metaphor compares without like or as.'],
  ['Personification','Personification makes a thing or animal act like a person.','Personification gives human qualities to what is not human.'],
  ['Rhyme and rhythm','Rhyme is words that sound alike at the end; rhythm is the beat.','Meter is the measured pattern of rhythm; Homer composed in dactylic hexameter.'],
  ['Kinds of stories','There are fables, fairy tales, legends, myths and true stories.','Genre is a kind of literature with its own conventions: epic, tragedy, comedy, lyric, novel, romance.'],
  ['Dialogue','Dialogue is the words characters say to each other.','Dialogue and speeches reveal character and move the action.'],
  ['Clues about what comes next','Sometimes a story gives a hint of what will happen.','Foreshadowing is a hint of later events.'],
  ['The most exciting part','The climax is the biggest, most exciting moment.','Plot structure: exposition, rising action, climax, falling action, resolution.'],
  ['Symbol','A symbol is a thing that stands for a bigger idea.','A symbol is a concrete thing that also signifies something beyond itself.'],
  ['The hero','A hero does what is good even when it is hard.','The epic hero is of great stature, with great virtues and grave flaws; compare him with the saint.'],
  ['The journey','In many stories someone goes away, faces trouble and comes home.','The quest is a journey toward a goal that changes the one who makes it.'],
  ['Irony','Irony is when what happens is the opposite of what we expect.','Irony may be verbal, situational or dramatic.'],
  ['Allegory','Some stories have a second, hidden meaning.','Allegory is a sustained second meaning; Tolkien disliked it and preferred applicability.'],
  ['Tone and mood','Mood is how a story makes us feel.','Tone is the author\'s attitude; mood is the feeling produced in the reader.'],
  ['Happy and sad endings','Some stories end happily and some sadly.','Tragedy moves pity and fear; Tolkien named the sudden happy turn eucatastrophe.'],
  ['Truth, goodness and beauty','A good story helps us love what is true, good and beautiful.','Judge a work by the truth it shows, the goodness it makes lovable and the beauty of its form.']
];
const LIT_IDS = ['AL-iliad','FA-hobbit','FC-narnia','LJ-narnia'];

// Concept state travels in the normal progress table. sessionCount only counts saves,
// so the newest copy wins when it is loaded on another device.
function litState(student){
  try{ return Object.assign({ i:0, day:'', finished:false }, JSON.parse(getSession(student, 'litconcept').lastLesson)); }
  catch(e){ return { i:0, day:'', finished:false }; }
}
function litSave(student, state){
  const row = getSession(student, 'litconcept');
  row.sessionCount = (row.sessionCount || 0) + 1;
  row.lastLesson = JSON.stringify(state);
  saveSession(student, 'litconcept', row);
}

function litConceptBlock(){
  const s = litState(curStudent);
  const today = getDoneKey(curStudent, curSubject.id);
  if(s.finished && s.day !== today){ s.i++; s.finished = false; }
  if(s.day !== today){ s.day = today; litSave(curStudent, s); }
  const n = LIT_CONCEPTS.length, c = LIT_CONCEPTS[s.i % n], high = curStudent === 'AL';
  const level = { AL:'a high school student: precise terms and analysis', FA:'an elementary student: simple words', FC:'a 2nd-grade student: very simple words, short sentences', LJ:'a kindergarten student: tiny sentences and a playful example' }[curStudent];
  const learned = LIT_CONCEPTS.slice(0, Math.min(s.i, n)).slice(-5).map(function(x){ return x[0]; }).join(', ');
  return '\n\nLITERARY CONCEPT OF TODAY (' + (s.i % n + 1) + ' of ' + n + '): ' + c[0] + '. Meaning: ' + (high ? c[2] : c[1])
    + '\nTeach it to ' + level + '. Right after confirming last time and BEFORE the reading, explain it in 2-4 sentences with one example. After the reading, your FIRST question asks the student to find or use this concept in today\'s reading. Keep practising it in later questions.'
    + (learned ? ' Concepts already learned (review one briefly when it fits): ' + learned + '.' : '')
    + (s.i >= n ? ' This is a second round: go deeper than the first time and connect it with earlier concepts.' : '')
    + ' The source lock applies to the story text; this concept explanation is allowed.';
}

// The app's functions are defined after this file loads, so hook in once the page is ready.
document.addEventListener('DOMContentLoaded', function(){
  // A finished literature class is remembered in the concept state.
  const save = window.saveSession;
  window.saveSession = function(student, subjectId, data){
    save(student, subjectId, data);
    if(LIT_IDS.indexOf(subjectId) > -1 && isDone(student, subjectId)){
      const s = litState(student);
      if(s.day === getDoneKey(student, subjectId) && !s.finished){ s.finished = true; litSave(student, s); }
    }
  };
  const begin = window.beginSession;
  window.beginSession = async function(){
    const gen = subjectGen;
    if(window._cloudSyncPromise){ try{ await window._cloudSyncPromise; }catch(e){} }
    // Fetch the newest progress from the cloud before every lesson (the app may have been open for days)
    try{ await Promise.race([loadSessionsFromSupabase(), new Promise(function(ok){ setTimeout(ok, 5000); })]); }catch(e){}
    if(gen !== subjectGen) return;
    if(curSubject && LIT_IDS.indexOf(curSubject.id) > -1){
      if(curSubject.basePrompt === undefined) curSubject.basePrompt = curSubject.prompt;
      curSubject.prompt = curSubject.basePrompt + litConceptBlock();
    }
    return begin.apply(this, arguments);
  };
});
