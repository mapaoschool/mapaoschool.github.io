// MAPS — History of Christendom, World History, Bible History, Canadian History (Dec 7 2026)
// Shows a real map under the lesson whenever the lesson names a place (country, city, river, sea,
// lake, mountain, volcano, region). The tutor also says in words where the place is.
//  * Banked lessons (Christendom, World History): places are found in the lesson text and a
//    "Where in the world?" paragraph is added to the lesson that the tutor reads aloud.
//  * AI-taught lessons (Bible History, and Canadian History once it exists): the tutor is told to
//    explain where each place is and to end with [SHOW_MAP: Place; Place]. The app also finds places
//    in the tutor's own words, so a missing tag still gives a map.
// The app draws the maps itself (geo-data.js), with English names. They show the land AS IT IS TODAY; for
// vanished places the wording says what the place is called now.
// To add a place: add one line to MAP_PLACES = [name, "regex of names", latitude, longitude, half-size in
// degrees (0.3 city, 1 region, 5 country, 20 continent), "verb phrase that follows the name"].
(function(){

var MAP_PLACES = [
// ── Bible lands and the ancient East ──
["Garden of Eden","Garden of Eden|Eden",32.0,45.0,4,"is described in Scripture in the East, near the rivers Tigris and Euphrates; nobody knows the exact spot, so the map shows the land of the two rivers"],
["Mesopotamia","Mesopotamia|Land of the Two Rivers",33.0,44.0,5,"was the land between the Tigris and Euphrates rivers, in what is now Iraq"],
["Tigris River","Tigris",34.0,44.2,4,"is a great river that flows south through Iraq to the Persian Gulf"],
["Euphrates River","Euphrates",34.8,40.5,5,"is a great river that flows from Turkey through Syria and Iraq to the Persian Gulf"],
["Babylon","Babylon(?:ia|ian|ians)?",32.54,44.42,1.2,"was a great city in what is now Iraq, south of Baghdad, beside the Euphrates River"],
["Shinar","Shinar|Tower of Babel|Babel",32.5,44.4,1.5,"was the plain of Babylon, in what is now Iraq"],
["Ur","Ur of the Chaldees|Ur of the Chaldeans|Ur",30.96,46.10,1.2,"was a city of Sumer in what is now southern Iraq, near the Euphrates River"],
["Chaldea","Chaldea|Chaldees",31.0,46.0,3,"was the land around Ur, in what is now southern Iraq"],
["Haran","(?:to|in|from|at|near|reached|toward|for|left|leaving) Haran|Harran",36.86,39.03,1.2,"was a city in what is now southeastern Turkey, near the Syrian border"],
["Nineveh","Nineveh",36.36,43.15,1,"was the capital of Assyria, across the river from Mosul in northern Iraq"],
["Assyria","Assyria(?:n|ns)?",36.0,43.0,4,"was a mighty kingdom in northern Mesopotamia, in what is now northern Iraq"],
["Sumer","Sumer(?:ia|ian|ians)?",31.5,46.0,3,"was the first civilization we know, in southern Mesopotamia, in what is now Iraq"],
["Canaan","Canaan|Promised Land|Holy Land",31.9,35.2,2.2,"was the land God promised to Abraham, in what is now Israel and Palestine, between the Jordan River and the Mediterranean Sea"],
["Palestine","Palestine",31.9,35.2,2,"is the Holy Land, where Our Lord lived, at the eastern end of the Mediterranean Sea"],
["the Kingdom of Israel","Land of Israel|Kingdom of Israel",32.0,35.2,2,"was the land of the twelve tribes, at the eastern end of the Mediterranean Sea"],
["Judea","Judea|Judaea",31.6,35.1,1.2,"was the southern part of the Holy Land, around Jerusalem"],
["Samaria","Samaria",32.28,35.2,.6,"was the hill country of the Holy Land between Galilee and Judea"],
["Galilee","Galilee",32.8,35.45,.7,"is the northern region of the Holy Land, around the Sea of Galilee"],
["the Sea of Galilee","Sea of Galilee|Lake of Genesareth|Lake of Tiberias|Genesareth",32.82,35.59,.35,"is a freshwater lake in northern Israel, where Our Lord called His first Apostles"],
["Jerusalem","Jerusalem",31.78,35.22,.3,"is the holy city in the hills of Judea, in Israel today"],
["the Mount of Olives","Mount of Olives|Olivet",31.78,35.245,.15,"is the hill just east of Jerusalem"],
["Gethsemane","Gethsemane|Gethsemani",31.779,35.240,.06,"is a garden at the foot of the Mount of Olives, just outside Jerusalem"],
["Calvary","Calvary|Golgotha",31.778,35.23,.06,"was a hill outside the walls of Jerusalem, where Our Lord was crucified; the Church of the Holy Sepulchre stands there now"],
["Mount Moriah","Moriah",31.778,35.236,.08,"is the hill in Jerusalem where Abraham was told to offer Isaac and where Solomon later built the Temple"],
["Bethlehem","Bethlehem",31.705,35.20,.15,"is a town in Judea, a few miles south of Jerusalem, where Our Lord was born"],
["Bethany","Bethany",31.77,35.26,.1,"was a village just east of the Mount of Olives, near Jerusalem"],
["Nazareth","Nazareth",32.70,35.30,.2,"is a town in the hills of Galilee, where the Holy Family lived"],
["Capernaum","Capernaum",32.88,35.575,.12,"was a town on the northern shore of the Sea of Galilee"],
["Cana","Cana",32.75,35.34,.2,"was a village in Galilee near Nazareth, where Our Lord changed water into wine"],
["Tiberias","Tiberias",32.79,35.53,.15,"is a town on the western shore of the Sea of Galilee"],
["Mount Tabor","Tabor",32.69,35.39,.15,"is a rounded mountain in Galilee, the traditional place of the Transfiguration"],
["Mount Carmel","Mount Carmel|Carmel",32.74,35.04,.2,"is a ridge beside the Mediterranean coast in northern Israel, where the prophet Elijah called down fire from heaven"],
["Mount Hermon","Hermon",33.42,35.86,.3,"is a snow-capped mountain on the northern border of the Holy Land"],
["Jericho","Jericho",31.87,35.44,.25,"is an ancient city near the Jordan River, north of the Dead Sea"],
["the Jordan River","River Jordan|Jordan River|Jordan",32.2,35.55,.9,"flows south from the Sea of Galilee to the Dead Sea"],
["the Dead Sea","Dead Sea|Salt Sea",31.5,35.5,.6,"is a very salty lake, the lowest place on dry land, between Israel and Jordan"],
["Sodom and Gomorrah","Sodom|Gomorrah",31.1,35.45,.5,"were cities near the south end of the Dead Sea; their exact place is not certain"],
["Hebron","Hebron",31.53,35.10,.2,"is an old town in the hills south of Jerusalem, where Abraham and Sarah are buried"],
["Beersheba","Beersheba|Bersabee",31.25,34.79,.3,"is a town at the edge of the southern desert, called the Negev"],
["Bethel","Bethel",31.94,35.23,.2,"was a place in the hills north of Jerusalem, where Jacob dreamed of a ladder to heaven"],
["Shechem","Shechem|Sichem",32.21,35.28,.2,"was an old city between two mountains in Samaria; the city of Nablus is beside it today"],
["Dothan","Dothan",32.41,35.25,.2,"was a town in Samaria, where Joseph's brothers sold him"],
["Shiloh","Shiloh",32.06,35.29,.2,"was a town in the hill country north of Jerusalem, where the Ark of the Covenant rested for many years"],
["Moab","Moab",31.5,35.8,.8,"was the land east of the Dead Sea, in what is now Jordan"],
["Mount Nebo","Mount Nebo|Nebo",31.77,35.725,.2,"is a mountain east of the Dead Sea, from which Moses saw the Promised Land"],
["Joppa","Joppa|Jaffa",32.05,34.75,.2,"is an ancient seaport on the Mediterranean coast of Israel"],
["Caesarea","Caesarea",32.5,34.89,.2,"was a Roman seaport on the Mediterranean coast of the Holy Land"],
["Gaza","Gaza",31.5,34.47,.3,"is a city on the Mediterranean coast at the southwest corner of the Holy Land"],
["Mount Sinai","Mount Sinai|Sinai",28.54,33.975,.6,"is a mountain in the Sinai Peninsula, in Egypt, where God gave Moses the Ten Commandments"],
["the Red Sea","Red Sea",20.0,38.0,9,"is a long, narrow sea between Africa and Arabia; the Israelites crossed it when they left Egypt"],
["Mount Ararat","Mount Ararat|Ararat",39.70,44.30,.8,"is a snow-capped mountain in eastern Turkey; the Bible says Noah's Ark came to rest on the mountains of Ararat"],
["Egypt","Egypt(?:ian|ians)?",26.5,30.0,6,"is a country in northeastern Africa, along the Nile River"],
["the Nile River","Nile",27.0,31.0,6.5,"is the longest river in Africa; it flows north through Egypt to the Mediterranean Sea"],
["Goshen","Goshen",30.6,31.9,.8,"was a fertile land in the Nile delta, in northern Egypt, where the Hebrews settled"],
["Memphis","Memphis",29.85,31.25,.4,"was an ancient capital of Egypt, near today's city of Cairo"],
["Thebes","Thebes",25.70,32.64,.4,"was a great city of ancient Egypt on the Nile, where the city of Luxor stands today"],
["Cairo","Cairo",30.04,31.24,.4,"is the capital of Egypt, on the Nile River"],
["the Pyramids of Giza","Pyramids? of Giza|Giza|Great Pyramid",29.98,31.13,.15,"stand at the edge of the desert, near Cairo in Egypt"],
["Alexandria","Alexandria",31.2,29.92,.4,"is a port city on the Mediterranean coast of Egypt, founded by Alexander the Great"],
["Lebanon","Lebanon",33.9,35.9,1,"is a mountainous country on the eastern shore of the Mediterranean Sea, famous for its cedar trees"],
["Tyre","Tyre",33.27,35.2,.25,"was a famous seaport of the Phoenicians, in what is now Lebanon"],
["Sidon","Sidon",33.56,35.37,.25,"was a seaport of the Phoenicians, in what is now Lebanon"],
["Phoenicia","Phoenicia(?:n|ns)?",33.6,35.5,1.5,"was the narrow coast of what is now Lebanon, home of great sailors"],
["Damascus","Damascus",33.51,36.29,.4,"is the capital of Syria, one of the oldest cities in the world; Saint Paul was converted on the road to it"],
["Syria","Syria",35.0,38.0,4,"is a country north of the Holy Land"],
["Antioch","Antioch",36.2,36.16,.4,"was a great city of ancient Syria, now Antakya in southern Turkey, where the followers of Christ were first called Christians"],
["Tarsus","Tarsus",36.92,34.89,.3,"is a city in southern Turkey, the birthplace of Saint Paul"],
["Ephesus","Ephesus",37.94,27.34,.3,"was a Greek city on the western coast of Turkey"],
["Asia Minor","Asia Minor|Anatolia",39.0,33.0,6,"is the large peninsula that is now most of Turkey"],
["Persia","Persia(?:n|ns)?",32.0,53.0,10,"was the land of the Persians, which is now Iran"],
["Arabia","Arabia",24.0,45.0,10,"is the great desert land east of the Red Sea"],
["the Persian Gulf","Persian Gulf",27.0,51.5,5,"is the arm of the sea east of Arabia, where the Tigris and Euphrates rivers reach the sea"],
["the Mediterranean Sea","Mediterranean(?: Sea)?",35.0,18.0,14,"is the great sea between Europe, Africa and Asia"],
["the Black Sea","Black Sea",43.3,34.5,6,"is a large sea between southeastern Europe and Asia Minor"],
["the Caspian Sea","Caspian Sea",41.8,50.5,5.5,"is the largest lake in the world, between Europe and Asia"],
["the Aegean Sea","Aegean(?: Sea)?",38.5,25.0,3,"is the part of the Mediterranean Sea between Greece and Turkey"],
// ── Greece, Rome and Europe ──
["Rome","Rome",41.90,12.50,.35,"is the capital of Italy, on the Tiber River; it was the center of the Roman Empire and is the home of the Pope"],
["Vatican City","Vatican(?: City)?",41.903,12.453,.06,"is the small independent state inside Rome where the Pope lives"],
["the Roman Empire","Roman Empire",38.0,18.0,20,"stretched around the whole Mediterranean Sea"],
["Italy","Italy",42.5,12.5,5.5,"is the boot-shaped country in southern Europe"],
["the Tiber River","Tiber",42.0,12.4,1.5,"is the river that flows through the city of Rome"],
["Sicily","Sicily",37.6,14.0,2,"is the big island at the toe of Italy"],
["Greece","Greece",39.0,22.5,4,"is a country in southeastern Europe, with many islands"],
["Athens","Athens",37.98,23.73,.3,"is the capital of Greece; in ancient times it was a city of great thinkers"],
["Sparta","Sparta",37.07,22.43,.3,"was a Greek city of warriors, in the south of Greece"],
["Troy","Troy",39.957,26.239,.3,"was a city in what is now northwestern Turkey, near the Dardanelles"],
["Corinth","Corinth",37.91,22.88,.3,"was a rich Greek city by the sea, in the south of Greece"],
["Thessalonica","Thessalonica|Thessaloniki",40.64,22.94,.3,"is a seaport in northern Greece"],
["Philippi","Philippi",41.01,24.29,.3,"was a city in northern Greece, where Saint Paul first preached in Europe"],
["Macedonia","Macedonia|Macedon",40.8,22.0,2,"was a kingdom in the north of Greece, home of Alexander the Great"],
["Crete","Crete",35.2,24.9,1.2,"is the largest Greek island, in the south of the Aegean Sea"],
["Cyprus","Cyprus",35.0,33.1,1,"is an island in the eastern Mediterranean Sea"],
["Malta","Malta",35.9,14.4,.4,"is a small island in the middle of the Mediterranean Sea, where Saint Paul was shipwrecked"],
["Carthage","Carthage",36.85,10.32,.4,"was a great city of the Phoenicians in North Africa, near Tunis in what is now Tunisia"],
["Constantinople","Constantinople|Byzantium",41.01,28.98,.4,"was the great city on the Bosphorus, now called Istanbul, in Turkey"],
["the Hellespont","Hellespont|Dardanelles",40.2,26.4,.6,"is the narrow strait between Europe and Asia Minor"],
["Mount Olympus","Olympus",40.09,22.36,.4,"is the highest mountain in Greece; the ancient Greeks imagined their gods living there"],
["Marathon","Marathon",38.15,23.96,.25,"was a plain northeast of Athens, where the Greeks beat the Persians"],
["Thermopylae","Thermopylae",38.8,22.54,.25,"was a narrow mountain pass in central Greece"],
["Mount Vesuvius","Vesuvius",40.82,14.43,.4,"is a volcano beside the Bay of Naples, in Italy; it buried the Roman city of Pompeii long ago"],
["Pompeii","Pompeii",40.75,14.49,.2,"was a Roman city in southern Italy, buried when Mount Vesuvius erupted"],
["Mount Etna","Etna",37.75,14.99,.5,"is a volcano on the island of Sicily, the tallest in Europe"],
["Tours","Battle of Tours|Tours, France",47.39,0.69,.4,"is a city on the Loire River in central France"],
["Gaul","Gaul",46.5,2.5,6,"was the Roman name for the land that is now France and Belgium"],
["France","France",46.6,2.4,6,"is a country in western Europe"],
["Normandy","Normandy",49.0,0.0,1.5,"is a region in the north of France, beside the English Channel"],
["Brittany","Brittany",48.2,-3.0,1.5,"is a region in the northwest of France, jutting into the Atlantic Ocean"],
["Saint-Malo","Saint-Malo|St\\. Malo",48.65,-2.03,.2,"is a walled seaport in Brittany, in northwestern France"],
["La Rochelle","La Rochelle",46.16,-1.15,.3,"is a seaport on the Atlantic coast of France"],
["Spain","Spain",40.0,-3.7,5,"is a country in southwestern Europe"],
["Portugal","Portugal",39.6,-8.0,3,"is a country on the western edge of Europe"],
["Germany","Germany",51.0,10.0,5,"is a country in central Europe"],
["Ireland","Ireland",53.3,-8.0,3,"is the island west of Great Britain"],
["Britain","Britain",54.0,-2.5,5,"is the large island that holds England, Scotland and Wales"],
["England","England",52.7,-1.5,3,"is the largest country of the island of Great Britain"],
["London","London",51.51,-0.13,.4,"is the capital of England, on the Thames River"],
["Paris","Paris",48.86,2.35,.3,"is the capital of France, on the Seine River"],
["Madrid","Madrid",40.42,-3.70,.3,"is the capital of Spain"],
["Moscow","Moscow",55.75,37.62,.4,"is the capital of Russia"],
["Venice","Venice",45.44,12.32,.3,"is an Italian city built on islands in a lagoon"],
["Florence","Florence",43.77,11.26,.3,"is a city in central Italy"],
["Baghdad","Baghdad",33.31,44.37,.4,"is the capital of Iraq, on the Tigris River"],
["Mecca","Mecca",21.42,39.83,.3,"is a city in western Arabia"],
["the Rhine River","Rhine",50.5,7.8,4,"flows north from the Alps through Germany to the North Sea"],
["the Danube River","Danube",46.0,22.0,6,"is the long river that flows east across central Europe to the Black Sea"],
["the Alps","Alps",46.5,9.0,3.5,"are the great mountains of central Europe"],
["the Pyrenees","Pyrenees",42.7,0.5,2,"are the mountains between France and Spain"],
["Europe","Europe",50.0,15.0,22,"is the continent in the northwest of the Old World, between the Atlantic Ocean and Asia"],
// ── Continents, oceans and big countries ──
["Asia","Asia",34.0,90.0,45,"is the largest continent, east of Europe"],
["Africa","Africa",2.0,20.0,38,"is the continent south of Europe, with the Mediterranean Sea on its north coast"],
["North America","North America",48.0,-100.0,40,"is the continent where Canada, the United States and Mexico are found"],
["South America","South America",-15.0,-60.0,35,"is the continent south of the Caribbean Sea"],
["Australia","Australia",-25.0,134.0,20,"is a large island continent in the southern half of the world"],
["the Atlantic Ocean","Atlantic(?: Ocean)?",30.0,-40.0,35,"is the ocean between Europe and Africa on one side and the Americas on the other"],
["the Pacific Ocean","Pacific(?: Ocean)?",5.0,-150.0,40,"is the largest ocean, between Asia and the Americas"],
["the Indian Ocean","Indian Ocean",-15.0,75.0,35,"is the ocean south of India, between Africa and Australia"],
["the Sahara","Sahara",23.0,10.0,14,"is the biggest hot desert in the world, across northern Africa"],
["India","India",22.0,79.0,12,"is a large country in southern Asia"],
["China","China",35.0,103.0,18,"is a large country in eastern Asia"],
["Japan","Japan",36.0,138.0,8,"is a country of islands off the east coast of Asia"],
["Mexico","Mexico",23.6,-102.5,12,"is the country just south of the United States"],
["Peru","Peru",-10.0,-75.0,10,"is a country on the west coast of South America"],
["the Himalayas","Himalayas?",28.0,84.0,7,"are the highest mountains in the world, in southern Asia"],
["Mount Everest","Mount Everest|Everest",27.99,86.93,.6,"is the highest mountain in the world, in the Himalayas"],
["the Indus River","Indus",27.0,68.5,7,"is a great river that flows from the Himalayas through Pakistan to the sea"],
["the Ganges River","Ganges",25.5,84.0,6,"is the holy river of India"],
// ── Canada and the early explorers ──
["Canada","Canada",56.0,-96.0,30,"is the second-largest country in the world, in northern North America"],
["New France","New France",47.0,-72.0,8,"was the French colony along the St. Lawrence River, in what is now Quebec"],
["Quebec City","Qu[eé]bec",46.81,-71.21,.25,"is the oldest city in Canada, on a high cliff above the St. Lawrence River"],
["Montreal","Montr[eé]al|Montreal",45.50,-73.57,.3,"is a big city on an island in the St. Lawrence River, in the province of Quebec"],
["Mount Royal","Mount Royal|Mont Royal",45.505,-73.587,.1,"is the hill in the middle of the city of Montreal"],
["Ottawa","Ottawa",45.42,-75.70,.3,"is the capital of Canada, on the Ottawa River"],
["Toronto","Toronto",43.65,-79.38,.3,"is a big city on the north shore of Lake Ontario"],
["Kingston","Kingston",44.23,-76.49,.25,"is a city where Lake Ontario flows into the St. Lawrence River"],
["Fort Frontenac","Fort Frontenac",44.23,-76.49,.2,"was a French fort where the city of Kingston stands today"],
["Halifax","Halifax",44.65,-63.57,.3,"is the capital of Nova Scotia, on the Atlantic coast"],
["Port Royal","Port Royal|Annapolis Royal",44.74,-65.52,.3,"was the first French settlement in Acadia, on the Annapolis Basin in Nova Scotia"],
["Louisbourg","Louisbourg|Louisburg",45.92,-59.99,.3,"was a great French fortress on Cape Breton Island, in Nova Scotia"],
["Newfoundland","Newfoundland",48.5,-56.0,4,"is a large island on Canada's Atlantic coast"],
["St. John's","St\\. John's",47.56,-52.71,.3,"is the capital of Newfoundland, on its eastern shore"],
["Labrador","Labrador",53.5,-62.0,5,"is the mainland part of Newfoundland and Labrador, north of the Gulf of St. Lawrence"],
["the Grand Banks","Grand Banks",45.0,-50.0,6,"are shallow waters in the Atlantic Ocean, southeast of Newfoundland, famous for cod fishing"],
["Bristol","Bristol",51.45,-2.59,.4,"is a seaport in the west of England"],
["Chaleur Bay","Chaleur(?: Bay)?",48.0,-65.5,1,"is a bay of the Gulf of St. Lawrence, between Gaspé and New Brunswick"],
["Île aux Coudres","[IÎ]le aux Coudres",47.40,-70.38,.15,"is a small island in the St. Lawrence River, below Quebec"],
["Cap Rouge","Cap[ -]Rouge",46.75,-71.35,.15,"is the place just west of Quebec where Cartier built a fort"],
["Bonavista","Bonavista",48.7,-53.1,.3,"is a cape on the east coast of Newfoundland, a place where John Cabot may have landed"],
["L'Anse aux Meadows","L'Anse aux Meadows|Vinland",51.6,-55.5,.3,"is a place at the northern tip of Newfoundland where Vikings built houses about a thousand years ago"],
["Greenland","Greenland",72.0,-40.0,15,"is the huge island northeast of Canada"],
["Iceland","Iceland",64.9,-18.5,4,"is an island country in the North Atlantic Ocean"],
["the Strait of Belle Isle","Belle Isle",51.5,-56.8,1.2,"is the narrow water between Newfoundland and Labrador"],
["Gaspé","Gasp[eé]",48.83,-64.49,.6,"is the peninsula on the south shore of the St. Lawrence River, where Jacques Cartier set up a cross"],
["Anticosti Island","Anticosti",49.5,-63.0,1.2,"is a large island in the Gulf of St. Lawrence"],
["the Gulf of St. Lawrence","Gulf of (?:St\\.|Saint) Lawrence",48.2,-62.0,4,"is the big bay of the Atlantic Ocean where the St. Lawrence River ends"],
["the St. Lawrence River","(?:St\\.|Saint) Lawrence(?: River)?",47.0,-70.0,4,"is the great river that flows from the Great Lakes to the Atlantic Ocean"],
["Tadoussac","Tadoussac",48.14,-69.72,.3,"is a village where the Saguenay River meets the St. Lawrence River"],
["the Saguenay River","Saguenay",48.4,-71.0,1.5,"is a deep river that flows into the St. Lawrence River from the north"],
["Stadacona","Stadacona",46.815,-71.205,.2,"was the Indian village where the city of Quebec stands today"],
["Hochelaga","Hochelaga",45.51,-73.59,.3,"was the Indian village on the island where Montreal stands today"],
["Trois-Rivières","Trois-Rivi[eè]res|Three Rivers",46.34,-72.54,.3,"is a town on the north shore of the St. Lawrence River, halfway between Quebec and Montreal"],
["the Plains of Abraham","Plains of Abraham",46.80,-71.22,.1,"are the open fields on the cliff top beside the city of Quebec, where Wolfe and Montcalm fought"],
["the Island of Orleans","(?:Island|Isle) of Orleans",46.9,-70.95,.3,"is a long island in the St. Lawrence River, just below Quebec"],
["the Richelieu River","Richelieu River",45.5,-73.2,.8,"flows north from Lake Champlain into the St. Lawrence River"],
["Lake Champlain","Lake Champlain",44.5,-73.3,.8,"is a long lake between Quebec, Vermont and New York"],
["the Ottawa River","Ottawa River",45.9,-76.5,2,"is the river that makes part of the border between Ontario and Quebec"],
["the Great Lakes","Great Lakes",45.0,-83.0,6,"are five huge freshwater lakes between Canada and the United States"],
["Lake Ontario","Lake Ontario",43.7,-77.9,1.2,"is the smallest and easternmost of the Great Lakes"],
["Lake Erie","Lake Erie",42.2,-81.2,1.2,"is the Great Lake south of Ontario"],
["Lake Huron","Lake Huron",44.8,-82.3,1.7,"is the Great Lake between Ontario and Michigan"],
["Georgian Bay","Georgian Bay",45.3,-80.8,1,"is a large bay on the northeast side of Lake Huron"],
["Lake Superior","Lake Superior",47.7,-87.5,2.5,"is the largest of the Great Lakes, on the northwest side"],
["Niagara Falls","Niagara Falls|Niagara",43.08,-79.07,.2,"is a mighty waterfall between Lake Erie and Lake Ontario, on the border of Canada and the United States"],
["Queenston Heights","Queenston Heights|Queenston",43.16,-79.05,.15,"is a ridge above the Niagara River in Ontario, where a battle was fought in the War of 1812"],
["Detroit","Detroit",42.33,-83.05,.3,"is a city on the Detroit River, across from Windsor, Ontario"],
["Mackinac","Mackinac|Michilimackinac",45.85,-84.62,.4,"is the narrow place where Lake Huron and Lake Michigan meet"],
["Hudson Bay","Hudson(?:'s)? Bay",60.0,-86.0,10,"is a huge inland sea in northern Canada"],
["Hudson Strait","Hudson Strait",62.5,-70.0,4,"is the water between Baffin Island and northern Quebec, leading into Hudson Bay"],
["Baffin Island","Baffin Island",68.0,-70.0,8,"is a huge island in the Arctic, in northern Canada"],
["Acadia","Acadia(?:n|ns)?",45.5,-64.0,3,"was the French land on the Atlantic coast, now Nova Scotia, New Brunswick and Prince Edward Island"],
["Nova Scotia","Nova Scotia",45.2,-62.7,2.5,"is the province on Canada's Atlantic coast, almost an island"],
["Cape Breton","Cape Breton",46.0,-60.8,1,"is the large island at the northeast end of Nova Scotia"],
["New Brunswick","New Brunswick",46.5,-66.2,1.8,"is the province between Quebec and Nova Scotia"],
["Fredericton","Fredericton",45.96,-66.64,.3,"is the capital of New Brunswick, on the Saint John River"],
["Prince Edward Island","Prince Edward Island",46.4,-63.3,1,"is Canada's smallest province, an island in the Gulf of St. Lawrence"],
["Charlottetown","Charlottetown",46.24,-63.13,.2,"is the capital of Prince Edward Island"],
["Lower Canada","Lower Canada",46.5,-73.0,3,"was the French-speaking part of Canada, along the lower St. Lawrence River; today it is the province of Quebec"],
["Upper Canada","Upper Canada",44.0,-79.5,3,"was the part of Canada along the upper St. Lawrence River and the Great Lakes; today it is the province of Ontario"],
["Ontario","Ontario",46.0,-80.0,6,"is the province north of the Great Lakes"],
["Hamilton","Hamilton",43.26,-79.87,.2,"is a city at the western end of Lake Ontario"],
["the Red River","Red River",49.9,-97.1,3,"flows north through Manitoba into Lake Winnipeg"],
["Winnipeg","Winnipeg",49.9,-97.14,.3,"is the capital of Manitoba, where the Red River and the Assiniboine River meet"],
["Lake Winnipeg","Lake Winnipeg",52.1,-97.2,3,"is a very long lake in Manitoba"],
["Manitoba","Manitoba",55.0,-98.0,6,"is the prairie province in the middle of Canada"],
["Saskatchewan","Saskatchewan",54.0,-106.0,6,"is the prairie province west of Manitoba"],
["Regina","Regina",50.45,-104.62,.3,"is the capital of Saskatchewan"],
["Saskatoon","Saskatoon",52.13,-106.67,.3,"is a city on the South Saskatchewan River"],
["Alberta","Alberta",55.0,-115.0,6,"is the province between Saskatchewan and the Rocky Mountains"],
["Edmonton","Edmonton",53.55,-113.49,.3,"is the capital of Alberta, on the North Saskatchewan River"],
["Calgary","Calgary",51.05,-114.07,.3,"is a city in Alberta, near the Rocky Mountains"],
["the Rocky Mountains","Rocky Mountains|Rockies",51.0,-116.0,7,"are the great mountains between Alberta and British Columbia"],
["British Columbia","British Columbia",54.0,-125.0,8,"is Canada's province on the Pacific coast"],
["Vancouver","Vancouver",49.28,-123.12,.4,"is a big seaport on the Pacific coast of British Columbia"],
["the Yukon","Yukon",63.0,-135.0,8,"is the territory in the far northwest of Canada"],
["Fort William","Fort William",48.4,-89.2,.4,"was a fur-trading post on Lake Superior, where the city of Thunder Bay stands today"],
["Louisiana","Louisiana",31.0,-92.0,4,"is the southern state at the mouth of the Mississippi River"],
["the Mississippi River","Mississippi",38.0,-90.0,10,"is the great river that flows south through the United States to the Gulf of Mexico"],
["New England","New England",43.0,-71.5,3,"is the group of states in the northeast corner of the United States"],
["Boston","Boston",42.36,-71.06,.3,"is a seaport in Massachusetts, in New England"],
["New York","New York",42.9,-75.5,3,"is the state just south of Ontario and Quebec"],
["Albany","Albany",42.65,-73.75,.3,"is a city on the Hudson River, in New York"],
["Schenectady","Schenectady",42.81,-73.94,.2,"is a town on the Mohawk River, in New York"]
].map(function(a){
  return { n:a[0], re:new RegExp("\\b(?:" + a[1] + ")\\b"), lat:a[2], lon:a[3], span:a[4], where:a[5] };
});

var mapState = { places:[], cur:0, gen:0 };

// Which subjects show maps: Christendom, World History, Bible History, Canadian History/Geography.
function mapSubjectOk(s){
  return !!(s && s.id && /-(history|bible|writing-history)$|canad.*(hist|geo)|(hist|geo).*canad/i.test(s.id));
}

function mapCleanText(text){
  return String(text || '').replace(/\[[A-Z_]+:[^\]]*\]/g, ' ');
}

// Places named in a text, in the order they first appear (longer names win over names inside them).
function mapFind(text, max){
  text = String(text || '');
  var hits = [];
  MAP_PLACES.forEach(function(p){
    var r = p.re.exec(text);
    if(r) hits.push({ i:r.index, e:r.index + r[0].length, p:p });
  });
  hits = hits.filter(function(h){
    return !hits.some(function(o){ return o !== h && o.i <= h.i && o.e >= h.e && (o.e - o.i) > (h.e - h.i); });
  });
  hits.sort(function(a, b){ return a.i - b.i; });
  return hits.slice(0, max || 6).map(function(h){ return h.p; });
}

function mapTagNames(text){
  var m = /\[SHOW_MAP:\s*([^\]]+)\]/i.exec(String(text || ''));
  if(!m) return [];
  return m[1].split(/[;|]/).map(function(s){ return s.replace(/^\s+|\s+$/g, ''); }).filter(Boolean).slice(0, 4);
}

