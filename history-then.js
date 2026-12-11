// BACK THEN (Dec 11 2026): the country cards show TODAY. This file adds what the same place was like
// in the time of the lesson: name, money, capital, language, government, ruler and emblem.
// DRAFT for the teacher's review. Dates are approximate. Years below zero are BC.
(function(){
// Year of each prepared lesson (null = no single time, or before there were countries)
var YEARS = {
  'Hillyer':{5:-3000,6:-3000,7:-2500,8:-2000,9:-1800,10:-800,11:-1200,12:-1000,13:-1000,14:-700,15:-776,16:-750,17:-700,18:-600,19:-538,20:-500,21:-550,22:-509,23:-490,24:-480,25:-480,26:-450,27:-420,28:-400,29:-336,30:-264,31:-216,32:-146,33:-50,34:-20,35:30,36:64,37:170,38:325,39:400,40:451,41:476,42:550,43:622,44:732,45:800,46:890,47:1000,48:1100,49:1100,50:1066,51:1095,52:1190,53:1200,54:1215,55:1290,56:1300,57:1429,58:1460,59:1492,60:1520},
  'Christendom':{3:-3000,4:-2700,5:-2600,6:-1900,7:-1850,8:-1800,9:-1700,10:-1300,11:-1275,12:-1275,13:-1250},
  'Canada History':{1:1497,2:1534,3:1534,4:1535,5:1603,6:1605,7:1608,8:1613,9:1632},
  'Canada Geography':{1:1497,2:1534,3:1534,4:1535,5:1603,6:1605,7:1608,8:1613,9:1632}
};
// Row: until this year, name then, capital, language, government, ruler, money, coin symbol,
// Wikipedia article for the coin picture ('' = there were no coins), emblem or flag
function R(){ return [].slice.call(arguments); }
var NOFLAG = 'No national flag';
var ISRAEL = [
 R(-1200,'Canaan','No single capital','Canaanite languages','Small city kingdoms','Local kings','No coins yet: barter and silver weighed out','','',NOFLAG),
 R(-930,'Israel','Jerusalem (from King David)','Hebrew','Judges, then a kingdom','Kings Saul, David and Solomon','No coins yet: silver weighed in shekels','','',NOFLAG),
 R(-586,'The kingdoms of Israel and Judah','Samaria and Jerusalem','Hebrew','Two kingdoms','Kings of Israel and of Judah','Silver weighed in shekels','','',NOFLAG),
 R(-140,'Judah (Judea), under foreign empires','Jerusalem','Hebrew and Aramaic','A province of larger empires','Babylonian, Persian, then Greek kings','Silver and bronze coins of the empires','●','Yehud coinage',NOFLAG),
 R(-63,'Judea, free under the Machabee family','Jerusalem','Hebrew and Aramaic','Ruled by high priests, later kings','The Hasmoneans, the family of the Machabees','Small bronze coins of their own','●','Hasmonean coinage',NOFLAG),
 R(636,'Judea and Galilee, under Rome','Jerusalem (the Roman governor lived at Caesarea)','Aramaic, Hebrew, Greek and Latin','Part of the Roman Empire','Roman emperors, with kings such as Herod and governors such as Pontius Pilate','Roman denarius, shekel of Tyre and small bronze coins','X','Denarius','The Roman eagle'),
 R(1099,'The Holy Land, under Muslim rulers','Jerusalem was a holy city, not the capital','Arabic, Aramaic and others','Part of a Muslim empire','Caliphs and sultans','Gold dinar and silver dirham','د','Gold dinar',NOFLAG),
 R(1187,'The Kingdom of Jerusalem (Crusaders)','Jerusalem','French, Latin, Arabic and others','Christian kingdom','Christian kings of Jerusalem','Gold bezant and silver deniers','✠','Bezant','The Jerusalem cross'),
 R(1517,'The Holy Land, under Muslim sultans','Ruled from Cairo or Damascus','Arabic and others','Sultanate','Saladin and later sultans','Gold dinar and silver dirham','د','Gold dinar',NOFLAG)
];
var NORSE = function(name){ return [ R(1100,name,'No fixed capital','Old Norse','Viking kingdom','A king','Silver weighed out, and some silver pennies','●','Viking coinage','Banners, such as the raven banner') ]; };
var THEN = {
 eg:[
  R(-525,'Ancient Egypt','Memphis or Thebes, at different times','Ancient Egyptian, written in hieroglyphs','Kingdom','The pharaoh','No coins yet: barter, with values counted in weights of copper and silver (deben)','','',NOFLAG + ': the royal crowns and standards'),
  R(-332,'Egypt, under Persia','Memphis','Egyptian','Province of the Persian Empire','The Persian king','Goods and weighed silver; some Persian and Greek coins','','',NOFLAG),
  R(-30,'Egypt of the Ptolemies','Alexandria','Greek and Egyptian','Kingdom','Greek kings and queens (Ptolemy, Cleopatra)','Silver tetradrachm','Δ','Ptolemaic coinage','The eagle of the Ptolemies'),
  R(641,'Roman Egypt','Alexandria','Egyptian and Greek','Province of Rome','The Roman emperor','Roman coins made at Alexandria','X','Roman currency','The Roman eagle')],
 iq:[
  R(-539,'Mesopotamia: Sumer, Babylon and Assyria','Ur, Babylon or Nineveh, at different times','Sumerian, then Akkadian','City kingdoms and empires','Kings such as Hammurabi and Nebuchadnezzar','No coins yet: barley and silver weighed in shekels','','',NOFLAG),
  R(-330,'Babylonia, under Persia','Babylon','Aramaic and Akkadian','Province of the Persian Empire','The Persian king','Silver by weight and Persian coins','●','Persian daric',NOFLAG),
  R(637,'Mesopotamia, under Greek and then Persian kings','Seleucia, then Ctesiphon','Aramaic, Greek and Persian','Part of an empire','Seleucid, Parthian and Sasanian kings','Silver drachma','Δ','Parthian coinage',NOFLAG),
  R(1258,'The Arab Caliphate','Damascus, then Baghdad (founded in 762)','Arabic','Caliphate','The caliph','Gold dinar and silver dirham','د','Gold dinar','Plain banners of the caliphs')],
 il:ISRAEL, ps:ISRAEL,
 tr:[
  R(-1180,'Anatolia: the Hittites and Troy','Hattusa (Hittites)','Hittite and others','Kingdoms','Local kings','No coins yet: barter and weighed metal','','',NOFLAG),
  R(-546,'Asia Minor, with kingdoms such as Lydia','Sardis (Lydia)','Lydian, Greek and others','Kingdoms','Kings such as Croesus','The first coins, made in Lydia in the 600s BC','🦁','Lydian coin',NOFLAG),
  R(-333,'Asia Minor, under Persia','Sardis (the western province)','Greek, Persian and others','Part of the Persian Empire','The Persian king','Gold daric and silver coins','●','Persian daric',NOFLAG),
  R(330,'Asia Minor, under Greek kings and then Rome','Cities such as Ephesus','Greek','Kingdoms, then Roman provinces','Greek kings, then Roman emperors','Greek and Roman coins','X','Roman currency','The Roman eagle (in Roman times)'),
  R(1453,'The Eastern Roman (Byzantine) Empire','Constantinople','Greek','Christian empire','The emperor in Constantinople','Gold solidus, also called the bezant','☧','Solidus (coin)','The Chi-Rho and the cross; later a two-headed eagle'),
  R(1922,'The Ottoman Empire','Constantinople','Turkish','Sultanate','The sultan','Silver akçe','ا','Akçe','Red banners with the crescent')],
 gr:[
  R(-600,'Greece: many small states','No single capital','Greek','Kings, then city-states','Local kings and nobles','No coins yet: barter, cattle and metal','','',NOFLAG),
  R(-338,'The Greek city-states, such as Athens and Sparta','Each city ruled itself','Greek','Democracy in Athens; two kings in Sparta','Leaders such as Pericles in Athens','Silver drachma, such as the owl coin of Athens','Δ','Ancient drachma',NOFLAG + ': each city had its own signs, such as the owl of Athens'),
  R(-146,'Greece under Macedon','Pella (Macedon)','Greek','Kingdom','Philip, Alexander the Great and later kings','Silver drachma and tetradrachm','Δ','Ancient drachma','The sun of Macedon'),
  R(330,'Roman Greece','Corinth','Greek','Province of Rome','The Roman emperor','Roman coins and local bronze coins','X','Roman currency','The Roman eagle')],
 fr:[
  R(-51,'Gaul','No single capital','Gaulish (Celtic)','Many tribes','Tribal chiefs','Gold and silver coins of the tribes','⊙','Celtic coinage',NOFLAG),
  R(481,'Roman Gaul','Lugdunum (Lyon)','Latin and Gaulish','Provinces of Rome','The Roman emperor','Roman coins','X','Roman currency','The Roman eagle'),
  R(987,'The Kingdom of the Franks','Paris, and Aachen under Charlemagne','Frankish and early French','Kingdom, then Empire (800)','Kings such as Clovis and Charlemagne','Silver denier','✠','French denier',NOFLAG),
  R(996,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Hugh Capet','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1031,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Robert II','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1060,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Henry I','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1108,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Philip I','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1137,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis VI','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1180,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis VII','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1223,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Philip II Augustus','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1226,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis VIII','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1270,'The Kingdom of France','Paris','Old French, then French','Kingdom','King St. Louis IX','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1285,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Philip III','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1314,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Philip IV','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1422,'The Kingdom of France','Paris','Old French, then French','Kingdom','The Kings of France of those years','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1461,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Charles VII (St. Joan of Arc helped him)','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1483,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis XI','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1498,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Charles VIII','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1515,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis XII','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1547,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Francis I','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1589,'The Kingdom of France','Paris','Old French, then French','Kingdom','The Kings of France of those years','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1610,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Henry IV','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1643,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis XIII','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1715,'The Kingdom of France','Paris','Old French, then French','Kingdom','King Louis XIV','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis'),
  R(1792,'The Kingdom of France','Paris','Old French, then French','Kingdom','The King of France','Silver denier; later the livre and the gold écu','⚜','Écu','Royal banner with the fleur-de-lis')],
 lb:[
  R(-539,'Phoenicia','Cities such as Tyre, Sidon and Byblos','Phoenician (it gave us our alphabet)','City kingdoms','Kings such as Hiram of Tyre','No coins yet: trade and silver weighed out','','',NOFLAG),
  R(-64,'Phoenicia, under foreign empires','Tyre and Sidon','Phoenician and Greek','Cities inside large empires','Persian, then Greek kings','Silver coins of Tyre and Sidon','●','Tyrian shekel',NOFLAG)],
 tn:[
  R(-146,'Carthage','Carthage','Punic (from Phoenician)','Republic with a council','Two yearly magistrates; generals such as Hannibal','Trade goods; gold, silver and bronze coins from the 300s BC','●','Ancient Carthage',NOFLAG),
  R(439,'The Roman province of Africa','Carthage','Latin and Punic','Province of Rome','The Roman emperor','Roman coins','X','Roman currency','The Roman eagle')],
 it:[
  R(-753,'Italy before Rome','No single capital','Many languages (Latin, Etruscan, Greek)','Many peoples and towns','Local chiefs','No coins yet: barter','','',NOFLAG),
  R(-509,'The Roman Kingdom','Rome','Latin','Kingdom','A king (Romulus was the first)','No coins yet: bronze weighed out','','',NOFLAG),
  R(-27,'The Roman Republic','Rome','Latin','Republic','Two consuls and the Senate','Not one coin but several: the bronze as and, from about 211 BC, the silver denarius','X','Denarius','The eagle of the legions and the letters SPQR'),
  R(476,'The Roman Empire','Rome (later other cities too)','Latin','Empire','The emperor','Not one coin but several: gold aureus, silver denarius, bronze sestertius, dupondius and as; later the gold solidus','X','Roman currency','The eagle of the legions and SPQR'),
  R(800,'Italy after the fall of Rome','Rome, Ravenna and Pavia','Latin','Divided among Goths, Lombards and Byzantines','Several kings, and the Pope in Rome','Gold solidus and silver coins','☧','Solidus (coin)',NOFLAG),
  R(1252,'Italy: many states, not one country','No single capital','Latin and early Italian','Papal States, city republics and kingdoms','The Pope in Rome; other rulers elsewhere','Silver denaro','✠','Italian denaro','Each state had its own; the Pope used the keys of St. Peter'),
  R(1861,'Italy: many states, not one country','No single capital','Italian dialects and Latin','Papal States, city republics and kingdoms','The Pope in Rome; other rulers elsewhere','Gold florin of Florence and gold ducat of Venice','ƒ','Florin','Each state had its own; Venice used the lion of St. Mark')],
 va:[ R(1929,'The Vatican Hill, in Rome','It was not a separate state','Latin and Italian','Part of Rome, and later of the Papal States','Vatican City became a state only in 1929','The money of Rome and of the Papal States','','',NOFLAG + ' of its own yet') ],
 ir:[
  R(-330,'The Persian Empire','Susa and Persepolis','Old Persian','Empire','The King of Kings (Cyrus, Darius, Xerxes)','Gold daric and silver siglos (from about 515 BC)','●','Persian daric','A royal standard with an eagle or falcon')],
 in:[
  R(-600,'India: early peoples and kingdoms','No single capital','Early Indian languages, including old Sanskrit','Tribes and kingdoms','Local kings','No coins yet: barter, with cattle as wealth','','',NOFLAG),
  R(300,'India: many kingdoms','No single capital','Sanskrit and Prakrit','Kingdoms and small republics','Many kings','Silver punch-marked coins','☸','Punch-marked coins',NOFLAG),
  R(1206,'India: many kingdoms','No single capital','Many languages','Kingdoms','Many kings (rajas)','Gold, silver and copper coins of each kingdom','','',NOFLAG),
  R(1600,'India: the Sultanate of Delhi and other kingdoms','Delhi (Sultanate)','Many languages; Persian at court','Sultanate and kingdoms','Sultans and kings, such as the Zamorin of Calicut','Silver tanka and gold coins','ت','Tanka (coin)',NOFLAG)],
 cn:[
  R(-1046,'China of the Shang dynasty and earlier','Anyang, in late Shang times','Old Chinese','Kingdom','A king','No coins yet: cowrie shells and goods','','',NOFLAG),
  R(-770,'China of the Western Zhou dynasty','Haojing, near today\'s Xi\'an','Old Chinese','Kingdom with many lords','The Zhou king','No coins yet: cowrie shells and bronze','','',NOFLAG),
  R(-221,'China of the Zhou dynasty','Luoyang','Old Chinese','Many states under a weak king','The Zhou king (Confucius lived then)','Bronze money shaped like spades and knives','刀','Ancient Chinese coinage',NOFLAG),
  R(1368,'China of the Yuan dynasty','Khanbaliq (today Beijing)','Chinese and Mongolian','Empire','The emperor (Kublai Khan, 1260 to 1294)','Paper money and bronze coins','鈔','Yuan dynasty coinage',NOFLAG)],
 jp:[ R(250,'The islands of Japan','No capital yet','Early Japanese','Clans and villages','Local chiefs','No coins yet: barter','','',NOFLAG) ],
 es:[
  R(-19,'Hispania: Iberians, Celts and Carthaginians','No single capital','Iberian, Celtic and Punic','Tribes; Carthage and then Rome held parts','Chiefs and foreign governors','Local, Carthaginian and Roman coins','X','Roman currency',NOFLAG),
  R(409,'Roman Hispania','Cities such as Tarraco','Latin','Provinces of Rome','The Roman emperor','Roman coins','X','Roman currency','The Roman eagle'),
  R(711,'The Visigothic Kingdom','Toledo','Latin and Gothic','Kingdom','Visigoth kings','Small gold coin (tremissis)','✠','Tremissis',NOFLAG),
  R(1031,'Muslim al-Andalus and Christian kingdoms in the north','Córdoba (al-Andalus)','Arabic and early Spanish','Emirate or caliphate, and kingdoms','Muslim rulers in the south; Christian kings in the north','Gold dinar and silver dirham in the south','د','Gold dinar','Each ruler had his own'),
  R(1479,'The Christian kingdoms of Spain and the Muslim south','No single capital','Castilian, Catalan, Arabic and others','Several kingdoms','Kings of Castile, Aragon and others','Maravedí and silver real','M','Maravedí','The castle and the lion'),
  R(1516,'Spain of the Catholic Monarchs','The royal court travelled','Spanish','Two crowns joined, Castile and Aragon','Queen Isabella and King Ferdinand','Silver real and maravedí','R','Spanish real','The royal banner with castles, lions and the bars of Aragon'),
  R(1556,'The Kingdom of Spain','The court travelled','Spanish','Kingdom','King Charles I (Emperor Charles V)','Silver real and gold coins','R','Spanish real','The Cross of Burgundy and the royal arms'),
  R(1598,'The Kingdom of Spain','Madrid (from 1561)','Spanish','Kingdom','King Philip II','Silver real and gold coins','R','Spanish real','The Cross of Burgundy and the royal arms'),
  R(1869,'The Kingdom of Spain','Madrid','Spanish','Kingdom','The Kings and Queens of Spain','Silver real and gold coins','R','Spanish real','The Cross of Burgundy and the royal arms')],
 gb:[
  R(43,'Britain','No single capital','Celtic languages','Many tribes','Tribal chiefs','Coins of the tribes and iron bars','⊙','Celtic coinage',NOFLAG),
  R(410,'Roman Britain (Britannia)','Londinium (London)','Latin and Celtic','Province of Rome','The Roman emperor','Roman coins','X','Roman currency','The Roman eagle'),
  R(1066,'The Anglo-Saxon kingdoms','Winchester (Wessex)','Old English','Several kingdoms, later one England','Kings such as Alfred the Great','Silver penny','d','History of the English penny','Banners such as the dragon of Wessex'),
  R(1087,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King William the Conqueror','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1100,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King William II','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1135,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Henry I','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1154,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Stephen','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1189,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Henry II','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1199,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Richard the Lionheart','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1216,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King John','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1272,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Henry III','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1307,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Edward I','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1422,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','The Kings of England of those years','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1461,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','King Henry VI','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1485,'The Kingdom of England (Scotland was a separate kingdom)','London','French at court and English','Kingdom','The Kings of England of those years','Silver penny','d','History of the English penny','Royal arms with three lions'),
  R(1509,'The Kingdom of England','London','English','Kingdom','King Henry VII','Silver penny and gold coins','£','Angel (coin)','The cross of St. George'),
  R(1547,'The Kingdom of England','London','English','Kingdom','King Henry VIII (1509 to 1547)','Silver penny and gold coins','£','Angel (coin)','The cross of St. George'),
  R(1603,'The Kingdom of England','London','English','Kingdom','The Tudor monarchs after Henry VIII, such as Queen Elizabeth I','Silver penny and gold coins','£','Angel (coin)','The cross of St. George'),
  R(1625,'The Kingdom of England (the same king also ruled Scotland)','London','English','Kingdom','King James I','Silver penny and gold coins','£','Angel (coin)','The cross of St. George'),
  R(1649,'The Kingdom of England (the same king also ruled Scotland)','London','English','Kingdom','King Charles I','Silver penny and gold coins','£','Angel (coin)','The cross of St. George')],
 sy:[
  R(-539,'Aram and other kingdoms','Damascus (Aram)','Aramaic','Small kingdoms','Local kings','No coins yet: silver weighed out','','',NOFLAG),
  R(636,'Syria, under Greek and then Roman rule','Antioch','Greek and Aramaic','Province of an empire','Greek kings, then Roman and Byzantine emperors','Greek, Roman and Byzantine coins','☧','Solidus (coin)',NOFLAG),
  R(1000,'The heart of the Umayyad Caliphate, then part of the Abbasid','Damascus (capital until 750)','Arabic and Aramaic','Caliphate','The caliph','Gold dinar and silver dirham','د','Gold dinar','Plain banners of the caliphs')],
 sa:[ R(632,'Arabia','No capital: cities such as Mecca and Medina','Arabic','Tribes','Tribal chiefs; Mohammed rose to power','Byzantine gold and Persian silver coins','☧','Solidus (coin)',NOFLAG) ],
 de:[
  R(800,'Germania','No single capital','Germanic languages','Many tribes','Tribal chiefs and kings','Barter and some Roman coins','','',NOFLAG),
  R(962,'Part of the Frankish lands','Aachen (Charlemagne)','Frankish and Latin','Empire, then kingdom','Charlemagne and his heirs','Silver denier','✠','French denier',NOFLAG),
  R(1806,'The Holy Roman Empire','No single capital','German and Latin','Many states under an elected emperor','The Holy Roman Emperor','Silver pfennig; later the thaler','₰','Pfennig','The imperial eagle')],
 dk:NORSE('Viking Denmark'), no:NORSE('Viking Norway'), se:NORSE('The lands of the Swedes'),
 is:[ R(1262,'Iceland of the Norse settlers','No capital: the assembly met at Thingvellir','Old Norse','Commonwealth with an assembly, the Althing (930)','No king','Silver weighed out and cloth','','',NOFLAG) ],
 pt:[
  R(1139,'The County of Portugal and lands under Muslim rule','No single capital','Early Portuguese, Latin and Arabic','A county of the Christian north, and Muslim lands','Counts under the King of León; Muslim rulers in the south','Coins of the neighbouring rulers','','',NOFLAG),
  R(1438,'The Kingdom of Portugal','Coimbra, then Lisbon','Portuguese','Kingdom','The Kings of Portugal (Afonso I was the first)','Silver dinheiro and other coins','✠','Portuguese dinheiro','The royal arms with blue shields'),
  R(1481,'The Kingdom of Portugal','Lisbon','Portuguese','Kingdom','King Afonso V','Portuguese real and gold cruzado','R','Portuguese real','The royal arms with five blue shields'),
  R(1495,'The Kingdom of Portugal','Lisbon','Portuguese','Kingdom','King John II','Portuguese real and gold cruzado','R','Portuguese real','The royal arms with five blue shields'),
  R(1521,'The Kingdom of Portugal','Lisbon','Portuguese','Kingdom','King Manuel I','Portuguese real and gold cruzado','R','Portuguese real','The royal arms with five blue shields'),
  R(1557,'The Kingdom of Portugal','Lisbon','Portuguese','Kingdom','King John III','Portuguese real and gold cruzado','R','Portuguese real','The royal arms with five blue shields')],
 ca:[ R(1600,'The lands of many First Nations and Inuit (not yet the country of Canada)','No capital; towns such as Stadacona and Hochelaga','Many Indigenous languages','Each people governed itself','Chiefs, such as Donnacona of Stadacona','No coins: people traded goods','','',NOFLAG),
  R(1608,'The lands of many First Nations, visited by French traders','No capital; the French traded at Tadoussac','Indigenous languages; French among the traders','Each people governed itself; France claimed the land','King Henry IV of France claimed it','Furs and goods were traded','','','The royal arms of France, carried by the explorers'),
  R(1627,'New France','Quebec (founded 1608)','French and Indigenous languages','French colony run by fur-trading companies','The King of France; Champlain led the colony','French coins were few: furs and goods were traded','⚜','Écu','The royal banner of France'),
  R(1663,'New France','Quebec','French and Indigenous languages','French colony under the Company of One Hundred Associates','The King of France, with a governor at Quebec','French coins and trade in furs','⚜','Écu','The royal banner of France') ],
 pa:[ R(1821,'A land of Indigenous peoples, newly claimed by Spain','Panama City (founded 1519)','Indigenous languages and Spanish','Spanish colony','Governors for the King of Spain','Spanish coins','R','Spanish real','The flags of Spain') ],
 ie:[ R(1177,'Gaelic Ireland','No single capital','Irish','Many small kingdoms, sometimes with a High King','Irish kings','Cattle and goods; a few silver pennies from Norse Dublin','','',NOFLAG),
  R(1542,'The Lordship of Ireland','Dublin','Irish and English','Under the English king, with Irish chiefs','The King of England, as Lord of Ireland','English and Irish silver coins','d','History of the English penny',NOFLAG) ]
};
// Money that came between the lesson's time and today
var BEFORE_EURO = {
  it:['Italian lira (1861 to 2002), replaced by the euro at 1,936.27 lire for 1 euro','₤','Italian lira'],
  gr:['Modern drachma, until the euro (2002)','₯','Modern drachma'],
  fr:['French franc, until the euro (2002)','F','French franc'],
  es:['Peseta (1868 to 2002)','₧','Spanish peseta'],
  pt:['Portuguese escudo (1911 to 2002)','$','Portuguese escudo'],
  de:['German mark, until the euro (2002)','DM','Deutsche Mark'],
  ie:['Irish pound, until the euro (2002)','£','Irish pound']
};

function lessonYear(){
  if(typeof bankState === 'undefined' || !bankState.active) return null;
  var marker = bankState.bank.marker || '';
  for(var k in YEARS) if(marker.indexOf(k) > -1){ var y = YEARS[k][bankState.lesson.n]; return typeof y === 'number' ? y : null; }
  return null;
}
function when(y){ return y < 0 ? 'about ' + (-y) + ' BC' : 'about the year ' + y; }
function find(code, y){
  var rows = THEN[code] || [];
  for(var i = 0; i < rows.length; i++) if(y < rows[i][0]) return rows[i];
  return null;
}
var FONT = "font-family:'Lato',sans-serif;";

// Said aloud right after the "today" information
window.thenSpoken = function(c, student){
  var y = lessonYear();
  if(y === null) return ' All of that is about today.';
  var r = find(c.code, y);
  if(!r) return ' All of that is about today. In the time of this lesson, things were different.';
  var money = r[6].replace(/ \(.*?\)/g, '');
  if(student === 'L.J.') return ' That is today. Long ago it was called ' + r[1].replace(/^The /, 'the ') + '. ' + money + '.';
  return ' All of that is about today. In the time of this lesson, ' + when(y) + ', this was ' + r[1].replace(/^The /, 'the ') + '. Money then: ' + money + '. Government then: ' + r[4] + '. Ruler: ' + r[5] + '.';
};

// Drawn under the "today" facts of the country card
window.thenRender = function(card, c, el, moneyPicture){
  var y = lessonYear();
  var box = el('div', '', 'background:#f3e6c4;border:2px solid #8a6a14;border-radius:10px;padding:10px 12px;margin-top:12px;color:#2b2118;', card);
  box.className = 'then-box';
  function line(label, text){
    var d = el('div', '', FONT + 'font-size:14px;line-height:1.5;margin-top:6px;', box);
    el('strong', label + ': ', '', d); d.appendChild(document.createTextNode(text));
  }
  function coin(sym, wiki, money){ moneyPicture(el('div', '', 'margin-top:8px;', box), { sym:sym, wiki:wiki, money:money }); }
  var r = y === null ? null : find(c.code, y);
  el('div', y === null ? '⏳ Long ago' : '⏳ In the time of this lesson (' + when(y) + ')', FONT + 'font-size:16px;font-weight:700;', box);
  if(r){
    line('Name then', r[1]);
    if(r[8]) coin(r[7], r[8], r[6]);
    line('Money then', r[6]);
    line('Capital then', r[2]);
    line('Language then', r[3]);
    line('Government then', r[4]);
    line('Ruler then', r[5]);
    line('Flag or emblem then', r[9]);
  } else {
    el('div', 'The flag, money, leader, government and borders above are today\'s. In the past they were different.', FONT + 'font-size:14px;line-height:1.5;margin-top:6px;', box);
  }
  var b = BEFORE_EURO[c.code];
  if(b){ coin(b[1], b[2], b[0]); line('Later money, before today', b[0]); }
};
window.thenData = { years:YEARS, find:find };
})();
