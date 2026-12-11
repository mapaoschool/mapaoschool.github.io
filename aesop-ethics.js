// AESOP MORALS AND ETHICS (Dec 3 2026): every Aesop lesson, all students.
// Shows the original moral, the pre-Christian reading, the Christian moral and an ethics analysis,
// then asks one question on each of the last three. Must load AFTER the bank-*-aesop.js files.
// Original morals: G. F. Townsend translation where it prints one. DRAFT until Maria reviews.
// In every question the FIRST option is the correct one. Questions are added at the END so saved places stay valid.
(function(){
const DATA = {
 "1": {
  "orig": "“The tyrant will always find a pretext for his tyranny.”",
  "hi": {
   "pre": "Many Greeks read this as a sober warning: the strong take what they can, and good arguments do not stop them. Thucydides shows Athenians saying that the strong do what they can. Others, such as Plato in the Republic, denied that might makes right.",
   "chr": "Authority and strength are given to serve. The innocent keeps his dignity, and God judges the oppressor.",
   "eth": "The wolf’s end (to eat) and his means (false charges and killing) are unjust. An excuse does not make an unjust act good.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "The tyrant will always find a pretext.",
     "The weak will always win by arguing.",
     "Mercy is never wasted."
    ],
    [
     "What does the Christian moral add?",
     "Strength must serve justice, and God judges the oppressor.",
     "The strong are right because they are strong.",
     "The lamb was wrong to answer."
    ],
    [
     "Ethically, why do the wolf’s reasons not excuse him?",
     "A false pretext cannot make an unjust act just.",
     "He gave two reasons instead of one.",
     "Hunger makes every act lawful."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people told it as a warning: a cruel strong one will always find an excuse.",
   "chr": "Christians say the strong must protect the weak. God sees what is unfair.",
   "eth": "It is wrong to hurt someone who did no harm. An excuse does not make it right.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "A cruel strong one will always find an excuse.",
     "The weak one always wins.",
     "Wolves are kind."
    ],
    [
     "What is the Christian lesson?",
     "The strong must protect the weak.",
     "The strong may take what they want.",
     "Never answer anyone."
    ],
    [
     "Did the wolf’s excuse make his act right?",
     "No. It was still unfair.",
     "Yes. He had a reason.",
     "Yes. He was hungry."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: a bully finds an excuse.",
   "chr": "Jesus says: be kind. Help the little one.",
   "eth": "Hurting is wrong.",
   "q": [
    [
     "Long ago, what did people learn?",
     "A bully finds an excuse.",
     "Lambs are bad.",
     "Water is cold."
    ],
    [
     "What does Jesus want?",
     "Help the little one.",
     "Hurt the little one.",
     "Run and hide always."
    ],
    [
     "Was the wolf good or bad?",
     "Bad. He hurt the lamb.",
     "Good. He was hungry.",
     "Good. He was big."
    ]
   ]
  }
 },
 "2": {
  "orig": "“It is wise to turn circumstances to good account.” (Be clever and adapt to the danger.)",
  "hi": {
   "pre": "Cunning (metis) was often admired, as in Odysseus and Hermes, so the bat’s quick change could be praised as wisdom. There were limits: in the Iliad (Book IX) Achilles hates the man who hides one thing and says another.",
   "chr": "Be prudent, but never lie: a lie is not lawful even to save one’s life (St. Augustine, On Lying; ST II-II q.110 a.3). One may keep the truth back (Eph. 4:25; Matt. 10:16).",
   "eth": "Survival is a good end, but a good end does not justify a bad means. Out of danger, the same habit of changing sides becomes opportunism and destroys trust.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "It is wise to turn circumstances to good account.",
     "A lie is never lawful, even to save one’s life.",
     "Union gives strength."
    ],
    [
     "What is the Christian moral?",
     "Be prudent, but do not lie, even to escape danger.",
     "Any word that saves you is good.",
     "Change sides whenever it helps."
    ],
    [
     "Which is the best ethical judgment of the bat?",
     "A good end (to live) does not justify a bad means (lying).",
     "Danger makes a lie into the truth.",
     "Opportunism is the same as prudence."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people often praised the bat: he was clever and saved himself.",
   "chr": "Christians say: be wise, but do not lie. You may keep quiet, but do not say what is false.",
   "eth": "Saving your life is good. Lying to do it is not. A friend who changes sides cannot be trusted.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Be clever and use the situation to save yourself.",
     "Never lie, even in danger.",
     "Be kind to the small."
    ],
    [
     "What is the Christian lesson?",
     "Be wise, but tell no lies.",
     "Lie whenever you are afraid.",
     "Pretend to be what others like."
    ],
    [
     "What is wrong with changing sides to please others?",
     "No one can trust you.",
     "It takes too long.",
     "Nothing is wrong."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: the bat was smart!",
   "chr": "Jesus wants us to tell the truth.",
   "eth": "Lying is wrong, even when we are scared.",
   "q": [
    [
     "Long ago, what did people think of the bat?",
     "He was smart.",
     "He was a king.",
     "He was a fish."
    ],
    [
     "What does Jesus want?",
     "Tell the truth.",
     "Tell a fib.",
     "Pretend always."
    ],
    [
     "Is it good to lie when you are scared?",
     "No. Tell the truth.",
     "Yes, always.",
     "Yes, if no one knows."
    ]
   ]
  }
 },
 "3": {
  "orig": "The old translation prints no moral: the ass copied the grasshoppers and starved. The point is that wanting what is against your nature brings harm.",
  "hi": {
   "pre": "Greek wisdom said “know yourself” and “nothing in excess”: each being has its own nature, and overstepping it brings ruin.",
   "chr": "Our nature and gifts come from God. We rejoice in another’s gift instead of envying it (1 Cor. 12; ST II-II q.36).",
   "eth": "Admiring a gift is good; imitating without prudence is foolish; envy, sorrow at another’s good, is a sin.",
   "q": [
    [
     "What is the pre-Christian lesson of this fable?",
     "Going against your own nature brings ruin.",
     "Forgive those who harm you.",
     "Little friends may be great friends."
    ],
    [
     "What does Christianity add?",
     "Gifts come from God, so rejoice in others’ gifts without envy.",
     "Nature is a matter of choice.",
     "Envy is a virtue if it makes us try."
    ],
    [
     "Ethically, which is sinful?",
     "Sorrow at another’s good (envy).",
     "Admiring a beautiful song.",
     "Learning a skill suited to you."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: know what you are, and do not try to be something else.",
   "chr": "God gave each one gifts. We are glad for others.",
   "eth": "It is good to admire. It is wrong to envy.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Know what you are.",
     "Eat only dew.",
     "Sing louder than others."
    ],
    [
     "What is the Christian lesson?",
     "Thank God for your gifts and be glad for others.",
     "Be sad when others do well.",
     "God gave gifts to only a few."
    ],
    [
     "What is envy?",
     "Being sad about another’s good.",
     "Being glad for a friend.",
     "Saying thank you."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: be what you are.",
   "chr": "God made you. Thank Him!",
   "eth": "Be happy for your friend.",
   "q": [
    [
     "Long ago, what did people learn?",
     "Be what you are.",
     "Eat only water.",
     "Never sing."
    ],
    [
     "Who gave us our gifts?",
     "God.",
     "The donkey.",
     "Nobody."
    ],
    [
     "Your friend sings well. What is good?",
     "Be happy for your friend.",
     "Be mad.",
     "Take the song away."
    ]
   ]
  }
 },
 "4": {
  "orig": "Little friends may prove great friends. (The old story ends with the mouse showing that even a mouse can help a lion.)",
  "hi": {
   "pre": "The ancient lesson is largely one of usefulness and return: spare the small, for you may need him, and a favor deserves a favor.",
   "chr": "Mercy is love for the one in need, given even when no return is possible (Luke 6:35–36; ST II-II q.30).",
   "eth": "Gratitude is justice toward a benefactor. Mercy done only to gain a reward is less noble than mercy done for love.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Little friends may prove great friends.",
     "Mercy must never expect anything because God is merciful.",
     "The tyrant finds a pretext."
    ],
    [
     "What does the Christian moral add?",
     "Show mercy out of love, even if nothing can be repaid.",
     "Show mercy only to the useful.",
     "Mercy is weakness."
    ],
    [
     "Which motive is ethically best?",
     "Sparing the mouse out of love for one in need.",
     "Sparing him only for a future reward.",
     "Sparing him to look important."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: be good to the small, because one day they may help you.",
   "chr": "Jesus teaches us to be merciful even if no one can pay us back.",
   "eth": "It is good to say thank you and to help. Helping out of love is best.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Small friends may help you one day.",
     "Small ones do not matter.",
     "Never trust a mouse."
    ],
    [
     "What is the Christian lesson?",
     "Be merciful even if no one pays you back.",
     "Help only if you get a prize.",
     "Never forgive."
    ],
    [
     "What is the best reason to help?",
     "Because we love and care.",
     "To get a present.",
     "To show off."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: a little friend can help.",
   "chr": "Jesus says: be kind, even with no prize.",
   "eth": "Say thank you.",
   "q": [
    [
     "Long ago, what did people learn?",
     "A little friend can help.",
     "Mice are bad.",
     "Nets are fun."
    ],
    [
     "What does Jesus want?",
     "Be kind with no prize.",
     "Be kind only for candy.",
     "Do not be kind."
    ],
    [
     "The mouse helped back. Was that good?",
     "Yes. He was thankful.",
     "No.",
     "He should run away."
    ]
   ]
  }
 },
 "5": {
  "orig": "“Like will draw like.” Here: very unlike ways of life do not mix.",
  "hi": {
   "pre": "Greeks often held that friendship joins those who are alike; Aristotle says the best friendship is between good people alike in virtue (Ethics VIII).",
   "chr": "Choose friends who lead you to God (1 Cor. 15:33), yet charity is owed to all, and Our Lord sought sinners to heal them.",
   "eth": "Prudence chooses close companions. It does not despise anyone or judge him by his trade or looks.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Like will draw like.",
     "Love your enemies.",
     "Precious things are for those who prize them."
    ],
    [
     "What is the Christian moral?",
     "Choose companions who make you better, with charity toward all.",
     "Love only those who are just like you.",
     "Companions never affect us."
    ],
    [
     "What is the ethical limit of “like draws like”?",
     "Prudence in friendship must not become contempt for others.",
     "We owe nothing to the unlike.",
     "Any companion is equally good."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: those who are alike go together.",
   "chr": "Choose friends who help you be good, and be charitable to everyone.",
   "eth": "Be careful with close friends, but do not look down on anyone.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Those who are alike go together.",
     "Opposites must live together.",
     "Cloth is better than coal."
    ],
    [
     "What is the Christian lesson?",
     "Choose good friends and be kind to all.",
     "Be kind only to people like you.",
     "Any friend is fine."
    ],
    [
     "Is it right to look down on someone different?",
     "No.",
     "Yes, always.",
     "Only if he is poor."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: friends who are alike stay together.",
   "chr": "Pick friends who help you be good.",
   "eth": "Be kind to everyone.",
   "q": [
    [
     "Long ago, what did people say?",
     "Alike ones stay together.",
     "Soot is white.",
     "Never have friends."
    ],
    [
     "Which friend is best?",
     "One who helps you be good.",
     "One who helps you be naughty.",
     "One who is mean."
    ],
    [
     "Should we be kind to everyone?",
     "Yes.",
     "No.",
     "Only to ourselves."
    ]
   ]
  }
 },
 "6": {
  "orig": "Union gives strength: united you are strong, divided you are easily broken. (The father says it inside the story.)",
  "hi": {
   "pre": "The ancient reason is chiefly strength and survival: a divided house falls to its enemies.",
   "chr": "Unity is the fruit of charity, not only a defense; “how good… for brethren to dwell together in unity” (Ps. 132; John 17:21).",
   "eth": "Unity is good when joined in what is good. A band united to do evil is strong but not virtuous.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Union gives strength against enemies.",
     "Unity comes from charity in Christ.",
     "Look before you act."
    ],
    [
     "What does the Christian moral add?",
     "Brothers are united by charity, not only for advantage.",
     "Unity matters only in war.",
     "Quarrels make families holy."
    ],
    [
     "Ethically, is every union good?",
     "No. It must be united in what is good.",
     "Yes, even to do evil.",
     "Yes, whenever it is strong."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: stay together so enemies cannot beat you.",
   "chr": "Brothers and sisters stay together because they love one another.",
   "eth": "Being united is good when we unite to do good.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Together we are strong.",
     "Alone we are strong.",
     "Sticks are toys."
    ],
    [
     "What is the Christian lesson?",
     "Live united because of love.",
     "Stay together only to win.",
     "Quarrel often."
    ],
    [
     "Is it good to team up to be mean?",
     "No.",
     "Yes, teams are always good.",
     "Yes, if we win."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: together we are strong.",
   "chr": "Jesus wants us to love our family.",
   "eth": "Team up to do good.",
   "q": [
    [
     "Long ago, what did people say?",
     "Together we are strong.",
     "Sticks can sing.",
     "Fight a lot."
    ],
    [
     "What does Jesus want?",
     "Love your family.",
     "Fight your family.",
     "Hide from family."
    ],
    [
     "What should a team do?",
     "Good things.",
     "Mean things.",
     "Nothing nice."
    ]
   ]
  }
 },
 "7": {
  "orig": "The old translation prints no moral: the boy nearly grabbed a scorpion, thinking it a locust. Some old versions draw this lesson: do not treat the good and the bad alike.",
  "hi": {
   "pre": "The ancient lesson is practical caution: tell harmful from harmless, or lose what you have already gained.",
   "chr": "Prudence is a virtue that orders our acts to God (Matt. 10:16; ST II-II q.47); sin often looks like something good.",
   "eth": "Haste is a fault of imprudence. We must judge acts and dangers, while leaving the judgment of hearts to God.",
   "q": [
    [
     "What is the pre-Christian lesson of this fable?",
     "Tell the harmful from the harmless, or lose everything.",
     "Forgive the scorpion seventy times seven.",
     "Union gives strength."
    ],
    [
     "What does Christianity add?",
     "Prudence guards the soul, for sin can look like something good.",
     "Caution is only for hunters.",
     "Appearances never deceive."
    ],
    [
     "Which vice does the boy’s act show?",
     "Rashness, a fault against prudence.",
     "Courage.",
     "Justice."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: look well, and do not treat harmful things like harmless ones.",
   "chr": "Be prudent. Something bad can look good.",
   "eth": "Acting too fast can hurt us and others.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Tell harmful things from harmless ones.",
     "Grab everything fast.",
     "Scorpions are food."
    ],
    [
     "What is the Christian lesson?",
     "Be prudent, because bad things can look good.",
     "Everything that looks good is good.",
     "Never think first."
    ],
    [
     "What should we do before acting?",
     "Stop and think.",
     "Rush.",
     "Close our eyes."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: look before you touch.",
   "chr": "God helps us choose good and stay away from bad.",
   "eth": "Stop and think.",
   "q": [
    [
     "Long ago, what did people say?",
     "Look before you touch.",
     "Touch everything.",
     "Eat scorpions."
    ],
    [
     "Who helps us choose good?",
     "God.",
     "The scorpion.",
     "The locust."
    ],
    [
     "What do we do first?",
     "Stop and think.",
     "Grab fast.",
     "Shout."
    ]
   ]
  }
 },
 "8": {
  "orig": "Precious things are for those who can prize them. (The old text ends with the cock choosing one barleycorn over all the jewels.)",
  "hi": {
   "pre": "A thing is worth much only to one who knows its worth; the fool passes by the treasure. Greek philosophers also ranked wisdom above riches.",
   "chr": "The highest treasure is God: the pearl of great price (Matt. 13:45–46). Bread is a real good, but not the last end.",
   "eth": "Right order: use lower goods for higher ones. Needs matter, but pleasure and gain must not rule judgment.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Precious things are for those who can prize them.",
     "Sell all and follow Christ.",
     "Mercy is never wasted."
    ],
    [
     "What is the Christian moral?",
     "Know what is truly precious: God above every other good.",
     "Food is the highest good.",
     "Jewels save the soul."
    ],
    [
     "What is ethical order among goods?",
     "Lower goods serve higher goods.",
     "Whatever I want now is highest.",
     "All goods are equal."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: a treasure is only for someone who knows its worth.",
   "chr": "Our greatest treasure is God.",
   "eth": "Food is good, but it is not the most important thing.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Treasure is for those who value it.",
     "Jewels are food.",
     "Roosters are rich."
    ],
    [
     "What is the Christian lesson?",
     "God is the greatest treasure.",
     "Money is the greatest treasure.",
     "Barley is the greatest treasure."
    ],
    [
     "What should come first?",
     "What is truly most important.",
     "What is shiny.",
     "What I want right now."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: know what is worth a lot.",
   "chr": "God is our best treasure.",
   "eth": "Love God first.",
   "q": [
    [
     "Long ago, what did people say?",
     "Know what is worth a lot.",
     "Eat jewels.",
     "Throw food away."
    ],
    [
     "Who is our best treasure?",
     "God.",
     "A jewel.",
     "A rooster."
    ],
    [
     "What comes first?",
     "Loving God.",
     "Toys.",
     "Candy."
    ]
   ]
  }
 },
 "9": {
  "orig": "The old translation prints no moral: the hare longs for the day the weak are safe, and then runs for his life. The point: a proclaimed peace does not by itself change natures.",
  "hi": {
   "pre": "The ancient reading is wary: laws and promises do not tame the strong, so the weak should stay on guard.",
   "chr": "True peace is the work of justice (Isa. 32:17) and of hearts changed by grace; Christ’s peace is not only a decree. St. Augustine calls peace the tranquility of order (City of God XIX.13).",
   "eth": "Good laws are needed, but each one must have virtue. Prudent caution is lawful; despair of anyone’s conversion is not.",
   "q": [
    [
     "What is the pre-Christian lesson of this fable?",
     "A proclaimed peace does not change the nature of the strong.",
     "Grace can change hearts.",
     "Union gives strength."
    ],
    [
     "What does Christianity add?",
     "Real peace needs justice and hearts changed by grace.",
     "Peace comes from decrees alone.",
     "Peace is impossible and not worth seeking."
    ],
    [
     "Which is ethically right?",
     "Be prudent, work for justice, and do not despair of conversion.",
     "Trust every promise blindly.",
     "Believe no one can ever change."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: a promise does not change a hungry animal, so be careful.",
   "chr": "God’s grace can change hearts. Real peace needs justice.",
   "eth": "Be careful, be fair, and keep your promises.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Be careful: a promise may not change the strong.",
     "Every promise is kept.",
     "Hares should be kings."
    ],
    [
     "What is the Christian lesson?",
     "God can change hearts, and peace needs fairness.",
     "No one can ever change.",
     "Only force makes peace."
    ],
    [
     "What should we do with a promise we make?",
     "Keep it.",
     "Forget it.",
     "Break it if it is hard."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: be careful.",
   "chr": "God can make hearts good.",
   "eth": "Keep your promises.",
   "q": [
    [
     "Long ago, what did people say?",
     "Be careful.",
     "Wolves are pets.",
     "Never run."
    ],
    [
     "Who can make hearts good?",
     "God.",
     "A hare.",
     "A paper."
    ],
    [
     "What do we do with a promise?",
     "Keep it.",
     "Break it.",
     "Hide it."
    ]
   ]
  }
 },
 "10": {
  "orig": "“In serving the wicked, expect no reward, and be thankful if you escape injury for your pains.”",
  "hi": {
   "pre": "Greek custom commonly held that one helps friends and harms enemies, and that a favor calls for a return; so helping the wicked was thought foolish.",
   "chr": "Do good without looking for payment, even to enemies (Luke 6:35). Prudence remains (Matt. 10:16).",
   "eth": "Helping one in danger is good. Ingratitude and breaking a promised reward are unjust. Helping never means helping someone do evil.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "In serving the wicked, expect no reward.",
     "Love your enemies and expect nothing.",
     "Little friends may prove great friends."
    ],
    [
     "What is the Christian moral?",
     "Do good without seeking payment, with prudence.",
     "Help only friends who can repay.",
     "Harm those who are ungrateful."
    ],
    [
     "What was ethically wrong in the wolf’s act?",
     "He broke his promise and was ungrateful.",
     "He had a bone in his throat.",
     "He asked for help."
    ]
   ]
  },
  "mid": {
   "pre": "Before Christ, people said: do not expect a reward from a wicked one.",
   "chr": "Jesus teaches us to do good without waiting for a reward, and to be careful.",
   "eth": "The wolf broke his promise. That is unfair.",
   "q": [
    [
     "Before Christ, what was the lesson?",
     "Do not expect a reward from the wicked.",
     "Wicked ones always pay well.",
     "Love your enemies."
    ],
    [
     "What is the Christian lesson?",
     "Do good without waiting for a prize, and be careful.",
     "Never help anyone.",
     "Get even with the ungrateful."
    ],
    [
     "What did the wolf do wrong?",
     "He broke his promise and gave no thanks.",
     "He had a sore throat.",
     "He asked for help."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago people said: a mean one gives no prize.",
   "chr": "Jesus says: do good with no prize.",
   "eth": "Keep your promise. Say thank you.",
   "q": [
    [
     "Long ago, what did people say?",
     "A mean one gives no prize.",
     "Wolves share.",
     "Cranes are mean."
    ],
    [
     "What does Jesus want?",
     "Do good with no prize.",
     "Do good only for money.",
     "Do no good."
    ],
    [
     "What should the wolf say?",
     "Thank you.",
     "Go away.",
     "Nothing."
    ]
   ]
  }
 }
};
Object.assign(DATA, {
 "11": {
  "orig": "The old translation prints no moral: the fisherman piped in vain, then used his net. The point: use means that fit the end.",
  "hi": {
   "pre": "Greeks prized skill (techne): every end has its fitting tool. Herodotus tells that Cyrus used this very fable against cities that would not join him when invited and offered to submit only after he had conquered.",
   "chr": "A good intention is not enough: choose good and fitting means, and ask God for wisdom (James 1:5).",
   "eth": "The end was good (food for living) and the first means was useless, not wicked. A later success does not make the first choice wise.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Use means that fit the end.",
     "Music can do anything.",
     "Fortune does everything."
    ],
    [
     "What does the Christian moral add?",
     "Choose good and fitting means, and ask God for wisdom.",
     "Any means is fine if we mean well.",
     "Planning shows a lack of faith."
    ],
    [
     "Ethically, what is the right judgment?",
     "No, a later success does not make a poor choice of means wise.",
     "Because a good result proves every choice was wise.",
     "Because music is sinful."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: use the right tool for the job.",
   "chr": "God gave us reason to choose good ways.",
   "eth": "Catching fish for food is good. Choosing a silly way is not wise.",
   "q": [
    [
     "What did people say long ago?",
     "Use the right tool.",
     "Always play music.",
     "Never fish."
    ],
    [
     "What do Christians learn?",
     "God gave us reason to choose good ways.",
     "God does not care how we work.",
     "We should not think first."
    ],
    [
     "What is good or bad here?",
     "Catching food is good; a silly way is not wise.",
     "Catching food is wrong.",
     "Music is wicked."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: use the right tool.",
   "chr": "God helps us think.",
   "eth": "Good to plan.",
   "q": [
    [
     "What did they say long ago?",
     "Use the right tool",
     "Eat the net",
     "Sleep all day"
    ],
    [
     "What do we learn with Jesus?",
     "God helps us think",
     "God likes mess",
     "Never think"
    ],
    [
     "Which is good?",
     "Planning",
     "Throwing things",
     "Crying"
    ]
   ]
  }
 },
 "12": {
  "orig": "“Self-help is the best help.”",
  "hi": {
   "pre": "The Greeks said that the gods help those who also help themselves; lazy prayer was mocked.",
   "chr": "We pray as if all depends on God and work with all our strength: grace does not remove our effort (1 Cor. 15:10).",
   "eth": "To neglect a duty one can do, while asking another to do it, is sloth. Asking help is good; refusing one’s part is not.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Help yourself too, and do not only call on others.",
     "Never do anything yourself.",
     "Mud cannot be escaped."
    ],
    [
     "What does the Christian moral add?",
     "Pray and also work; grace does not remove effort.",
     "Prayer makes work wrong.",
     "We can do all without God."
    ],
    [
     "Ethically, what is the right judgment?",
     "Asking for help is good, but refusing one’s own part is wrong.",
     "It is always wrong to ask for help.",
     "God helps only those who never pray."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: help yourself first, then others will help.",
   "chr": "We pray to the true God and also work.",
   "eth": "It is good to ask for help. It is wrong to be lazy.",
   "q": [
    [
     "What did people say long ago?",
     "Help yourself too.",
     "Only shout.",
     "Stay in the mud."
    ],
    [
     "What do Christians learn?",
     "We pray to God and also work.",
     "We pray to heroes of stories.",
     "We never pray."
    ],
    [
     "What is good or bad here?",
     "Asking help is good; being lazy is wrong.",
     "Asking help is bad.",
     "Being lazy is good."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: push too!",
   "chr": "We pray to God and we work.",
   "eth": "Lazy is not good.",
   "q": [
    [
     "What did they say long ago?",
     "Push too",
     "Only shout",
     "Go to sleep"
    ],
    [
     "What do we learn with Jesus?",
     "Pray and work",
     "Only play",
     "Never pray"
    ],
    [
     "Which is good?",
     "Working",
     "Being lazy",
     "Yelling"
    ]
   ]
  }
 },
 "13": {
  "orig": "The old translation prints no moral: the grasshopper sang all summer and was left hungry. The point: prepare in good time.",
  "hi": {
   "pre": "Greek farmers, like Hesiod, praised work in season and warned that the idle would go hungry.",
   "chr": "Work and foresight are duties (2 Thess. 3:10), and mercy to the needy is also commanded: we feed the hungry and teach them to prepare.",
   "eth": "The ants may keep what their families need. Mocking the hungry adds a fault that mercy would avoid.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Work in season, or go hungry.",
     "Winter never comes.",
     "Singing fills the pantry."
    ],
    [
     "What does the Christian moral add?",
     "Work and look ahead, and also be merciful to the needy.",
     "Never help the hungry.",
     "Do not prepare at all."
    ],
    [
     "Ethically, what is the right judgment?",
     "It adds mercy: feed the hungry and teach them to prepare.",
     "It says no one should ever save food.",
     "It says the grasshopper did nothing unwise."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: work now so you will not be hungry later.",
   "chr": "We work and get ready, and we also share with the hungry.",
   "eth": "Idleness is bad. Being unkind to the hungry is also bad.",
   "q": [
    [
     "What did people say long ago?",
     "Work now so you will not be hungry later.",
     "Only sing.",
     "Never store food."
    ],
    [
     "What do Christians learn?",
     "Get ready, and share with the hungry.",
     "Mock the hungry.",
     "Never work."
    ],
    [
     "What is good or bad here?",
     "Idleness is bad, and unkindness is bad too.",
     "Idleness is good.",
     "Mocking is kind."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: get ready.",
   "chr": "Jesus says share with the hungry.",
   "eth": "Work is good. Sharing is good.",
   "q": [
    [
     "What did they say long ago?",
     "Get ready",
     "Only play",
     "Eat snow"
    ],
    [
     "What do we learn with Jesus?",
     "Share with the hungry",
     "Laugh at them",
     "Hide"
    ],
    [
     "Which is good?",
     "Sharing",
     "Teasing",
     "Wasting"
    ]
   ]
  }
 },
 "14": {
  "orig": "“The loiterer often blames delay on his more active friend.”",
  "hi": {
   "pre": "Greek wisdom said “Know thyself”: another fable gives each man a bag of others’ faults in front and his own behind.",
   "chr": "Look first at your own fault, then help your brother gently (Matt. 7:3-5).",
   "eth": "Blaming without examining the facts is rash judgment, an injustice to the one blamed.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Slow people often blame others for delay.",
     "Masters are never wrong.",
     "Dogs cause all delays."
    ],
    [
     "What does the Christian moral add?",
     "Look at your own fault first, then help your brother gently.",
     "Never admit a fault.",
     "Blame quickly and loudly."
    ],
    [
     "Ethically, what is the right judgment?",
     "Blaming without looking at the facts is unjust to the other.",
     "Blaming is fine if we are in a hurry.",
     "The dog was wrong to answer truthfully."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: slow people often blame others.",
   "chr": "Jesus says to look at our own faults first.",
   "eth": "It is unfair to blame someone before we look.",
   "q": [
    [
     "What did people say long ago?",
     "Slow people often blame others.",
     "Dogs are always slow.",
     "Blame is always fair."
    ],
    [
     "What do Christians learn?",
     "Look at our own faults first.",
     "Look only at others.",
     "Never say sorry."
    ],
    [
     "What is good or bad here?",
     "Blaming before looking is unfair.",
     "Blaming fast is fair.",
     "Telling the truth is rude."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: look at yourself too.",
   "chr": "Jesus says look at me first.",
   "eth": "Blaming too fast is not good.",
   "q": [
    [
     "What did they say long ago?",
     "Look at yourself too",
     "Blame the dog",
     "Stay home"
    ],
    [
     "What do we learn with Jesus?",
     "Look at me first",
     "Point at others",
     "Yell"
    ],
    [
     "Which is good?",
     "Being fair",
     "Blaming",
     "Pouting"
    ]
   ]
  }
 },
 "15": {
  "orig": "The old translation prints no moral: the dog lost both the real meat and its shadow. The point: grasping at more can lose what we have.",
  "hi": {
   "pre": "Greeks warned against pleonexia, the desire to have more than one’s share, which ruins the one who has it.",
   "chr": "Thank God for daily bread; the heart is not satisfied by grasping but by God (Heb. 13:5).",
   "eth": "The dog meant to take another’s meat: the wish itself was unjust, and his loss followed from it.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Grasping for more can lose all.",
     "Always snatch what you see.",
     "Shadows are better than meat."
    ],
    [
     "What does the Christian moral add?",
     "Be thankful and content; God, not grasping, satisfies the heart.",
     "Wanting everything is a virtue.",
     "Never be thankful."
    ],
    [
     "Ethically, what is the right judgment?",
     "He wished to take what he believed was another’s.",
     "He crossed a bridge.",
     "He was carrying food home."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: if you grab for more, you may lose all.",
   "chr": "We thank God for what we have.",
   "eth": "Wanting to take another’s food is wrong.",
   "q": [
    [
     "What did people say long ago?",
     "Grab for more and you may lose all.",
     "Grab all you see.",
     "Shadows taste good."
    ],
    [
     "What do Christians learn?",
     "Thank God for what we have.",
     "Never be thankful.",
     "Take from others."
    ],
    [
     "What is good or bad here?",
     "Wanting to take another’s food is wrong.",
     "Taking is fine.",
     "Carrying food is wrong."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: do not grab.",
   "chr": "We say thank you to God.",
   "eth": "Grabbing is not good.",
   "q": [
    [
     "What did they say long ago?",
     "Do not grab",
     "Grab more",
     "Eat water"
    ],
    [
     "What do we learn with Jesus?",
     "Say thank you to God",
     "Want everything",
     "Never share"
    ],
    [
     "Which is good?",
     "Sharing",
     "Snatching",
     "Whining"
    ]
   ]
  }
 },
 "16": {
  "orig": "The old translation prints no moral: one simple test showed the young mole’s claim was false. The point: boasting exposes itself.",
  "hi": {
   "pre": "Greeks mocked the alazon, the boaster, whose claims are exposed by the first test.",
   "chr": "We are what we are before God; truth and humility go together (Eph. 4:25). A parent corrects with love.",
   "eth": "To claim what one knows one lacks is a lie. The mother’s gentle test serves the truth.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "A boaster is found out by a simple test.",
     "Boasting makes it true.",
     "Mothers should believe all."
    ],
    [
     "What does the Christian moral add?",
     "Speak the truth about yourself with humility, and correct with love.",
     "Boasting is a virtue.",
     "Ridicule is the best correction."
    ],
    [
     "Ethically, what is the right judgment?",
     "Claiming a power one does not have is against the truth.",
     "Boasting is good if it makes mother glad.",
     "It is only wrong if someone tests you."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people laughed at boasters.",
   "chr": "Christians tell the truth and are not afraid to say “I cannot”.",
   "eth": "Saying false things about yourself is wrong.",
   "q": [
    [
     "What did people say long ago?",
     "Boasters get found out.",
     "Boasting works.",
     "Tests are unfair."
    ],
    [
     "What do Christians learn?",
     "Tell the truth, even “I cannot”.",
     "Pretend always.",
     "Laugh cruelly."
    ],
    [
     "What is good or bad here?",
     "Saying false things about yourself is wrong.",
     "Bragging is good.",
     "Testing is wicked."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: do not brag.",
   "chr": "Jesus loves the truth.",
   "eth": "Telling the truth is good.",
   "q": [
    [
     "What did they say long ago?",
     "Do not brag",
     "Brag more",
     "Hide"
    ],
    [
     "What do we learn with Jesus?",
     "Tell the truth",
     "Make it up",
     "Boast"
    ],
    [
     "Which is good?",
     "Truth",
     "Bragging",
     "Fibbing"
    ]
   ]
  }
 },
 "17": {
  "orig": "The old translation prints no moral: fear made the herdsman promise more and more. The point: we often wish away what we asked for.",
  "hi": {
   "pre": "Pagans often bargained with their gods: a gift in exchange for a favour.",
   "chr": "We do not bargain with God, and never offer anything to false spirits (Ex. 20:3). A vow to the true God is made freely and thoughtfully.",
   "eth": "A promise to false spirits does not bind as a vow does; offering sacrifice to them is a sin against the first commandment.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "We may wish away what we asked for when we see its price.",
     "Promise anything when afraid.",
     "Spirits keep our herds."
    ],
    [
     "What does the Christian moral add?",
     "Pray to the true God alone, and promise only after thinking.",
     "Bargain with any spirit.",
     "Break promises freely."
    ],
    [
     "Ethically, what is the right judgment?",
     "It is a sin against the first commandment.",
     "It is a wise way to pray.",
     "It is right when one is afraid."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago pagans made deals with spirits.",
   "chr": "We pray only to the true God and think before we promise.",
   "eth": "It is wrong to promise things to false gods.",
   "q": [
    [
     "What did people say long ago?",
     "People made deals with spirits.",
     "People never promised.",
     "Lions kept promises."
    ],
    [
     "What do Christians learn?",
     "Pray only to the true God and think first.",
     "Promise to forest spirits.",
     "Never pray."
    ],
    [
     "What is good or bad here?",
     "Promising to false gods is wrong.",
     "It is wise.",
     "Thinking is wrong."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they made quick promises.",
   "chr": "We pray only to God.",
   "eth": "Think first. That is good.",
   "q": [
    [
     "What did they say long ago?",
     "Quick promises",
     "No lions",
     "Eat grass"
    ],
    [
     "What do we learn with Jesus?",
     "Pray to God and think",
     "Pray to trees",
     "Never think"
    ],
    [
     "Which is good?",
     "Thinking first",
     "Rushing",
     "Screaming"
    ]
   ]
  }
 },
 "18": {
  "orig": "“Slow but steady wins the race.”",
  "hi": {
   "pre": "Greeks admired steady effort (ponos) and warned of hubris, the pride that goes before a fall.",
   "chr": "The Christian runs his race with perseverance, trusting grace and not himself (Heb. 12:1; 1 Cor. 9:24).",
   "eth": "The hare’s fault was not speed but presumption and neglect. The tortoise’s merit was constancy.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Slow but steady wins the race.",
     "The fastest always wins.",
     "Sleep wins races."
    ],
    [
     "What does the Christian moral add?",
     "Run with perseverance, trusting God’s grace and not oneself.",
     "Rely only on yourself.",
     "Quit when tired."
    ],
    [
     "Ethically, what is the right judgment?",
     "The hare’s presumption and neglect.",
     "Being fast.",
     "Being born a hare."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: slow and steady wins.",
   "chr": "God helps us finish good works.",
   "eth": "Being proud and careless is bad. Keeping on is good.",
   "q": [
    [
     "What did people say long ago?",
     "Slow and steady wins.",
     "Fast always wins.",
     "Naps win."
    ],
    [
     "What do Christians learn?",
     "God helps us finish good works.",
     "Quit early.",
     "Boast and sleep."
    ],
    [
     "What is good or bad here?",
     "Pride and carelessness are bad.",
     "Running fast is bad.",
     "Racing is a sin."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: keep going.",
   "chr": "God helps us keep going.",
   "eth": "Not quitting is good.",
   "q": [
    [
     "What did they say long ago?",
     "Keep going",
     "Take a nap",
     "Stop"
    ],
    [
     "What do we learn with Jesus?",
     "God helps us keep going",
     "Quit",
     "Brag"
    ],
    [
     "Which is good?",
     "Not quitting",
     "Giving up",
     "Laughing at others"
    ]
   ]
  }
 },
 "19": {
  "orig": "The old translation prints no moral: the lowly bramble speaks as if it were the great one. The point: self-importance is laughable.",
  "hi": {
   "pre": "Greeks laughed at self-importance and told of quarrels over beauty that ended badly, like the judgment of Paris.",
   "chr": "Each gift comes from God, so there is no ground for boasting (1 Cor. 4:7); the peacemakers are blessed (Matt. 5:9).",
   "eth": "Making peace is good; making peace in order to seem great is vanity.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Self-importance is laughable.",
     "The loudest is the greatest.",
     "Quarrels decide beauty."
    ],
    [
     "What does the Christian moral add?",
     "All gifts come from God; be humble and make peace.",
     "Boast of your gifts.",
     "Peace does not matter."
    ],
    [
     "Ethically, what is the right judgment?",
     "A good deed done to seem important is spoiled by vanity.",
     "Peace is bad.",
     "The bramble was the most beautiful."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people laughed at someone who acted too important.",
   "chr": "God gave each one gifts. We make peace humbly.",
   "eth": "Showing off is wrong. Making peace is good.",
   "q": [
    [
     "What did people say long ago?",
     "Showing off is silly.",
     "Showing off is wise.",
     "Fighting is best."
    ],
    [
     "What do Christians learn?",
     "God gave gifts; make peace humbly.",
     "Say you are the best.",
     "Keep quarreling."
    ],
    [
     "What is good or bad here?",
     "Showing off is wrong; peace is good.",
     "Peace is wrong.",
     "Thorns are sins."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they laughed at show-offs.",
   "chr": "Jesus says be a peacemaker.",
   "eth": "Showing off is not good.",
   "q": [
    [
     "What did they say long ago?",
     "Do not show off",
     "Show off",
     "Fight"
    ],
    [
     "What do we learn with Jesus?",
     "Be a peacemaker",
     "Be bossy",
     "Keep fighting"
    ],
    [
     "Which is good?",
     "Making peace",
     "Showing off",
     "Poking"
    ]
   ]
  }
 },
 "20": {
  "orig": "“Birds of a feather flock together.”",
  "hi": {
   "pre": "Greeks said that like goes with like, and a man was often judged by his companions.",
   "chr": "Evil company corrupts good manners (1 Cor. 15:33), yet each is judged by God for his own deeds (Ezech. 18:20).",
   "eth": "Company is a reason for care and suspicion, not proof of guilt. Justice examines what the stork himself did.",
   "q": [
    [
     "What is the pre-Christian moral of this fable?",
     "Birds of a feather flock together.",
     "Company never matters.",
     "A net judges rightly."
    ],
    [
     "What does the Christian moral add?",
     "Avoid evil company, yet judge each by his own deeds.",
     "Condemn all who stand near.",
     "Any company is safe."
    ],
    [
     "Ethically, what is the right judgment?",
     "Being in bad company is not by itself proof of guilt.",
     "Whoever stands near a thief is a thief.",
     "Company never matters."
    ]
   ]
  },
  "mid": {
   "pre": "Long ago people said: you are like your friends.",
   "chr": "We choose good friends, and we judge fairly.",
   "eth": "Choose friends well. Do not blame without proof.",
   "q": [
    [
     "What did people say long ago?",
     "You are known by your friends.",
     "Friends do not matter.",
     "Nets are friends."
    ],
    [
     "What do Christians learn?",
     "Choose good friends and judge fairly.",
     "Choose any friends.",
     "Blame without looking."
    ],
    [
     "What is good or bad here?",
     "Blaming without proof is wrong.",
     "It is fair to blame all.",
     "Having friends is wrong."
    ]
   ]
  },
  "lo": {
   "pre": "Long ago they said: friends are alike.",
   "chr": "Jesus is our best friend.",
   "eth": "Good friends are good.",
   "q": [
    [
     "What did they say long ago?",
     "Friends are alike",
     "No friends",
     "Eat seeds"
    ],
    [
     "What do we learn with Jesus?",
     "Choose good friends",
     "Choose mean ones",
     "Hide always"
    ],
    [
     "Which is good?",
     "Good friends",
     "Stealing",
     "Pushing"
    ]
   ]
  }
 }
});
const LEVEL = { AL:'hi', FA:'mid', FC:'mid', LJ:'lo' };
const PARTS = [['Moral before Christ','pre'],['Christian moral','chr'],['Ethics','eth']];
Object.keys(LEVEL).forEach(function(st){
  const bank = window.LESSON_BANKS && window.LESSON_BANKS[st + '-aesop'];
  if(!bank) return;
  const young = st === 'LJ';
  const head = [['','story'],[young ? 'The old lesson, long ago' : 'Original moral','originalMoral'],['Before Christ','preChristian'],[young ? 'With Jesus' : 'Christian moral','christianMoral'],[young ? 'Good or bad' : 'Ethics','ethics']];
  const rest = [['Words','words'],['Virtue and vice','habits'],['What Aristotle teaches','aristotle'],['What St. Thomas teaches','thomas'],['What the Bible teaches','bible']];
  if(young) rest.splice(0, 5, ['New words','words'],['Good habit','habits'],['St. Thomas helps us think','thomas'],['From the Bible','bible']);
  bank.sections = head.concat(rest);
  bank.lessons.forEach(function(l){
    const d = DATA[l.n];
    if(!d) return;
    const v = d[LEVEL[st]];
    if(young){ l.originalMoral = v.pre; }
    else { l.originalMoral = d.orig; l.preChristian = v.pre; }
    l.christianMoral = l.moral + ' ' + v.chr;
    l.ethics = v.eth;
    v.q.forEach(function(q, i){
      l.questions.push({ part:PARTS[i][0], q:q[0], options:q.slice(1), hint:['Think how people saw it long ago.','Think what Jesus and the Church teach.','Think: was the act good or bad, and why?'][i], reteach:v[PARTS[i][1]] });
    });
  });
});
})();