// Said aloud by the tutor in banked lessons: where each place is.
function mapSpokenText(text, limit){
  var ps = mapFind(text, limit || 3);
  if(!ps.length) return '';
  return 'Where in the world? ' + ps.map(function(p){ return p.n.charAt(0).toUpperCase() + p.n.slice(1) + ' ' + p.where + '.'; }).join(' ');
}

// Added to the AI tutor's rules for map subjects.
function mapPromptRule(subject){
  if(!mapSubjectOk(subject)) return '';
  return '\n5c. COUNTRY CARD (this subject only): the app itself shows the flag, money, language, government and today\'s leader of each country. Never state who rules a country today or what its government is now; your knowledge may be out of date. Say: look at the country card.' +
    '\n5d. THEN AND NOW (this subject only): the country card shows TODAY. Say so, and when the lesson is about a past time, explain in one to three short sentences what that place was called then, what money it used and how it was governed, if that differs from today. State only what you are sure of.' +
    '\n5b. MAPS (this subject only; this overrides rule 5 for [SHOW_MAP:] and nothing else): the app shows a real map under the lesson for the places you name. Whenever your message mentions a place (a country, city, capital, river, sea, lake, mountain, volcano or region), explain in one short, plain sentence where it is today (the country or region, and a nearby sea, river or well-known city). For a place that no longer exists under that name, also say what it is called today. This is a geography fact, not a quotation from the book. Then end the message with [SHOW_MAP: Place; Place] naming up to 3 places, spelled as they are in the book. You may say "look at the map below".\n';
}

