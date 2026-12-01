/* English Academy — Kids Corner (Class 1–5). Original content for Saurabh Eduverse. Status: Teacher reviewed (Saurabh Sharma, 1 Dec 2026). */
window.EA_KIDS = {
abc:[['A','apple','🍎'],['B','ball','⚽'],['C','cat','🐱'],['D','dog','🐶'],['E','egg','🥚'],['F','fish','🐟'],['G','goat','🐐'],['H','hat','🎩'],['I','ink','🖋️'],['J','jug','🫙'],['K','kite','🪁'],['L','lion','🦁'],['M','mango','🥭'],['N','nest','🪺'],['O','orange','🍊'],['P','parrot','🦜'],['Q','queen','👸'],['R','rabbit','🐰'],['S','sun','☀️'],['T','tiger','🐯'],['U','umbrella','☂️'],['V','van','🚐'],['W','watch','⌚'],['X','box','📦'],['Y','yak','🐂'],['Z','zebra','🦓']],
/* Word worlds: [word, emoji] */
worlds:[
{t:'Animals',ic:'🐘',c:'#16A34A',w:[['elephant','🐘'],['monkey','🐒'],['horse','🐴'],['cow','🐄'],['peacock','🦚'],['camel','🐫'],['rabbit','🐰'],['frog','🐸'],['duck','🦆'],['snake','🐍'],['butterfly','🦋'],['owl','🦉']]},
{t:'Fruits',ic:'🍌',c:'#E3A72F',w:[['banana','🍌'],['apple','🍎'],['grapes','🍇'],['mango','🥭'],['watermelon','🍉'],['pineapple','🍍'],['strawberry','🍓'],['cherry','🍒'],['lemon','🍋'],['pear','🍐'],['coconut','🥥'],['kiwi','🥝']]},
{t:'Colours',ic:'🎨',c:'#DB2777',w:[['red','🔴'],['blue','🔵'],['green','🟢'],['yellow','🟡'],['orange','🟠'],['purple','🟣'],['brown','🟤'],['black','⚫'],['white','⚪'],['pink','🌸']]},
{t:'Numbers',ic:'🔢',c:'#1D4ED8',w:[['one','1️⃣'],['two','2️⃣'],['three','3️⃣'],['four','4️⃣'],['five','5️⃣'],['six','6️⃣'],['seven','7️⃣'],['eight','8️⃣'],['nine','9️⃣'],['ten','🔟']]},
{t:'My body',ic:'🙂',c:'#7C3AED',w:[['eye','👁️'],['ear','👂'],['nose','👃'],['mouth','👄'],['hand','✋'],['foot','🦶'],['tooth','🦷'],['leg','🦵'],['arm','💪'],['brain','🧠']]},
{t:'At home',ic:'🏠',c:'#0EA5A4',w:[['bed','🛏️'],['chair','🪑'],['door','🚪'],['window','🪟'],['clock','🕰️'],['lamp','💡'],['cup','☕'],['spoon','🥄'],['key','🔑'],['book','📕']]},
{t:'Transport',ic:'🚌',c:'#2F8FE8',w:[['bus','🚌'],['car','🚗'],['train','🚆'],['bicycle','🚲'],['aeroplane','✈️'],['ship','🚢'],['auto rickshaw','🛺'],['truck','🚚'],['boat','⛵'],['rocket','🚀']]},
{t:'Weather',ic:'⛅',c:'#0891B2',w:[['sunny','☀️'],['rainy','🌧️'],['cloudy','☁️'],['windy','🌬️'],['snowy','❄️'],['stormy','⛈️'],['rainbow','🌈'],['hot','🥵'],['cold','🥶']]}
],
sight:['the','and','is','a','to','in','it','you','he','she','we','they','was','for','on','are','with','his','her','at','be','this','have','from','or','one','had','by','not','but','what','all','were','can','said','there','come','look','go','my'],
/* Original short stories. Each page: [text, emoji scene]. Then questions [q, options, answer]. */
stories:[
{t:'Moti and the Mango',ic:'🥭',lv:'Class 1–2',pages:[['Moti is a little monkey. He lives in a big tree.','🐒🌳'],['One day, Moti sees a big yellow mango.','🥭✨'],['The mango is very high. Moti jumps. He cannot get it.','🐒⬆️'],['Moti calls his friend Pinku the parrot.','🐒🦜'],['Pinku flies up and pushes the mango down. Plop!','🦜🥭'],['Moti and Pinku share the sweet mango. "Thank you, friend!" says Moti.','🐒🥭🦜❤️']],
q:[['Who is Moti?',['a parrot','a monkey','a cat'],1],['What colour is the mango?',['red','green','yellow'],2],['How did they eat the mango?',['They shared it','Moti ate it alone','They threw it'],0]]},
{t:'Rani\'s Red Umbrella',ic:'☂️',lv:'Class 2–3',pages:[['Rani has a new red umbrella. She loves it very much.','👧☂️'],['On Monday, dark clouds fill the sky. Drip, drop! It starts to rain.','☁️🌧️'],['On the way to school, Rani sees a small puppy shivering under a bench.','🐶💧'],['Rani holds her umbrella over the puppy. Now Rani is wet, but the puppy is dry.','👧☂️🐶'],['A kind shopkeeper gives the puppy a warm cloth and a bowl of milk.','🧑‍🍳🥛'],['Rani smiles. Her clothes are wet, but her heart is happy.','👧😊']],
q:[['What colour is Rani\'s umbrella?',['blue','red','yellow'],1],['Where was the puppy?',['under a bench','on a tree','in a car'],0],['Why was Rani happy?',['She got a new toy','She helped the puppy','It stopped raining'],1]]},
{t:'The Robot Who Wanted to Dance',ic:'🤖',lv:'Class 3–5',pages:[['In a busy science lab lived a small robot called Bolt. Bolt could carry boxes, count numbers and switch on lights.','🤖🔬'],['But Bolt had a secret wish: he wanted to dance like the children in the music room.','🤖💭💃'],['Every evening Bolt tried. Beep, clank, bump! He fell down again and again.','🤖💥'],['A girl named Isha saw him. "Dancing is like a pattern," she said. "Step, step, turn. Let\'s practise slowly."','👧🤖'],['Bolt practised every day. Step, step, turn. Slowly, his moves became smooth.','🤖🎶'],['On Annual Day, Bolt danced on stage with Isha. Everyone clapped. Bolt learnt that practice makes progress.','🤖👧🎉']],
q:[['Where did Bolt live?',['in a music room','in a science lab','in a garden'],1],['What did Isha say dancing is like?',['a pattern','a race','a game of chess'],0],['What is the lesson of the story?',['Robots cannot dance','Practice makes progress','Never try new things'],1]]}
],
/* Original action rhymes (written for Saurabh Eduverse). */
rhymes:[
{t:'Good Morning Sun',ic:'🌞',l:['Good morning, sun, so big and bright,','You chase away the dark of night.','I wash my face, I brush my teeth,','I tie my shoes and wear my smile — let\'s eat!']},
{t:'Clap and Count',ic:'👏',l:['Clap one, clap two,','Tap your knee, now touch your shoe.','Clap three, clap four,','Jump up high and touch the floor!','Clap five, now stop —','Spin around and then — hop, hop!']},
{t:'My Green Garden',ic:'🌱',l:['I plant a seed, I give it rain,','The sun comes out to help again.','A tiny shoot, a leaf, a flower —','My garden grows with every hour!']}
],
/* Simple grammar for kids: [title, explanation, examples] */
grammar:[
['a or an?','Use "an" before a, e, i, o, u sounds. Use "a" before other sounds.',['a cat','an apple','a dog','an egg','an umbrella','a ball']],
['One or many?','Add "s" to show many.',['one pen → two pens','one cat → three cats','one book → four books']],
['This and that','"This" is near me. "That" is far from me.',['This is my bag.','That is a bird in the sky.']],
['Action words','Action words tell what we do.',['I run.','She sings.','They play.','We jump.']],
['Describing words','Describing words tell how something looks or feels.',['a big elephant','a small ant','a red rose','a soft pillow']],
['in, on, under','These words tell where something is.',['The cat is on the mat.','The ball is under the table.','The fish is in the bowl.']]
]
};
Object.assign(window.EA_KIDS,{
twisters:['Six slippery snails slid slowly seaward.','Red lorry, yellow lorry, red lorry, yellow lorry.','Pinku picks plump pink plums.','Betty bought a bit of better butter.','Five frantic frogs fled from fifty fierce fish.','Ravi rolled a round red rubber ring.','Fresh fried fish, fish fresh fried.','A tiny tiger tied a tie tighter.'],
riddles:[['What has hands but cannot clap?','A clock ⏰'],['What has keys but cannot open locks?','A piano 🎹'],['What gets wetter the more it dries?','A towel 🧺'],['What has a neck but no head?','A bottle 🍾'],['I have many teeth but I cannot bite. What am I?','A comb'],['What goes up but never comes down?','Your age 🎂'],['What has one eye but cannot see?','A needle 🪡'],['What can you catch but not throw?','A cold 🤧'],['What has legs but cannot walk?','A table 🪑'],['Why did the student bring a ladder to class?','Because she wanted to go to high school! 🪜']],
search:[['CAT','DOG','COW','HEN','PIG','OWL'],['RED','BLUE','PINK','GREEN','GOLD','GREY'],['SUN','RAIN','SNOW','WIND','CLOUD','STORM'],['APPLE','MANGO','PEAR','LIME','PLUM','FIG']],
colour:[{t:'House',d:'M60 150 L150 70 L240 150 Z|M80 150 H220 V260 H80 Z|M135 200 H165 V260 H135 Z|M95 170 H125 V200 H95 Z|M175 170 H205 V200 H175 Z|M20 260 H280 V290 H20 Z|M240 30 a20 20 0 1 0 0.1 0 Z'},
{t:'Fish',d:'M60 150 Q140 70 220 150 Q140 230 60 150 Z|M220 150 L270 110 L270 190 Z|M100 145 a8 8 0 1 0 0.1 0 Z|M140 110 Q160 150 140 190|M170 105 Q190 150 170 195'},
{t:'Flower',d:'M150 140 a20 20 0 1 0 0.1 0 Z|M150 80 a25 25 0 1 0 0.1 0 Z|M150 200 a25 25 0 1 0 0.1 0 Z|M90 140 a25 25 0 1 0 0.1 0 Z|M210 140 a25 25 0 1 0 0.1 0 Z|M146 185 H154 V280 H146 Z|M150 240 Q190 220 200 250 Q170 260 150 240 Z'}]
});
