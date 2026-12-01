/* Saurabh Eduverse English Academy — Grammar course, part 1 (A1–A2).
   Original lessons written for Saurabh Eduverse. Status: Teacher reviewed (Saurabh Sharma, 1 Dec 2026).
   Format: {id, lv, t (title), hi (Hindi title), learn (HTML), eg (examples), mis ([wrong, right, why]), q ([question, [options], answerIndex, explanation])} */
window.EA_G = (window.EA_G || []).concat([
{id:'nouns',lv:'A1',t:'Nouns: singular and plural',hi:'संज्ञा: एकवचन और बहुवचन',
learn:`<p>A <b>noun</b> is the name of a person, place, animal, thing or idea: <i>Riya, Delhi, dog, pen, happiness</i>.</p>
<table><tr><th>Rule</th><th>Singular → Plural</th></tr>
<tr><td>Most nouns: add <b>-s</b></td><td>book → books, girl → girls</td></tr>
<tr><td>Ending in -s, -ss, -sh, -ch, -x, -z: add <b>-es</b></td><td>bus → buses, box → boxes, watch → watches</td></tr>
<tr><td>Consonant + y: y → <b>-ies</b></td><td>baby → babies, city → cities</td></tr>
<tr><td>Vowel + y: add <b>-s</b></td><td>boy → boys, day → days</td></tr>
<tr><td>Many -f / -fe: → <b>-ves</b></td><td>knife → knives, leaf → leaves (but roof → roofs)</td></tr>
<tr><td>Irregular</td><td>man → men, child → children, foot → feet, tooth → teeth, mouse → mice, person → people</td></tr>
<tr><td>Same in both</td><td>sheep, deer, fish (usually)</td></tr></table>
<p><b>Countable</b> nouns can be counted (one apple, two apples). <b>Uncountable</b> nouns cannot: <i>water, rice, milk, advice, information, furniture, luggage</i> — no plural, no "a/an".</p>`,
eg:['There are three <b>boxes</b> on the table.','The <b>children</b> are playing.','Can you give me some <b>information</b>?'],
mis:[['I have many homeworks.','I have a lot of homework.','Homework is uncountable.'],['She gave me an advice.','She gave me some advice / a piece of advice.','Advice is uncountable.'],['Two mans came.','Two men came.','Man → men (irregular).']],
q:[['The plural of "knife" is ___.',['knifes','knives','knifs','knive'],1,'-fe → -ves: knives.'],
['Which word is uncountable?',['chair','apple','furniture','table'],2,'Furniture is uncountable.'],
['Plural of "city":',['citys','cityes','cities','city'],2,'Consonant + y → -ies.'],
['I saw five ___ in the field.',['sheeps','sheep','sheepes','sheepies'],1,'Sheep has the same form in plural.'],
['Plural of "tooth":',['tooths','teeth','teeths','toothes'],1,'Irregular: tooth → teeth.'],
['Choose the correct sentence.',['I need an information.','I need informations.','I need some information.','I need a informations.'],2,'Information is uncountable: some information.']]},

{id:'articles',lv:'A1',t:'Articles: a, an, the',hi:'आर्टिकल: a, an, the',
learn:`<p><b>a / an</b> = one, any (first mention, singular countable). <b>the</b> = a specific one both people know.</p>
<ul><li><b>a</b> before a consonant <u>sound</u>: a book, a university (/juː/), a one-rupee coin.</li>
<li><b>an</b> before a vowel <u>sound</u>: an apple, an hour (h is silent), an MLA (/em/), an honest man.</li>
<li><b>the</b>: something already mentioned or unique: <i>I bought a pen. <u>The</u> pen is blue. The sun, the Earth, the Ganga, the Himalayas, the Taj Mahal.</i></li>
<li><b>the</b> with superlatives and ordinals: the best, the first.</li>
<li><b>No article</b> with most names of people, countries, cities, meals, games, languages: <i>India, Mumbai, breakfast, cricket, English</i> (but <i>the USA, the UK</i>).</li></ul>`,
eg:['She is <b>an</b> engineer.','<b>The</b> moon looks bright tonight.','We play cricket after school.'],
mis:[['He is a honest boy.','He is an honest boy.','"Honest" starts with a vowel sound.'],['I play the football.','I play football.','No article before games.'],['Sun rises in east.','The sun rises in the east.','Unique things take "the".']],
q:[['She waited for ___ hour.',['a','an','the','no article'],1,'"Hour" begins with a vowel sound.'],
['He studies at ___ university in Pune.',['a','an','the','no article'],0,'"University" begins with /j/ (consonant sound).'],
['___ Ganga is a holy river.',['A','An','The','no article'],2,'Rivers take "the".'],
['Mount Everest is ___ highest peak in the world.',['a','an','the','no article'],2,'Superlatives take "the".'],
['I had ___ breakfast at 7.',['a','an','the','no article'],3,'No article before meals in general.'],
['I saw ___ elephant. ___ elephant was huge.',['a / The','an / The','an / An','the / A'],1,'First mention "an", then "the".']]},

{id:'pronouns',lv:'A1',t:'Pronouns',hi:'सर्वनाम',
learn:`<table><tr><th>Subject</th><th>Object</th><th>Possessive adj.</th><th>Possessive pron.</th><th>Reflexive</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself / yourselves</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<p>Use the <b>subject</b> form before a verb (<i>She</i> sings) and the <b>object</b> form after a verb or preposition (Call <i>her</i>; with <i>me</i>). <b>its</b> = belonging to it; <b>it's</b> = it is.</p>`,
eg:['This bag is <b>mine</b>, not <b>yours</b>.','The dog wagged <b>its</b> tail.','They did the project <b>themselves</b>.'],
mis:[['Me and Rahul went home.','Rahul and I went home.','Subject form "I"; put yourself last politely.'],['Between you and I…','Between you and me…','After a preposition use the object form.'],['The cat licked it\'s paw.','The cat licked its paw.','"It\'s" means "it is".']],
q:[['___ is my best friend.',['Him','He','His','Himself'],1,'Subject form before the verb.'],
['Please give the book to ___.',['I','me','my','mine'],1,'After "to" use the object form.'],
['Is this pen ___?',['your','yours','you','yourself'],1,'Possessive pronoun stands alone: yours.'],
['The company changed ___ logo.',['it\'s','its','it','itself'],1,'"Its" shows possession.'],
['She hurt ___ while cooking.',['her','hers','herself','she'],2,'Reflexive: herself.'],
['Our team and ___ will meet at 5.',['their','them','theirs','they'],3,'Part of the subject: they.']]},

{id:'be',lv:'A1',t:'Verb "to be": am, is, are, was, were',hi:'be क्रिया',
learn:`<table><tr><th></th><th>Present</th><th>Past</th></tr>
<tr><td>I</td><td>am</td><td>was</td></tr><tr><td>he / she / it / singular noun</td><td>is</td><td>was</td></tr>
<tr><td>you / we / they / plural noun</td><td>are</td><td>were</td></tr></table>
<p><b>Negative:</b> is not (isn't), are not (aren't), was not (wasn't), were not (weren't). I am not (I'm not).</p>
<p><b>Question:</b> put the verb first — <i>Are you ready? Was she at school?</i></p>
<p><b>there is / there are</b>: There <u>is</u> a book. There <u>are</u> two books.</p>`,
eg:['I <b>am</b> a student.','They <b>were</b> late yesterday.','There <b>are</b> forty children in our class.'],
mis:[['I is happy.','I am happy.','"I" takes "am".'],['The students was tired.','The students were tired.','Plural subject → were.'],['There is many people.','There are many people.','"People" is plural.']],
q:[['My parents ___ teachers.',['is','am','are','was'],2,'Plural subject.'],
['I ___ at home yesterday.',['am','was','were','is'],1,'Past of "am" is "was".'],
['___ your sister in Class 8?',['Are','Am','Is','Were'],2,'Singular subject: Is.'],
['There ___ some milk in the fridge.',['are','is','were','am'],1,'Milk is uncountable → is.'],
['We ___ not hungry now.',['is','are','was','am'],1,'We → are.'],
['___ they at the match last night?',['Was','Is','Were','Are'],2,'Past, plural → were.']]},

{id:'presentsimple',lv:'A1',t:'Present simple',hi:'साधारण वर्तमान काल',
learn:`<p>Use it for <b>habits, routines, facts and timetables</b>: <i>I walk to school. Water boils at 100 °C. The train leaves at 6.</i></p>
<p><b>He / she / it</b> → add <b>-s / -es</b>: plays, goes, watches, studies, has.</p>
<p><b>Negative:</b> do not (don't) / does not (doesn't) + base verb — <i>She doesn't like tea.</i></p>
<p><b>Question:</b> Do / Does + subject + base verb — <i>Does he play chess?</i></p>
<p>Time words: always, usually, often, sometimes, never, every day, on Mondays.</p>`,
eg:['My mother <b>gets up</b> at 5 every day.','The Earth <b>goes</b> round the Sun.','<b>Do</b> you <b>speak</b> Gujarati?'],
mis:[['She go to school by bus.','She goes to school by bus.','He/she/it takes -s/-es.'],['He doesn\'t plays.','He doesn\'t play.','After does/doesn\'t, use the base verb.'],['Does she likes mangoes?','Does she like mangoes?','Base verb after "does".']],
q:[['Ravi ___ football every evening.',['play','plays','playing','is play'],1,'He → plays.'],
['Water ___ at 0 °C.',['freeze','freezes','is freezing','froze'],1,'Scientific fact, singular subject.'],
['They ___ like spicy food.',['doesn\'t','don\'t','isn\'t','aren\'t'],1,'They → don\'t.'],
['___ your father work in a bank?',['Do','Is','Does','Are'],2,'Singular subject → Does.'],
['She ___ her homework after dinner.',['do','does','doing','dids'],1,'She → does.'],
['Which is correct?',['He watchs TV.','He watches TV.','He watching TV.','He watch TV.'],1,'Verbs ending in -ch take -es.']]},

{id:'presentcont',lv:'A1',t:'Present continuous',hi:'अपूर्ण वर्तमान काल',
learn:`<p>Form: <b>am / is / are + verb-ing</b>.</p>
<p>Use it for actions happening <b>now</b> or around now, temporary situations and fixed future plans: <i>I am reading. She is staying with her aunt this week. We are visiting Jaipur next Sunday.</i></p>
<p>Spelling: make → making, run → running, sit → sitting, lie → lying.</p>
<p><b>State verbs</b> are not normally used in -ing form: know, like, love, want, need, believe, understand, belong. ✗ <i>I am knowing</i> → ✓ <i>I know</i>.</p>`,
eg:['Look! It <b>is raining</b>.','The children <b>are playing</b> in the park.','I <b>am meeting</b> my teacher tomorrow.'],
mis:[['I am understanding the lesson.','I understand the lesson.','"Understand" is a state verb.'],['She is sing now.','She is singing now.','be + verb-ing.'],['They playing.','They are playing.','The helping verb "are" is needed.']],
q:[['Listen! Someone ___ at the door.',['knock','knocks','is knocking','knocked'],2,'Action happening now.'],
['We ___ dinner right now.',['have','are having','has','had'],1,'"Right now" → present continuous.'],
['I ___ the answer.',['am knowing','know','knowing','am know'],1,'State verb: know.'],
['She ___ to Delhi next Monday (it is booked).',['flies','is flying','fly','flew'],1,'Fixed future plan.'],
['Spelling of "swim" + ing:',['swiming','swimming','swimeing','swimmming'],1,'Double the final consonant.'],
['Why ___ you crying?',['is','are','do','am'],1,'You → are.']]},

{id:'pastsimple',lv:'A2',t:'Past simple',hi:'साधारण भूतकाल',
learn:`<p>Use it for <b>finished actions at a finished time</b>: yesterday, last week, in 2020, two days ago.</p>
<p><b>Regular verbs</b> + -ed: walked, played, studied, stopped. <b>Irregular verbs</b> must be learnt: go → went, see → saw, eat → ate, write → wrote, buy → bought, take → took, come → came.</p>
<p><b>Negative and question</b> use <b>did</b> + base verb: <i>I didn't go. Did you see it?</i></p>`,
eg:['We <b>visited</b> the museum last Sunday.','She <b>wrote</b> a letter yesterday.','<b>Did</b> you <b>finish</b> the project?'],
mis:[['I didn\'t went.','I didn\'t go.','After "did" use the base verb.'],['Did she bought it?','Did she buy it?','Base verb after "did".'],['Yesterday I go to the market.','Yesterday I went to the market.','Finished past time → past simple.']],
q:[['Last year we ___ to Shimla.',['go','goes','went','gone'],2,'Irregular past: went.'],
['She ___ a new bag yesterday.',['buyed','bought','buys','buy'],1,'buy → bought.'],
['I ___ the film. It was boring.',['didn\'t liked','not liked','didn\'t like','don\'t liked'],2,'didn\'t + base verb.'],
['___ you call your grandmother?',['Do','Did','Does','Were'],1,'Past question → Did.'],
['Past of "study":',['studyed','studied','studed','studyied'],1,'Consonant + y → -ied.'],
['They ___ the match two days ago.',['win','won','wins','winned'],1,'win → won.']]},

{id:'future',lv:'A2',t:'Future: will and going to',hi:'भविष्य काल: will और going to',
learn:`<p><b>will + base verb</b>: decisions made now, promises, offers, predictions based on opinion. <i>I'll help you. I think India will win.</i></p>
<p><b>am/is/are going to + base verb</b>: plans already decided; predictions from present evidence. <i>I'm going to study medicine. Look at the clouds — it's going to rain.</i></p>
<p>After <b>when, if, as soon as, before, after</b> (about the future) use the present simple: <i>I'll call you <u>when</u> I <u>reach</u>.</i> (not "when I will reach")</p>`,
eg:['The phone is ringing — I<b>\'ll</b> get it.','We <b>are going to</b> paint our house next month.','I will tell him when he <b>comes</b>.'],
mis:[['I will call you when I will reach.','I will call you when I reach.','Present simple after "when" for the future.'],['Look! The bus will crash!','Look! The bus is going to crash!','Evidence now → going to.']],
q:[['It\'s cold. I ___ close the window.',['am going to','will','going','would'],1,'Decision made now.'],
['She has bought paint. She ___ paint her room.',['will','is going to','goes','is go'],1,'Plan already decided.'],
['Look at those clouds! It ___.',['will rain','is going to rain','rains','rained'],1,'Prediction from evidence.'],
['I\'ll phone you as soon as I ___ home.',['will get','get','got','am getting'],1,'Present simple after "as soon as".'],
['Don\'t worry, I ___ tell anyone.',['won\'t','am not going','don\'t','not will'],0,'Promise → won\'t.'],
['I think it ___ a great match.',['will be','is being','be','was'],0,'Opinion-based prediction.']]},

{id:'prepositions',lv:'A2',t:'Prepositions of time and place',hi:'पूर्वसर्ग: समय और स्थान',
learn:`<table><tr><th></th><th>Time</th><th>Place</th></tr>
<tr><td><b>at</b></td><td>exact time, festivals, night: at 6 o'clock, at Diwali, at night, at the weekend</td><td>a point: at the door, at the bus stop, at school</td></tr>
<tr><td><b>on</b></td><td>days and dates: on Monday, on 15 August, on my birthday</td><td>a surface: on the table, on the wall, on the 2nd floor</td></tr>
<tr><td><b>in</b></td><td>months, years, seasons, parts of day: in May, in 2026, in winter, in the morning</td><td>inside / big areas: in the box, in Gujarat, in the classroom</td></tr></table>
<p>Other: <b>since</b> (starting point: since 2020), <b>for</b> (length: for two hours), <b>between</b> (two), <b>among</b> (more than two), <b>under, above, behind, in front of, next to</b>.</p>`,
eg:['The class starts <b>at</b> 8:30 <b>on</b> Mondays.','I was born <b>in</b> March.','The keys are <b>on</b> the table, not <b>in</b> the drawer.'],
mis:[['I will meet you on 5 o\'clock.','I will meet you at 5 o\'clock.','Exact time → at.'],['She was born on 2010.','She was born in 2010.','Years → in.'],['I am living here since five years.','I have been living here for five years.','Length of time → for.']],
q:[['The shop opens ___ 9 a.m.',['in','on','at','by'],2,'Exact time → at.'],
['Independence Day is ___ 15 August.',['in','on','at','for'],1,'Dates → on.'],
['We go to the hills ___ summer.',['at','on','in','since'],2,'Seasons → in.'],
['The picture is ___ the wall.',['in','at','on','into'],2,'Surface → on.'],
['Divide the sweets ___ the four children.',['between','among','in','at'],1,'More than two → among.'],
['I have known her ___ 2019.',['for','since','from','in'],1,'Starting point → since.']]},

{id:'comparatives',lv:'A2',t:'Comparatives and superlatives',hi:'तुलना: comparative और superlative',
learn:`<table><tr><th>Adjective</th><th>Comparative</th><th>Superlative</th></tr>
<tr><td>short (1 syllable): tall</td><td>taller (than)</td><td>the tallest</td></tr>
<tr><td>ending in -e: large</td><td>larger</td><td>the largest</td></tr>
<tr><td>CVC: big, hot</td><td>bigger, hotter</td><td>the biggest, the hottest</td></tr>
<tr><td>-y: happy, easy</td><td>happier</td><td>the happiest</td></tr>
<tr><td>long (2+ syllables): beautiful</td><td>more beautiful</td><td>the most beautiful</td></tr>
<tr><td>irregular: good / bad / far</td><td>better / worse / farther-further</td><td>the best / the worst / the farthest</td></tr></table>
<p><b>as … as</b> for equality: <i>Riya is as tall as Meena.</i> Never use double forms: ✗ <i>more better</i>.</p>`,
eg:['Mumbai is <b>bigger than</b> Pune.','This is <b>the most interesting</b> book I have read.','My handwriting is <b>worse than</b> yours.'],
mis:[['He is more taller than me.','He is taller than me.','Do not use "more" with -er.'],['She is the most cleverest.','She is the cleverest.','Only one superlative form.'],['This is gooder.','This is better.','good → better.']],
q:[['An elephant is ___ than a horse.',['heavy','heavier','heaviest','more heavy'],1,'-y → -ier.'],
['Mount Everest is ___ mountain in the world.',['the higher','the highest','higher','most high'],1,'Superlative with "the".'],
['Today is ___ than yesterday.',['hoter','hotter','more hot','hottest'],1,'Double the t: hotter.'],
['This sum is ___ than the last one.',['difficulter','more difficult','most difficult','difficult'],1,'Long adjective → more.'],
['Her result was ___ than mine.',['gooder','more good','better','best'],2,'good → better.'],
['My bag is as heavy ___ yours.',['than','as','like','so'],1,'as … as.']]},

{id:'modals1',lv:'A2',t:'Modals: can, could, must, should, may',hi:'मोडल: can, could, must, should, may',
learn:`<p>Modals are followed by the <b>base verb</b> (no "to", no -s): <i>She can swim.</i> ✗ <i>She can swims.</i></p>
<ul><li><b>can</b>: ability / permission — I can ride a cycle. Can I go out?</li>
<li><b>could</b>: past ability / polite request — I could read at four. Could you help me?</li>
<li><b>may</b>: formal permission / possibility — May I come in? It may rain.</li>
<li><b>must</b>: strong duty or rule — You must wear a helmet. <b>mustn't</b> = not allowed.</li>
<li><b>have to</b>: outside rule; <b>don't have to</b> = not necessary.</li>
<li><b>should</b>: advice — You should drink more water.</li></ul>`,
eg:['<b>Could</b> you open the window, please?','Students <b>must not</b> use phones in the exam hall.','You <b>don\'t have to</b> bring lunch tomorrow; it is provided.'],
mis:[['He can to speak French.','He can speak French.','No "to" after can.'],['She musts go.','She must go.','Modals never take -s.'],['You mustn\'t come tomorrow (= it is not necessary).','You don\'t have to come tomorrow.','"Mustn\'t" means not allowed.']],
q:[['___ I borrow your pen, please?',['Must','May','Should','Have'],1,'Polite permission.'],
['You look tired. You ___ rest.',['should','mustn\'t','can\'t','may not'],0,'Advice.'],
['Drivers ___ stop at a red light.',['may','could','must','can'],2,'Strong rule.'],
['When I was five, I ___ swim.',['can','could','must','should'],1,'Past ability.'],
['It\'s Sunday. You ___ get up early.',['mustn\'t','don\'t have to','can\'t','shouldn\'t to'],1,'Not necessary.'],
['She can ___ three languages.',['speaks','to speak','speak','speaking'],2,'Base verb after a modal.']]},

{id:'questions',lv:'A2',t:'Asking questions (Wh- and yes/no)',hi:'प्रश्न बनाना',
learn:`<p><b>Yes/No:</b> helping verb + subject + main verb — <i>Do you like it? Is she coming? Can they swim?</i></p>
<p><b>Wh- questions:</b> Wh-word + helping verb + subject + main verb — <i>Where do you live? Why is he late? What did she say?</i></p>
<p>Wh-words: what, which, who, whom, whose, where, when, why, how, how much (uncountable), how many (countable), how often, how long.</p>
<p>When <b>who/what</b> is the <u>subject</u>, no do/does/did: <i>Who broke the glass?</i> (not "Who did break")</p>
<p><b>Indirect questions</b> use statement order: <i>Can you tell me where the station <u>is</u>?</i></p>`,
eg:['<b>How many</b> brothers do you have?','<b>Whose</b> book is this?','Do you know what time it <b>is</b>?'],
mis:[['Where you live?','Where do you live?','Helping verb needed.'],['Who did call you?','Who called you?','"Who" is the subject.'],['Can you tell me where is the bank?','Can you tell me where the bank is?','Indirect question: statement order.']],
q:[['___ milk do we need?',['How many','How much','How often','How long'],1,'Milk is uncountable.'],
['___ do you go to the dentist? — Twice a year.',['How often','How long','When','How much'],0,'Frequency.'],
['___ wrote this poem?',['Who did','Whom','Who','Whose'],2,'Subject question.'],
['Where ___ she work?',['do','does','is','are'],1,'She → does.'],
['Do you know what time ___?',['is it','it is','does it','it'],1,'Indirect: statement order.'],
['___ pen is this? — It\'s Aman\'s.',['Who','Whom','Whose','Which of'],2,'Possession → whose.']]},

{id:'adverbs',lv:'A2',t:'Adjectives and adverbs',hi:'विशेषण और क्रिया-विशेषण',
learn:`<p><b>Adjectives</b> describe nouns: a <u>careful</u> driver, the food is <u>tasty</u>.</p>
<p><b>Adverbs</b> describe verbs, adjectives or other adverbs: she drives <u>carefully</u>, <u>very</u> tasty.</p>
<p>Most adverbs: adjective + <b>-ly</b> (quick → quickly, happy → happily, gentle → gently). Irregular: good → <b>well</b>, fast → fast, hard → hard (<i>hardly</i> = almost not), late → late.</p>
<p>After <b>be, seem, look, feel, taste, smell, sound</b> use an adjective: <i>The soup smells good.</i></p>
<p>Adverbs of frequency go before the main verb but after "be": <i>I <u>always</u> walk. She is <u>never</u> late.</i></p>`,
eg:['He speaks English <b>well</b>.','She is a <b>good</b> speaker.','The cake tastes <b>delicious</b>.'],
mis:[['He plays good.','He plays well.','Describing a verb → adverb.'],['I feel badly.','I feel bad.','After "feel" use an adjective.'],['She always is happy.','She is always happy.','Frequency adverb after "be".']],
q:[['Please drive ___.',['careful','carefully','care','carefuly'],1,'Describes the verb.'],
['She sings very ___.',['good','well','goodly','better'],1,'good → well.'],
['The flowers smell ___.',['sweetly','sweet','sweetness','sweeter than'],1,'Adjective after smell.'],
['He worked ___ and passed.',['hardly','hard','harder than','hardness'],1,'"Hardly" means almost not.'],
['Choose the correct order.',['I go usually by bus.','I usually go by bus.','Usually I go by bus usually.','I go by usually bus.'],1,'Before the main verb.'],
['It was a ___ answer.',['clearly','clear','clearer than','clearness'],1,'Describes the noun.']]}
]);
