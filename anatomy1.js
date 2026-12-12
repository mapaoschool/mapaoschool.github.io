// ══════════════════════════════════════════════
// ANATOMY 1 (Dec 12 2026): weekly class. Lesson 1 is a SAMPLE for F.A. until Maria approves the format.
// Original text (nothing copied from other sites). FIRST option is the correct one; the app shuffles.
// ══════════════════════════════════════════════
(function(){
function q(question, options, hint, reteach, concept){
  const o = { part:'Think', q:question, options:options, hint:hint, reteach:reteach };
  if(concept) o.concept = concept;
  return o;
}
window.LESSON_BANKS = window.LESSON_BANKS || {};
window.LESSON_BANKS['FA-anatomy'] = {
  student:'F.A.', marker:'FA Anatomy 1 Lesson', unit:'Lesson', minutes:15, grader:'an elementary student',
  cite:'Anatomy 1 (written for Ma Pao\'s program)',
  sections:[['','praise'],['Christian scientist','story'],['What the heart is','heart'],['The path of the blood','path'],['The roads of the blood','vessels'],['Caring for your heart','care'],['Experiment, with an adult','experiment']],
  writingStart:'Now open your Anatomy 1 workbook, Lesson {n}:',
  checkLine:'Show your workbook to your mother so she can correct it.',
  notYet:"That's okay! Finish your workbook, then show it to your mother so she can check it.",
  lessons:[{
    n:1, title:'The Heart and the Blood',
    praise:'King David prayed: "I will praise thee, for thou art fearfully magnified: wonderful are thy works" (Psalm 138:14). Your body is one of those wonderful works of God.',
    story:'Blessed Nicholas Steno was a Danish scientist who later became a bishop. He showed that the heart is made of muscle.',
    heart:'Your heart is a strong muscle about the size of your fist. It is a pump. It has four rooms called chambers. The two upper rooms are the atria. They receive blood. The two lower rooms are the ventricles. They push blood out. Little doors called valves keep the blood going one way.',
    path:'The right side of the heart sends blood to the lungs, where it takes in oxygen. The blood comes back to the left side. The left side sends it to the whole body.',
    vessels:'Arteries carry blood away from the heart. Veins carry blood back to the heart. Capillaries are tiny tubes that join them, where the body receives oxygen and food.',
    care:'God gave us the body to care for. Running and playing, good food, water and sleep help the heart. Temperance, which means not too much and not too little, helps it too.',
    experiment:'Find your pulse on your wrist with two fingers. Count the beats for 30 seconds while you rest, then double the number. Jump 20 times and count again.',
    writing:'Write your two pulse numbers. Label the four rooms of the heart and draw arrows to show the path of the blood.',
    pictures:[{src:'anatomy1-heart.png', label:'The four chambers of the heart and the path of the blood (the right side of the body is on your left)'}],
    questions:[
      q('What is the heart?',['A muscle that pumps blood','A bone that holds us up','A bag that holds food'],'It beats.','The heart is a strong muscle that pumps blood.'),
      q('How many chambers, or rooms, does the heart have?',['Four','Two','Ten'],'Two upper and two lower.','The heart has four chambers: two atria and two ventricles.'),
      q('What do the valves do?',['Keep the blood going one way','Make the blood','Help us hear'],'They are like little doors.','Valves are little doors that keep the blood going one way.'),
      q('Where does the right side of the heart send the blood?',['To the lungs','To the stomach','To the bones'],'The blood needs oxygen.','The right side sends blood to the lungs to take in oxygen.'),
      q('Which tubes carry blood away from the heart?',['Arteries','Veins','Nerves'],'Arteries: away.','Arteries carry blood away from the heart. Veins bring it back.'),
      q('What happens to your pulse after you jump?',['It gets faster','It stops','It gets slower'],'Your muscles are working hard.','Working muscles need more oxygen, so the heart beats faster.'),
      q('Who showed that the heart is made of muscle?',['Blessed Nicholas Steno','King David','St. Bede'],'He later became a bishop.','Blessed Nicholas Steno showed that the heart is a muscle.')
    ]
  }]
};
})();
