// LESSON BANK — History of Christendom, Volume 1 (Nov 27 2026)
// Source: Warren H. Carroll, The Founding of Christendom (the teacher's copy). Everything here is a short
// summary in our own words; no book text is copied. The tutor teaches, then asks multiple-choice questions.
// There is no writing activity. A lesson lasts at most 15 minutes; long chapters take several days.
// Left out on purpose: Carroll's discussion of evolution and his dates earlier than 4000 B.C.
// Question wording is a DRAFT until Maria reviews it.
// In every question the FIRST option is the correct one; the app shuffles them.
// Lessons ready: 1 Introduction, 2 Prologue, 3-5 Chapter 1, 6-9 Chapter 2.
// tl = what the CLAA timeline shows for the lesson (names must match timeline.js).
(function(){
window.LESSON_BANKS = window.LESSON_BANKS || {};

const TL = {
  1:{ names:['Life of Jesus Christ','Christian Church founded','Edict of Milan'], when:'from the time of Christ', note:'Volume 1 of this history begins before Christ and ends in A.D. 324.' },
  2:{ names:[], when:'the very beginning', note:'Creation and the Fall come before the first date on this timeline.' },
  3:{ names:['Ancient Sumeria begins','Life of Noah'], when:'the earliest ages' },
  4:{ names:['Ancient Sumeria begins','Life of Abraham'], when:'about 2700–2000 BC' },
  5:{ names:['Ancient Egypt begins','Life of Abraham'], when:'about 3100–1500 BC', note:'Carroll dates the union of Egypt about 3100 BC. The CLAA list begins Ancient Egypt at 2900 BC.' },
  6:{ names:['Life of Abraham'], when:'about 2000–1700 BC', note:'Carroll places Abraham about 1900–1700 BC. The CLAA list gives 2000–1780 BC.' },
  7:{ names:['Life of Abraham','Code of Hammurabi'], when:'about 2000–1700 BC' },
  8:{ names:['Life of Abraham','Life of Joseph'], when:'about 1850–1600 BC' },
  9:{ names:['Life of Joseph','Hebrews slaves in Egypt','Life of Moses'], when:'about 1700–1350 BC', note:'Historians do not all agree on these dates. Carroll places the Exodus about 1300–1250 BC; the CLAA list gives 1450–1410 BC.' }
};
function q(part, question, options, hint, reteach, concept){
  const o = { part:part, q:question, options:options, hint:hint, reteach:reteach };
  if(concept) o.concept = concept;
  return o;
}
function bank(student, grader, extra, lessons){
  lessons.forEach(function(l){ l.tl = TL[l.n]; });
  return Object.assign({
    marker:'Christendom Lesson', student:student, unit:'Lesson', noWriting:true, minutes:15, sayBlank:true, grader:grader,
    sections:[['','story'],['','more'],['Words','words'],['Faith','faith']],
    cite:'Warren H. Carroll, The Founding of Christendom (summary in our own words)',
    lessons:lessons
  }, extra);
}

// ───────── HIGH SCHOOL ─────────
window.LESSON_BANKS['AL-writing-history'] = bank('A.L.', 'a high school student studying the history of Christendom', {}, [
{ n:1, title:'What Is Christendom? (Introduction)',
  story:'Christendom is the reign of Christ, the reign of God as men recognize it. Much of that reign is invisible, because His kingdom is not of this world, and much of it is personal. But part of it is public and historical. Where men with courage and missionary spirit acknowledge Christ as Lord and proclaim Him, Christendom appears as a social, cultural and political presence. It grows through that courage, and above all through prayer and example. It fades through timidity, indifference, apostasy and lack of holiness.\n\nFor fifteen centuries Christendom shaped Western civilization. Yet in the spring of A.D. 30, between Passover and Pentecost, all of it could meet in one upper room in Jerusalem: a few men headed by a fisherman, and a few women from Galilee. From that room came the greatest force in history.\n\nA history of Christendom differs from a history of the Church alone. It includes the lay and temporal order as far as Christianity penetrates it, so it joins Church history with political history.',
  more:'Carroll states his viewpoint openly. He writes as a Catholic, convinced that Jesus Christ founded a visible Church, the Roman Catholic Church, which continues through the succession of Popes and always will be His Church. He holds that every historian must choose what matters, and so every historian has a view of the world. Unbelief is as much a position as belief. Objectivity does not mean having no point of view; it means honesty and respect for truth. He also sees history as the story of persons and their free choices, not mainly of nameless forces. And he believes that a good history should be a good story.\n\nThe work was planned in six volumes: Founding (to A.D. 324), Building (324 to 1100), Glory (1100 to 1517), Cleaving (1517 to 1774), Revolution Against (1774 to 1914) and Martyrdom (since 1914).',
  words:'Christendom: the reign of Christ recognized by men, especially in public life. Apostasy: abandoning the faith. Temporal: belonging to the life of this world. Historian: one who studies and tells the past.',
  questions:[
    q('Meaning', 'What is Christendom, as Carroll defines it?', ['The reign of Christ recognized by men', 'The lands that belonged to the Pope', 'Every building used for Christian worship', 'The history of the clergy alone'], 'Think of whose reign it is.', 'Christendom is the reign of Christ, the reign of God recognized by men.'),
    q('Meaning', 'When does Christendom appear as a social, cultural and political presence?', ['When men courageously recognize and proclaim Christ as Lord', 'When governments grow rich and powerful', 'When all disagreements among people end', 'When history is written by scholars'], 'It depends on what believers do.', 'It appears where courageous men recognize Christ as Lord and proclaim Him.'),
    q('Meaning', 'What makes Christendom fade?', ['Timidity, indifference, apostasy and lack of holiness', 'Prayer, example and courage', 'The study of history', 'The building of cities'], 'These are the opposites of courage and holiness.', 'Christendom fades with timidity, indifference, apostasy and lack of holiness.'),
    q('When', 'Where was all of Christendom in the spring of A.D. 30?', ['In one upper room in Jerusalem', 'In the palace of the emperor in Rome', 'In a monastery in Egypt', 'In the Temple courts of Babylon'], 'It was a very small place.', 'All of Christendom met in one upper room in Jerusalem.'),
    q('Method', 'How does this history differ from a history of the Church alone?', ['It also tells how Christianity shaped lay and political life', 'It leaves out the Popes', 'It studies only economics', 'It stops at the death of the Apostles'], 'Think of the lay and temporal order.', 'It blends Church history with the lay and political order that Christianity penetrated.'),
    q('Method', 'What does Carroll say objectivity requires?', ['Honesty and respect for truth', 'Having no point of view at all', 'Writing only about unbelievers', 'Leaving out every difficult fact'], 'Every historian has a viewpoint, so it cannot mean having none.', 'Objectivity requires honesty and respect for truth; history cannot be written without a point of view.'),
    q('Method', 'What mainly drives the drama of history, in Carroll’s view?', ['The thoughts, actions and free will of persons', 'Nameless economic forces', 'Chance alone', 'The climate'], 'Christians see persons as God’s creatures.', 'History is chiefly the story of persons and the working of the will.'),
    q('Plan', 'Which years does the first volume, the Founding, reach?', ['To A.D. 324', 'To A.D. 1517', 'To A.D. 1914', 'To A.D. 30'], 'The next volume, Building, begins in that year.', 'The Founding reaches to A.D. 324.')
  ] },
{ n:2, title:'In the Beginning (Prologue)',
  story:'God is, and God is love. He alone must exist; only He can truly bear the name I AM. Because He exists, He can give being; because He is love, He did create the material universe and spiritual creatures. Nothing else exists of necessity or can keep itself in being. All creatures are contingent: they depend on God.\n\nTime began with creation, and history began when man appeared. For the Christian, history has a center that gives it meaning and direction: Jesus Christ. The Word who was with God and was God, through whom all things were made, was born a child in Bethlehem and crucified in Jerusalem. Because this happened on earth, our earth is, in the order of Heaven, the center of the universe.\n\nThe Church teaches that God directly creates man’s immortal soul, and that all human beings descend from one first man and woman. Their souls were uncorrupted, and their bodies shared the immortality of their souls.',
  more:'Yet we now live with a contradiction: an immortal soul joined to a body that dies. People have found death strange and fearful. The earliest men buried their dead, feared them, and still left food beside them. To an animal death is simply the end; man feels that it ought not to be.\n\nMaterialism ignores this problem. Agnostic existentialism is defeated by it. Reincarnation only multiplies it. Carroll holds that one account explains it: the third chapter of Genesis. The first man and woman wished to know evil by experience, believing it would make them like God, and they did so against God’s clear command and warning. They lost their innocence and failed in the purpose of their creation: to know, love and serve God. They tried to hide and to excuse themselves. God passed a just sentence: toil, thorns, and a return to dust. From that day man was an exile on the earth; in time he would also become a pilgrim.',
  words:'Contingent: depending on another for existence. Necessary being: one who must exist, God alone. Original sin: the sin of our first parents and its consequences, passed to their descendants.',
  faith:'“In the beginning was the Word” (John 1:1). The Church gives us the remedy for original sin in holy Baptism.',
  questions:[
    q('God', 'Which being alone must necessarily exist?', ['God', 'The universe', 'The human race', 'The stars'], 'His Name is I AM.', 'Only God must necessarily be; all else depends on Him.'),
    q('Words', 'What does it mean to say that creatures are contingent?', ['They depend on God for their existence', 'They can never be destroyed', 'They created themselves', 'They are equal to God'], 'Can the hardest mountain keep itself in being?', 'Contingent creatures cannot explain or preserve their own being.'),
    q('History', 'Who is the center of history for the Christian?', ['Jesus Christ', 'The first great conqueror', 'The wisest philosopher', 'The Roman emperor'], 'He is the Word through whom all things were made.', 'Jesus Christ is the center of history and gives it meaning and direction.'),
    q('Man', 'What does the Church teach about the human soul?', ['God creates it directly, and it is immortal', 'It comes from the soul of an animal', 'It dies with the body', 'It is born again in many bodies'], 'Souls do not die.', 'God directly creates each immortal soul.'),
    q('Man', 'From whom do all human beings descend?', ['One first man and woman', 'Several unrelated first families', 'The angels', 'The kings of Mesopotamia'], 'Genesis speaks of our first parents.', 'All human beings descend from one original pair.'),
    q('Death', 'What do ancient burials show about the way people see death?', ['People sense that death is strange and ought not to be', 'People thought nothing about death', 'People saw death just as animals do', 'People left their dead without burial'], 'Remember the contradiction of an immortal soul in a mortal body.', 'People have found death strange and fearful.'),
    q('The Fall', 'What gives the one adequate explanation of human death?', ['The third chapter of Genesis', 'The doctrine of reincarnation', 'Materialist philosophy', 'Agnostic existentialism'], 'It tells of the first sin.', 'Genesis chapter 3 explains it: death came through the sin of our first parents.'),
    q('Purpose', 'For what purpose was man given being?', ['To know, love and serve God', 'To rule without any law', 'To gather riches', 'To build great cities'], 'Think of your catechism.', 'Man was made to know, love and serve God.')
  ] },
{ n:3, title:'After Eden: Flood, Farms and the First Cities (Chapter 1, part 1)',
  story:'Outside the Garden, the first people faced a dangerous world with simple stone tools. Original sin had taken away immortality, harmony within human nature and easy mastery over creation. Man could neither merit salvation nor reach it alone. God did not destroy him. His answer would come in a way human reason could not foresee, and it waited for writing, civilization and disciplined thought, which could receive it and carry it to the world.\n\nPeople fell into magic and idols. Yet in nearly every ancient mythology there remained a faint memory of a pure Sky God who made and ruled the world. He seemed far away, with no bridge from heaven to earth. Still God called men to worship Him.\n\nThen came the Flood. Memories of a great deluge are found among so many peoples that Carroll holds they recall a real event. Genesis tells how God warned Noah, who built the ark and was saved.',
  more:'Afterward the Middle East grew drier. Men gathered wild grain and tamed sheep and goats, and farming began there before anywhere else. Civilization differs from barbarism above all by cities and writing. The ancient city was three things: a shrine, which drew people together; a market, where they traded; and a wall, which guarded both.\n\nJericho, beside a great spring near the river Jordan, is the earliest walled city Carroll knew of. Its huge stone wall shows how greed already threatened men who had grown prosperous.\n\nThat land was Palestine. It stands near the place where Europe, Asia and Africa meet, so from it the Word of God could travel quickly to the world. Being a crossroads, it was often fought over, a hard place for a long preparation. Yet something endured there through every storm, for it was the Promised Land.',
  words:'Deluge: a great flood. Idol: a false god or its image. Shrine: a holy place. Civilization: settled life marked by cities and writing.',
  questions:[
    q('The Fall', 'Could fallen man earn salvation by his own power?', ['No, he could neither merit it nor reach it alone', 'Yes, by building large cities', 'Yes, by practicing magic', 'Yes, by inventing writing'], 'This is why God had to act.', 'Man could neither merit salvation nor attain it by himself.'),
    q('Religion', 'What faint memory remained in nearly every ancient mythology?', ['A pure Sky God who made and ruled the world', 'A clear account of the Mass', 'A king who never made war', 'A law against all trade'], 'Look up.', 'There remained the idea of a Sky God, creator and ruler, who seemed far away.'),
    q('The Flood', 'Why does Carroll hold that the Flood recalls a real event?', ['Its memory is found among very many ancient peoples', 'Only one late story mentions it', 'The Pharaohs built a monument to it', 'Gilgamesh saw it begin'], 'Think about how widespread the story is.', 'The tradition is too widespread and deep to be explained by borrowing alone.'),
    q('Civilization', 'Which two things above all distinguish civilization from barbarism?', ['Cities and writing', 'Hunting and fishing', 'Stone tools and fire', 'Armies and slaves'], 'One is a place; the other records words.', 'Civilization is marked by cities and writing.'),
    q('Cities', 'Which three things made up the ancient city?', ['A shrine, a market and a wall', 'A palace, a prison and a port', 'A school, a farm and a road', 'A tower, a theatre and a bridge'], 'Worship, trade and defense.', 'The ancient city was a shrine, a market and a wall.'),
    q('Jericho', 'What made the site of Jericho so valuable?', ['A great, ever-flowing spring', 'Rich mines of gold', 'A harbor on the ocean', 'Snow from high mountains'], 'In a hot dry valley, people need it.', 'Jericho had a great life-giving spring.'),
    q('Palestine', 'Why was Palestine a fitting place for the Incarnation?', ['It stands near the meeting of three continents', 'It was the most isolated land on earth', 'It was never attacked', 'It was the largest empire'], 'Think of how news travels.', 'At the meeting of Europe, Asia and Africa, the Word could spread quickly.'),
    q('Palestine', 'What difficulty did Palestine have as a crossroads?', ['It was fought over again and again', 'No traveller ever passed through it', 'It had no memory of the past', 'It was cut off by endless ice'], 'Armies use crossroads too.', 'It was repeatedly fought over, which made a long preparation difficult.')
  ] },
{ n:4, title:'Sumer and the Cry of Gilgamesh (Chapter 1, part 2)',
  story:'On the flat plain of southern Mesopotamia the Sumerians built Eridu and other cities, among them Kish, Uruk and Ur, where Abraham would be born. Genesis tells how men settled in the plain of Shinar, baked bricks, used tar for mortar and began a city with a high tower. This matches Sumer, which had much clay and almost no stone. The Sumerians raised stepped temple towers called ziggurats, like the Tower of Babel.\n\nFrom this point Bible history can often be checked against other records, and Carroll shows that research has repeatedly upheld it.\n\nAbout 2700 B.C. Gilgamesh was king of Uruk. History tells that he defended his city against the king of Kish and built its first wall. Legend made him a great hero. The Epic of Gilgamesh, written in wedge-shaped cuneiform letters on clay tablets, is the oldest work of its kind. Much of it was found in the library of the Assyrian king Ashurbanipal.',
  more:'In the story Gilgamesh slays a monster with a brave companion. Then his dear friend Enkidu dies. Gilgamesh grieves and goes to seek Utnapishtim, the one survivor of the Flood, to whom the gods had given endless life. He crosses every barrier, even the waters of death, only to learn that this gift cannot be shared and that nothing on earth lasts. Death waits everywhere.\n\nCarroll calls this despair the clearest proof of original sin and its effects from people who did not know the story of Eden. Great conquerors followed, such as Sargon of Agade about 2350 B.C., but death took kings and common men alike.\n\nThe greatness of early Mesopotamia was its honesty about death. It was no mere chance that Abraham came from there, because there can be no hope or promise for man unless he is first willing to face the truth.',
  words:'Sumer: the land of the first cities in southern Mesopotamia. Cuneiform: wedge-shaped writing on clay. Ziggurat: a stepped temple tower. Epic: a long poem about a hero.',
  questions:[
    q('Where', 'In which land did the Sumerians build their cities?', ['Southern Mesopotamia', 'The Nile Delta', 'The Indus Valley', 'The hills of Greece'], 'It lies between great rivers.', 'Sumer was in southern Mesopotamia.'),
    q('Building', 'Why did the Sumerians build with baked and mud bricks?', ['They had much clay and almost no stone', 'Stone was forbidden by law', 'Bricks floated in floods', 'They had no tools of any kind'], 'What lay under their feet?', 'The plain had plenty of clay but very little stone.'),
    q('Bible', 'Which Biblical building is like the Sumerian ziggurat?', ['The Tower of Babel', 'The Ark of Noah', 'The Temple of Solomon', 'The walls of Jericho'], 'It was meant to reach to heaven.', 'The ziggurats resemble the Tower of Babel.'),
    q('Gilgamesh', 'Of which city was Gilgamesh king?', ['Uruk', 'Jericho', 'Memphis', 'Mohenjo-daro'], 'Its name begins with U.', 'Gilgamesh was king of Uruk.'),
    q('Writing', 'What is cuneiform?', ['Wedge-shaped writing pressed on clay', 'Picture writing carved on pyramids', 'Writing on rolls of parchment', 'A knotted cord for counting'], 'Think of wedges.', 'Cuneiform is wedge-shaped writing on clay tablets.'),
    q('Gilgamesh', 'What sends Gilgamesh on his greatest search?', ['The death of his friend Enkidu', 'A command to conquer Egypt', 'The loss of his city wall', 'A wish to find new farmland'], 'It is a great sorrow.', 'Enkidu’s death drives him to seek a way past death.'),
    q('Gilgamesh', 'What does Gilgamesh learn at the end of his search?', ['He cannot gain the endless life he seeks', 'He will rule forever', 'His friend will return next spring', 'Death comes only to the poor'], 'The story ends without hope.', 'The gift cannot be shared; nothing on earth is permanent.'),
    q('Meaning', 'Why was it no mere chance that Abraham came from Mesopotamia?', ['Hope can begin only where people are willing to face the truth', 'It was the strongest empire', 'Its people already knew the whole Gospel', 'It was the only land with farms'], 'Think of its honesty about death.', 'There can be no hope or promise unless man first faces the truth.')
  ] },
{ n:5, title:'Egypt and the Indus Valley (Chapter 1, part 3)',
  story:'Two other civilizations arose before 2000 B.C., and neither faced death as honestly as Mesopotamia. In Egypt, about 3100 B.C., King Menes, also called Narmer, united the long valley of the Nile and its delta, with his capital at the city of the White Wall, later called Memphis. Egyptian writing probably received its first inspiration from Mesopotamia.\n\nThe Pharaoh was treated as a god. Vast pyramids rose to guard his body and secure a happy eternity. The yearly flood of the Nile gave rich harvests, yet life was locked into one pattern that changed little in centuries. King Akhenaten tried to change it and failed. Desert and sea surrounded the valley, so it was a land of bondage that was hard to leave.',
  more:'The third civilization grew in the Indus River valley, around the cities of Harappa and Mohenjo-daro. Its writing has not been read. For about a thousand years, roughly 2500 to 1500 B.C., it scarcely changed. Its streets were rigidly planned, with blank brick walls and no monuments. Great granaries stored the food. It seems to have had no kings and only weak weapons, but each city had one great temple mound, and some historians think that priests controlled all life. Invaders called Aryans destroyed it. Carroll suggests that later Indian ideas, such as reincarnation and the unreality of the world, may have begun there; this cannot yet be proved.\n\nSo these great works ended in the despair of Gilgamesh, the weight of the pyramids or the endless wheel of rebirth. Human labor in stone, clay and bronze held no answer. To human eyes man stood in darkness. God’s answer would begin with Abraham.',
  words:'Pharaoh: the king of Egypt. Monolith: here, a society locked in one unchanging pattern. Granary: a storehouse for grain. Reincarnation: the false belief that a soul is born again in other bodies.',
  faith:'Scripture teaches that “it is appointed unto men once to die, and after this the judgment” (Hebrews 9:27, Douay-Rheims). We do not live many lives; Christ redeems us.',
  questions:[
    q('Egypt', 'Who united Egypt about 3100 B.C.?', ['King Menes, also called Narmer', 'King Gilgamesh', 'King Akhenaten', 'Sargon of Agade'], 'His capital was the city of the White Wall.', 'Menes, or Narmer, united Egypt.'),
    q('Egypt', 'How was the Pharaoh regarded?', ['As a god', 'As an ordinary farmer', 'As a servant of the priests of India', 'As an elected judge'], 'Think of why his tomb was so huge.', 'The Pharaoh was treated as a god.'),
    q('Egypt', 'Why were the great pyramids built?', ['To guard the Pharaoh’s body and secure his eternity', 'To store the grain of the poor', 'To watch for enemy ships', 'To teach children to write'], 'They were tombs.', 'The pyramids were royal tombs meant to secure a happy eternity.'),
    q('Egypt', 'Why was Egypt hard to leave?', ['Desert and sea surrounded the Nile valley', 'A great wall circled the whole country', 'The Nile flowed in a circle', 'Snowy mountains closed every side'], 'Think of what lies beside the valley.', 'The fertile valley was enclosed by desert and sea.'),
    q('Indus', 'Which two cities belong to the Indus valley civilization?', ['Harappa and Mohenjo-daro', 'Kish and Uruk', 'Thebes and Memphis', 'Eridu and Ur'], 'One gave the civilization its name.', 'Harappa and Mohenjo-daro were its two chief cities.'),
    q('Indus', 'What was most unusual about the Harappa civilization?', ['It remained almost unchanged for about a thousand years', 'It changed its laws every year', 'It filled its streets with statues', 'It conquered all of Mesopotamia'], 'Think of its rigid plan.', 'It stayed almost the same for about a thousand years.'),
    q('Faith', 'What does Catholic teaching say about reincarnation?', ['It is false: we die once and then are judged', 'It is true for every person', 'It is true only for kings', 'It replaces the Resurrection'], 'Remember Hebrews 9:27.', 'We die once and then are judged.'),
    q('Meaning', 'What conclusion closes the chapter?', ['Human works alone held no answer to man’s darkness', 'Egypt had solved the problem of death', 'Cities made redemption unnecessary', 'The Indus people received the promise first'], 'Who would have to act?', 'No work of human hands held the answer; it had to come from God.')
  ] },
{ n:6, title:'Father in Faith: The Call of Abram (Chapter 2, part 1)',
  story:'For about a century Ur on the Euphrates was the most splendid city in the world: a seaport, a market and the capital of an empire. It was devoted to the moon-god. Near 2006 B.C. its king could not hold back the invaders, and the city was savagely sacked. It never recovered its greatness.\n\nLater a family left Ur for Haran, far to the north. Terah took his son Abram and Abram’s wife Sarai, who had no children. There God spoke to Abram: leave your country, your kindred and your father’s house, and go to the land I will show you. God promised him descendants like the stars of the sky and the sand of the sea, and said that in him all the families of the earth would be blessed.',
  more:'Nothing like this was known in the religions around him. The high sky god was thought to be silent, and the lesser gods gave men no mission. God sought a man who would listen and believe, simply and completely. From that day Abram served no other god.\n\nHe could not see how the promise would be fulfilled. He could only trust. He went down through Syria to the hill country of Palestine, to Shechem and Bethel, and God gave that land to his posterity. Famine drove him into Egypt for a time, but he remembered the promise and returned, settling at Hebron, where he built an altar to the Lord.\n\nThe promise of a blessing for all families was fulfilled above all in Jesus Christ, a descendant of Abraham. Carroll also shows that historians and archaeologists find good reason to hold that the patriarchs were real persons.',
  words:'Patriarch: a father and head of a people. Posterity: all of one’s descendants. Covenant: a solemn bond between God and men.',
  faith:'“By faith he that is called Abraham, obeyed to go out into a place which he was to receive for an inheritance; and he went out, not knowing whither he went” (Hebrews 11:8, Douay-Rheims).',
  questions:[
    q('Ur', 'To which false god was the city of Ur devoted?', ['The moon-god', 'The sun disk of Egypt', 'The god of the Nile', 'The god of war of Rome'], 'It shines at night.', 'Ur was the city of the moon-god.'),
    q('Ur', 'What happened to Ur near 2006 B.C.?', ['It was savagely sacked and never recovered its greatness', 'It conquered all of Egypt', 'It was swallowed by the Dead Sea', 'It became the capital of the Pharaohs'], 'Wealth attracted enemies.', 'Invaders sacked Ur, and it never regained its greatness.'),
    q('Haran', 'Who led the family that settled at Haran?', ['Terah, the father of Abram', 'Melchisedek', 'Gilgamesh', 'Joseph'], 'He was Abram’s father.', 'Terah took Abram and Sarai to Haran.'),
    q('The Call', 'What did God ask of Abram?', ['To leave his country and go where God would show him', 'To build a ziggurat at Haran', 'To raise an army against Egypt', 'To return and rebuild Ur'], 'Genesis 12 begins with “Go forth”.', 'God told Abram to go forth to a land He would show him.'),
    q('The Promise', 'Which further promise was fulfilled above all in Jesus Christ?', ['In him all the families of the earth would be blessed', 'His family would rule Ur forever', 'He would never know hunger', 'His sons would build pyramids'], 'It concerns every family.', 'All families are blessed through Christ, a descendant of Abraham.'),
    q('Faith', 'What did God seek in Abram?', ['A man who would listen and believe completely', 'A clever builder of temples', 'A powerful king with a great army', 'A scribe who could write cuneiform'], 'He is called the father in faith.', 'God asked for faith.'),
    q('Journey', 'Why did Abram go to Egypt for a time?', ['Because of famine', 'To become Pharaoh', 'To study the pyramids', 'Because God took back the promise'], 'He needed food.', 'Famine drove him to the rich fields of Egypt.'),
    q('Journey', 'What did Abram do after returning and settling at Hebron?', ['He built an altar to the Lord', 'He built a temple to the moon', 'He crowned himself king', 'He went back to Ur'], 'It was an act of worship.', 'He built an altar to the Lord.')
  ] },
{ n:7, title:'Covenant and Sacrifice (Chapter 2, part 2)',
  story:'Abram gathered a clan. When four kings carried off captives, he led 318 fighting men, pursued the raiders and recovered prisoners and goods. On his return Melchisedek, priest-king of Jerusalem, met him, offered bread and wine and blessed him in the name of God Most High. Abram gave him a tenth of what he had recovered. Carroll holds that Melchisedek truly was a priest of the one God. Christians see in his offering a figure of the Holy Eucharist; Carroll says that with God there is no mere coincidence.\n\nThen God sealed His promise with a covenant. Abram and his posterity were to serve and worship God alone and bear the sign of the covenant. He was now called Abraham.',
  more:'Abraham pleaded with God for the sinful cities of Sodom and Gomorrah, and God promised to spare them if ten just men were found there. Not ten were found, and fire destroyed them.\n\nThe greatest trial came last. God told Abraham to offer Isaac, the son long awaited by him and Sarah. Abraham obeyed. Isaac carried the wood and asked where the lamb was; his father answered that God would provide it. As Abraham raised the knife, the angel of the Lord stopped him. The Church has seen in Isaac a figure of Christ, the Son who carried the wood of His own sacrifice.\n\nGod also warned Abraham that his descendants would be slaves in a foreign land and later come out with great possessions. Abraham died in peace and was buried in the cave of Machpelah at Hebron.',
  words:'Covenant: a solemn bond between God and men. Figure: a person or thing that points forward to something greater. Tithe: a tenth part.',
  faith:'In the Canon of the Mass the Church asks God to accept the offering as He accepted the sacrifices of Abel, Abraham and Melchisedek.',
  questions:[
    q('Melchisedek', 'What did Melchisedek offer?', ['Bread and wine', 'Gold and silver', 'Oxen and camels', 'Grain from Egypt'], 'Think of the Mass.', 'Melchisedek offered bread and wine.'),
    q('Melchisedek', 'Who was Melchisedek?', ['Priest-king of Jerusalem', 'A Pharaoh of Egypt', 'King of Ur', 'The brother of Sarah'], 'He was both priest and ruler.', 'He was the priest-king of Jerusalem.'),
    q('Covenant', 'What did Abraham and his posterity promise in the covenant?', ['To serve and worship God alone', 'To build a great city', 'To rule over Egypt', 'To worship the gods of Canaan too'], 'No other gods.', 'They were to serve and worship God alone.'),
    q('Covenant', 'What new name was Abram given?', ['Abraham', 'Israel', 'Melchisedek', 'Terah'], 'It is only a little longer.', 'Abram was now called Abraham.'),
    q('Sodom', 'For how many just men would God have spared the cities?', ['Ten', 'Three hundred', 'One hundred', 'Four'], 'The number of the commandments.', 'God would have spared them for ten.'),
    q('Isaac', 'What did Abraham answer when Isaac asked about the lamb?', ['God will provide it', 'We forgot it at home', 'There is no need of one', 'Melchisedek will bring it'], 'He trusted God.', 'He said that God would provide the lamb.'),
    q('Isaac', 'Of whom is Isaac, carrying the wood, a figure?', ['Christ carrying His Cross', 'Moses leading the people', 'Noah building the ark', 'King David'], 'The wood points to Calvary.', 'Isaac is a figure of Christ.'),
    q('Warning', 'What was Abraham told would happen to his descendants?', ['They would be slaves in a foreign land and later come out', 'They would return to Ur forever', 'They would never leave Hebron', 'They would be rulers without any trial'], 'Think of the Exodus.', 'They would be enslaved and later delivered.')
  ] },
{ n:8, title:'Isaac, Jacob and Israel (Chapter 2, part 3)',
  story:'Isaac took a wife from his father’s kindred in northern Mesopotamia. His two sons were sinners. Esau was ruled by his appetites; Jacob was a schemer. By an ugly trick Jacob took the blessing that made him heir. He then fled north, married Rachel and grew rich tending the flocks of Laban.\n\nOn his way home his conscience troubled him, for he must face the brother he had wronged. The night before the meeting, a mysterious opponent wrestled with him until daybreak. Jacob would not let him go without a blessing. He received a new name, Israel, and said that he had seen God face to face.',
  more:'Carroll calls this the model of all conversion stories and sees in it a foreshadowing of the road to Damascus. When God chooses a man and the man chooses God with his whole heart, there is a struggle. God never forces the human will, yet He can open any soul to Himself.\n\nJacob was changed. He humbled himself before Esau and was forgiven. He ordered his household to destroy every idol they carried. This cleansing of idols would be needed again and again in the history of his people.\n\nFrom the sons of Jacob came the tribes of Israel. Jacob foretold that the sceptre belonged to the tribe of Judah until the coming of Him whom later generations knew as the Messiah.\n\nHis jealous older sons sold their young brother Joseph to slave traders, who took him to Egypt. That crime began the chain of events that brought the children of Israel to the Nile.',
  words:'Heir: the one who inherits. Conversion: a turning of the whole heart to God. Messiah: the promised Redeemer, Jesus Christ.',
  questions:[
    q('Jacob', 'How did Jacob become heir in place of Esau?', ['He obtained his father’s blessing by a trick', 'He won it in a battle', 'Esau had died', 'Pharaoh appointed him'], 'It was not honest.', 'Jacob deceived his father to gain the blessing.'),
    q('Jacob', 'Whom did Jacob marry, who loved him deeply?', ['Rachel', 'Sarah', 'Dinah', 'Rebecca'], 'Her father was Laban.', 'Jacob found Rachel.'),
    q('Peniel', 'What new name did Jacob receive?', ['Israel', 'Abraham', 'Judah', 'Isaac'], 'His people still bear it.', 'He was named Israel.'),
    q('Peniel', 'What would Jacob not do until he was blessed?', ['Let his opponent go', 'Cross into Egypt', 'Eat any food', 'Speak to Rachel'], 'They were wrestling.', 'He would not let him go without a blessing.'),
    q('Meaning', 'What does God never do to the human will?', ['Force it', 'Help it', 'Call it', 'Bless it'], 'Our choice is free.', 'God never coerces the human will.'),
    q('Idols', 'What did Jacob order his household to do?', ['Destroy their images of false gods', 'Build new idols', 'Hide their gold', 'Return to Haran'], 'One God only.', 'He had the idols destroyed.'),
    q('Judah', 'From which tribe would the Messiah come?', ['Judah', 'Benjamin', 'Levi', 'Dan'], 'Think of the Lion of that tribe.', 'The Messiah came from the tribe of Judah.'),
    q('Joseph', 'How did Joseph come to Egypt?', ['His jealous brothers sold him to slave traders', 'He led an army there', 'His father sent him to study', 'He was born there'], 'His brothers envied him.', 'He was sold and carried to Egypt.')
  ] },
{ n:9, title:'Joseph, Bondage and a Lonely King (Chapter 2, part 4)',
  story:'Around the time Joseph came to Egypt, foreigners from Asia called the Hyksos ruled much of the land. Such kings were far more likely than a native Pharaoh to raise a man from Asia to be chief minister. The details in Genesis fit that age well, and Carroll sees no reason to doubt the account. Joseph rose high, protected his kindred and died in peace.\n\nAbout 1567 B.C. native Egyptian kings drove out the Hyksos. Then there arose a king who did not know Joseph. The new Pharaohs made war abroad and enslaved the Asiatics in Egypt, as Exodus describes. God’s chosen people began to learn that their true kingdom is not of this world. Egypt was now the greatest power on earth.',
  more:'Those who live by power meet its penalty, and Egypt would suffer many conquerors. One king seems to have sensed the danger. Akhenaten, in the fourteenth century B.C., built a new capital, gave up conquest, encouraged a more natural art and broke with the old religion to seek one god, whom he saw in the disk of the sun.\n\nHe failed. His faith was personal, not the living faith of a people, and he did not give up the belief that the king was divine. After his mysterious death the old system returned almost unchanged.\n\nDid he learn from Israel? There is no direct evidence. Carroll judges that if there was any influence, it passed from Israel to Akhenaten, not the other way. The faith of Israel, which came from Abraham long before him, did not die. It awaited Moses.',
  words:'Hyksos: foreign rulers from Asia who held Egypt for about a century. Bondage: slavery. Dynasty: a line of kings of one family.',
  faith:'God can draw good out of evil: Joseph told his brothers that they meant evil, but God turned it to good (Genesis 50:20).',
  questions:[
    q('Hyksos', 'Who were the Hyksos?', ['Foreign rulers from Asia who took over Egypt', 'Priests of Ur', 'The sons of Jacob', 'Builders of the first pyramid'], 'They were not Egyptians.', 'The Hyksos were foreign rulers from Asia.'),
    q('Joseph', 'Why does the Hyksos period suit the story of Joseph?', ['Such kings would more readily appoint a man from Asia', 'No one lived in Egypt then', 'Slavery did not yet exist', 'Joseph himself wrote their records'], 'They were outsiders too.', 'Asian rulers were more likely to raise an Asian to high office.'),
    q('Bondage', 'What changed Israel’s fortune in Egypt?', ['Native Egyptian kings drove out the Hyksos', 'The Nile stopped flowing', 'Abraham returned', 'Ur conquered Egypt'], 'A new king did not know Joseph.', 'The new native rulers turned against the Asiatics.'),
    q('Meaning', 'What did God’s chosen people begin to learn?', ['Their true kingdom is not of this world', 'Power always brings safety', 'Pharaoh was their god', 'They had no need of the promise'], 'Remember the words of Our Lord.', 'Their true kingdom is not of this world.'),
    q('Akhenaten', 'What did Akhenaten try to do?', ['Break with the old religion and seek one god', 'Conquer all of Asia', 'Restore the moon-god of Ur', 'Free the world from writing'], 'One instead of many.', 'He sought a single god.'),
    q('Akhenaten', 'Which belief did he not overcome?', ['That the king was divine', 'That the Nile was a canal', 'That bricks need clay', 'That Asia did not exist'], 'It concerns the Pharaoh himself.', 'The divine kingship remained.'),
    q('Akhenaten', 'What happened after his death?', ['The old system returned almost unchanged', 'All Egypt kept his faith', 'Egypt joined Israel', 'The pyramids were destroyed'], 'His faith died with him.', 'The old ways were restored.'),
    q('Meaning', 'If there was any influence, which way did Carroll think it passed?', ['From Israel to Akhenaten', 'From Akhenaten to Abraham', 'From Rome to Egypt', 'From the Hyksos to Ur'], 'Abraham came long before.', 'Abraham’s faith was far older than Akhenaten.')
  ] }
]);

// ───────── ELEMENTARY (F.A.; F.C. uses the same lessons) ─────────
const FA = bank('F.A.', 'an elementary student studying the history of Christendom', {}, [
{ n:1, title:'What Is Christendom?',
  story:'Christendom is the reign of Christ. It means that people know Jesus is their King and live that way. Much of His reign is hidden in our hearts. But some of it can be seen: when brave people follow Jesus and tell others about Him, it shapes families, towns, art, laws and whole countries. It grows through prayer, courage and good example. It grows weak when people are afraid, do not care, or leave the faith.\n\nIn the spring of the year A.D. 30, all of Christendom could fit in one upstairs room in Jerusalem. There was a small group of men led by a fisherman, and a few women from Galilee. From that little room the faith went out to the world.',
  more:'The man who wrote our book was Warren Carroll. He tells us openly that he is a Catholic. He believes that Jesus founded the Catholic Church, led by the Popes. He says a historian must always be honest and love the truth. He also says that a good history should be a good story.',
  words:'Christendom: the reign of Christ among people. Historian: a person who studies and tells the past. Pope: the visible head of the Church on earth.',
  questions:[
    q('Meaning', 'What is Christendom?', ['The reign of Christ', 'A kind of castle', 'The name of one city', 'A book of maps'], 'Think of who is King.', 'Christendom is the reign of Christ.'),
    q('Meaning', 'What helps Christendom grow?', ['Prayer, courage and good example', 'Fear and silence', 'Not caring about God', 'Quarrelling and pride'], 'Choose the good things.', 'It grows through prayer, courage and good example.'),
    q('When', 'Where could all of Christendom fit in the year A.D. 30?', ['In one upstairs room in Jerusalem', 'In a huge stadium in Rome', 'In a ship on the Nile', 'In a pyramid in Egypt'], 'It was a small place.', 'They were in one upper room in Jerusalem.'),
    q('Who', 'Who led the small group in that room?', ['A fisherman', 'A Roman soldier', 'A king of Egypt', 'A merchant'], 'He used nets in his work.', 'A fisherman, Saint Peter, led them.'),
    q('Church', 'Who leads the Church that Jesus founded?', ['The Pope', 'The mayor', 'The oldest historian', 'The emperor'], 'He is the successor of Saint Peter.', 'The Pope leads the Church.'),
    q('History', 'What must a good historian always do?', ['Be honest and love the truth', 'Make up exciting facts', 'Hide what he believes', 'Tell only about money'], 'God loves truth.', 'A historian must be honest and respect the truth.')
  ] },
{ n:2, title:'In the Beginning',
  story:'God has always existed. His Name is I AM. Because God is love, He created the whole universe, the angels and mankind. Everything else needs God in order to exist.\n\nTime began when God created. Jesus Christ is the center of history. He is the Son of God, through whom all things were made, and He was born a baby in Bethlehem.\n\nGod made the first man and woman. He gave each of them a soul that never dies. All people come from these first parents. In the beginning their bodies were not going to die.',
  more:'God gave them a command and warned them. They disobeyed Him, wanting to be like God. Then they tried to hide, and they made excuses. Because of this first sin, called original sin, suffering, hard work and death came into the world. But God still loved them. People were made to know, love and serve God.',
  words:'Create: to make from nothing, as only God can. Soul: the spiritual part of a person that never dies. Original sin: the first sin and what came from it.',
  faith:'Holy Baptism washes away original sin.',
  questions:[
    q('God', 'Why did God create the world?', ['Because He is love', 'Because He was forced to', 'Because someone asked Him', 'Because He needed a house'], 'God is . . . what?', 'God is love, and so He created.'),
    q('History', 'Who is the center of history?', ['Jesus Christ', 'A great soldier', 'A clever king', 'The first farmer'], 'He was born in Bethlehem.', 'Jesus Christ is the center of history.'),
    q('Man', 'What part of a person never dies?', ['The soul', 'The hair', 'The shadow', 'The voice'], 'God gives it to each person.', 'The soul never dies.'),
    q('Man', 'From whom do all people come?', ['One first man and woman', 'Many different first families', 'The angels', 'The first kings'], 'Think of the Garden.', 'All people come from our first parents.'),
    q('The Fall', 'What came into the world because of the first sin?', ['Suffering and death', 'The sun and moon', 'Rivers and seas', 'Love and joy'], 'It is something sad.', 'Original sin brought suffering and death.'),
    q('Purpose', 'Why did God make people?', ['To know, love and serve Him', 'To become very rich', 'To live without rules', 'To build the tallest towers'], 'Remember your catechism.', 'We are made to know, love and serve God.')
  ] },
{ n:3, title:'After Eden: The Flood and the First Cities',
  story:'After they left the Garden, people lived in a hard and dangerous world. They could not save themselves, but God did not give up on them. Many people began to worship idols. Still, many peoples remembered a great God in the sky who made the world.\n\nThen came the great Flood. Very many peoples have stories about it. The Bible tells us that God warned Noah. Noah built the ark, and he and his family were saved.',
  more:'Later people learned to farm and to keep sheep and goats. They built cities. An old city had a shrine for worship, a market for trading and a wall for safety. Jericho, near the Jordan River, was one of the first walled cities. It had a great spring of water.\n\nJericho was in the land later called the Promised Land. This land is near the place where Europe, Asia and Africa meet. From there the good news about Jesus could travel to many places.',
  words:'Idol: a false god. Ark: Noah’s great boat. Shrine: a holy place. Market: a place to buy and sell.',
  questions:[
    q('The Fall', 'Could people save themselves after the first sin?', ['No, they needed God', 'Yes, with stone tools', 'Yes, by building walls', 'Yes, by farming'], 'Only God can save.', 'People needed God to save them.'),
    q('The Flood', 'Whom did God warn about the Flood?', ['Noah', 'Gilgamesh', 'Pharaoh', 'Peter'], 'He built the ark.', 'God warned Noah.'),
    q('The Flood', 'What did Noah build?', ['The ark', 'A pyramid', 'A tower', 'A market'], 'It could float.', 'Noah built the ark.'),
    q('Cities', 'Why did an old city have a wall?', ['For safety', 'For worship', 'For farming', 'For writing'], 'It kept enemies out.', 'The wall protected the city.'),
    q('Jericho', 'What gave water to Jericho?', ['A great spring', 'A snowy mountain top', 'A salty ocean', 'A water truck'], 'Water came up from the ground.', 'Jericho had a great spring.'),
    q('Where', 'Which three continents meet near the Promised Land?', ['Europe, Asia and Africa', 'Europe, America and Africa', 'Asia, Australia and America', 'Africa, America and Australia'], 'They are the old world.', 'Europe, Asia and Africa meet there.')
  ] },
{ n:4, title:'Sumer and King Gilgamesh',
  story:'The Sumerians lived in southern Mesopotamia. They built cities such as Eridu, Uruk and Ur. Abraham would later be born at Ur. The land had lots of clay but almost no stone, so they built with bricks. They built tall temple towers with steps, called ziggurats. The Bible tells of the Tower of Babel, built with bricks on such a plain.',
  more:'The Sumerians wrote on clay with wedge-shaped marks. This is called cuneiform. Their most famous story is about Gilgamesh, king of Uruk. When his dear friend Enkidu died, Gilgamesh was very sad. He traveled far to find a way to live forever, but he could not find it.\n\nPeople needed hope that only God could give. God later chose Abraham, who came from this land.',
  words:'Ziggurat: a temple tower with steps. Cuneiform: wedge-shaped writing. Mesopotamia: the land between two great rivers.',
  questions:[
    q('Building', 'What did the Sumerians use to build?', ['Bricks made from clay', 'Blocks of ice', 'Iron beams', 'Huge logs'], 'They had lots of clay.', 'They built with clay bricks.'),
    q('Words', 'What is a ziggurat?', ['A temple tower with steps', 'A kind of boat', 'A writing stick', 'A wild animal'], 'It is very tall.', 'A ziggurat is a stepped temple tower.'),
    q('Writing', 'What is the wedge-shaped writing called?', ['Cuneiform', 'Alphabet soup', 'Hieroglyphics', 'Cursive'], 'It begins with C.', 'It is called cuneiform.'),
    q('Gilgamesh', 'Who was Gilgamesh?', ['The king of Uruk', 'The builder of the ark', 'The king of Rome', 'A fisherman from Galilee'], 'He ruled a city.', 'Gilgamesh was king of Uruk.'),
    q('Gilgamesh', 'What was Gilgamesh looking for?', ['A way to live forever', 'A bag of gold', 'A new horse', 'A better farm'], 'His friend had died.', 'He wanted to live forever.'),
    q('Abraham', 'Whom did God later choose from this land?', ['Abraham', 'Noah', 'Moses', 'David'], 'He was born at Ur.', 'God chose Abraham.')
  ] },
{ n:5, title:'Egypt and the Indus Valley',
  story:'Egypt lies along the Nile River. About 3100 B.C. a king named Menes joined Egypt into one kingdom. Egypt’s kings were called Pharaohs, and people treated them as gods. Huge pyramids were built as their tombs. Every year the Nile flooded and left rich soil for crops. Desert and sea were all around.',
  more:'Another civilization grew far away in the Indus River valley. Two of its cities were Harappa and Mohenjo-daro. Their streets were laid out in straight lines, and they had big storehouses for grain. We still cannot read their writing.\n\nThese people built great things, but their works could not save anyone. Only God could bring light to the world.',
  words:'Pharaoh: a king of Egypt. Pyramid: a great tomb. Granary: a storehouse for grain.',
  faith:'We live only one life on earth, and then comes God’s judgment.',
  questions:[
    q('Egypt', 'Which river runs through Egypt?', ['The Nile', 'The Jordan', 'The Indus', 'The Ottawa'], 'It begins with N.', 'The Nile runs through Egypt.'),
    q('Egypt', 'What were the kings of Egypt called?', ['Pharaohs', 'Popes', 'Emperors', 'Judges'], 'It begins with Ph.', 'They were called Pharaohs.'),
    q('Egypt', 'What were the pyramids?', ['Tombs for the kings', 'Barns for animals', 'Schools for scribes', 'Homes for farmers'], 'Kings were buried there.', 'Pyramids were royal tombs.'),
    q('Egypt', 'What did the Nile flood leave behind?', ['Rich soil for crops', 'Piles of snow', 'Salt and sand only', 'Gold coins'], 'Farmers were glad of it.', 'The flood left rich soil.'),
    q('Indus', 'Which city was in the Indus River valley?', ['Harappa', 'Jericho', 'Uruk', 'Memphis'], 'It begins with H.', 'Harappa was in the Indus valley.'),
    q('Faith', 'Who alone could bring light to the world?', ['God', 'The Pharaoh', 'The grain keepers', 'The tower builders'], 'People could not save themselves.', 'Only God could bring that light.')
  ] },
{ n:6, title:'God Calls Abram',
  story:'Ur was once the most splendid city in the world. The people there worshipped the moon-god. Abram’s family left Ur and went north to Haran. Abram’s father was Terah, and Abram’s wife was Sarai. They had no children.\n\nThen God called Abram. He told him to leave his country and go to a land that God would show him. God promised him children and grandchildren as many as the stars.',
  more:'God also promised that all the families of the earth would be blessed through him. This came true in Jesus. Abram believed God and obeyed. He traveled to the land of Canaan, also called Palestine. A famine sent him to Egypt for a while. Then he came back, lived at Hebron and built an altar to the Lord.',
  words:'Promise: God’s word about what He will do. Famine: a time with too little food. Altar: a place for sacrifice.',
  faith:'We call Abraham our father in faith.',
  questions:[
    q('Ur', 'What did the people of Ur worship?', ['The moon-god', 'The one true God only', 'A golden fish', 'A mountain'], 'It shines at night.', 'They worshipped the moon-god.'),
    q('Who', 'Who was Abram’s wife?', ['Sarai', 'Rachel', 'Mary', 'Ruth'], 'Later she was called Sarah.', 'Abram’s wife was Sarai.'),
    q('The Call', 'What did God tell Abram to do?', ['Go to a land God would show him', 'Build an ark', 'Build a pyramid', 'Stay at Ur forever'], 'He had to travel.', 'God told him to go to a new land.'),
    q('The Promise', 'God promised Abram descendants as many as what?', ['The stars', 'His fingers', 'The pyramids', 'The kings of Ur'], 'Look up at night.', 'As many as the stars.'),
    q('Faith', 'What did Abram do when God called?', ['He believed and obeyed', 'He refused', 'He hid', 'He asked the moon-god'], 'He trusted.', 'Abram believed God and obeyed.'),
    q('Journey', 'What did Abram build at Hebron?', ['An altar', 'A ziggurat', 'A ship', 'A palace'], 'It is for worship.', 'He built an altar to the Lord.')
  ] },
{ n:7, title:'God’s Covenant and Isaac',
  story:'A priest and king named Melchisedek met Abram. He offered bread and wine and blessed him. This reminds us of the Holy Mass.\n\nGod made a covenant with Abram. Abram and his family would worship God alone. God gave him a new name: Abraham.\n\nAbraham prayed for the wicked cities of Sodom and Gomorrah. But not even ten good men were found there, and fire destroyed them.',
  more:'Abraham and Sarah had a son, Isaac. God tested Abraham and asked him to offer Isaac. Isaac carried the wood. Abraham trusted and obeyed. The angel of the Lord stopped him, and Isaac was saved. Isaac carrying the wood reminds us of Jesus carrying His Cross.',
  words:'Covenant: a solemn bond between God and men. Sacrifice: an offering made to God.',
  questions:[
    q('Melchisedek', 'What did Melchisedek offer?', ['Bread and wine', 'Fish and honey', 'Gold and jewels', 'Bricks and tar'], 'Think of the Mass.', 'He offered bread and wine.'),
    q('Covenant', 'Whom would Abraham’s family worship?', ['God alone', 'The moon-god', 'Pharaoh', 'Many gods'], 'Only one.', 'They would worship God alone.'),
    q('Covenant', 'What new name did God give Abram?', ['Abraham', 'Israel', 'Adam', 'Moses'], 'It sounds almost like Abram.', 'He was named Abraham.'),
    q('Isaac', 'What was the name of Abraham’s son by Sarah?', ['Isaac', 'Joseph', 'Esau', 'Noah'], 'He carried the wood.', 'His son was Isaac.'),
    q('Isaac', 'Who stopped Abraham and saved Isaac?', ['The angel of the Lord', 'A soldier', 'Melchisedek', 'Pharaoh'], 'He came from heaven.', 'The angel of the Lord stopped him.'),
    q('Meaning', 'Isaac carrying the wood reminds us of whom?', ['Jesus carrying His Cross', 'Noah on the ark', 'Gilgamesh on his journey', 'A farmer cutting trees'], 'Think of Good Friday.', 'It reminds us of Jesus.')
  ] },
{ n:8, title:'Jacob, Who Was Named Israel',
  story:'Isaac had two sons, Esau and Jacob. Jacob tricked his father and took the blessing meant for Esau. He went far away, married Rachel and became rich in flocks.\n\nOn the way home he was afraid to meet Esau. One night someone wrestled with him until daybreak. Jacob would not let go until he was blessed. He was given a new name: Israel.',
  more:'Jacob became a better man. He asked his brother’s forgiveness. He had his family destroy their idols. His sons were the fathers of the tribes of Israel. From the tribe of Judah would come the Messiah, Jesus. Jacob’s jealous sons sold their brother Joseph, and he was taken to Egypt.',
  words:'Idol: a false god or its image. Tribe: a large family group. Messiah: the promised Savior.',
  questions:[
    q('Family', 'Who was Jacob’s brother?', ['Esau', 'Joseph', 'Abraham', 'Judah'], 'His name begins with E.', 'His brother was Esau.'),
    q('Jacob', 'What new name did Jacob receive?', ['Israel', 'Abraham', 'Isaac', 'Terah'], 'God’s people have this name.', 'He was named Israel.'),
    q('Jacob', 'What did Jacob ask of his brother?', ['Forgiveness', 'A war', 'A pyramid', 'A crown'], 'He was sorry.', 'He asked to be forgiven.'),
    q('Idols', 'What did Jacob have his family destroy?', ['Their idols', 'Their tents', 'Their flocks', 'Their wells'], 'False gods.', 'They destroyed their idols.'),
    q('Messiah', 'From which tribe would the Messiah come?', ['Judah', 'Egypt', 'Sumer', 'Haran'], 'It was named for a son of Jacob.', 'He would come from Judah.'),
    q('Joseph', 'Where was Joseph taken?', ['To Egypt', 'To Ur', 'To Rome', 'To China'], 'The land of the Nile.', 'Joseph was taken to Egypt.')
  ] },
{ n:9, title:'Joseph and God’s People in Egypt',
  story:'In Egypt, Joseph became a great helper of the king. At that time foreign kings called the Hyksos ruled much of the land. Joseph was able to protect his family.\n\nLater the Egyptians drove out the Hyksos. A new king arose who did not know Joseph. God’s people were made slaves. They had to wait for God to save them.',
  more:'Years later a Pharaoh named Akhenaten tried to change Egypt’s religion. He wanted only one god, and he thought of the sun’s disk. But people still treated the king as a god. When he died, Egypt went back to its old ways. The faith of Israel, handed down from Abraham, did not die. Soon we will meet Moses.',
  words:'Slave: a person forced to work and not free. Pharaoh: a king of Egypt.',
  faith:'God can bring good out of evil, as He did with Joseph.',
  questions:[
    q('Joseph', 'Whom did Joseph protect in Egypt?', ['His family', 'The pyramids', 'The moon-god', 'The army of Ur'], 'His father and brothers.', 'He protected his family.'),
    q('Kings', 'What were the foreign kings called?', ['Hyksos', 'Popes', 'Sumerians', 'Pilgrims'], 'It begins with H.', 'They were called the Hyksos.'),
    q('Slavery', 'What happened to God’s people under a new king?', ['They were made slaves', 'They became Pharaohs', 'They went to Rome', 'They built an ark'], 'They were not free.', 'They were made slaves.'),
    q('Akhenaten', 'What did Akhenaten want?', ['Only one god', 'Many new idols', 'No cities', 'A bigger army'], 'Not many.', 'He wanted only one god.'),
    q('Akhenaten', 'What did Egypt do after he died?', ['Went back to its old ways', 'Kept all his changes', 'Moved to Canaan', 'Stopped having kings'], 'The change did not last.', 'Egypt returned to its old ways.'),
    q('Faith', 'From whom was the faith of Israel handed down?', ['Abraham', 'Akhenaten', 'Gilgamesh', 'Menes'], 'Our father in faith.', 'It came from Abraham.')
  ] }
]);
window.LESSON_BANKS['FA-writing-history'] = FA;
window.LESSON_BANKS['FC-writing-history'] = Object.assign({}, FA, { student:'F.C.', marker:'Christendom Lesson' });

// ───────── KINDERGARTEN ─────────
window.LESSON_BANKS['LJ-writing-history'] = bank('L.J.', 'a kindergarten student', { readOptions:true }, [
{ n:1, title:'Jesus Is King',
  story:'Jesus is our King. When people love Him and follow Him, we call it Christendom. At first His friends were few. They met in one room in Jerusalem. Then they told the whole world about Jesus.',
  questions:[
    q('Listen', 'Who is our King?', ['Jesus', 'A giant', 'A robot'], 'We pray to Him.', 'Jesus is our King.', 'Jesus is our King.'),
    q('Listen', 'Where did His friends meet?', ['In a room', 'On the moon', 'In a cave of bears'], 'It was inside a house.', 'They met in one room.', 'His friends met in one room in Jerusalem.'),
    q('Listen', 'Whom did they tell about Jesus?', ['The whole world', 'Nobody', 'Only the fish'], 'Think of many, many people.', 'They told the whole world.', 'His friends told the whole world about Jesus.')
  ] },
{ n:2, title:'God Made the World',
  story:'God made the sun, the stars, the earth and all living things. He made the first man and woman. He gave them souls that never die. They disobeyed God. That was the first sin. God still loved them.',
  questions:[
    q('Listen', 'Who made the world?', ['God', 'A farmer', 'A king'], 'He made the sun and stars.', 'God made the world.', 'God made the world.'),
    q('Listen', 'What did the first man and woman do?', ['They disobeyed God', 'They flew to the stars', 'They built a car'], 'It was the first sin.', 'They disobeyed God.', 'The first man and woman disobeyed God.'),
    q('Listen', 'Did God still love them?', ['Yes', 'No', 'Only one day'], 'God is love.', 'Yes, God still loved them.', 'God still loved them.')
  ] },
{ n:3, title:'Noah and the First Cities',
  story:'A great flood came. God told Noah to build a big boat called the ark. God kept Noah and his family safe. Later people built cities. A city had a wall to keep people safe.',
  questions:[
    q('Listen', 'Who built the ark?', ['Noah', 'Jonah', 'A Pharaoh'], 'God told him to build it.', 'Noah built the ark.', 'Noah built the ark.'),
    q('Listen', 'What is the ark?', ['A big boat', 'A tall tree', 'A little hat'], 'It floats.', 'The ark is a big boat.', 'The ark is a big boat.'),
    q('Listen', 'What kept a city safe?', ['A wall', 'A flower', 'A spoon'], 'It goes around the city.', 'A wall kept the city safe.', 'A city had a wall to keep people safe.')
  ] },
{ n:4, title:'Bricks and Towers',
  story:'In a flat land people made bricks from clay. They built tall towers. A king named Gilgamesh was sad when his friend died. He could not find a way to live forever. Only God can give life forever.',
  questions:[
    q('Listen', 'What did the people make from clay?', ['Bricks', 'Bread', 'Shoes'], 'We build with them.', 'They made bricks.', 'People made bricks from clay.'),
    q('Listen', 'Why was the king sad?', ['His friend died', 'He lost a sock', 'It was sunny'], 'He missed someone.', 'His friend died.', 'The king was sad when his friend died.'),
    q('Listen', 'Who can give life forever?', ['God', 'A tower', 'A brick'], 'He made us.', 'Only God can give life forever.', 'Only God can give life forever.')
  ] },
{ n:5, title:'Egypt and the Pyramids',
  story:'Egypt has a long river called the Nile. The king of Egypt was called Pharaoh. People built big pyramids for the kings. There is only one true God, and Pharaoh was not God.',
  questions:[
    q('Listen', 'What is the river in Egypt?', ['The Nile', 'The Moon', 'The Mountain'], 'It begins with N.', 'The river is the Nile.', 'Egypt has a river called the Nile.'),
    q('Listen', 'What was the king of Egypt called?', ['Pharaoh', 'Captain', 'Doctor'], 'It starts with an F sound.', 'He was called Pharaoh.', 'The king of Egypt was called Pharaoh.'),
    q('Listen', 'How many true Gods are there?', ['One', 'Ten', 'None'], 'Hold up that many fingers.', 'There is only one true God.', 'There is only one true God.')
  ] },
{ n:6, title:'God Calls Abram',
  story:'God spoke to Abram. God said, “Go to a new land.” God promised him a family like the stars. Abram trusted God and obeyed.',
  questions:[
    q('Listen', 'Who spoke to Abram?', ['God', 'A frog', 'A cloud'], 'He made us.', 'God spoke to Abram.', 'God spoke to Abram.'),
    q('Listen', 'His family would be like what?', ['The stars', 'The shoes', 'The spoons'], 'Look up at night.', 'Like the stars.', 'God promised him a family like the stars.'),
    q('Listen', 'What did Abram do?', ['He obeyed God', 'He ran and hid', 'He went to sleep'], 'He said yes to God.', 'He obeyed God.', 'Abram trusted God and obeyed.')
  ] },
{ n:7, title:'Abraham and Isaac',
  story:'God gave Abram a new name, Abraham. God gave him a son named Isaac. Abraham obeyed God. An angel saved Isaac. God is good.',
  questions:[
    q('Listen', 'What was Abram’s new name?', ['Abraham', 'Adam', 'Noah'], 'It sounds like Abram.', 'His new name was Abraham.', 'God gave Abram a new name, Abraham.'),
    q('Listen', 'Who was Abraham’s son?', ['Isaac', 'A giant', 'A king'], 'His name begins with I.', 'His son was Isaac.', 'Abraham had a son named Isaac.'),
    q('Listen', 'Who saved Isaac?', ['An angel', 'A dog', 'A robot'], 'He came from heaven.', 'An angel saved Isaac.', 'An angel saved Isaac.')
  ] },
{ n:8, title:'Jacob and His New Name',
  story:'Isaac had a son named Jacob. Jacob did wrong, and later he was sorry. God blessed him and named him Israel. Jacob had many sons.',
  questions:[
    q('Listen', 'Who was Isaac’s son?', ['Jacob', 'Pharaoh', 'Peter'], 'It begins with J.', 'Jacob was Isaac’s son.', 'Isaac had a son named Jacob.'),
    q('Listen', 'What new name did Jacob get?', ['Israel', 'Egypt', 'Nile'], 'It begins with I.', 'His new name was Israel.', 'God named him Israel.'),
    q('Listen', 'How many sons did Jacob have?', ['Many sons', 'No sons', 'Only one son'], 'A big family.', 'He had many sons.', 'Jacob had many sons.')
  ] },
{ n:9, title:'Joseph in Egypt',
  story:'Joseph was sold by his brothers. He went to Egypt. God took care of him. Later God’s people were slaves there. God did not forget them.',
  questions:[
    q('Listen', 'Where did Joseph go?', ['To Egypt', 'To the moon', 'To a farm'], 'The land of the Nile.', 'He went to Egypt.', 'Joseph went to Egypt.'),
    q('Listen', 'Who took care of Joseph?', ['God', 'A fish', 'A tree'], 'He loves us.', 'God took care of him.', 'God took care of Joseph.'),
    q('Listen', 'Did God forget His people?', ['No', 'Yes', 'Only the dog knows'], 'God always remembers.', 'No, God did not forget.', 'God did not forget His people.')
  ] }
]);
})();
