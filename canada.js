// LESSON BANK — Canadian History and Canadian Geography (Dec 7 2026)
// Source: Sir Arthur G. Doughty, Under the Lily and the Rose, Volume 1, chapters I–III. Summaries in our own words.
// Multiple choice only, 15 minutes, no writing and no cursive. Teach before asking.
// Dates corrected where the 1928 book differs (see the teacher guide): Cabot turned back in 1496 and reached
// North America in 1497; Roberval (not "de la Roche") used Cartier's fort; educated people knew the earth is round.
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
  4:{ names:['Protestant Revolution','Scientific Revolution'], when:'AD 1535–1543', note:'Cartier’s voyages are not on the CLAA list.' }
};

const FOLDER = {
  1:'Now get your folder. Color Map 1, the North Atlantic: the water blue and the land green. Then draw Cabot’s way from Bristol to the new land.',
  2:'Now get your folder. Color Map 2, France and its neighbours. Then circle Saint-Malo in red.',
  3:'Now get your folder. Color Map 3, the Gulf of St. Lawrence. Then trace Cartier’s way into the gulf.',
  4:'Now get your folder. Color Map 4, the St. Lawrence River. Then trace the river in dark blue from the gulf to Montreal.'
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
  ] }
]);
})();
