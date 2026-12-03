// ══════════════════════════════════════════════
// ITALIAN FOR A.L. (Dec 3 2026): one verb per week, tense by tense, compared with Spanish,
// plus the 3 kinds of Italian-Spanish cognates (identical, similar, false friends).
// Progress is saved to the cloud (row 'AL' + 'italverb').
// ══════════════════════════════════════════════
(function(){
  // Forms in order: io, tu, lui/lei, noi, voi, loro
  function F(s){ return s.split(' '); }
  // Regular endings. type: 'are', 'ere', 'ire', 'isc'
  function regular(inf){
    const stem = inf.slice(0,-3), t = inf.slice(-3);
    const add = function(e){ return F(e).map(function(x){ return stem + x; }); };
    if(t === 'are') return { pres:add('o i a iamo ate ano'), imp:add('avo avi ava avamo avate avano'), fut:add('erò erai erà eremo erete eranno'), cond:add('erei eresti erebbe eremmo ereste erebbero'), cong:add('i i i iamo iate ino'), impv:add('a i iamo ate'), pp:stem+'ato' };
    if(t === 'ere') return { pres:add('o i e iamo ete ono'), imp:add('evo evi eva evamo evate evano'), fut:add('erò erai erà eremo erete eranno'), cond:add('erei eresti erebbe eremmo ereste erebbero'), cong:add('a a a iamo iate ano'), impv:add('i a iamo ete'), pp:stem+'uto' };
    return { pres:add('o i e iamo ite ono'), imp:add('ivo ivi iva ivamo ivate ivano'), fut:add('irò irai irà iremo irete iranno'), cond:add('irei iresti irebbe iremmo ireste irebbero'), cong:add('a a a iamo iate ano'), impv:add('i a iamo ite'), pp:stem+'ito' };
  }
  // Future and conditional from an irregular stem
  function stems(s){ return { fut:F('ò ai à emo ete anno').map(function(e){ return s+e; }), cond:F('ei esti ebbe emmo este ebbero').map(function(e){ return s+e; }) }; }
  // [infinitive, Spanish, auxiliary, changes to the regular forms, note]
  const VERBS = [
    ['essere','ser / estar','essere', Object.assign({ pres:F('sono sei è siamo siete sono'), imp:F('ero eri era eravamo eravate erano'), cong:F('sia sia sia siamo siate siano'), impv:F('sii sia siamo siate'), pp:'stato' }, stems('sar'))],
    ['avere','tener / haber','avere', Object.assign({ pres:F('ho hai ha abbiamo avete hanno'), cong:F('abbia abbia abbia abbiamo abbiate abbiano'), impv:F('abbi abbia abbiamo abbiate') }, stems('avr'))],
    ['parlare','hablar','avere', {}],
    ['credere','creer','avere', {}],
    ['dormire','dormir','avere', {}],
    ['finire','terminar','avere', { pres:F('finisco finisci finisce finiamo finite finiscono'), cong:F('finisca finisca finisca finiamo finiate finiscano'), impv:F('finisci finisca finiamo finite') }, 'Verbs like finire add -isc- (also capire, preferire).'],
    ['andare','ir','essere', Object.assign({ pres:F('vado vai va andiamo andate vanno'), cong:F('vada vada vada andiamo andiate vadano'), impv:F("va' vada andiamo andate") }, stems('andr'))],
    ['fare','hacer','avere', Object.assign({ pres:F('faccio fai fa facciamo fate fanno'), imp:F('facevo facevi faceva facevamo facevate facevano'), cong:F('faccia faccia faccia facciamo facciate facciano'), impv:F("fa' faccia facciamo fate"), pp:'fatto' }, stems('far'))],
    ['stare','estar / quedarse','essere', Object.assign({ pres:F('sto stai sta stiamo state stanno'), cong:F('stia stia stia stiamo stiate stiano'), impv:F("sta' stia stiamo state") }, stems('star'))],
    ['venire','venir','essere', Object.assign({ pres:F('vengo vieni viene veniamo venite vengono'), cong:F('venga venga venga veniamo veniate vengano'), impv:F('vieni venga veniamo venite'), pp:'venuto' }, stems('verr'))],
    ['volere','querer','avere', Object.assign({ pres:F('voglio vuoi vuole vogliamo volete vogliono'), cong:F('voglia voglia voglia vogliamo vogliate vogliano'), impv:null }, stems('vorr')), 'With another verb, the auxiliary follows that verb (sono voluto andare).'],
    ['potere','poder','avere', Object.assign({ pres:F('posso puoi può possiamo potete possono'), cong:F('possa possa possa possiamo possiate possano'), impv:null }, stems('potr')), 'With another verb, the auxiliary follows that verb (sono potuto venire).'],
    ['dovere','deber / tener que','avere', Object.assign({ pres:F('devo devi deve dobbiamo dovete devono'), cong:F('debba debba debba dobbiamo dobbiate debbano'), impv:null }, stems('dovr')), 'With another verb, the auxiliary follows that verb (sono dovuto partire).'],
    ['dire','decir','avere', Object.assign({ pres:F('dico dici dice diciamo dite dicono'), imp:F('dicevo dicevi diceva dicevamo dicevate dicevano'), cong:F('dica dica dica diciamo diciate dicano'), impv:F("di' dica diciamo dite"), pp:'detto' }, stems('dir'))],
    ['dare','dar','avere', Object.assign({ pres:F('do dai dà diamo date danno'), cong:F('dia dia dia diamo diate diano'), impv:F("da' dia diamo date") }, stems('dar'))],
    ['sapere','saber','avere', Object.assign({ pres:F('so sai sa sappiamo sapete sanno'), cong:F('sappia sappia sappia sappiamo sappiate sappiano'), impv:F('sappi sappia sappiamo sappiate') }, stems('sapr'))],
    ['vedere','ver','avere', Object.assign({ pp:'visto' }, stems('vedr'))],
    ['uscire','salir','essere', { pres:F('esco esci esce usciamo uscite escono'), cong:F('esca esca esca usciamo usciate escano'), impv:F('esci esca usciamo uscite') }, 'Uscire means to go out; salire means to go up (false friend).'],
    ['leggere','leer','avere', { pp:'letto' }],
    ['scrivere','escribir','avere', { pp:'scritto' }],
    ['pregare','rezar','avere', { pres:F('prego preghi prega preghiamo pregate pregano'), fut:stems('pregher').fut, cond:stems('pregher').cond, cong:F('preghi preghi preghi preghiamo preghiate preghino'), impv:F('prega preghi preghiamo pregate') }, 'Verbs in -gare add h to keep the hard g.'],
    ['mangiare','comer','avere', { pres:F('mangio mangi mangia mangiamo mangiate mangiano'), fut:stems('manger').fut, cond:stems('manger').cond, cong:F('mangi mangi mangi mangiamo mangiate mangino'), impv:F('mangia mangi mangiamo mangiate') }, 'Verbs in -giare drop the extra i before e or i.'],
    ['prendere','tomar','avere', { pp:'preso' }],
    ['aprire','abrir','avere', { pp:'aperto' }],
    ['mettere','poner','avere', { pp:'messo' }],
    ['bere','beber','avere', Object.assign({ pres:F('bevo bevi beve beviamo bevete bevono'), imp:F('bevevo bevevi beveva bevevamo bevevate bevevano'), cong:F('beva beva beva beviamo beviate bevano'), impv:F('bevi beva beviamo bevete'), pp:'bevuto' }, stems('berr'))]
  ];
  const WHO = ['io','tu','lui/lei','noi','voi','loro'];
  const PARTS = [
    ['presente'], ['passato prossimo'], ['imperfetto'], ['futuro semplice','condizionale presente'], ['congiuntivo presente','imperativo']
  ];
  const SPANISH = {
    'presente':'presente de indicativo',
    'passato prossimo':'pretérito perfecto compuesto; in Italian it is also used where Latin American Spanish uses the pretérito (ayer hablé = ieri ho parlato)',
    'imperfetto':'pretérito imperfecto',
    'futuro semplice':'futuro simple',
    'condizionale presente':'condicional simple',
    'congiuntivo presente':'presente de subjuntivo',
    'imperativo':'imperativo (negative tu form: non + infinitive)'
  };
  function forms(v){
    // essere and avere are given in full or built on "avere"
    const base = v[0] === 'essere' ? {} : v[0] === 'fare' ? regular('fere') : v[0] === 'dire' ? regular('dire') : v[0] === 'bere' ? regular('bevere') : regular(v[0]);
    return Object.assign(base, v[3]);
  }
  function line(list, who){ return list.map(function(f,i){ return who[i] + ' ' + f; }).join(', '); }
  function table(v, tense){
    const c = forms(v);
    if(tense === 'passato prossimo'){
      const essere = v[2] === 'essere';
      const aux = F(essere ? 'sono sei è siamo siete sono' : 'ho hai ha abbiamo avete hanno');
      const stem = c.pp.slice(0,-1);
      return line(aux.map(function(a,i){ return a + ' ' + (essere ? stem + (i < 3 ? 'o/a' : 'i/e') : c.pp); }), WHO)
        + ' (auxiliary ' + v[2] + (essere ? ': the participle agrees with the subject' : '') + ')';
    }
    if(tense === 'imperativo') return c.impv ? line(c.impv, ['tu','Lei','noi','voi']) : 'this verb is hardly used in the imperative';
    const key = { 'presente':'pres', 'imperfetto':'imp', 'futuro semplice':'fut', 'condizionale presente':'cond', 'congiuntivo presente':'cong' }[tense];
    return line(c[key], key === 'cong' ? ['che io','che tu','che lui/lei','che noi','che voi','che loro'] : WHO);
  }

  // Cognates: [Italian, Spanish, English]  (false friends: [Italian, what it means in Spanish, Spanish word it looks like])
  const IDENTICAL = [['casa','casa','house'],['libro','libro','book'],['mano','mano','hand'],['luna','luna','moon'],['cielo','cielo','sky, heaven'],['santo','santo','holy, saint'],['vino','vino','wine'],['carne','carne','meat, flesh'],['arte','arte','art'],['rosa','rosa','rose'],['idea','idea','idea'],['persona','persona','person'],['museo','museo','museum'],['vela','vela','sail, candle'],['sala','sala','hall, room'],['onda','onda','wave'],['cosa','cosa','thing'],['fortuna','fortuna','fortune']];
  const SIMILAR = [['amico','amigo','friend'],['famiglia','familia','family'],['scuola','escuela','school'],['tempo','tiempo','time, weather'],['notte','noche','night'],['latte','leche','milk'],['mondo','mundo','world'],['fuoco','fuego','fire'],['nuovo','nuevo','new'],['città','ciudad','city'],['libertà','libertad','freedom'],['preghiera','plegaria','prayer'],['croce','cruz','cross'],['pace','paz','peace'],['luce','luz','light'],['voce','voz','voice'],['angelo','ángel','angel'],['vergine','virgen','virgin'],['corpo','cuerpo','body'],['fiore','flor','flower'],['stella','estrella','star'],['scrivere','escribir','to write'],['piazza','plaza','square'],['lezione','lección','lesson']];
  const FALSE_FRIENDS = [['burro','mantequilla','burro'],['salire','subir','salir'],['caldo','caliente','caldo'],['largo','ancho','largo'],['guardare','mirar','guardar'],['aceto','vinagre','aceite'],['gamba','pierna','gamba'],['ufficio','oficina','oficio'],['officina','taller','oficina'],['camino','chimenea','camino'],['pronto','listo, preparado','pronto'],['cercare','buscar','cercar'],['topo','ratón','topo'],['carta','papel','carta'],['pesca','durazno (also: la pesca, fishing)','pesca'],['seta','seda','seta'],['vaso','florero, maceta','vaso'],['attendere','esperar','atender']];
  function pick(list, c){ return [list[(2*c) % list.length], list[(2*c+1) % list.length]]; }

  function today(){ return getDoneKey('AL', 'AL-italian'); }
  function monday(){
    const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate();
  }
  // w = verb number, p = part of the week (0-4, 5 = review), c = finished classes (moves the cognates)
  function state(){
    try{ return Object.assign({ w:0, p:0, c:0, week:'', day:'', finished:false }, JSON.parse(getSession('AL', 'italverb').lastLesson)); }
    catch(e){ return { w:0, p:0, c:0, week:'', day:'', finished:false }; }
  }
  function save(s){
    const row = getSession('AL', 'italverb');
    row.sessionCount = (row.sessionCount || 0) + 1;
    row.lastLesson = JSON.stringify(s);
    saveSession('AL', 'italverb', row);
  }
  // The next part comes on a new day after a finished class. The next verb comes in a new
  // week, once all five parts of the current verb were finished.
  function advance(s){
    const day = today(), week = monday(), before = JSON.stringify(s);
    if(s.finished && s.day !== day){ s.p = Math.min(s.p + 1, PARTS.length); s.c++; s.finished = false; }
    if(s.p >= PARTS.length && s.week !== week){ s.w++; s.p = 0; s.week = week; }
    if(!s.week) s.week = week;
    s.day = day;
    if(JSON.stringify(s) !== before) save(s);
    return s;
  }
  function block(){
    const s = advance(state());
    const v = VERBS[s.w % VERBS.length];
    const review = s.p >= PARTS.length;
    const tenses = review ? PARTS.reduce(function(a,b){ return a.concat(b); }, []) : PARTS[s.p];
    const done = PARTS.slice(0, s.p).reduce(function(a,b){ return a.concat(b); }, []);
    const same = function(x){ return x[0] + ' = ' + x[1] + ' = ' + x[2]; };
    return '\n\nVERB OF THE WEEK: ' + v[0] + ' (Spanish: ' + v[1] + ').' + (v[4] ? ' Note: ' + v[4] : '')
      + (review ? ' TODAY IS A REVIEW of all its tenses: practise, mixing tenses.' : ' TODAY\'S TENSE: ' + tenses.join(' and ') + '.' + (done.length ? ' Already learned this week: ' + done.join(', ') + ' (ask one review question).' : ''))
      + '\nCORRECT ITALIAN FORMS (use exactly these):\n' + tenses.map(function(t){ return '- ' + t + ' [Spanish: ' + SPANISH[t] + ']: ' + table(v, t); }).join('\n')
      + (review ? '' : '\nFor each of today\'s tenses, explain when it is used, then show every person beside the Spanish form (Italian = Spanish), and point out how the endings are alike or different.')
      + '\n\nCOGNATES OF TODAY — teach all three kinds and name them:'
      + '\n1) IDENTICAL (same spelling, same meaning; pronunciation may differ): ' + pick(IDENTICAL, s.c).map(same).join('; ')
      + '\n2) SIMILAR (small changes; show the spelling pattern): ' + pick(SIMILAR, s.c).map(same).join('; ')
      + '\n3) FALSE (look alike, different meaning): ' + pick(FALSE_FRIENDS, s.c).map(function(x){ return 'Italian "' + x[0] + '" means Spanish "' + x[1] + '", NOT Spanish "' + x[2] + '"'; }).join('; ')
      + '\nORDER OF TODAY\'S LESSON: verb first, then cognates, then the syllabus topic and vocabulary briefly. Ask one question at a time, with at least one about the verb and one about the cognates.';
  }
  window.italianBlock = block;

  document.addEventListener('DOMContentLoaded', function(){
    const keep = window.saveSession;
    window.saveSession = function(student, subjectId, data){
      keep(student, subjectId, data);
      if(subjectId === 'AL-italian' && isDone(student, subjectId)){
        const s = state();
        if(s.day === today() && !s.finished){ s.finished = true; save(s); }
      }
    };
    // Loaded before lesson-bank.js, so the newest cloud progress is already in when this runs
    const begin = window.beginSession;
    window.beginSession = async function(){
      if(curSubject && curSubject.id === 'AL-italian'){
        if(curSubject.basePrompt === undefined) curSubject.basePrompt = curSubject.prompt;
        curSubject.prompt = curSubject.basePrompt + block();
      }
      return begin.apply(this, arguments);
    };
  });
})();
