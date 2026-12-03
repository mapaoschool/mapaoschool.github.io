// ══════════════════════════════════════════════
// ITALIAN FOR BEGINNERS: F.A., F.C., L.J. (Dec 3 2026). Fixed lessons, multiple choice,
// Spanish as the bridge. Uses the lesson-bank engine. A.L.'s class (italian.js) is separate.
// Words: [Italian, say it, Spanish, English, picture]
// ══════════════════════════════════════════════
(function(){
const THEMES = [
 ['Greetings',[['ciao','CHOW','hola / chao','hello, bye','👋'],['buongiorno','bwohn-JOR-noh','buenos días','good morning','🌅'],['buonanotte','bwoh-nah-NOHT-teh','buenas noches','good night','🌙'],['grazie','GRAH-tsyeh','gracias','thank you','🎁'],['arrivederci','ahr-ree-veh-DEHR-chee','adiós','goodbye','🚪']]],
 ['Yes, no, please',[['sì','SEE','sí','yes','✅'],['no','NOH','no','no','❌'],['per favore','pehr fah-VOH-reh','por favor','please','🙏'],['prego','PREH-goh','de nada','you are welcome','😊'],['scusa','SKOO-zah','perdón','sorry','🙇']]],
 ['My family',[['la mamma','lah MAHM-mah','la mamá','mom','👩'],['il papà','eel pah-PAH','el papá','dad','👨'],['il fratello','eel frah-TEHL-loh','el hermano','brother','👦'],['la sorella','lah soh-REHL-lah','la hermana','sister','👧'],['la nonna','lah NOHN-nah','la abuela','grandmother','👵']]],
 ['Numbers 1 to 5',[['uno','OO-noh','uno','one','1️⃣'],['due','DOO-eh','dos','two','2️⃣'],['tre','TREH','tres','three','3️⃣'],['quattro','KWAHT-troh','cuatro','four','4️⃣'],['cinque','CHEEN-kweh','cinco','five','5️⃣']]],
 ['Colors',[['rosso','ROHS-soh','rojo','red','🔴'],['blu','BLOO','azul','blue','🔵'],['verde','VEHR-deh','verde','green','🟢'],['giallo','JAHL-loh','amarillo','yellow','🟡'],['bianco','BYAHN-koh','blanco','white','⚪']]],
 ['Animals',[['il cane','eel KAH-neh','el perro','dog','🐶'],['il gatto','eel GAHT-toh','el gato','cat','🐱'],['il pesce','eel PEH-sheh','el pez','fish','🐟'],["l'uccello",'loo-CHEHL-loh','el pájaro','bird','🐦'],['il cavallo','eel kah-VAHL-loh','el caballo','horse','🐴']]],
 ['Food',[['il pane','eel PAH-neh','el pan','bread','🍞'],["l'acqua",'LAHK-kwah','el agua','water','💧'],['il latte','eel LAHT-teh','la leche','milk','🥛'],['la mela','lah MEH-lah','la manzana','apple','🍎'],["l'uovo",'LWOH-voh','el huevo','egg','🥚']]],
 ['Prayer words',[['Dio','DEE-oh','Dios','God','✨'],['Gesù','jeh-ZOO','Jesús','Jesus','✝️'],['Maria','mah-REE-ah','María','Mary','👑'],['la chiesa','lah KYEH-zah','la iglesia','church','⛪'],["l'angelo",'LAHN-jeh-loh','el ángel','angel','👼']]]
];
const STUDENTS = {
  FA:{ name:'F.A.', words:5, options:4, minutes:15, grader:'an elementary beginner in Italian' },
  FC:{ name:'F.C.', words:4, options:3, minutes:15, grader:'a young elementary beginner in Italian', readOptions:true },
  LJ:{ name:'L.J.', words:3, options:3, minutes:10, grader:'a kindergarten beginner in Italian', readOptions:true }
};
function lessons(id){
  const s = STUDENTS[id], little = id === 'LJ';
  return THEMES.map(function(theme, t){
    const words = theme[1].slice(0, s.words);
    // wrong choices come from the same theme
    function opts(w, show){ return [show(w)].concat(theme[1].filter(function(x){ return x !== w; }).slice(0, s.options - 1).map(show)); }
    const english = function(w){ return w[4] + ' ' + w[3]; };
    const italian = function(w){ return (little ? w[4] + ' ' : '') + '«' + w[0] + '»'; };
    const teach = function(w){ return w[4] + ' «' + w[0] + '» (say: ' + w[1] + ') = ' + w[2] + ' = ' + w[3] + '.'; };
    const questions = words.map(function(w){
      return { part:'Listen', concept:teach(w), q:'What does «' + w[0] + '» mean?', options:opts(w, english), hint:'In Spanish it is "' + w[2] + '".', reteach:teach(w) };
    });
    if(!little) words.forEach(function(w){
      questions.push({ part:'Say it in Italian', q:'How do you say "' + w[3] + '" in Italian?', options:opts(w, italian), hint:'In Spanish it is "' + w[2] + '".', reteach:teach(w) });
    });
    const list = words.map(function(w){ return '«' + w[0] + '»'; }).join(', ');
    return { n:t + 1, title:theme[0], story:words.map(teach).join('\n'), questions:questions,
      writing: little ? 'Say each word out loud to your mother, then draw one of them: ' + list + '.' : 'Say each word out loud, then copy these words in cursive with their Spanish meaning: ' + list + '.' };
  });
}
window.LESSON_BANKS = window.LESSON_BANKS || {};
Object.keys(STUDENTS).forEach(function(id){
  const s = STUDENTS[id];
  window.LESSON_BANKS[id + '-italian'] = { student:s.name, marker:(id === 'LJ' ? 'LJ ' : id === 'FC' ? 'FC ' : 'FA ') + 'Italian Lesson', unit:'Lesson', cite:'Italian for beginners', minutes:s.minutes, grader:s.grader, readOptions:s.readOptions, sections:[['Words','story']], lessons:lessons(id) };
});
})();

// ITALIAN VOICE (Dec 3 2026, approved by Maria, Italian classes only): text between « » is read
// by an Italian voice when the device has one; otherwise nothing changes.
(function(){
  window.italianVoice = function(){
    if(typeof curSubject === 'undefined' || !curSubject || !/-italian$/.test(curSubject.id)) return null;
    const it = allVoices.filter(function(v){ return /^it([-_]|$)/i.test(v.lang); });
    return it.find(function(v){ return v.localService; }) || it[0] || null;
  };
  // Cuts the 20-word chunks further so each piece is one language. Words and their order do not change.
  window.italianSplit = function(chunks){
    if(!italianVoice()) return chunks;
    const out = [];
    let inside = false;
    chunks.forEach(function(chunk){
      let run = [], lang = null;
      chunk.split(/\s+/).filter(Boolean).forEach(function(word){
        const italian = inside || word.indexOf('«') > -1;
        if(word.indexOf('«') > -1) inside = true;
        if(word.indexOf('»') > -1) inside = false;
        if(lang !== null && italian !== lang){ out.push(run.join(' ')); run = []; }
        lang = italian; run.push(word);
      });
      if(run.length) out.push(run.join(' '));
    });
    return out;
  };
})();
