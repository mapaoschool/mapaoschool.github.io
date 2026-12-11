// LESSON BANK — Canadian History and Canadian Geography (Dec 7 2026)
// Source: Sir Arthur G. Doughty, Under the Lily and the Rose, Volume 1, chapters I–IV. Summaries in our own words.
// Multiple choice only, 15 minutes, no writing and no cursive. Teach before asking.
// Dates corrected where the 1928 book differs (see the teacher guide): Cabot turned back in 1496 and reached
// North America in 1497; Roberval (not "de la Roche") used Cartier's fort; educated people knew the earth is round.
// Lessons 5-9 (chapter IV): dates checked online. Left out: the Spanish voyage details, “Geographer to the King”,
// Mme Champlain’s age at betrothal, and the claim that the Habitation stayed the seat of government 200 years.
// In every question the FIRST option is the correct one; the app shuffles them. F.C. copies F.A.
(function(){
window.LESSON_BANKS = window.LESSON_BANKS || {};

function q(part, question, options, hint, reteach, concept){
  const o = { part:part, q:question, options:options, hint:hint, reteach:reteach };
  if(concept) o.concept = concept;
  return o;
}
// L.J.: the sentence that teaches comes with each question
function k(question, options, hint, teach){ return q('Listen', question, options, hint, teach, teach); }

const TL = {
  1:{ names:['Renaissance','Columbus crosses the Atlantic'], when:'AD 1492–1497', note:'John Cabot’s voyage of 1497 is not on the CLAA list. It comes five years after Columbus.' },
  2:{ names:['Columbus crosses the Atlantic','Protestant Revolution'], when:'AD 1534', note:'Jacques Cartier’s voyages are not on the CLAA list. The first was in 1534.' },
  3:{ names:['Protestant Revolution'], when:'AD 1534–1535', note:'Cartier sailed in the same years as the Protestant Revolution in Europe.' },
  4:{ names:['Protestant Revolution','Scientific Revolution'], when:'AD 1535–1543', note:'Cartier’s voyages are not on the CLAA list.' },
  5:{ names:['Scientific Revolution','Life of Shakespeare'], when:'AD 1603', note:'Champlain is not on the CLAA list. Shakespeare was still writing in England when Champlain first came to Canada.' },
  6:{ names:['Scientific Revolution','Life of Shakespeare'], when:'AD 1604–1607', note:'Acadia is not on the CLAA list. These were years of the Scientific Revolution.' },
  7:{ names:['Scientific Revolution','Life of Shakespeare'], when:'AD 1608', note:'The founding of Quebec is not on the CLAA list. It happened during Shakespeare’s life.' },
  8:{ names:['Scientific Revolution','Life of Shakespeare'], when:'AD 1609–1616', note:'Champlain’s journeys are not on the CLAA list. Shakespeare died in 1616.' },
  9:{ names:['Scientific Revolution'], when:'AD 1620–1635', note:'These events are not on the CLAA list. They happened during the Scientific Revolution.' }
};

const FOLDER = {
  1:'Now get your folder. Color Map 1, the North Atlantic: the water blue and the land green. Then draw Cabot’s way from Bristol to the new land.',
  2:'Now get your folder. Color Map 2, France and its neighbours. Then circle Saint-Malo in red.',
  3:'Now get your folder. Color Map 3, the Gulf of St. Lawrence. Then trace Cartier’s way into the gulf.',
  4:'Now get your folder. Color Map 4, the St. Lawrence River. Then trace the river in dark blue from the gulf to Montreal.',
  5:'Now get your folder. Color Map 5, the Saguenay and the St. Lawrence. Then put a red dot at Tadoussac, where the two rivers meet.',
  6:'Now get your folder. Color Map 6, Acadia. Then colour the Bay of Fundy dark blue and put a red dot at Port-Royal.',
  7:'Now get your folder. Color Map 7, Quebec on the St. Lawrence. Then put a red star at Quebec.',
  8:'Now get your folder. Color Map 8, Champlain’s lakes. Then colour Lake Champlain, Lake Ontario and Lake Huron blue.',
  9:'Now get your folder. Color Map 9, the Ottawa River. Then trace the river in dark blue and put a red heart where you live.'
};

function bank(subject, student, grader, lessons, extra){
  const geo = subject === 'Geography';
  lessons.forEach(function(l){ if(geo) l.after = FOLDER[l.n]; else l.tl = TL[l.n]; });
  return Object.assign({
    marker:'Canada ' + subject + ' Lesson', student:student, unit:'Lesson', noWriting:true, minutes:15, sayBlank:true, grader:grader,
    sections:[['','story'],['','more'],['Words','words']],
    cite:'Arthur G. Doughty, Under the Lily and the Rose, Vol. 1 (summary in our own words)',
    lessons:lessons
  }, extra || {});
}
function add(subject, al, fa, lj){
  const id = '-canadian-' + subject.toLowerCase();
  window.LESSON_BANKS['AL' + id] = bank(subject, 'A.L.', 'a high school student studying Canadian ' + subject.toLowerCase(), al);
  const F = bank(subject, 'F.A.', 'an elementary student studying Canadian ' + subject.toLowerCase(), fa);
  window.LESSON_BANKS['FA' + id] = F;
  window.LESSON_BANKS['FC' + id] = Object.assign({}, F, { student:'F.C.' });
  window.LESSON_BANKS['LJ' + id] = bank(subject, 'L.J.', 'a kindergarten student', lj, { readOptions:true });
}

// ═════════ CANADIAN HISTORY ═════════
add('History',
// ───────── A.L. ─────────
[
{ n:1, title:'Columbus and Cabot',
  story:'About five hundred years ago Europe was full of new energy. Art and letters flourished, the printing press was replacing the hand-copied book, and sailors were exploring unknown seas. For fifteen centuries of the Christian era the American continents had been unknown to the Old World. Then in 1492 Columbus, sailing for Spain, crossed the Atlantic. England, France and Portugal wondered why they should not do the same.\n\nIn Bristol, an English port, lived John Cabot, a bold navigator from Italy like Columbus. He hoped to reach Cathay, the old name for China, and bring back silks and spices. In March 1496 King Henry VII gave him authority to sail under the English flag. The King was careful: Cabot had to pay the costs, and a good share of any profit would go to the royal treasury.',
  more:'Cabot’s first try, in 1496, had to turn back. In 1497 he sailed again, passed Ireland and reached land in June, probably Newfoundland or Cape Breton. He saw no people and believed he had reached the far corner of Asia. The King rewarded him with ten pounds, and Cabot bought himself fine silk clothes. In 1498 he sailed once more, and what became of him is unknown. His grave is unmarked, yet his voyage gave England a claim in North America. Doughty compares such men to foundation stones: out of sight, yet holding up the building.',
  words:'Navigator: one who guides a ship. Cathay: the old name for China. Royal authority: the king’s written permission. Treasury: where the money of a kingdom is kept.',
  questions:[
    q('Setting', 'Which new invention was replacing the hand-written book?', ['The printing press', 'The telegraph', 'The steam engine', 'The telescope'], 'It presses ink on paper.', 'The printing press was replacing hand-written volumes.'),
    q('Why', 'What did Cabot hope to reach by sailing west?', ['Cathay, the land of silks and spices', 'The South Pole', 'The city of Rome', 'The kingdom of Egypt'], 'It is an old name for China.', 'Cabot wanted to reach Cathay.'),
    q('Who', 'Which king gave Cabot authority to sail?', ['Henry VII of England', 'Francis I of France', 'Louis XIV of France', 'The king of Portugal'], 'Cabot lived in an English port.', 'Henry VII of England gave the authority in 1496.'),
    q('Terms', 'What condition did the King set?', ['Cabot paid the costs and the Crown shared the profit', 'The King paid everything and took nothing', 'Cabot had to sail without a crew', 'Cabot had to stay in the new land'], 'The King was careful with money.', 'Cabot bore the cost, and part of the profit went to the royal treasury.'),
    q('Events', 'In what year did Cabot reach North America?', ['1497', '1492', '1534', '1608'], 'It was five years after Columbus.', 'Cabot reached North America in June 1497.'),
    q('Meaning', 'What did Cabot’s voyage give to England?', ['A claim in North America', 'A great load of gold', 'A road by land to China', 'A colony of thousands'], 'Think of the later history of Canada.', 'It gave England a claim to land in North America.')
  ] },
{ n:2, title:'The Pilot of Saint-Malo',
  story:'The stories sailors told about the new lands grew with each telling, and young people longed to see such wonders for themselves. In April 1534 the old harbour of Saint-Malo, on the coast of Brittany in France, was unusually busy. Two ships flying the flags of France lay at anchor. Nobles and officials had gathered, among them the Vice-Admiral of France, and with him a tall man: Jacques Cartier, the pilot of Saint-Malo.\n\nThe bells of the cathedral rang and a procession went into the church. At the end of the service the Bishop announced that the King, Francis I, had appointed Cartier to lead an expedition toward Cathay, with power to take possession of lands in the King’s name.',
  more:'As the procession left the church, mothers held up their children to be blessed by the Bishop. Doughty tells us that two strangers watched. They were spies of Spain and Portugal, rivals who were jealous that France might gain what they wished to keep for themselves. Jealousy, he warns, causes much unhappiness. Cartier and his crews rowed out to the ships while the bells rang, and no one stopped them. Notice how the voyage began: in the church, asking God’s blessing before a dangerous work.',
  words:'Pilot: one who steers and guides ships. Expedition: a journey with a purpose. Possession: taking something as one’s own. Procession: a solemn walk in order.',
  questions:[
    q('Where', 'From which harbour did Cartier sail?', ['Saint-Malo', 'Bristol', 'Lisbon', 'Marseilles'], 'It is on the coast of Brittany.', 'Cartier sailed from Saint-Malo.'),
    q('When', 'In what year did Cartier’s first voyage begin?', ['1534', '1492', '1497', '1608'], 'It was in the April of the 1530s.', 'The first voyage began in April 1534.'),
    q('Who', 'Which King of France sent Cartier?', ['Francis I', 'Henry VII', 'Louis XIV', 'Saint Louis IX'], 'His name begins with F.', 'Francis I appointed Cartier.'),
    q('Faith', 'Where was Cartier’s appointment announced?', ['In the cathedral, by the Bishop', 'In a market, by a merchant', 'On a ship, by a sailor', 'In England, by a noble'], 'The bells were ringing.', 'The Bishop announced it at the end of the service in the cathedral.'),
    q('Rivals', 'Why did the spies of Spain and Portugal come?', ['Their kings were jealous of what France might gain', 'They wished to pay for the voyage', 'They wanted to teach navigation', 'They came to sell spices'], 'Think of the vice Doughty names.', 'Rival kingdoms were jealous and wanted to learn France’s plans.'),
    q('Virtue', 'Jealousy is sadness or anger because', ['another has something we want for ourselves alone', 'we have done a good deed', 'a friend is safe at home', 'the weather is bad'], 'It looks at what another has.', 'Jealousy grieves that another has what we want for ourselves.')
  ] },
{ n:3, title:'Cartier Finds a New Country',
  story:'Twenty days after leaving Saint-Malo, Cartier saw Newfoundland and called the first point Bonavista, “fair view”. Floating ice forced him to wait in a harbour. He then passed through the Strait of Belle Isle. The rocky northern shore looked so barren that he thought it must be the land God gave to Cain. He pressed on and found Chaleur Bay warm and rich, full of wild wheat, berries and roses. He met the Native people there in friendship. At Gaspé he raised a cross bearing the words “Long live the King of France”. Two young men, Dom Agaya and Taignoagny, went with him to France.',
  more:'In 1535 Cartier returned with three ships. Passing Anticosti Island he entered the great river we call the St. Lawrence. He named one island Île aux Coudres, the isle of hazel trees. His two companions now served as interpreters. The ships anchored below the great rock of Quebec, where the village of Stadacona stood. Its chief, Donnacona, came out with many canoes to greet the strangers. Perseverance, continuing in a good work despite difficulty, had carried Cartier far.',
  words:'Barren: bare, bearing little. Strait: a narrow passage of water. Interpreter: one who explains one language in another. Perseverance: holding on in a good work.',
  questions:[
    q('Where', 'What was the first land Cartier saw on this voyage?', ['Newfoundland', 'Greenland', 'Florida', 'Ireland'], 'He called a point there Bonavista.', 'He first saw the coast of Newfoundland.'),
    q('Words', 'What does “Bonavista” mean?', ['Fair view', 'Cold water', 'Great river', 'Royal mountain'], 'Bona means good.', 'Bonavista means fair view.'),
    q('Events', 'What did Cartier set up at Gaspé?', ['A cross honouring the King of France', 'A stone castle', 'A school', 'A lighthouse'], 'It is the sign of our faith.', 'He raised a cross with the words “Long live the King of France”.'),
    q('Who', 'Who served as Cartier’s interpreters on the second voyage?', ['Dom Agaya and Taignoagny', 'Cabot and Columbus', 'Two Spanish spies', 'The Bishop and the Admiral'], 'They had gone to France.', 'Dom Agaya and Taignoagny interpreted.'),
    q('Where', 'Which great river did Cartier enter in 1535?', ['The St. Lawrence', 'The Nile', 'The Thames', 'The Mississippi'], 'It is named for a holy deacon and martyr.', 'He entered the St. Lawrence River.'),
    q('Virtue', 'What is perseverance?', ['Continuing in a good work despite difficulty', 'Stopping at the first trouble', 'Wanting what others have', 'Doing only easy things'], 'Cartier did not turn back.', 'Perseverance holds on in a good work when it is hard.')
  ] },
{ n:4, title:'Hochelaga and the Hard Winter',
  story:'The people of Stadacona did not want Cartier to go farther, and tried to frighten him with men dressed as demons. He went up the river anyway and reached Hochelaga, a town inside a high round fence of timber, with long dwellings and stores of stones for defence. He was welcomed with a feast. From the top of the nearby mountain he admired the view and named it Mont Réal, “royal mountain”: Montreal.\n\nWinter froze the ships fast. Scurvy, a sickness from lack of fresh food, struck, and twenty-five men died. Dom Agaya, who had been ill himself, showed Cartier the cure: a drink made from a tree called annedda, probably white cedar. The sick recovered.',
  more:'In the spring of 1536 Cartier sailed home, and took the chief Donnacona to France as a prisoner. In 1541 Cartier came a third time and built a fort at Cap Rouge, near Quebec, where he planted a garden. He gathered stones he thought were diamonds, but they were not, and the great rock is still called Cape Diamond. The settlement did not last. Roberval wintered in the fort afterwards and gave up too. More than sixty years passed before France tried again with success.',
  words:'Palisade: a strong fence of tall stakes. Scurvy: a disease caused by lack of vitamin C. Annedda: the healing tree.',
  questions:[
    q('Where', 'What did Cartier name the mountain at Hochelaga?', ['Mont Réal, the royal mountain', 'Mount Sinai', 'Bonavista', 'Cape Diamond'], 'A great city bears the name.', 'He named it Mont Réal, from which comes Montreal.'),
    q('Events', 'What sickness struck during the winter?', ['Scurvy', 'Measles', 'Malaria', 'The black plague'], 'It comes from lack of fresh food.', 'The men suffered from scurvy.'),
    q('Events', 'What cured the sick men?', ['A drink made from the annedda tree', 'Spices from China', 'Gold from the fort', 'Salt fish'], 'Dom Agaya taught them.', 'A drink from the annedda tree cured them.'),
    q('Events', 'How did Donnacona go to France?', ['As a prisoner', 'As the captain of a ship', 'As an ambassador he had chosen to be', 'As a merchant selling furs'], 'Cartier took him when he sailed home.', 'Cartier took Donnacona to France as a prisoner.'),
    q('Events', 'What did Cartier’s “diamonds” turn out to be?', ['Ordinary stones, not diamonds', 'Real diamonds worth a fortune', 'Pieces of silver', 'Pearls from the river'], 'The King was not enriched.', 'They were not diamonds, though the rock is still called Cape Diamond.'),
    q('After', 'What happened to this first attempt at settlement?', ['It was abandoned for many years', 'It grew into a large city at once', 'It was given to Spain', 'It became the capital of England'], 'The winters were very hard.', 'The settlement was given up, and France did not succeed until more than sixty years later.')
  ] },
{ n:5, title:'Champlain, Son of the Sea',
  story:'Samuel de Champlain was born at Brouage, a port in western France, into a family of sailors. From his father, and perhaps from the parish priest, he learned much about geography and navigation. As a young man he served as a soldier in the Catholic army of France.\n\nYears of costly voyages had brought France no gold. Merchants now saw profit in furs. Aymar de Chaste, Governor of Dieppe, formed a company and received the King’s permission. He invited his old comrade Champlain to go along. In 1603 Champlain sailed to Canada for the first time.',
  more:'On that voyage Champlain travelled up the St. Lawrence as far as the great rapids near Montreal, observing and making notes. De Chaste died the same year, and Pierre Dugua, Sieur de Monts, took up the work. From then on Champlain gave his life to founding New France.',
  words:'Navigation: the art of guiding ships. Monopoly: the sole right to trade. Colonise: to settle people in a new land.',
  questions:[
    q('Origins', 'Where was Champlain born?', ['At Brouage, in France', 'At Saint-Malo, in France', 'At Bristol, in England', 'At Quebec, in Canada'], 'It is a port in western France.', 'Champlain was born at Brouage.'),
    q('Origins', 'Before coming to Canada, Champlain had served as what?', ['A soldier in the Catholic army of France', 'A judge in Paris', 'A bishop', 'A printer'], 'His country called him to arms.', 'He served as a soldier.'),
    q('Causes', 'What did the merchants now hope to profit from?', ['Furs', 'Gold mines', 'Silk from Canada', 'Sugar'], 'Animals provide it.', 'The fur trade drew them.'),
    q('Causes', 'Why did the King readily approve the voyage?', ['It asked nothing from the royal treasury', 'It promised him diamonds', 'Champlain paid him a fortune', 'England asked him to'], 'Think about money.', 'No demand was made upon the Treasury of France.'),
    q('Events', 'In what year did Champlain first sail to Canada?', ['1603', '1492', '1534', '1759'], 'Early in the seventeenth century.', 'His first voyage was in 1603.'),
    q('After', 'Who took up the work after De Chaste died?', ['Sieur de Monts', 'Jacques Cartier', 'John Cabot', 'Roberval'], 'His name begins with M.', 'De Monts took up the project.')
  ] },
{ n:6, title:'Acadia and the Order of Good Cheer',
  story:'From 1604 to 1607 the French tried to settle Acadia. They first built on the little island of Saint Croix. The winter was terrible: scurvy broke out and many died. In 1605 they moved across the Bay of Fundy to Port-Royal and carried their buildings with them.\n\nIn the winter of 1606–07 Champlain founded the Order of Good Cheer. Each man in turn was chief steward and had to provide something good for the table: game, birds or fish. The hunting kept them active, the fresh food helped their health, and good company lifted their spirits. Only seven died that winter.',
  more:'England also claimed this region. Then De Monts lost his sole right to trade, and the little colony was ordered back to France in 1607. The effort was not wasted: the French had learned how to live through a Canadian winter, and Acadians later made this country their home.',
  words:'Acadia: the French name for the Maritime region. Scurvy: a disease from lack of fresh food. Steward: one who looks after the table.',
  questions:[
    q('Where', 'Where was the first settlement of 1604 made?', ['On Saint Croix Island', 'On Mount Royal', 'At Quebec', 'At Hochelaga'], 'The island is named for the holy cross.', 'They first built on Saint Croix.'),
    q('Events', 'To what better site did they move in 1605?', ['Port-Royal', 'Tadoussac', 'Stadacona', 'Brouage'], 'Its name means royal port.', 'They moved to Port-Royal.'),
    q('Events', 'What was the Order of Good Cheer?', ['A custom of taking turns to provide a good table', 'A religious order of priests', 'A company of fur merchants', 'A band of soldiers'], 'Think of supper.', 'Each took his turn as chief steward.'),
    q('Causes', 'Why did the Order help against scurvy?', ['It brought fresh food, activity and good spirits', 'It kept the men in bed', 'It sent them home', 'It forbade hunting'], 'What did the steward have to find?', 'Fresh game and fish and cheerful company helped.'),
    q('Virtue', 'Which virtue did Champlain show by caring for his men?', ['Charity joined to prudence', 'Greed', 'Sloth', 'Envy'], 'He looked after body and spirit.', 'A good leader cares wisely for those under him.'),
    q('After', 'Why was the colony ordered home in 1607?', ['De Monts lost his trading monopoly', 'The Pope forbade it', 'The ships were burned', 'They found gold'], 'It was about trade rights.', 'The monopoly was withdrawn.')
  ] },
{ n:7, title:'The Founding of Quebec',
  story:'On 3 July 1608 Champlain landed below the great rock of Quebec. His axemen began to cut trees, and soon a fortified house, the Habitation, stood by the river. This day is remembered as the birth of Quebec and the foundation of New France on the St. Lawrence.\n\nA locksmith named Duval plotted to kill Champlain and hand over the fort. One man told the pilot, and the pilot told Champlain. Duval was tried and hanged; the others were sent to France. Then came winter. Of twenty-eight men with Champlain, only eight were alive in spring.',
  more:'Champlain chose Quebec because the river narrows there below a high cliff, so it could be defended, and because furs came down the river. Settlement mattered more to him than quick profit. When ships arrived in spring with food and men, he did not give up.',
  words:'Habitation: the first fortified building of Quebec. Conspiracy: a secret plan to do wrong. Perseverance: continuing in a good work despite hardship.',
  questions:[
    q('Events', 'On what date was Quebec founded?', ['3 July 1608', '24 June 1497', '25 December 1635', '20 April 1534'], 'It was in the summer of 1608.', 'Champlain founded Quebec on 3 July 1608.'),
    q('Where', 'Why was the site easy to defend?', ['A high rock beside a narrow river', 'It was an open meadow', 'It was far from water', 'It was an island in the ocean'], 'Think of the cliff.', 'The cliff and narrow river protected it.'),
    q('Events', 'How was the plot against Champlain discovered?', ['One of the men revealed it', 'A letter came from the King', 'Champlain saw it in a dream', 'It was never discovered'], 'Someone spoke up.', 'One man told the pilot, who told Champlain.'),
    q('Events', 'What happened during the first winter?', ['Most of the men died', 'No one was sick', 'The fort was captured by Spain', 'They found diamonds'], 'Only eight remained.', 'Of twenty-eight, only eight lived.'),
    q('Virtue', 'Champlain’s staying on after such a winter shows what?', ['Perseverance', 'Despair', 'Vanity', 'Idleness'], 'He did not quit.', 'He persevered in his work.'),
    q('Judgment', 'What did Champlain care about more than quick profit?', ['Founding a lasting settlement', 'Winning prizes at court', 'Returning home rich', 'Keeping others away from God'], 'Why did he build?', 'A permanent colony was his chief aim.')
  ] },
{ n:8, title:'Champlain Keeps His Word',
  story:'The Algonquins and Hurons traded with Champlain, and he had promised to help them in war against the Iroquois. In 1609 he went with them and reached the lake now called Lake Champlain. His musket, a weapon the Iroquois had never faced, decided the fight. He kept his promise at the risk of his life, though this alliance made the Iroquois enemies of New France for many years.\n\nIn 1615 he travelled up the Ottawa River to the Huron country. That year the Récollets, Franciscan priests whom Champlain had invited, came to bring the faith, and Father Joseph Le Caron offered Holy Mass there. Wounded in a battle, Champlain spent the winter with the Hurons.',
  more:'On a deer hunt that winter he followed a strange bird, lost his way and wandered for days without his compass before finding the camp again. Later he helped settle a quarrel between Hurons and Algonquins, urging them to live as brothers, and war was prevented. In 1613 he had already passed the falls where Ottawa and Gatineau now stand.',
  words:'Alliance: a promise to help one another. Musket: an early gun. Récollets: a branch of the Franciscans.',
  questions:[
    q('Events', 'Whom had Champlain promised to help?', ['The Algonquins and Hurons', 'The Iroquois', 'The English', 'The Spanish'], 'They were his trading friends.', 'He allied himself with the Algonquins and Hurons.'),
    q('Virtue', 'Why did he go to war in 1609?', ['To keep the promise he had given', 'To find gold', 'Because he liked quarrels', 'Because the English ordered it'], 'Think of his word.', 'He would face danger rather than break his word.'),
    q('Judgment', 'What was one lasting result of that alliance?', ['The Iroquois became enemies of the French for many years', 'All nations were at peace forever', 'The French left Canada that year', 'The Iroquois gave him Quebec'], 'Fighting for one side has a price.', 'The Iroquois long remained hostile.'),
    q('Faith', 'Which priests did Champlain bring to New France in 1615?', ['The Récollets', 'The Cistercians', 'The Carthusians', 'The Templars'], 'They were Franciscans.', 'The Récollets came in 1615.'),
    q('Events', 'What did Champlain do about the quarrel between his allies?', ['Urged them to make peace', 'Told them to fight', 'Left without a word', 'Took all their furs'], 'He spoke to their council.', 'He persuaded them to be reconciled.'),
    q('Events', 'Why did he become lost in the woods?', ['He followed a bird and had no compass', 'A guide left him on purpose', 'His ship sank', 'He fell asleep in a canoe'], 'It had wings.', 'He followed a bird into the forest.')
  ] },
{ n:9, title:'Quebec Lost and Won Back',
  story:'Champlain married Hélène Boullé, who came to Quebec in 1620 and taught the Native children with great kindness. Years later, in France, she became an Ursuline nun and founded a convent at Meaux. In 1627 Cardinal Richelieu organised the Company of New France to strengthen the colony.\n\nWar brought an English fleet under David Kirke. After a winter of near starvation, with the supply ships captured, Champlain surrendered Quebec in 1629. In 1632 a treaty returned it to France, and in 1633 Champlain came back. He died at Quebec on Christmas Day, 1635.',
  more:'In his last years new settlers arrived, farms prospered, the church of Notre-Dame stood near the fort and the Jesuits began to teach. For about twenty-seven years Champlain had served New France: brave, honest and steadfast. He is remembered as its founder. Where he is buried is no longer known.',
  words:'Surrender: to give up to an enemy. Treaty: an agreement between countries. Convent: a house of nuns.',
  questions:[
    q('People', 'Who was Hélène Boullé?', ['Champlain’s wife', 'An English admiral', 'The Queen of France', 'A fur merchant'], 'She came to Quebec in 1620.', 'She was the wife of Champlain.'),
    q('Faith', 'What did she later become?', ['An Ursuline nun', 'A sea captain', 'A governor of England', 'A soldier'], 'She entered religious life.', 'She became an Ursuline and founded a convent.'),
    q('Events', 'Why did Champlain surrender Quebec in 1629?', ['The people were starving and help had not arrived', 'He wanted to be English', 'The fort was empty by choice', 'The King sold it to Spain'], 'Think of the supply ships.', 'Without food or aid, resistance was useless.'),
    q('Events', 'When was Quebec returned to France?', ['1632', '1608', '1759', '1867'], 'Three years after 1629.', 'A treaty restored it in 1632.'),
    q('Events', 'When did Champlain die?', ['Christmas Day, 1635', 'Easter, 1608', 'All Saints, 1700', 'New Year, 1534'], 'It is a great feast.', 'He died on 25 December 1635.'),
    q('Judgment', 'For what is Champlain chiefly remembered?', ['Founding Quebec and New France', 'Discovering Australia', 'Writing the first Bible', 'Ruling England'], 'Think of 1608.', 'He is called the founder of New France.')
  ] }
],
// ───────── F.A. / F.C. ─────────
[
{ n:1, title:'Columbus and Cabot',
  story:'Long ago, people in Europe did not know about Canada. In 1492 Columbus sailed across the Atlantic Ocean for Spain. Soon other countries wanted to explore too.\n\nIn the English town of Bristol lived a brave sailor named John Cabot. He came from Italy. He wanted to find a way to China, which was then called Cathay, where there were silks and spices. King Henry VII of England gave him permission to sail.',
  more:'In 1497 Cabot reached land in North America, probably Newfoundland or Cape Breton. He thought it was part of Asia. The King gave him a reward. Later Cabot sailed again, and no one knows what happened to him. But we still remember his courage.',
  words:'Explore: to travel to find out about new places. Navigator: a person who guides a ship.',
  questions:[
    q('Who', 'Who sailed across the ocean in 1492?', ['Columbus', 'Cartier', 'Saint Patrick', 'Cabot'], 'He sailed for Spain.', 'Columbus crossed in 1492.'),
    q('Who', 'Who sailed from Bristol for England?', ['John Cabot', 'Jacques Cartier', 'King Francis', 'Donnacona'], 'His first name was John.', 'John Cabot sailed from Bristol.'),
    q('Why', 'What did Cabot want to find?', ['A way to China', 'The North Pole', 'A lost sheep', 'The city of Paris'], 'It was called Cathay.', 'He wanted to reach Cathay, or China.'),
    q('Who', 'Which king let Cabot sail?', ['Henry VII', 'Francis I', 'King David', 'King Arthur'], 'He was king of England.', 'Henry VII of England let him sail.'),
    q('When', 'When did Cabot reach North America?', ['1497', '1066', '1867', '2000'], 'Five years after 1492.', 'Cabot arrived in 1497.')
  ] },
{ n:2, title:'The Pilot of Saint-Malo',
  story:'Saint-Malo is a harbour town in France. In April 1534 it was very busy. Ships waited in the water. The church bells rang, and people went into the cathedral.\n\nThere the Bishop announced that King Francis I had chosen Jacques Cartier to lead a voyage. Cartier was to look for a way to Cathay and claim lands for France.',
  more:'Mothers held up their little children to be blessed by the Bishop. Spies from Spain and Portugal were watching, because their countries were jealous. Then Cartier and his men went to their ships, and the voyage began.',
  words:'Harbour: a safe place for ships. Voyage: a long journey by water. Jealous: unhappy because someone else has something we want.',
  questions:[
    q('Where', 'What kind of place is Saint-Malo?', ['A harbour town in France', 'A mountain in England', 'A desert city', 'A farm in Canada'], 'Ships stay there.', 'Saint-Malo is a harbour town in France.'),
    q('Who', 'Who led the voyage from Saint-Malo?', ['Jacques Cartier', 'John Cabot', 'Columbus', 'The Bishop'], 'His first name is Jacques.', 'Jacques Cartier led it.'),
    q('Who', 'Which king sent him?', ['Francis I', 'Henry VII', 'King Herod', 'King Solomon'], 'He was king of France.', 'King Francis I sent Cartier.'),
    q('Faith', 'Where did people gather before the voyage?', ['In the cathedral', 'In a cave', 'In a forest', 'In a stable'], 'The bells were ringing.', 'They gathered in the cathedral.'),
    q('Virtue', 'Why had the spies come?', ['Their countries were jealous', 'They wanted to help', 'They were lost', 'They wanted to sing'], 'It is an unhappy feeling.', 'Spain and Portugal were jealous.')
  ] },
{ n:3, title:'Cartier Finds a New Country',
  story:'Cartier first saw Newfoundland. Big pieces of ice floated in the sea. He sailed on and found Chaleur Bay, warm and full of berries and roses. He made friends with the Native people. At Gaspé he set up a tall cross. Then he sailed home with two young men, Dom Agaya and Taignoagny.',
  more:'In 1535 Cartier came back with three ships. He sailed up a great river, the St. Lawrence. He stopped below the high rock of Quebec. The village there was called Stadacona, and its chief was Donnacona. He came with many canoes to meet the visitors.',
  words:'Bay: part of the sea reaching into the land. Chief: the leader of a people. Canoe: a light boat moved with paddles.',
  questions:[
    q('Where', 'What did Cartier see first?', ['Newfoundland', 'Egypt', 'China', 'Italy'], 'Its name means a new found land.', 'He first saw Newfoundland.'),
    q('Events', 'What did Cartier set up at Gaspé?', ['A cross', 'A tent shop', 'A windmill', 'A statue of a lion'], 'We make its sign when we pray.', 'He set up a cross.'),
    q('How many', 'How many ships did Cartier have on the second voyage?', ['Three', 'One', 'Ten', 'Fifty'], 'Like the Persons of the Holy Trinity.', 'He had three ships.'),
    q('Where', 'What is the great river Cartier sailed up?', ['The St. Lawrence', 'The Nile', 'The Jordan', 'The Thames'], 'It has a saint’s name.', 'It is the St. Lawrence River.'),
    q('Who', 'Who was the chief at Stadacona?', ['Donnacona', 'Cabot', 'Francis', 'Columbus'], 'His name starts with D.', 'The chief was Donnacona.')
  ] },
{ n:4, title:'Hochelaga and the Hard Winter',
  story:'Cartier went up the river to Hochelaga, a village with a strong fence around it. The people welcomed him with a feast. He climbed the mountain and named it Mont Réal, the royal mountain. Today the city there is called Montreal.\n\nThen came a cold winter. Many men became sick with scurvy. Dom Agaya showed them how to make a drink from a tree called annedda, and they got well.',
  more:'In spring Cartier went home. He took Chief Donnacona to France as a prisoner. Years later Cartier came again and built a fort near Quebec. He planted lettuce, cabbage and turnips. The fort did not last, and France waited many years before settling Canada.',
  words:'Fort: a strong place for safety. Scurvy: a sickness from not eating fresh food.',
  questions:[
    q('Where', 'What city now stands near Hochelaga?', ['Montreal', 'Toronto', 'London', 'Rome'], 'It is named for the mountain.', 'Montreal stands there today.'),
    q('Events', 'What sickness did the men have?', ['Scurvy', 'Chicken pox', 'A cold nose only', 'Toothache only'], 'It comes from lack of fresh food.', 'They had scurvy.'),
    q('Events', 'What made them well?', ['A drink from a tree', 'A box of gold', 'A long sleep', 'A new hat'], 'The tree was called annedda.', 'A drink from the annedda tree healed them.'),
    q('Garden', 'What did Cartier grow near his fort?', ['Lettuce, cabbage and turnips', 'Bananas and oranges', 'Rice and tea', 'Cocoa and coffee'], 'They grow in a cool garden.', 'He grew lettuce, cabbage and turnips.'),
    q('Events', 'How did Chief Donnacona go to France?', ['As a prisoner', 'As the captain', 'As a cook', 'As a king on holiday'], 'Cartier took him when he sailed home.', 'Cartier took him to France as a prisoner.')
  ] },
{ n:5, title:'Champlain, Son of the Sea',
  story:'Samuel de Champlain was born in the port of Brouage, in France. His father was a sailor, and Samuel learned about ships and maps. He was also a soldier in the Catholic army of France.\n\nMerchants wanted furs from Canada. In 1603 Champlain sailed to Canada for the first time and went up the St. Lawrence River.',
  questions:[
    q('Origins', 'What was Champlain’s father?', ['A sailor', 'A baker', 'A king', 'A painter'], 'He worked on the sea.', 'His father was a sailor.'),
    q('Causes', 'What did the merchants want from Canada?', ['Furs', 'Bananas', 'Silk', 'Camels'], 'They come from animals.', 'They wanted furs.'),
    q('Events', 'In what year did Champlain first come to Canada?', ['1603', '1492', '1867', '2000'], 'Sixteen hundred and three.', 'He first came in 1603.'),
    q('Where', 'Which river did he travel up?', ['The St. Lawrence', 'The Nile', 'The Jordan', 'The Tiber'], 'It is named for a saint.', 'He went up the St. Lawrence.')
  ] },
{ n:6, title:'The Order of Good Cheer',
  story:'The French tried to live in Acadia. Their first winter, on Saint Croix Island, was very hard and many got sick. In 1605 they moved to Port-Royal.\n\nChamplain started the Order of Good Cheer. The men took turns bringing good food to the table: meat, birds or fish. Fresh food and happy meals helped them stay well.',
  questions:[
    q('Where', 'Where did they move in 1605?', ['To Port-Royal', 'To Rome', 'To Brouage', 'To Mount Royal'], 'Royal port.', 'They moved to Port-Royal.'),
    q('Events', 'What did the men take turns doing?', ['Providing good food for the table', 'Sleeping all day', 'Building castles', 'Sailing home'], 'It was about meals.', 'Each took a turn providing food.'),
    q('Causes', 'What helped them stay healthy?', ['Fresh food and good cheer', 'Candy only', 'Staying in bed', 'Salt water'], 'Think of the table.', 'Fresh food and cheerful company helped.'),
    q('Virtue', 'How did the men serve one another?', ['By taking turns to care for the table', 'By grumbling', 'By hiding food', 'By quarrelling'], 'Each had a turn.', 'Taking turns is a way of serving others.')
  ] },
{ n:7, title:'Champlain Founds Quebec',
  story:'On 3 July 1608 Champlain landed below a great rock beside the St. Lawrence. His men cut trees and built a strong house. This was the beginning of Quebec.\n\nA man named Duval made a wicked plan to kill Champlain, but it was found out. The winter was very hard and many men died. Champlain did not give up.',
  questions:[
    q('Events', 'What city did Champlain begin in 1608?', ['Quebec', 'Paris', 'Toronto', 'Vancouver'], 'It is beside the great rock.', 'He founded Quebec.'),
    q('Where', 'What was beside the place he chose?', ['A great rock and a river', 'A desert', 'A volcano', 'A jungle'], 'Think of the cliff.', 'A high rock stands by the river.'),
    q('Events', 'What happened to Duval’s wicked plan?', ['It was found out', 'It succeeded', 'Nobody ever knew', 'The King praised it'], 'Someone told.', 'The plot was discovered.'),
    q('Virtue', 'What did Champlain do after the hard winter?', ['He kept on with his work', 'He gave up', 'He hid', 'He blamed the children'], 'He was steadfast.', 'He persevered.')
  ] },
{ n:8, title:'Champlain Keeps His Word',
  story:'Champlain had promised to help his Algonquin and Huron friends against the Iroquois. He kept his promise, though it was dangerous.\n\nHe travelled by canoe up the Ottawa River. He invited Franciscan priests called Récollets to teach the faith. In 1615 Holy Mass was offered in the Huron country.',
  questions:[
    q('Events', 'Whom did Champlain promise to help?', ['The Algonquins and Hurons', 'The Spanish', 'The Romans', 'The Vikings'], 'They were his friends.', 'He promised to help them.'),
    q('Virtue', 'What did he do with his promise?', ['He kept it', 'He broke it', 'He forgot it', 'He sold it'], 'His word mattered.', 'He kept his word.'),
    q('Where', 'Which river did he paddle up?', ['The Ottawa River', 'The Amazon', 'The Seine', 'The Ganges'], 'Our city shares its name.', 'He went up the Ottawa River.'),
    q('Faith', 'Whom did he invite to teach the faith?', ['Récollet priests', 'Pirates', 'Merchants only', 'Soldiers from Spain'], 'They were Franciscans.', 'The Récollets came to teach the faith.')
  ] },
{ n:9, title:'Quebec Lost and Won Back',
  story:'Champlain’s wife, Hélène, came to Quebec and was kind to the Native children. Later she became a nun.\n\nIn 1629 the people of Quebec were starving and Champlain had to surrender to the English. In 1632 Quebec was given back to France. Champlain returned, and he died on Christmas Day, 1635.',
  questions:[
    q('People', 'What was the name of Champlain’s wife?', ['Hélène', 'Isabella', 'Elizabeth', 'Clare'], 'It begins with H.', 'His wife was Hélène.'),
    q('Events', 'Why did Champlain have to surrender?', ['The people were starving', 'He was tired of snow', 'He wanted a holiday', 'The fort flew away'], 'They had no food.', 'Hunger forced the surrender.'),
    q('Events', 'Was Quebec given back to France?', ['Yes, in 1632', 'No, never', 'Yes, in 1900', 'It was given to Rome'], 'Three years later.', 'It was returned in 1632.'),
    q('Events', 'On what feast did Champlain die?', ['Christmas', 'Easter', 'Pentecost', 'Epiphany'], 'We celebrate the birth of Jesus.', 'He died on Christmas Day.')
  ] }
],
// ───────── L.J. ─────────
[
{ n:1, title:'John Cabot Sails',
  story:'Long ago John Cabot got on a ship in England. He sailed far across the big sea. He found a new land. Today part of it is in Canada.',
  questions:[
    k('What did John Cabot sail on?', ['A ship', 'A horse', 'A train'], 'It floats.', 'John Cabot sailed on a ship.'),
    k('What did he sail across?', ['The big sea', 'A little puddle', 'A sandbox'], 'It is full of salty water.', 'He sailed across the big sea.'),
    k('What did he find?', ['A new land', 'A new shoe', 'A big cake'], 'You live in it.', 'Cabot found a new land.')
  ] },
{ n:2, title:'Cartier Says Goodbye',
  story:'Jacques Cartier lived in Saint-Malo in France. The church bells rang. The Bishop blessed the people. The King sent Cartier to sail across the sea.',
  questions:[
    k('Who was the sailor?', ['Jacques Cartier', 'A bear', 'A baker'], 'His first name is Jacques.', 'The sailor was Jacques Cartier.'),
    k('What rang at the church?', ['Bells', 'Telephones', 'Drums'], 'They say ding dong.', 'The church bells rang.'),
    k('Who blessed the people?', ['The Bishop', 'A parrot', 'A fisherman'], 'He is a shepherd of the Church.', 'The Bishop blessed the people.')
  ] },
{ n:3, title:'The Cross at Gaspé',
  story:'Cartier saw ice in the sea. He found a land with berries and roses. At Gaspé he put up a tall cross. Then he sailed up a great river, the St. Lawrence.',
  questions:[
    k('What did Cartier put up?', ['A cross', 'A swing', 'A balloon'], 'We make its sign.', 'Cartier put up a tall cross.'),
    k('What floated in the sea?', ['Ice', 'Shoes', 'Chairs'], 'It is very cold.', 'There was ice in the sea.'),
    k('What is the great river?', ['The St. Lawrence', 'The Spoon', 'The Cloud'], 'It has a saint’s name.', 'The great river is the St. Lawrence.')
  ] },
{ n:4, title:'The Healing Tree',
  story:'Winter was very cold. Cartier’s men got sick. A Native man named Dom Agaya showed them a tree. They made a drink from it, and they got well. Thank God for helpers!',
  questions:[
    k('How was the winter?', ['Very cold', 'Very hot', 'Full of mangoes'], 'There was snow.', 'The winter was very cold.'),
    k('What helped the sick men?', ['A drink from a tree', 'A red wagon', 'A drum'], 'It came from a tree.', 'A drink from a tree made them well.'),
    k('Whom do we thank for helpers?', ['God', 'A rock', 'A sock'], 'We pray to Him.', 'We thank God for helpers.')
  ] },
{ n:5, title:'Samuel Goes to Sea',
  story:'Samuel de Champlain was a boy by the sea. His father was a sailor. When Samuel grew up, he sailed to Canada.',
  questions:[
    k('What was Samuel’s father?', ['A sailor', 'A clown', 'A fish'], 'Think of boats.', 'His father was a sailor.'),
    k('Where did Samuel sail?', ['To Canada', 'To the moon', 'To a sandbox'], 'We live there.', 'He sailed to Canada.'),
    k('What do ships sail on?', ['Water', 'Grass', 'Clouds'], 'It is wet.', 'Ships sail on water.')
  ] },
{ n:6, title:'Good Food and Good Cheer',
  story:'The winter was cold. Champlain’s men took turns bringing good food. They ate together and were glad. We say grace before we eat.',
  questions:[
    k('What did the men take turns bringing?', ['Good food', 'Rocks', 'Shoes'], 'You eat it.', 'They took turns bringing food.'),
    k('Did they eat together?', ['Yes', 'No', 'They ate hats'], 'Friends share a table.', 'Yes, they ate together.'),
    k('What do we say before we eat?', ['Grace', 'Goodbye', 'Boo'], 'We thank God.', 'We say grace.')
  ] },
{ n:7, title:'Champlain Builds Quebec',
  story:'Champlain came to a big rock by a river. His men cut trees and built a house. The place is called Quebec.',
  questions:[
    k('What was by the river?', ['A big rock', 'A big shoe', 'A giraffe'], 'It is very hard.', 'There was a big rock.'),
    k('What did the men build with?', ['Trees', 'Ice cream', 'Paper'], 'Wood comes from them.', 'They used wood from trees.'),
    k('What is the place called?', ['Quebec', 'Banana', 'Pillow'], 'It begins with Q.', 'It is called Quebec.')
  ] },
{ n:8, title:'A Promise',
  story:'Champlain made a promise to his friends. He kept it. He went with them in a canoe. A good child keeps a promise too.',
  questions:[
    k('What did Champlain keep?', ['His promise', 'A dragon', 'A cloud'], 'He said he would help.', 'He kept his promise.'),
    k('What did they ride in?', ['A canoe', 'An airplane', 'A bus'], 'It is a small boat.', 'They rode in a canoe.'),
    k('Is it good to keep a promise?', ['Yes', 'No', 'Only on a boat'], 'God loves truth.', 'Yes, it is good.')
  ] },
{ n:9, title:'Champlain Comes Home',
  story:'Champlain had to leave Quebec. Later he came back. He was glad to be home. He died on Christmas Day.',
  questions:[
    k('Did Champlain come back to Quebec?', ['Yes', 'No', 'He went to Mars'], 'He loved Quebec.', 'Yes, he came back.'),
    k('On what day did he die?', ['Christmas', 'His birthday', 'Monday only'], 'Baby Jesus was born.', 'He died on Christmas Day.'),
    k('Whose birth do we keep at Christmas?', ['Jesus', 'A horse', 'A king of fish'], 'He was born in Bethlehem.', 'We celebrate the birth of Jesus.')
  ] }
]);

// ═════════ CANADIAN GEOGRAPHY ═════════
add('Geography',
// ───────── A.L. ─────────
[
{ n:1, title:'The North Atlantic: Reading a Map',
  story:'Cabot sailed from Bristol in England, past Ireland, across the North Atlantic Ocean to Newfoundland. A map shows the earth from above. Its compass rose gives the four cardinal directions: north, east, south and west. Canada lies west of Europe, so Cabot sailed west.\n\nLines of latitude run east and west and measure distance north or south of the Equator. Lines of longitude run from pole to pole and measure distance east or west of the Prime Meridian at Greenwich in England.',
  more:'Educated people had long known that the earth is round: Saint Thomas Aquinas, two centuries before Cabot, gives it as an example of a known truth. Because it is round, Cabot hoped that by sailing west he would reach Asia in the east. He did not know that a whole continent lay between. Greenland, the largest island in the world, lies northeast of Canada.',
  words:'Cardinal directions: north, east, south, west. Latitude: distance north or south of the Equator. Longitude: distance east or west of Greenwich. Continent: one of the great masses of land.',
  questions:[
    q('Direction', 'In which direction did Cabot sail from England to reach Newfoundland?', ['West', 'East', 'South', 'Due north'], 'Canada is on the left of Europe on a map.', 'He sailed west.'),
    q('Water', 'Which ocean did he cross?', ['The Atlantic', 'The Pacific', 'The Indian', 'The Arctic'], 'It lies between Europe and Canada.', 'He crossed the Atlantic Ocean.'),
    q('Map skill', 'What does a compass rose show?', ['Directions', 'The height of mountains', 'The number of people', 'The temperature'], 'North is one of them.', 'A compass rose shows directions.'),
    q('Map skill', 'Lines of latitude measure distance', ['north or south of the Equator', 'east or west of Greenwich', 'above the level of the sea', 'from one city to another'], 'Think of the Equator.', 'Latitude measures north or south of the Equator.'),
    q('Physical', 'What is a continent?', ['A great mass of land', 'A narrow strip of water', 'A small hill', 'A fishing boat'], 'North America is one.', 'A continent is one of the great masses of land.')
  ] },
{ n:2, title:'Saint-Malo: Ports and People',
  story:'Saint-Malo is a walled port in Brittany, a peninsula in northwestern France that reaches into the Atlantic. A peninsula is land with water on most sides. A harbour is sheltered water where ships can anchor. Around France lie England to the north, across the English Channel, and Spain to the southwest, with Portugal beyond.\n\nPhysical geography studies land and water. Human geography studies how people live there. Saint-Malo’s people lived by the sea as sailors, fishermen and merchants.',
  more:'A map scale tells how distance on the map compares with distance on the ground. If one centimetre stands for 100 kilometres, three centimetres stand for 300 kilometres. A legend, or key, explains the symbols.',
  words:'Peninsula: land with water on most sides. Port: a town with a harbour. Scale: the measure of map distance against real distance. Legend: the key to the symbols.',
  questions:[
    q('Physical', 'What is a peninsula?', ['Land with water on most sides', 'Land with water on no side', 'A river that joins another', 'A very deep lake'], 'Brittany is one.', 'A peninsula has water on most sides.'),
    q('Where', 'In which part of France is Saint-Malo?', ['The northwest, in Brittany', 'The southeast, in the Alps', 'The centre, near the mountains', 'The south, on the Mediterranean'], 'It faces the Channel.', 'Saint-Malo is in Brittany, in the northwest.'),
    q('Human', 'Which of these belongs to human geography?', ['The work people do in a port', 'The height of a cliff', 'The depth of the sea', 'The kind of rock'], 'It is about people.', 'Human geography studies how people live.'),
    q('Map skill', 'If 1 cm is 100 km, how far is 3 cm?', ['300 km', '3 km', '103 km', '30 km'], 'Multiply.', '3 times 100 is 300 kilometres.'),
    q('Where', 'Which country lies southwest of France?', ['Spain', 'England', 'Ireland', 'Greenland'], 'Its king sent Columbus.', 'Spain lies southwest of France.')
  ] },
{ n:3, title:'The Gulf of St. Lawrence',
  story:'Cartier entered Canada from the northeast. Newfoundland is a large island. Between it and Labrador, on the mainland, lies the Strait of Belle Isle, a narrow passage of water. Beyond it opens the Gulf of St. Lawrence, a great arm of the ocean nearly closed in by land.\n\nOn its western side is the Gaspé Peninsula, and south of Gaspé lies Chaleur Bay. Anticosti Island sits where the river meets the gulf. Cape Breton Island guards the southern entrance, the Cabot Strait.',
  more:'The northern shore is part of the Canadian Shield, very old hard rock with thin soil and small trees, which is why Cartier found it so barren. The shores of Chaleur Bay are gentler, with better soil and a milder summer. Cod in these waters drew fishermen from Europe.',
  words:'Strait: a narrow water joining two larger ones. Gulf: a large part of the sea reaching into land. Bay: a smaller inlet. Mainland: the chief body of land, not an island.',
  questions:[
    q('Physical', 'What is a strait?', ['A narrow water joining two larger waters', 'A piece of land surrounded by water', 'A high flat land', 'The mouth of a volcano'], 'Think of Belle Isle.', 'A strait is a narrow passage of water.'),
    q('Where', 'The Strait of Belle Isle separates Newfoundland from', ['Labrador', 'Greenland', 'Cape Breton', 'Ireland'], 'It is on the mainland to the north.', 'It lies between Newfoundland and Labrador.'),
    q('Where', 'Which bay lies just south of the Gaspé Peninsula?', ['Chaleur Bay', 'Hudson Bay', 'The Bay of Bengal', 'James Bay'], 'Its name means warmth.', 'Chaleur Bay lies south of Gaspé.'),
    q('Physical', 'Why did the northern shore look barren to Cartier?', ['Hard old rock with thin soil', 'Deep sand dunes', 'Hot desert winds', 'Too much farming'], 'It is part of the Canadian Shield.', 'The Canadian Shield has hard rock and thin soil.'),
    q('Human', 'What fish drew Europeans to these waters?', ['Cod', 'Goldfish', 'Piranha', 'Catfish'], 'It was often dried and salted.', 'Cod drew many fishermen.')
  ] },
{ n:4, title:'The St. Lawrence River',
  story:'The St. Lawrence flows from the Great Lakes northeast to the Atlantic. Sailing from the gulf toward Montreal, Cartier went upstream, against the current, and southwest. A tributary is a river that flows into a larger one, as the St. Charles does at Quebec.\n\nAlong the way are Île aux Coudres, then the Island of Orleans, then Quebec, where the river narrows below a high cliff, and farther up Montreal, an island with Mount Royal at its centre. Rapids above Montreal stopped large ships.',
  more:'The river was the great road into the continent. Native villages stood beside it, and later French farms and towns did too. Quebec’s height and the narrow channel made it easy to defend. Today Quebec City is the capital of the province of Quebec, and Ottawa, on the Ottawa River, which joins the St. Lawrence near Montreal, is the capital of Canada.',
  words:'Upstream: toward the source of a river. Tributary: a river that flows into a larger one. Rapids: swift, rough, shallow water. Capital: the city where government sits.',
  questions:[
    q('Physical', 'In which direction does the St. Lawrence flow?', ['Northeast, to the Atlantic', 'Southwest, to the Great Lakes', 'Due south, to Mexico', 'West, to the Pacific'], 'It ends in the gulf.', 'It flows northeast to the Atlantic.'),
    q('Physical', 'What is a tributary?', ['A river that flows into a larger one', 'A lake with no outlet', 'An island in a river', 'A tax paid to a king only'], 'The St. Charles is one.', 'A tributary feeds a larger river.'),
    q('Spatial', 'Going upstream from the gulf, which comes first?', ['Quebec, then Montreal', 'Montreal, then Quebec', 'Ottawa, then Quebec', 'Montreal, then Anticosti'], 'Think of Cartier’s order.', 'Cartier reached Quebec before Montreal.'),
    q('Human', 'Why was Quebec easy to defend?', ['A high cliff beside a narrow part of the river', 'It stood in an open plain', 'It was far from any water', 'It had no winter'], 'Think of the great rock.', 'The cliff and the narrow river protected it.'),
    q('Where', 'What is the capital of Canada?', ['Ottawa', 'Montreal', 'Quebec City', 'Toronto'], 'You live very near it.', 'Ottawa is the capital of Canada.')
  ] },
{ n:5, title:'Tadoussac and the Saguenay',
  story:'Tadoussac lies where the Saguenay River flows into the St. Lawrence. A place where two rivers meet is a confluence. The Saguenay runs through a deep, steep-sided valley called a fjord, carved long ago and filled with deep water.\n\nBecause ships could shelter there and canoes could come down from the north with furs, Tadoussac became an early trading post. Whales still come to feed where the cold waters mix.',
  more:'The Saguenay drains Lake Saint-Jean. Downstream the St. Lawrence widens into an estuary, where fresh river water meets the salt water of the sea and tides rise and fall.',
  words:'Confluence: where rivers meet. Fjord: a long, deep, steep-sided inlet. Estuary: the wide mouth of a river where the tide comes in.',
  questions:[
    q('Where', 'Tadoussac stands where which two rivers meet?', ['The Saguenay and the St. Lawrence', 'The Ottawa and the Rideau', 'The Nile and the Jordan', 'The Fraser and the Yukon'], 'One is in the lesson’s title.', 'They meet at Tadoussac.'),
    q('Physical', 'What is a confluence?', ['A place where rivers meet', 'A very high mountain', 'A dry riverbed', 'A desert island'], 'Two waters join.', 'A confluence is a meeting of rivers.'),
    q('Physical', 'What is a fjord?', ['A long deep inlet with steep sides', 'A flat sandy plain', 'A small pond', 'A line of hills'], 'Think of the Saguenay.', 'The Saguenay is a fjord.'),
    q('Physical', 'What happens in an estuary?', ['Fresh water meets salt water', 'Water turns to sand', 'Rivers flow uphill', 'Nothing ever moves'], 'River meets sea.', 'Tides carry salt water into the estuary.'),
    q('Human', 'Why was Tadoussac good for trade?', ['Ships could shelter and canoes brought furs', 'It had gold mines', 'It was far from water', 'It had large factories'], 'Think of boats and furs.', 'Water routes made it a trading post.')
  ] },
{ n:6, title:'Acadia and the Bay of Fundy',
  story:'Acadia lay in what are now Canada’s Maritime provinces, chiefly Nova Scotia and New Brunswick. The Bay of Fundy separates much of these two provinces. It has some of the highest tides in the world.\n\nNova Scotia is nearly surrounded by water: it is a peninsula, joined to New Brunswick by a narrow neck of land, an isthmus. Port-Royal stood on a sheltered basin on the Nova Scotia side.',
  more:'Saint Croix Island is in the Saint Croix River, which today forms part of the border between Canada and the United States. A small island was easy to guard but short of wood and fresh water in winter.',
  words:'Peninsula: land almost surrounded by water. Isthmus: a narrow neck joining two lands. Tide: the daily rise and fall of the sea.',
  questions:[
    q('Where', 'Port-Royal is in which present province?', ['Nova Scotia', 'Manitoba', 'Alberta', 'Ontario'], 'It is on the east coast.', 'Port-Royal is in Nova Scotia.'),
    q('Physical', 'The Bay of Fundy is famous for what?', ['Very high tides', 'Hot springs', 'Sand dunes', 'Glaciers'], 'The sea rises and falls.', 'Its tides are among the highest.'),
    q('Physical', 'What is a peninsula?', ['Land almost surrounded by water', 'Water surrounded by land', 'A chain of mountains', 'A river mouth'], 'Nova Scotia is one.', 'A peninsula has water on most sides.'),
    q('Physical', 'What joins Nova Scotia to New Brunswick?', ['An isthmus', 'A tunnel under the ocean', 'A mountain', 'A great lake'], 'A narrow neck of land.', 'An isthmus joins them.'),
    q('Human', 'Why was a small island a poor winter home?', ['Little wood and fresh water', 'Too many roads', 'It was too warm', 'It had too much farmland'], 'Think of what people need.', 'They lacked wood and water in winter.')
  ] },
{ n:7, title:'Quebec: River, Cliff and Seasons',
  story:'Quebec stands where the St. Charles River joins the St. Lawrence. The name comes from an Algonquian word meaning “where the river narrows”. Above the shore rises a high headland, Cape Diamond.\n\nCanada’s climate here has four seasons. Summers are warm; winters are long and very cold, and ice can close the river. Early settlers had to store food and firewood before winter.',
  more:'The Habitation was built on the narrow shore, the Lower Town. Later the governor’s fort and house stood on top of the cliff, the Upper Town. Old Quebec still has both.',
  words:'Headland: high land jutting into water. Climate: the usual weather of a place over many years. Lower Town and Upper Town: the parts below and above the cliff.',
  questions:[
    q('Where', 'What does the name Quebec mean?', ['Where the river narrows', 'The great mountain', 'Land of gold', 'City by the desert'], 'Think of the river’s width.', 'It means the narrowing of the river.'),
    q('Where', 'What is the headland at Quebec called?', ['Cape Diamond', 'Cape Horn', 'Cape Cod', 'Mount Sinai'], 'Cartier’s false stones.', 'It is Cape Diamond.'),
    q('Physical', 'What were winters like for the settlers?', ['Long and very cold', 'Short and hot', 'Rainy and warm all year', 'There was no winter'], 'Ice closed the river.', 'Winters are long and cold.'),
    q('Human', 'Why did settlers store food before winter?', ['Ships could not come and little grew', 'Food was free in winter', 'They disliked summer', 'The King forbade eating'], 'Think of the ice.', 'No ships or crops in winter.'),
    q('Spatial', 'Where was the Lower Town?', ['On the shore below the cliff', 'On top of the cliff', 'Across the ocean', 'In Montreal'], 'The word lower helps.', 'It lies along the shore.')
  ] },
{ n:8, title:'Lakes and Rivers of Champlain’s Travels',
  story:'Champlain travelled by water. Going up the Richelieu River from the St. Lawrence he reached Lake Champlain, which today lies mostly in the United States.\n\nTo reach the Huron country he went up the Ottawa River, then by the Mattawa and Lake Nipissing to Georgian Bay, a part of Lake Huron. He later crossed the eastern end of Lake Ontario.',
  more:'The five Great Lakes are Superior, Michigan, Huron, Erie and Ontario. A portage is the carrying of canoes and goods overland around rapids or between waters. Rivers were the highways of the country.',
  words:'Portage: carrying a canoe overland. Basin: the land drained by a river. Great Lakes: five large connected lakes.',
  questions:[
    q('Where', 'Which river leads from the St. Lawrence to Lake Champlain?', ['The Richelieu', 'The Saguenay', 'The Fraser', 'The Thames'], 'It bears a cardinal’s name today.', 'The Richelieu leads to the lake.'),
    q('Where', 'Georgian Bay is part of which lake?', ['Lake Huron', 'Lake Erie', 'Lake Superior', 'Lake Winnipeg'], 'Think of the Hurons.', 'It is part of Lake Huron.'),
    q('Physical', 'How many Great Lakes are there?', ['Five', 'Two', 'Ten', 'Twelve'], 'HOMES helps.', 'There are five.'),
    q('Physical', 'What is a portage?', ['Carrying canoes overland', 'Fishing at night', 'A kind of tide', 'A wooden fort'], 'Rapids make it needed.', 'Canoes are carried around obstacles.'),
    q('Human', 'Why did travellers use rivers?', ['They were the roads through the forest', 'There were many highways', 'Canoes could fly', 'The land was all desert'], 'There were no roads.', 'Rivers were the highways.')
  ] },
{ n:9, title:'The Ottawa River: Our Region',
  story:'The Ottawa River forms much of the border between Quebec and Ontario and flows into the St. Lawrence system near Montreal. Gatineau is on the Quebec side; Ottawa is on the Ontario side.\n\nIn June 1613 Champlain came up the river by canoe. He described the Rideau Falls, where the Rideau River drops into the Ottawa, noted the mouth of the Gatineau River coming from the north, and passed the thundering Chaudière Falls, where travellers had to carry their canoes.',
  more:'Chaudière means “kettle” or “cauldron”: the water seemed to boil in a great basin. The Algonquin people had long used this river and guided the French. Much later, in 1800, Philemon Wright began a village by the falls on the north shore, the beginning of Hull, now part of Gatineau.',
  words:'Border: the line between two places. Falls: where a river drops suddenly. Mouth: where a river ends in another water.',
  questions:[
    q('Where', 'The Ottawa River forms much of the border between which provinces?', ['Quebec and Ontario', 'Alberta and Manitoba', 'Nova Scotia and Alberta', 'Ontario and Texas'], 'You live near it.', 'It divides Quebec and Ontario.'),
    q('Where', 'Which river enters the Ottawa from the north near here?', ['The Gatineau', 'The Rideau', 'The Richelieu', 'The Saguenay'], 'A city shares its name.', 'The Gatineau comes from the north.'),
    q('Where', 'Which falls drop from the south side?', ['The Rideau Falls', 'Niagara Falls', 'Victoria Falls', 'Montmorency Falls'], 'It means curtain.', 'The Rideau Falls drop into the Ottawa.'),
    q('Physical', 'What did Champlain have to do at the Chaudière Falls?', ['Carry the canoes overland', 'Sail straight up them', 'Build a bridge', 'Wait for the tide'], 'Think of portage.', 'Falls require a portage.'),
    q('Human', 'Who guided the French along this river?', ['The Algonquins', 'The Romans', 'The Spanish', 'The Danes'], 'They lived here long before.', 'Algonquin people guided them.')
  ] }
],
// ───────── F.A. / F.C. ─────────
[
{ n:1, title:'Across the Ocean',
  story:'A map is a picture of land and water seen from above. It has four main directions: north, east, south and west. Cabot sailed west from England across the Atlantic Ocean and reached Newfoundland in Canada.',
  more:'The earth is round. A globe is a model of the earth. A continent is a very big piece of land. Canada is on the continent of North America, and England is in Europe.',
  words:'Map: a drawing of a place seen from above. Globe: a round model of the earth. Ocean: a very large body of salt water.',
  questions:[
    q('Map skill', 'What is a map?', ['A picture of a place seen from above', 'A kind of boat', 'A song', 'A tall tree'], 'You look down on it.', 'A map shows a place from above.'),
    q('Direction', 'Which way did Cabot sail from England?', ['West', 'East', 'Up', 'Back home'], 'On the map it is to the left.', 'He sailed west.'),
    q('Water', 'Which ocean did he cross?', ['The Atlantic', 'The Pacific', 'The Indian', 'The Arctic'], 'It begins with A.', 'He crossed the Atlantic Ocean.'),
    q('Land', 'On which continent is Canada?', ['North America', 'Europe', 'Africa', 'Asia'], 'It has the word North.', 'Canada is in North America.')
  ] },
{ n:2, title:'A Town by the Sea',
  story:'Saint-Malo is in France, on a part of the land called Brittany. Brittany is a peninsula: it has water on most sides. Saint-Malo has a harbour, a safe place for ships. England is north of France, and Spain is southwest of it.',
  more:'Land and water are part of physical geography. People and their work are part of human geography. In Saint-Malo many people were sailors and fishermen.',
  words:'Peninsula: land with water on most sides. Harbour: a safe place for ships.',
  questions:[
    q('Where', 'In which country is Saint-Malo?', ['France', 'Spain', 'Canada', 'England'], 'Cartier’s king ruled it.', 'Saint-Malo is in France.'),
    q('Land', 'What is a peninsula?', ['Land with water on most sides', 'A mountain with snow', 'A very long road', 'A dry well'], 'Brittany is one.', 'A peninsula has water on most sides.'),
    q('Water', 'What is a harbour?', ['A safe place for ships', 'A kind of farm', 'A hill', 'A map key'], 'Ships rest there.', 'A harbour keeps ships safe.'),
    q('People', 'What work did many people in Saint-Malo do?', ['They were sailors and fishermen', 'They herded camels', 'They grew bananas', 'They flew planes'], 'Think of the sea.', 'They were sailors and fishermen.')
  ] },
{ n:3, title:'The Gulf of St. Lawrence',
  story:'Newfoundland is a big island. An island has water all around it. Cartier sailed through the Strait of Belle Isle into the Gulf of St. Lawrence. A strait is a narrow strip of water. A gulf is a big part of the sea with land around much of it.',
  more:'In the gulf is Anticosti Island. Gaspé is a peninsula. Chaleur Bay is just south of Gaspé. A bay is a part of the sea that reaches into the land.',
  words:'Island: land with water all around. Strait: a narrow strip of water. Gulf and bay: parts of the sea reaching into the land.',
  questions:[
    q('Land', 'What is an island?', ['Land with water all around', 'Water with land all around', 'A tall hill', 'A big city'], 'Newfoundland is one.', 'An island has water all around.'),
    q('Water', 'What is a strait?', ['A narrow strip of water', 'A wide desert', 'A round mountain', 'A forest path'], 'Belle Isle is one.', 'A strait is narrow water.'),
    q('Where', 'Which is a big island of Canada?', ['Newfoundland', 'France', 'Spain', 'Europe'], 'Its name means new found land.', 'Newfoundland is a big island.'),
    q('Where', 'What is south of Gaspé?', ['Chaleur Bay', 'Hudson Bay', 'The Red Sea', 'Greenland'], 'It was warm.', 'Chaleur Bay is south of Gaspé.')
  ] },
{ n:4, title:'The Great River',
  story:'The St. Lawrence River flows from the Great Lakes to the sea. Cartier sailed upstream, against the water. First he came to Quebec, with its high rock. Farther on he came to Montreal, an island with a mountain called Mount Royal.',
  more:'A river is a long stream of fresh water. The river was like a road for canoes and ships. Today the capital of Canada is Ottawa, near where you live.',
  words:'River: a long stream of water. Upstream: against the flow. Capital: the city of the government.',
  questions:[
    q('Water', 'What is a river?', ['A long stream of water', 'A pile of rocks', 'A field of wheat', 'A kind of cloud'], 'Water flows in it.', 'A river is a long stream of water.'),
    q('Where', 'Which city did Cartier come to first, going up the river?', ['Quebec', 'Montreal', 'Ottawa', 'Vancouver'], 'It has the high rock.', 'He came to Quebec first.'),
    q('Land', 'What is the mountain in Montreal called?', ['Mount Royal', 'Mount Sinai', 'Mount Everest', 'Mount Carmel'], 'It is fit for a king.', 'It is Mount Royal.'),
    q('Where', 'What is the capital of Canada?', ['Ottawa', 'Quebec', 'Montreal', 'London'], 'You live very near it.', 'Ottawa is the capital.')
  ] },
{ n:5, title:'Where Two Rivers Meet',
  story:'Tadoussac is where the Saguenay River flows into the St. Lawrence. The Saguenay is a fjord: deep water between steep rocky sides. Ships could rest at Tadoussac, and people traded furs there. Whales swim nearby.',
  questions:[
    q('Where', 'Which two rivers meet at Tadoussac?', ['The Saguenay and the St. Lawrence', 'The Nile and the Amazon', 'The Seine and the Thames', 'The Rideau and the Jordan'], 'One is named for a saint.', 'They meet at Tadoussac.'),
    q('Physical', 'What is a fjord?', ['Deep water between steep sides', 'A flat field', 'A sandy desert', 'A tall tower'], 'Think of the Saguenay.', 'A fjord is a deep, steep inlet.'),
    q('Human', 'What did people trade there?', ['Furs', 'Spices', 'Cars', 'Pearls'], 'From animals.', 'They traded furs.'),
    q('Physical', 'What large animals swim nearby?', ['Whales', 'Elephants', 'Lions', 'Camels'], 'They live in water.', 'Whales feed there.')
  ] },
{ n:6, title:'Acadia',
  story:'Acadia was on Canada’s east coast, mostly in today’s Nova Scotia and New Brunswick. Between them is the Bay of Fundy, where the tides rise very high. Nova Scotia is a peninsula: water is almost all around it.',
  questions:[
    q('Where', 'On which coast was Acadia?', ['The east coast', 'The west coast', 'The north pole', 'The middle of Canada'], 'By the Atlantic.', 'Acadia was on the east coast.'),
    q('Where', 'Where was Port-Royal?', ['In Nova Scotia', 'In British Columbia', 'In Mexico', 'In France'], 'An eastern province.', 'Port-Royal was in Nova Scotia.'),
    q('Physical', 'What is special about the Bay of Fundy?', ['Very high tides', 'No water', 'Hot sand', 'Tall volcanoes'], 'The sea goes up and down.', 'Its tides are very high.'),
    q('Physical', 'What is a peninsula?', ['Land with water almost all around', 'A hole in the ground', 'A kind of boat', 'A big cloud'], 'Almost an island.', 'That is a peninsula.')
  ] },
{ n:7, title:'Quebec and the Seasons',
  story:'Quebec is where the St. Lawrence River becomes narrow. A high cliff called Cape Diamond rises there. Quebec has four seasons, and winter is long and cold.',
  questions:[
    q('Where', 'What happens to the river at Quebec?', ['It becomes narrow', 'It disappears', 'It turns to sand', 'It flows to the moon'], 'Quebec means this.', 'The river narrows there.'),
    q('Where', 'What is the cliff called?', ['Cape Diamond', 'Cape Gold Coin', 'Mount Banana', 'Cape Horn'], 'It shines in its name.', 'It is Cape Diamond.'),
    q('Physical', 'How many seasons are there?', ['Four', 'One', 'Ten', 'Two'], 'Spring is one.', 'There are four seasons.'),
    q('Physical', 'What is winter like in Quebec?', ['Long and cold', 'Very hot', 'Short and dry like a desert', 'The same as summer'], 'Snow falls.', 'Winter is long and cold.')
  ] },
{ n:8, title:'Lakes and Canoes',
  story:'Champlain travelled on rivers and lakes by canoe. Lake Champlain is named for him. He also reached Lake Huron and Lake Ontario, two of the five Great Lakes. When there were rapids, the travellers carried their canoes: this is a portage.',
  questions:[
    q('Where', 'Which lake is named for Champlain?', ['Lake Champlain', 'Lake Erie', 'Lake Como', 'Lake Galilee'], 'His own name.', 'It is Lake Champlain.'),
    q('Physical', 'How many Great Lakes are there?', ['Five', 'Three', 'Eight', 'Twenty'], 'HOMES.', 'There are five.'),
    q('Physical', 'What is a portage?', ['Carrying a canoe over land', 'Painting a canoe', 'Sinking a boat', 'Swimming a lake'], 'Go around the rapids.', 'That is a portage.'),
    q('Human', 'How did Champlain usually travel inland?', ['By canoe', 'By train', 'By car', 'By airplane'], 'A light boat.', 'He travelled by canoe.')
  ] },
{ n:9, title:'Our River',
  story:'The Ottawa River runs between Quebec and Ontario. Gatineau is on the Quebec side and Ottawa on the Ontario side. In 1613 Champlain paddled up this river. He saw the Rideau Falls and carried his canoes around the Chaudière Falls.',
  questions:[
    q('Where', 'Which provinces does the Ottawa River run between?', ['Quebec and Ontario', 'Alberta and Yukon', 'Ontario and Mexico', 'Manitoba and France'], 'You live there.', 'It runs between Quebec and Ontario.'),
    q('Where', 'On which side is Gatineau?', ['The Quebec side', 'The Ontario side', 'The Pacific side', 'The French side of the ocean'], 'North of the river.', 'Gatineau is in Quebec.'),
    q('Where', 'Which falls did Champlain see?', ['The Rideau Falls', 'Niagara Falls', 'Angel Falls', 'Victoria Falls'], 'Like a curtain.', 'He saw the Rideau Falls.'),
    q('Physical', 'What did he do at the Chaudière Falls?', ['Carried the canoes around them', 'Rode down them for fun', 'Built a city that day', 'Drank them dry'], 'A portage.', 'He carried the canoes.')
  ] }
],
// ───────── L.J. ─────────
[
{ n:1, title:'Land and Water',
  story:'A map shows land and water. On our map the water is blue and the land is green. The big water between England and Canada is the Atlantic Ocean. A sailor named John Cabot crossed it from the town of Bristol in England.',
  questions:[
    k('What color is the water on our map?', ['Blue', 'Purple', 'Black'], 'Like a clear sky.', 'On our map the water is blue.'),
    k('What color is the land on our map?', ['Green', 'Blue', 'Pink'], 'Like grass.', 'On our map the land is green.'),
    k('What is the big water called?', ['An ocean', 'A cup', 'A bathtub'], 'Ships cross it.', 'The big water is an ocean.')
  ] },
{ n:2, title:'A Harbour for Ships',
  story:'Saint-Malo is a town in France. It is by the sea. It has a harbour. A harbour is a safe place for ships.',
  questions:[
    k('Where is Saint-Malo?', ['By the sea', 'On the moon', 'In a desert'], 'Ships go there.', 'Saint-Malo is by the sea.'),
    k('What stays in a harbour?', ['Ships', 'Elephants', 'Pillows'], 'They float.', 'Ships stay safe in a harbour.'),
    k('What country is Saint-Malo in?', ['France', 'Canada', 'China'], 'It begins with F.', 'Saint-Malo is in France.')
  ] },
{ n:3, title:'Islands',
  story:'An island is land with water all around it. Newfoundland is a big island in Canada. Anticosti is an island too.',
  questions:[
    k('What is all around an island?', ['Water', 'Cookies', 'Walls'], 'You can swim in it.', 'An island has water all around.'),
    k('Which is a big island in Canada?', ['Newfoundland', 'France', 'Ottawa'], 'It means new found land.', 'Newfoundland is a big island.'),
    k('Is an island made of land?', ['Yes', 'No', 'It is made of cheese'], 'You can stand on it.', 'Yes, an island is land.')
  ] },
{ n:4, title:'A Big River',
  story:'A river is water that flows. The St. Lawrence is a big river. Quebec and Montreal are cities beside it. Ottawa is the capital of Canada.',
  questions:[
    k('What does river water do?', ['It flows', 'It barks', 'It reads'], 'It moves along.', 'River water flows.'),
    k('What is the big river?', ['The St. Lawrence', 'The Banana', 'The Chair'], 'It has a saint’s name.', 'The big river is the St. Lawrence.'),
    k('What is the capital of Canada?', ['Ottawa', 'Paris', 'Rome'], 'It begins with O.', 'Ottawa is the capital of Canada.')
  ] },
{ n:5, title:'Two Rivers Meet',
  story:'Two rivers can meet. At Tadoussac two rivers meet. Whales swim there.',
  questions:[
    k('What can two rivers do?', ['Meet', 'Sing', 'Jump rope'], 'They come together.', 'Two rivers can meet.'),
    k('What swims there?', ['Whales', 'Chairs', 'Socks'], 'They are very big.', 'Whales swim there.'),
    k('What is in a river?', ['Water', 'Milk', 'Sand only'], 'It is wet.', 'A river has water.')
  ] },
{ n:6, title:'The Sea Goes Up and Down',
  story:'By Acadia the sea goes up and down. This is called the tide. Who made the sea? God made the sea.',
  questions:[
    k('What goes up and down?', ['The sea', 'A table', 'A tree trunk'], 'It is lots of water.', 'The sea goes up and down.'),
    k('What is it called?', ['The tide', 'The pizza', 'The hat'], 'It starts with T.', 'It is called the tide.'),
    k('Who made the sea?', ['God', 'A fish', 'A boy'], 'He made all things.', 'God made the sea.')
  ] },
{ n:7, title:'Four Seasons',
  story:'Quebec has spring, summer, autumn and winter. Winter is cold and snowy.',
  questions:[
    k('How many seasons are there?', ['Four', 'One', 'A hundred'], 'Count them on your fingers.', 'There are four seasons.'),
    k('When does it snow most?', ['Winter', 'Summer', 'At lunch'], 'It is cold.', 'It snows in winter.'),
    k('Which season is warm?', ['Summer', 'Winter', 'Bedtime'], 'We play outside.', 'Summer is warm.')
  ] },
{ n:8, title:'Lakes',
  story:'A lake is water with land around it. Champlain went on lakes in a canoe. One lake is named Lake Champlain.',
  questions:[
    k('What is around a lake?', ['Land', 'Fire', 'Candy'], 'You can stand on it.', 'Land is around a lake.'),
    k('What did Champlain use?', ['A canoe', 'A bicycle', 'A balloon'], 'A little boat.', 'He used a canoe.'),
    k('Whose name does one lake have?', ['Champlain', 'Teddy', 'Banana'], 'He is our explorer.', 'It is Lake Champlain.')
  ] },
{ n:9, title:'Our River',
  story:'Our big river is the Ottawa River. Gatineau and Ottawa are beside it. A waterfall is water falling down.',
  questions:[
    k('What is our big river?', ['The Ottawa River', 'The Juice River', 'The Sofa River'], 'It begins with O.', 'It is the Ottawa River.'),
    k('What does water do in a waterfall?', ['Falls down', 'Falls up', 'Turns into a cat'], 'The name tells you.', 'It falls down.'),
    k('Who gave us rivers?', ['God', 'A robot', 'A spoon'], 'He made the world.', 'God made the rivers.')
  ] }
]);
})();
