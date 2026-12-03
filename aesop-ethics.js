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