function mk(tag, text, css){
  var e = document.createElement(tag);
  if(text) e.textContent = text;
  if(css) e.style.cssText = css;
  return e;
}

function mapZoom(span){
  return Math.max(2, Math.min(14, Math.round(Math.log(180 / span) / Math.log(2))));
}
function mapClamp(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); }

function mapSrc(p){
  var dy = p.span * 0.9, dx = p.span * 1.4;
  var s = mapClamp(p.lat - dy, -85, 85), n = mapClamp(p.lat + dy, -85, 85);
  var w = mapClamp(p.lon - dx, -180, 180), e = mapClamp(p.lon + dx, -180, 180);
  return 'https://www.openstreetmap.org/export/embed.html?bbox=' + [w, s, e, n].join(',') +
         '&layer=mapnik&marker=' + p.lat + ',' + p.lon;
}
function mapBigLink(p){
  return 'https://www.openstreetmap.org/?mlat=' + p.lat + '&mlon=' + p.lon + '#map=' + mapZoom(p.span) + '/' + p.lat + '/' + p.lon;
}

function mapRender(){
  var panel = document.getElementById('lesson-maps');
  if(!panel) return;
  while(panel.firstChild) panel.removeChild(panel.firstChild);
  var ps = mapState.places;
  if(!ps.length){ panel.style.display = 'none'; return; }
  var p = ps[mapState.cur] || ps[0];
  panel.style.display = 'block';
  panel.appendChild(mk('div', '🗺️ Where in the world?', "font-family:'Lato',sans-serif;font-size:13px;font-weight:700;letter-spacing:.04em;margin-bottom:6px;color:#5a3d1e;"));

  if(ps.length > 1){
    var row = mk('div', '', 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;');
    ps.forEach(function(q, idx){
      var b = mk('button', q.n.replace(/^the /i, ''), "font-family:'Lato',sans-serif;font-size:13px;padding:6px 10px;border-radius:14px;cursor:pointer;border:1px solid " + (idx === mapState.cur ? '#6B3A2A' : '#b59f78') + ';background:' + (idx === mapState.cur ? '#6B3A2A' : '#f6ecd6') + ';color:' + (idx === mapState.cur ? '#ffffff' : '#3b2a14') + ';');
      b.type = 'button';
      b.onclick = function(){ mapState.cur = idx; mapRender(); };
      row.appendChild(b);
    });
    panel.appendChild(row);
  }

  // Dec 11 2026: the app draws its own map, with English names (OpenStreetMap labels in local scripts)
  var span = Math.max(p.span, 2.5) * (mapState.zoom || 1.6);
  panel.appendChild(window.geoDraw ? geoDraw({ lat:p.lat, lon:p.lon, span:span, dot:p.n.replace(/^the /i, '') })
                                   : mk('div', 'The map could not be loaded.'));

  var cap = mk('div', '', "font-family:'Lato',sans-serif;font-size:14px;line-height:1.45;margin-top:8px;color:#2b2118;");
  var nm = p.n.charAt(0).toUpperCase() + p.n.slice(1);
  cap.appendChild(mk('strong', nm + ' '));
  cap.appendChild(document.createTextNode(p.where + '.'));
  panel.appendChild(cap);

  var zoom = mk('div', '', 'margin-top:6px;');
  [['➕ Closer', 0.6], ['➖ Farther', 1.7]].forEach(function(z){
    var b = mk('button', z[0], "font-family:'Lato',sans-serif;font-size:13px;padding:6px 10px;border-radius:14px;cursor:pointer;border:1px solid #b59f78;background:#f6ecd6;color:#2b2118;margin-right:6px;");
    b.type = 'button';
    b.onclick = function(){ mapState.zoom = mapClamp((mapState.zoom || 1.6) * z[1], 0.5, 14); mapRender(); };
    zoom.appendChild(b);
  });
  panel.appendChild(zoom);
}

// A place the tutor named that is not in the list: ask OpenStreetMap's name search (best effort).
function mapGeocode(name, gen){
  try{
    var x = new XMLHttpRequest();
    x.open('GET', 'https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(name));
    x.timeout = 7000;
    x.onload = function(){
      try{
        if(gen !== mapState.gen) return;
        var j = JSON.parse(x.responseText);
        if(!j || !j[0]) return;
        var bb = j[0].boundingbox || [], s = parseFloat(bb[0]), n = parseFloat(bb[1]);
        var span = (isFinite(s) && isFinite(n)) ? mapClamp((n - s) / 2 + 0.2, 0.3, 20) : 1;
        mapState.places.push({ n:name, lat:parseFloat(j[0].lat), lon:parseFloat(j[0].lon), span:span, where:'is shown on the map below' });
        mapRender();
      }catch(e){}
    };
    x.send();
  }catch(e){}
}

function mapsReset(){
  mapState.gen++;
  mapState.places = [];
  mapState.cur = 0;
  mapState.zoom = 0;
  if(window.countryReset) countryReset();
  var panel = document.getElementById('lesson-maps');
  if(panel){ panel.style.display = 'none'; while(panel.firstChild) panel.removeChild(panel.firstChild); }
}

// Called for every lesson text and every tutor message. With no place in the text, the last map stays
// (the lesson is still about the same place); opening another subject clears it.
function showLessonMaps(text, subject){
  try{
    if(!mapSubjectOk(subject)){ mapsReset(); return; }
    text = String(text || '');
    var found = [], seen = {};
    function add(p){ if(p && !seen[p.n] && found.length < 6){ seen[p.n] = 1; found.push(p); } }
    var unknown = [];
    mapTagNames(text).forEach(function(nm){
      var f = mapFind(nm, 1)[0];
      if(f) add(f); else unknown.push(nm);
    });
    mapFind(mapCleanText(text), 6).forEach(add);
    if(!found.length && !unknown.length) return;
    mapState.gen++;
    mapState.places = found;
    mapState.cur = 0;
    mapState.zoom = 0;
    mapRender();
    if(window.countryShow) countryShow(found, subject); // flag, money, government... (countries.js)
    if(!found.length || unknown.length){
      var g = mapState.gen;
      unknown.forEach(function(nm){ mapGeocode(nm, g); });
    }
  }catch(e){}
}

window.MAP_PLACES = MAP_PLACES;
window.mapSubjectOk = mapSubjectOk;
window.mapFind = mapFind;
window.mapSpokenText = mapSpokenText;
window.mapPromptRule = mapPromptRule;
window.showLessonMaps = showLessonMaps;
window.mapsReset = mapsReset;
})();
