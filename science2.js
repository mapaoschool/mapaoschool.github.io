// ══════════════════════════════════════════════
// SCIENCE 2 (Dec 3 2026): daily class for A.L., F.A., F.C., L.J. Fixed lessons, multiple choice.
// Scope guide: Diocese of La Crosse science curriculum. One Christian scientist in every lesson.
// No Fabre topics (those belong to Natural Sciences). Lessons ready: 1-5 (of 21).
// Question wording is a DRAFT until Maria reviews it. FIRST option is the correct one; the app shuffles.
// ══════════════════════════════════════════════
(function(){
function q(question, options, hint, reteach, concept){
  const o = { part:'Think', q:question, options:options, hint:hint, reteach:reteach };
  if(concept) o.concept = concept;
  return o;
}
function L(n, title, scientist, lesson, experiment, writing, questions){
  return { n:n, title:title, story:scientist, more:lesson, experiment:experiment, writing:writing, questions:questions };
}
const OPEN = 'Do the experiment with your mother. ';

const LESSONS = {};

LESSONS.AL = [
L(1,'Seeds',
 'St. Albert the Great (about 1193 to 1280) was a German Dominican who taught St. Thomas Aquinas. He insisted on looking carefully at nature. The Church made him patron of those who study the natural sciences in 1941.',
 'God made plants that bear seed (Genesis 1:11). A seed has a coat that protects it, a tiny young plant, and stored food. To sprout, it needs water, air and warmth. A variable is what we change in an experiment. An observation is what we really see or measure.',
 'Put 3 beans on a wet paper towel in a jar and 3 on a dry towel in another jar. Keep both warm. Look every day for 7 days. Only the water is different.',
 OPEN + 'In your notebook write the variable, draw both jars, and record what you observe each day.',
 [q('What is the one variable changed in this experiment?',['Water','The shape of the jar','The number of beans'],'Compare the two jars.','Only the water is different.'),
  q('Why use 3 beans in each jar?',['One bad seed will not decide the result','It makes the beans grow faster','It adds a second variable'],'What if one seed is bad?','With several seeds, one bad seed does not decide the result.'),
  q('Which student of St. Albert became a Doctor of the Church?',['St. Thomas Aquinas','St. Bede','Roger Bacon'],'He wrote the Summa.','St. Albert taught St. Thomas Aquinas.'),
  q('Which is an observation?',['The root is 1 cm long','The bean is happy','All seeds always sprout'],'What can you see and measure?','An observation is what we really see or measure.')]),
L(2,'Roots and Stems',
 'Roger Bacon (about 1214 to 1294) was an English Franciscan friar who taught that we should learn from experience and experiment.',
 'Roots hold a plant in the soil and take in water. The stem holds the plant up and carries water to the leaves through very fine tubes. A control is a sample left without the change, so that we have something to compare with.',
 'Stand a celery stalk with leaves in water with food colouring. Look after 2 hours and again the next day. An adult cuts across the stem so you can see the coloured tubes.',
 OPEN + 'Draw the cut stem, label the tubes, and write what changed in the leaves and after how long.',
 [q('Which would be a good control?',['A celery stalk in plain water','No celery at all','A glass of a different shape with colouring'],'Change only the colouring.','The control is the same stalk in water without colouring.'),
  q('What carries water from the roots to the leaves?',['Fine tubes in the stem','The air around the plant','The skin of the leaf only'],'Look at the cut stem.','The stem carries water through fine tubes.'),
  q('What are two jobs of roots?',['To hold the plant and take in water','To make light and seeds','To carry pollen and make flowers'],'Think of what is under the soil.','Roots hold the plant and take in water.'),
  q('How did Roger Bacon say we should learn about nature?',['By experience and experiment','By guessing','By never testing anything'],'It is what you do today.','Roger Bacon taught learning from experience and experiment.')]),
L(3,'Leaves and Light',
 'Robert Grosseteste (about 1175 to 1253) was an English bishop who urged testing ideas by experiment.',
 'Green leaves use light, water and air to make food for the plant. The green colour comes from chlorophyll. God gave the sun to light the earth (Genesis 1:16 to 17).',
 'Cover part of one leaf of a living plant with foil. Leave the plant in the light for 5 days. Remove the foil and compare the two parts.',
 OPEN + 'Write your prediction today. After 5 days draw the leaf and say whether your prediction was right.',
 [q('What changes between the two parts of the leaf?',['The light received','The kind of plant','The soil'],'What does the foil block?','The foil blocks the light on one part.'),
  q('What do green leaves make for the plant?',['Food','Soil','Stones'],'The plant needs it to grow.','Leaves make food for the plant.'),
  q('Why compare two parts of the same leaf?',['So that everything else stays the same','So that the leaf grows larger','So that no result is needed'],'What differs between them?','Both parts share the same plant and water; only the light differs.'),
  q('Who was Robert Grosseteste?',['An English bishop who urged experiment','A French king','A Roman soldier'],'He served the Church in England.','Grosseteste was an English bishop who urged testing ideas.')]),
L(4,'Inherited Traits in Plants',
 'Gregor Mendel (1822 to 1884) was an Augustinian monk in the Austrian Empire who studied thousands of pea plants.',
 'A plant passes traits to its seeds, such as colour, shape and height. Peas always give peas. God made plants each according to its kind (Genesis 1:11 to 12). A pattern we see in many plants is more reliable than one we see in only one.',
 'Open several pea or bean pods. Count the seeds and compare their size, colour and shape.',
 'In your notebook make a table with one line for each pod: number of seeds, size, colour and shape.',
 [q('Why did Mendel count many plants?',['To find a reliable pattern','To fill his garden','To avoid writing'],'Is one plant enough?','Many plants show a pattern that can be trusted.'),
  q('Which is an inherited trait of a pea?',['The colour of its seed','A leaf torn by the wind','The pot it is planted in'],'What comes from the parent plant?','Seed colour is passed from the parent plant.'),
  q('What do peas always produce?',['Peas','Beans','Whatever the soil chooses'],'Each according to its kind.','Peas always give peas.'),
  q('Who was Gregor Mendel?',['A monk who studied pea plants','A sailor who studied tides','A bishop of England'],'Think of the pea garden.','Mendel was a monk who studied pea plants.')]),
L(5,'Groups of Animals',
 'St. Bede the Venerable (about 673 to 735) was an English monk and Doctor of the Church who studied time, the moon and the tides.',
 'We group animals by signs we can observe. Mammals feed their young with milk. Birds have feathers. Fish have fins and gills. Reptiles have dry scales. Amphibians, such as frogs, usually begin life in water. God made the animals according to their kinds (Genesis 1).',
 'Sort animal pictures into the five groups. Say which sign helped you choose.',
 'In your notebook make five columns, one for each group, and write at least two animals in each with the sign that places them there.',
 [q('Why is a whale a mammal and not a fish?',['It feeds its young with milk','It swims','It is very large'],'What do mother mammals give?','Mammals feed their young with milk.'),
  q('Which sign belongs to birds alone?',['Feathers','Laying eggs','Moving about'],'Fish lay eggs too.','Only birds have feathers.'),
  q('Which animal is an amphibian?',['A frog','A lizard','A trout'],'It begins life in water.','A frog is an amphibian.'),
  q('What did St. Bede study?',['Time, the moon and the tides','Pea plants','Telescopes with mirrors'],'Think of the sea and the sky.','St. Bede studied time, the moon and the tides.')])
];

LESSONS.FA = [
L(1,'Seeds',
 'St. Albert the Great was a Dominican who lived about 800 years ago. He taught St. Thomas Aquinas. He looked very carefully at nature.',
 'God made plants that bear seed. A seed has a coat that protects it, a tiny young plant, and food inside. To sprout, it needs water, air and warmth.',
 'Put 3 beans on a wet paper towel in a jar and 3 on a dry towel in another jar. Keep both warm and look every day.',
 OPEN + 'Draw both jars in your notebook and write what you see.',
 [q('Which part grows into the new plant?',['The young plant inside','The coat','The paper towel'],'It is inside the seed.','The young plant inside the seed grows.'),
  q('Why do we use a dry jar too?',['To compare','To save beans','To make it pretty'],'Two jars, one difference.','The dry jar lets us compare.'),
  q('What did St. Albert teach us to do?',['Observe carefully','Guess without looking','Only copy'],'Use your eyes.','St. Albert observed carefully.'),
  q('What does a seed need to sprout?',['Water, air and warmth','Salt, ice and wind','Only darkness'],'Think of spring.','A seed needs water, air and warmth.')]),
L(2,'Roots and Stems',
 'Roger Bacon was an English Franciscan friar. He taught that we should learn by trying things and watching what happens.',
 'Roots hold a plant in the soil and drink water. The stem holds the plant up and carries water to the leaves through tiny tubes.',
 'Stand a celery stalk with leaves in water with food colouring. Look after 2 hours and the next day.',
 OPEN + 'Draw the celery before and after.',
 [q('Why did the leaves change colour?',['The water carried the colour up','The air painted them','The glass moved'],'Where did the colour start?','The water carried the colour up the stem.'),
  q('What holds a plant in the soil?',['The roots','The leaves','The flowers'],'They are underground.','Roots hold the plant in the soil.'),
  q('What does the stem carry to the leaves?',['Water','Sand','Seeds'],'The roots drink it.','The stem carries water.'),
  q('Who was Roger Bacon?',['A Franciscan friar','A king','A pirate'],'He followed St. Francis.','Roger Bacon was a Franciscan friar.')]),
L(3,'Leaves and Light',
 'Robert Grosseteste was an English bishop. He said we should test our ideas with experiments.',
 'Green leaves use light, water and air to make food for the plant. God made the sun to give light to the earth.',
 'Cover part of one leaf with foil. Leave the plant in the light for 5 days. Then take the foil off and compare.',
 OPEN + 'Draw the leaf today and again after 5 days.',
 [q('Why cover only part of the leaf?',['To compare the two parts','To keep it warm','To make it heavy'],'One part has light, one does not.','We compare the covered part with the open part.'),
  q('What do leaves make?',['Food for the plant','Rain','Soil'],'The plant needs it to grow.','Leaves make food for the plant.'),
  q('What does the foil keep away from the leaf?',['Light','The stem','The roots'],'It blocks the sun.','The foil keeps light away.'),
  q('Who gave us the sun?',['God','A bishop','A gardener'],'The Creator.','God made the sun.')]),
L(4,'Inherited Traits in Plants',
 'Gregor Mendel was a monk who planted and studied thousands of pea plants.',
 'A plant passes traits to its seeds, such as colour, shape and height. Peas always give peas, because God made each plant according to its kind.',
 'Open several pea or bean pods. Count the seeds and compare them.',
 'In your notebook write how many seeds each pod had and draw two of the seeds.',
 [q('Which is a trait of a seed?',['Its colour','The day of the week','The table'],'Something about the seed itself.','Colour is a trait.'),
  q('What grows from a pea seed?',['A pea plant','A bean plant','An oak tree'],'Each according to its kind.','A pea seed gives a pea plant.'),
  q('Who studied thousands of pea plants?',['Gregor Mendel','Roger Bacon','St. Albert'],'He was a monk with a pea garden.','Gregor Mendel studied pea plants.'),
  q('Why look at many pods and not just one?',['To see what is usually true','To make a mess','To make the peas bigger'],'One pod may be unusual.','Many pods show what is usually true.')]),
L(5,'Groups of Animals',
 'St. Bede was an English monk who studied time, the moon and the tides.',
 'Mammals feed their babies with milk. Birds have feathers. Fish have fins and gills. Reptiles have scales. Frogs are amphibians and begin life in water. God made the animals.',
 'Sort animal pictures into the five groups. Say which sign helped you choose.',
 'Draw one animal from each of the five groups and write its group.',
 [q('Which is a mammal?',['A bat','A frog','A snake'],'It feeds its baby with milk.','A bat is a mammal.'),
  q('What covers a bird?',['Feathers','Scales','A shell'],'They help it fly.','Birds have feathers.'),
  q('What do fish use to breathe?',['Gills','Hair','Feathers'],'On the side of the head.','Fish breathe with gills.'),
  q('Where does a frog begin its life?',['In water','In a tree top','In the sand'],'Think of tadpoles.','A frog begins life in water.')])
];

LESSONS.FC = [
L(1,'Seeds',
 'St. Albert was a man who studied nature very carefully. He was the teacher of St. Thomas.',
 'God made seeds. A seed has a coat to protect it. Inside are a tiny plant and food. A seed needs water, air and warmth.',
 'Put 3 beans on a wet paper towel and 3 on a dry one. Look every day.',
 OPEN + 'Draw your two jars.',
 [q('What protects the seed?',['The coat','The root','The flower'],'It covers the seed.','The coat protects the seed.'),
  q('What does the seed eat first?',['Its stored food','Sand','Leaves from another plant'],'It is packed inside.','The seed uses its stored food.'),
  q('Who was St. Albert?',['A man who studied nature carefully','A king','A sailor'],'He looked at plants and animals.','St. Albert studied nature carefully.')]),
L(2,'Roots and Stems',
 'Roger Bacon was a friar. He said to try things and watch what happens.',
 'Roots hold the plant and drink water. The stem holds the plant up and carries water to the leaves.',
 'Put a celery stalk in water with food colouring. Look later and the next day.',
 OPEN + 'Draw the celery with its new colour.',
 [q('What holds the plant up?',['The stem','The seed','The soil'],'The celery stalk is one.','The stem holds the plant up.'),
  q('What drinks water from the soil?',['The roots','The leaves','The flowers'],'They are under the ground.','Roots drink water.'),
  q('Where did the coloured water go?',['Up to the leaves','Into the table','Nowhere'],'Look at the leaves.','The water went up the stem to the leaves.')]),
L(3,'Leaves and Light',
 'Robert Grosseteste was a bishop in England. He said to test ideas.',
 'Green leaves use light, water and air to make food for the plant. God made the sun.',
 'Cover part of one leaf with foil. Wait 5 days. Then look.',
 OPEN + 'Draw the leaf with the foil on it.',
 [q('Where does the plant make its food?',['In the green leaves','In the pot','In the foil'],'They are green.','The green leaves make food.'),
  q('What does a leaf need to make food?',['Light','Toys','Rocks'],'It comes from the sun.','Leaves need light.'),
  q('Who made the sun?',['God','A farmer','A bird'],'The Creator.','God made the sun.')]),
L(4,'Inherited Traits in Plants',
 'Gregor Mendel was a monk who grew many, many pea plants.',
 'Seeds are like their parent plant. Peas always give peas.',
 'Open some pea or bean pods. Count the seeds.',
 'Draw one pod with its seeds and write how many there are.',
 [q('Who studied pea plants?',['Gregor Mendel','Roger Bacon','St. Bede'],'His name starts with G.','Gregor Mendel studied pea plants.'),
  q('What grows from a pea seed?',['A pea plant','A rose','A pine tree'],'Like its parent.','A pea seed gives a pea plant.'),
  q('Where are the pea seeds?',['Inside the pod','Inside the root','On the foil'],'Open it.','Pea seeds are inside the pod.')]),
L(5,'Groups of Animals',
 'St. Bede was a monk in England. He studied the moon and the sea tides.',
 'Birds have feathers. Fish have gills. Mammals drink milk when they are babies. Reptiles have scales. Frogs begin life in water.',
 'Sort animal pictures into groups.',
 'Draw one bird, one fish and one mammal.',
 [q('What do fish use to breathe?',['Gills','Feathers','Hair'],'Fish live in water.','Fish breathe with gills.'),
  q('Which animal has scales and is a reptile?',['A snake','A cat','A hen'],'It crawls.','A snake is a reptile.'),
  q('What do baby mammals drink?',['Milk','Sea water','Ink'],'Their mothers give it.','Baby mammals drink milk.')])
];

LESSONS.LJ = [
L(1,'Seeds',
 'St. Albert loved to look at the things God made.',
 'God made seeds. A little plant sleeps inside. Water helps it wake up.',
 'Put beans on a wet towel and on a dry towel. Look every day.',
 OPEN + 'Draw a bean.',
 [q('What does a seed need to wake up?',['Water','Candy','A shoe'],'We drink it too.','A seed needs water.'),
  q('Who made the seeds?',['God','A robot','A cat'],'He made everything.','God made the seeds.')]),
L(2,'Roots and Stems',
 'Roger Bacon liked to try things and watch.',
 'Roots are under the ground. They drink water. The stem holds the plant up.',
 'Put celery in coloured water. Look later.',
 OPEN + 'Draw the celery and colour it.',
 [q('What drinks water from the soil?',['Roots','Leaves','Flowers'],'They are under the ground.','Roots drink water.'),
  q('What holds the plant up?',['The stem','A spoon','A hat'],'It stands tall.','The stem holds the plant up.')]),
L(3,'Leaves and Light',
 'Bishop Robert liked to test his ideas.',
 'Green leaves use light to make food for the plant. God made the sun.',
 'Cover part of a leaf with foil. Wait. Then look.',
 OPEN + 'Draw a green leaf and the sun.',
 [q('What do leaves need from the sky?',['Light','Rocks','Toys'],'The sun gives it.','Leaves need light.'),
  q('What colour are most leaves?',['Green','Blue','Pink'],'Look at a plant.','Most leaves are green.')]),
L(4,'Pea Plants',
 'Gregor Mendel was a monk who grew many pea plants.',
 'A pea seed grows into a pea plant. God made each plant to give its own kind.',
 'Open a pea or bean pod. Count the seeds.',
 'Draw a pod with its seeds.',
 [q('What grows from a pea seed?',['A pea plant','A cat','An apple tree'],'Like its mother plant.','A pea seed grows into a pea plant.'),
  q('Where do peas hide?',['In a pod','In a shoe','In a cloud'],'Open it.','Peas are in a pod.')]),
L(5,'Groups of Animals',
 'St. Bede was a monk who looked at the moon and the sea.',
 'God made the animals. Birds have feathers. Fish swim with fins. A dog is a mammal and its puppies drink milk.',
 'Sort animal pictures: birds, fish and others.',
 'Draw your favourite animal that God made.',
 [q('Which animal has feathers?',['A bird','A fish','A dog'],'It sings in the morning.','A bird has feathers.'),
  q('What does a puppy drink from its mother?',['Milk','Juice','Soup'],'It is white.','A puppy drinks milk.')])
];

const STUDENTS = {
  AL:{ name:'A.L.', grader:'a high school student' },
  FA:{ name:'F.A.', grader:'an elementary student' },
  FC:{ name:'F.C.', grader:'a young elementary student', readOptions:true },
  LJ:{ name:'L.J.', grader:'a kindergarten student', readOptions:true }
};
window.LESSON_BANKS = window.LESSON_BANKS || {};
Object.keys(STUDENTS).forEach(function(id){
  const s = STUDENTS[id];
  window.LESSON_BANKS[id + '-science2'] = { student:s.name, marker:id + ' Science 2 Lesson', unit:'Lesson',
    cite:'Science 2 (scope guide: Diocese of La Crosse science curriculum)', minutes:15, grader:s.grader, readOptions:s.readOptions,
    sections:[['Christian scientist','story'],['','more'],['Observation or experiment, with an adult','experiment']],
    writingStart:'Now open your notebook for Science 2, Lesson {n}:',
    checkLine:'Show your notebook to your mother so she can correct it.',
    notYet:"That's okay! Finish your notebook work, then show it to your mother so she can check it.",
    lessons:LESSONS[id] };
});
})();
