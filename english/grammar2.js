/* English Academy — Grammar course, part 2 (B1–C1). Original. Status: Teacher reviewed (Saurabh Sharma, 1 Dec 2026). */
window.EA_G = (window.EA_G || []).concat([
{id:'presentperfect',lv:'B1',t:'Present perfect',hi:'पूर्ण वर्तमान काल',
learn:`<p>Form: <b>have / has + past participle</b> (done, gone, seen, written, finished).</p>
<p>Use it for: (1) experiences in life — <i>I have visited Agra.</i> (2) past actions with a result now — <i>I have lost my key</i> (I don't have it). (3) unfinished time — <i>She has lived here for ten years / since 2016.</i></p>
<p>Common words: ever, never, already, yet, just, so far, for, since.</p>
<p><b>Not</b> with a finished time: ✗ <i>I have seen him yesterday</i> → ✓ <i>I saw him yesterday.</i></p>
<p><b>been</b> vs <b>gone</b>: He has <u>been</u> to Goa (and came back). He has <u>gone</u> to Goa (he is there now).</p>`,
eg:['Have you <b>ever eaten</b> sushi?','I <b>have</b> just <b>finished</b> my homework.','We <b>haven\'t met</b> since March.'],
mis:[['I have finished it last night.','I finished it last night.','Finished time → past simple.'],['She has went home.','She has gone home.','Past participle of go = gone.'],['I live here since 2018.','I have lived here since 2018.','Unfinished period → present perfect.']],
q:[['I ___ this film three times.',['saw','have seen','see','am seeing'],1,'Life experience.'],
['She ___ in Surat since 2015.',['lives','lived','has lived','is living'],2,'Unfinished period with since.'],
['They ___ the work yesterday.',['have completed','completed','complete','has completed'],1,'Finished time "yesterday".'],
['Have you finished your project ___?',['already','yet','since','ago'],1,'"Yet" in questions.'],
['Ravi isn\'t here. He ___ to the market.',['has been','has gone','went','goes'],1,'He is still there → gone.'],
['I ___ never ___ a camel.',['have / ridden','has / rode','did / ride','have / rode'],0,'have + past participle (ridden).']]},

{id:'pastcont',lv:'B1',t:'Past continuous and past perfect',hi:'अपूर्ण भूतकाल और पूर्ण भूतकाल',
learn:`<p><b>Past continuous</b> (was/were + -ing): an action in progress at a past moment, often interrupted. <i>I was reading when the light went off.</i></p>
<p><b>Past perfect</b> (had + past participle): the earlier of two past actions. <i>When we reached the station, the train <u>had</u> already <u>left</u>.</i></p>
<p>Use <b>while</b> with the longer action: <i>While she was cooking, the phone rang.</i></p>`,
eg:['At 8 p.m. we <b>were watching</b> the match.','She <b>had finished</b> her work before the guests arrived.','<b>While</b> I <b>was walking</b>, I met an old friend.'],
mis:[['When I reached, the class already started.','When I reached, the class had already started.','Earlier action → past perfect.'],['I was knowing the answer.','I knew the answer.','State verb.']],
q:[['I ___ a bath when the doorbell rang.',['had','was having','have had','am having'],1,'Interrupted action in progress.'],
['By the time the doctor came, the patient ___.',['recovered','had recovered','has recovered','recovers'],1,'Earlier past action.'],
['___ they were playing, it started to rain.',['While','During','Since','For'],0,'While + continuous.'],
['She told me she ___ her purse.',['has lost','had lost','loses','is losing'],1,'Earlier past in reported story.'],
['What ___ you doing at 10 last night?',['did','were','had','was'],1,'You → were.'],
['After he ___ dinner, he went for a walk.',['had eaten','has eaten','eats','was eat'],0,'Earlier action.']]},

{id:'svagreement',lv:'B1',t:'Subject–verb agreement',hi:'कर्ता–क्रिया का मेल',
learn:`<ul><li>Singular subject → singular verb; plural → plural. <i>The boy runs. The boys run.</i></li>
<li>Find the real subject: <i>The box <u>of</u> chocolates <u>is</u> on the table.</i> (subject = box)</li>
<li><b>Each, every, everyone, nobody, either, neither</b> → singular. <i>Everyone is here.</i></li>
<li><b>A and B</b> → plural. <i>Riya and Meena are friends.</i></li>
<li><b>Either/Neither … or/nor</b> → verb agrees with the nearer subject. <i>Neither the teacher nor the students <u>were</u> late.</i></li>
<li><b>Along with / as well as / with</b> do not change the subject. <i>The captain, along with his players, <u>is</u> coming.</i></li>
<li><b>The number of</b> → singular; <b>a number of</b> → plural.</li>
<li>Amounts as one unit → singular: <i>Ten kilometres is a long walk.</i></li></ul>`,
eg:['Each of the students <b>has</b> a book.','A number of people <b>were</b> waiting.','Mathematics <b>is</b> my favourite subject.'],
mis:[['One of my friends live in Pune.','One of my friends lives in Pune.','Subject = one.'],['The teacher, with her students, are going.','The teacher, with her students, is going.','"With" does not add to the subject.']],
q:[['Every student ___ a uniform.',['wear','wears','are wearing','have worn'],1,'Every → singular.'],
['The quality of these mangoes ___ excellent.',['are','is','were','have been'],1,'Subject = quality.'],
['Neither Amit nor his brothers ___ at home.',['is','was','are','has'],2,'Nearer subject "brothers".'],
['Bread and butter ___ my usual breakfast.',['are','is','were','have'],1,'One dish → singular.'],
['The number of accidents ___ increasing.',['are','is','were','have'],1,'The number of → singular.'],
['Physics ___ difficult for some students.',['are','is','were','have'],1,'Subjects ending in -ics are singular.']]},

{id:'conditionals',lv:'B1',t:'Conditionals (zero, first, second, third)',hi:'शर्त वाले वाक्य',
learn:`<table><tr><th>Type</th><th>If-clause</th><th>Main clause</th><th>Use</th></tr>
<tr><td>Zero</td><td>present simple</td><td>present simple</td><td>facts: If you heat ice, it melts.</td></tr>
<tr><td>First</td><td>present simple</td><td>will + base</td><td>real future: If it rains, we will stay home.</td></tr>
<tr><td>Second</td><td>past simple</td><td>would + base</td><td>imaginary present: If I had wings, I would fly.</td></tr>
<tr><td>Third</td><td>had + past participle</td><td>would have + past participle</td><td>imaginary past: If she had studied, she would have passed.</td></tr></table>
<p>In formal English use <b>were</b> for all persons in the second conditional: <i>If I were you, I would apologise.</i></p>
<p><b>Unless</b> = if … not: <i>Unless you hurry, you will miss the bus.</i></p>`,
eg:['If you <b>mix</b> red and yellow, you <b>get</b> orange.','If I <b>were</b> the principal, I <b>would</b> start a robotics club.','If we <b>had left</b> earlier, we <b>would have caught</b> the train.'],
mis:[['If it will rain, I will stay.','If it rains, I will stay.','No "will" in the if-clause.'],['If I would know, I would tell you.','If I knew, I would tell you.','Second conditional: past in the if-clause.'],['If he had come, I would help him.','If he had come, I would have helped him.','Third conditional: would have + past participle.']],
q:[['If you ___ water to 100 °C, it boils.',['heat','will heat','heated','would heat'],0,'Zero conditional.'],
['If she ___ hard, she will pass.',['work','works','will work','worked'],1,'First conditional.'],
['If I ___ rich, I would build a school.',['am','was being','were','will be'],2,'Second conditional (were).'],
['If they had invited me, I ___.',['would go','would have gone','will go','went'],1,'Third conditional.'],
['___ you leave now, you will be late.',['If','Unless','When','As'],1,'Unless = if not.'],
['What would you do if you ___ a snake?',['see','saw','will see','had seen'],1,'Second conditional.']]},

{id:'passive',lv:'B1',t:'Active and passive voice',hi:'कर्तृवाच्य और कर्मवाच्य',
learn:`<p>Passive = <b>be (in the right tense) + past participle</b>. The object of the active sentence becomes the subject.</p>
<table><tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
<tr><td>Present simple</td><td>They clean the room.</td><td>The room <b>is cleaned</b>.</td></tr>
<tr><td>Present continuous</td><td>They are cleaning the room.</td><td>The room <b>is being cleaned</b>.</td></tr>
<tr><td>Past simple</td><td>They cleaned the room.</td><td>The room <b>was cleaned</b>.</td></tr>
<tr><td>Present perfect</td><td>They have cleaned the room.</td><td>The room <b>has been cleaned</b>.</td></tr>
<tr><td>Future</td><td>They will clean the room.</td><td>The room <b>will be cleaned</b>.</td></tr>
<tr><td>Modal</td><td>You must clean the room.</td><td>The room <b>must be cleaned</b>.</td></tr></table>
<p>Use the passive when the doer is unknown, obvious or unimportant. Add <b>by + doer</b> only if useful: <i>Gitanjali was written by Tagore.</i></p>`,
eg:['English <b>is spoken</b> in many countries.','The bridge <b>was built</b> in 1990.','Your results <b>will be announced</b> tomorrow.'],
mis:[['The letter was wrote by her.','The letter was written by her.','Use the past participle.'],['The work is doing now.','The work is being done now.','Present continuous passive: is being + PP.']],
q:[['Passive of "Riya writes a letter":',['A letter is written by Riya.','A letter was written by Riya.','A letter is writing by Riya.','A letter written Riya.'],0,'Present simple passive.'],
['The thief ___ by the police yesterday.',['caught','was caught','is caught','has caught'],1,'Past simple passive.'],
['A new hospital ___ in our town now.',['is built','is being built','was built','builds'],1,'Present continuous passive.'],
['The homework must ___ by Friday.',['submit','be submitted','submitted','being submitted'],1,'Modal passive.'],
['Passive of "They have sold the house":',['The house has sold.','The house has been sold.','The house was been sold.','The house is sold by they.'],1,'has been + PP.'],
['Rice ___ in Punjab and West Bengal.',['grows','is grown','is growing by','grown'],1,'Present simple passive.']]},

{id:'reported',lv:'B1',t:'Reported (indirect) speech',hi:'अप्रत्यक्ष कथन',
learn:`<p>When the reporting verb is in the past (said, told, asked), move the tense <b>one step back</b>:</p>
<table><tr><th>Direct</th><th>Reported</th></tr>
<tr><td>am/is → are</td><td>was → were</td></tr><tr><td>present simple</td><td>past simple</td></tr>
<tr><td>present continuous</td><td>past continuous</td></tr><tr><td>past simple / present perfect</td><td>past perfect</td></tr>
<tr><td>will / can / may</td><td>would / could / might</td></tr></table>
<p>Change words: now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that.</p>
<p><b>Questions:</b> asked + if/whether or wh-word + statement order. <i>"Are you ready?" → She asked if I was ready.</i></p>
<p><b>Commands:</b> told/asked + (not) to + verb. <i>"Sit down." → He told me to sit down.</i></p>
<p>No change if the fact is still true: <i>He said the Earth <u>is</u> round.</i></p>`,
eg:['She said, "I am tired." → She said that she <b>was</b> tired.','He asked, "Where do you live?" → He asked me where I <b>lived</b>.','"Don\'t shout," said the teacher. → The teacher told us <b>not to shout</b>.'],
mis:[['He asked me where was I going.','He asked me where I was going.','Statement order.'],['She said me that…','She told me that… / She said that…','"Tell" takes a person; "say" does not.']],
q:[['"I will help you," he said. → He said that he ___ help me.',['will','would','can','shall'],1,'will → would.'],
['"Where are you going?" she asked. → She asked me where ___.',['was I going','I was going','I am going','am I going'],1,'Statement order + backshift.'],
['"Close the door," Mother said. → Mother told me ___ the door.',['close','to close','closed','closing'],1,'told + to + verb.'],
['"Do you like tea?" he asked. → He asked me ___ I liked tea.',['that','if','what','do'],1,'Yes/no question → if/whether.'],
['"I met him yesterday," she said. → She said she had met him ___.',['yesterday','the day before','tomorrow','today'],1,'yesterday → the day before.'],
['The teacher said that the sun ___ in the east.',['rose','rises','had risen','was rising'],1,'Universal truth: no change.']]},

{id:'relative',lv:'B1',t:'Relative clauses (who, which, that, whose, where)',hi:'संबंधवाचक उपवाक्य',
learn:`<ul><li><b>who</b> — people: the girl <u>who</u> won the prize</li><li><b>which</b> — things/animals: the book <u>which</u> I bought</li>
<li><b>that</b> — people or things in defining clauses</li><li><b>whose</b> — possession: the boy <u>whose</u> bag was lost</li>
<li><b>where</b> — places: the town <u>where</u> I was born</li><li><b>when</b> — time: the day <u>when</u> we met</li></ul>
<p><b>Defining</b> clauses give necessary information (no commas). <b>Non-defining</b> clauses add extra information with commas and never use "that": <i>My mother, <u>who</u> is a nurse, works at night.</i></p>`,
eg:['The man <b>who</b> lives next door is a pilot.','This is the school <b>where</b> my father studied.','Delhi, <b>which</b> is the capital, is very crowded.'],
mis:[['The man which came is my uncle.','The man who came is my uncle.','People → who.'],['My father, that is a doctor, …','My father, who is a doctor, …','No "that" in non-defining clauses.']],
q:[['The girl ___ sings well is my cousin.',['which','who','whose','where'],1,'Person → who.'],
['This is the pen ___ I lost.',['who','which','whom','where'],1,'Thing → which/that.'],
['That\'s the boy ___ father is a pilot.',['who','whose','which','whom'],1,'Possession → whose.'],
['I remember the village ___ I grew up.',['which','where','who','when'],1,'Place → where.'],
['Mumbai, ___ is on the coast, gets heavy rain.',['that','which','who','where'],1,'Non-defining → which.'],
['Do you know the reason ___ he left?',['why','where','which','whose'],0,'Reason → why.']]},

{id:'gerund',lv:'B1',t:'Gerunds and infinitives',hi:'gerund (-ing) और infinitive (to + verb)',
learn:`<p>Some verbs are followed by <b>-ing</b>: enjoy, finish, avoid, mind, practise, suggest, keep, give up, look forward to. <i>I enjoy reading.</i></p>
<p>Some by <b>to + verb</b>: want, decide, hope, plan, promise, agree, refuse, learn, need, would like. <i>She decided to leave.</i></p>
<p>After a <b>preposition</b>, always -ing: <i>good at drawing, interested in learning, before leaving.</i></p>
<p>Meaning changes: <b>stop</b> doing (quit) vs stop to do (pause in order to); <b>remember</b> doing (memory) vs remember to do (don't forget).</p>`,
eg:['I am looking forward to <b>meeting</b> you.','He promised <b>to call</b> me.','She stopped <b>to drink</b> water. / She stopped <b>eating</b> junk food.'],
mis:[['I look forward to meet you.','I look forward to meeting you.','"To" here is a preposition.'],['She avoided to answer.','She avoided answering.','avoid + -ing.']],
q:[['I enjoy ___ cricket.',['to play','playing','play','played'],1,'enjoy + -ing.'],
['They decided ___ a picnic.',['having','to have','have','had'],1,'decide + to.'],
['She is good at ___.',['to draw','drawing','draw','drew'],1,'Preposition + -ing.'],
['Remember ___ the lights before you leave.',['switching off','to switch off','switch off','switched off'],1,'Don\'t forget → to do.'],
['He gave up ___ sugar.',['to eat','eating','eat','ate'],1,'give up + -ing.'],
['Would you like ___ some tea?',['having','to have','have','had'],1,'would like + to.']]},

{id:'tensesreview',lv:'B2',t:'All 12 tenses — complete chart',hi:'सभी 12 काल — पूरा चार्ट',
learn:`<table><tr><th></th><th>Simple</th><th>Continuous</th><th>Perfect</th><th>Perfect continuous</th></tr>
<tr><td><b>Present</b></td><td>I write</td><td>I am writing</td><td>I have written</td><td>I have been writing</td></tr>
<tr><td><b>Past</b></td><td>I wrote</td><td>I was writing</td><td>I had written</td><td>I had been writing</td></tr>
<tr><td><b>Future</b></td><td>I will write</td><td>I will be writing</td><td>I will have written</td><td>I will have been writing</td></tr></table>
<p><b>Perfect continuous</b> stresses duration up to a point: <i>She has been studying for three hours</i> (and still is / just stopped). <i>By June, I will have been teaching for ten years.</i></p>
<p><b>Future perfect</b>: completed before a future time — <i>By 9 p.m. I will have finished.</i></p>`,
eg:['It <b>has been raining</b> since morning.','This time tomorrow I <b>will be travelling</b> to Delhi.','By the end of the month she <b>will have completed</b> the course.'],
mis:[['I am studying here since 2022.','I have been studying here since 2022.','Duration up to now → present perfect continuous.']],
q:[['She ___ for two hours. She looks tired.',['runs','has been running','will run','ran'],1,'Duration up to now.'],
['By next year, they ___ the bridge.',['will complete','will have completed','completed','are completing'],1,'Future perfect.'],
['At this time tomorrow, I ___ my exam.',['will write','will be writing','write','wrote'],1,'Future continuous.'],
['He was tired because he ___ all day.',['worked','had been working','has worked','works'],1,'Past perfect continuous.'],
['Which tense: "They had left before we arrived."',['Past simple','Past perfect','Present perfect','Past continuous'],1,'had + past participle.'],
['I ___ this book for a week but haven\'t finished it.',['read','have been reading','had read','will read'],1,'Ongoing duration.']]},

{id:'modals2',lv:'B2',t:'Modals of deduction and past modals',hi:'अनुमान वाले मोडल',
learn:`<p><b>Present deduction:</b> must (sure it is true), might/may/could (possible), can't (sure it is not true). <i>The lights are off — they <u>must</u> be asleep. She <u>can't</u> be at school; it's Sunday.</i></p>
<p><b>Past deduction:</b> must have / might have / can't have + past participle. <i>He must have missed the bus.</i></p>
<p><b>Regret / criticism:</b> should have + PP (it was a good idea but you didn't). <i>You should have told me.</i></p>
<p><b>needn't have + PP</b>: you did it but it was unnecessary.</p>`,
eg:['The ground is wet. It <b>must have rained</b>.','She <b>can\'t have seen</b> us; she was facing the other way.','I <b>should have studied</b> harder.'],
mis:[['He must went home.','He must have gone home.','Past deduction: must have + PP.'],['She mustn\'t be at home (= surely not).','She can\'t be at home.','Negative deduction uses can\'t.']],
q:[['He has a cough and fever. He ___ be ill.',['can\'t','must','needn\'t','shouldn\'t'],1,'Sure it is true.'],
['You ___ have told her; now she is upset.',['shouldn\'t','mustn\'t','can','needn\'t'],0,'Criticism of a past action.'],
['That ___ be Rahul — he is in London.',['must','can\'t','might','should'],1,'Sure it is not true.'],
['I can\'t find my phone. I ___ have left it in the bus.',['might','can\'t','should','mustn\'t'],0,'Possibility in the past.'],
['You ___ brought food; there was plenty.',['mustn\'t have','needn\'t have','can\'t have','shouldn\'t'],1,'Unnecessary past action.'],
['She looks very happy. She ___ have passed.',['must','can\'t','needn\'t','shouldn\'t'],0,'Strong deduction about the past.']]},

{id:'linkers',lv:'B2',t:'Linking words and clauses',hi:'जोड़ने वाले शब्द',
learn:`<table><tr><th>Purpose</th><th>Linkers</th></tr>
<tr><td>Add</td><td>and, also, moreover, furthermore, in addition, besides</td></tr>
<tr><td>Contrast</td><td>but, however, although, though, even though, whereas, despite / in spite of (+ noun / -ing)</td></tr>
<tr><td>Reason</td><td>because, since, as, because of / due to (+ noun)</td></tr>
<tr><td>Result</td><td>so, therefore, as a result, consequently</td></tr>
<tr><td>Purpose</td><td>to, in order to, so that</td></tr>
<tr><td>Time</td><td>when, while, as soon as, until, after, before</td></tr></table>
<p><b>Although + clause</b> but <b>despite + noun/-ing</b>: <i>Although it rained, we played. Despite the rain, we played.</i> Never "although … but".</p>`,
eg:['<b>Despite</b> being tired, she finished the race.','He saved money <b>so that</b> he could buy a cycle.','The roads were blocked; <b>therefore</b>, the school closed early.'],
mis:[['Although he is poor but he is honest.','Although he is poor, he is honest.','Do not use both.'],['Despite it was late, …','Although it was late, … / Despite the late hour, …','Despite + noun, not a clause.']],
q:[['___ the heavy traffic, we reached on time.',['Although','Despite','However','Because'],1,'Despite + noun.'],
['She was ill; ___, she attended the meeting.',['because','however','so that','despite'],1,'Contrast between sentences.'],
['He trained daily ___ he could win.',['so that','despite','although','however'],0,'Purpose.'],
['The match was cancelled ___ the rain.',['because','because of','although','so'],1,'because of + noun.'],
['___ it was cold, he went swimming.',['Despite','Even though','In spite','However'],1,'Even though + clause.'],
['I studied hard; ___, I passed.',['however','therefore','although','despite'],1,'Result.']]},

{id:'inversion',lv:'C1',t:'Advanced structures: inversion, cleft sentences, wish',hi:'उन्नत वाक्य संरचना',
learn:`<p><b>Inversion</b> after negative adverbials (formal): <i>Never <u>have I</u> seen such a sight. Not only <u>did she</u> win, but she also broke the record. Hardly <u>had we</u> arrived when it began to rain. Only then <u>did I</u> understand.</i></p>
<p><b>Cleft sentences</b> for emphasis: <i>It was Riya <u>who</u> solved it. What I need <u>is</u> a break.</i></p>
<p><b>wish / if only</b>: present wish → past simple (<i>I wish I knew</i>); past regret → past perfect (<i>I wish I had listened</i>); annoyance → would (<i>I wish you would stop</i>).</p>
<p><b>It's time + past simple</b>: <i>It's time we left.</i> <b>Would rather + past</b> for others: <i>I'd rather you stayed.</i></p>`,
eg:['<b>Seldom do</b> we see such talent.','<b>It was</b> the coach <b>who</b> made the difference.','I <b>wish</b> I <b>had started</b> earlier.'],
mis:[['Never I have seen this.','Never have I seen this.','Inversion after "never" at the start.'],['I wish I know the answer.','I wish I knew the answer.','Present wish → past simple.']],
q:[['Not only ___ the exam, but she topped it.',['she passed','did she pass','she did pass','passed she'],1,'Inversion: did + subject.'],
['Hardly ___ when the bell rang.',['we had sat','had we sat','we sat','did we sat'],1,'Hardly + had + subject.'],
['I wish I ___ more time now.',['have','had','will have','had had'],1,'Present wish.'],
['If only I ___ to the doctor earlier!',['listen','listened','had listened','would listen'],2,'Past regret.'],
['It\'s high time you ___ seriously.',['study','studied','will study','studying'],1,'It\'s time + past simple.'],
['___ I need is your support.',['That','What','Which','It'],1,'Cleft: What … is.']]},

{id:'punctuation',lv:'B1',t:'Punctuation and capital letters',hi:'विराम चिह्न और बड़े अक्षर',
learn:`<ul><li><b>Capital letters</b>: first word of a sentence, "I", names, places, days, months, languages, festivals, titles: <i>On Monday, Dr Mehta and I went to Kolkata during Durga Puja.</i></li>
<li><b>Full stop (.)</b> ends a statement. <b>Question mark (?)</b> ends a direct question. <b>Exclamation mark (!)</b> shows strong feeling.</li>
<li><b>Comma (,)</b>: lists (pens, pencils and books), after introductory words (However, …), around extra information, before a quote.</li>
<li><b>Apostrophe (')</b>: contractions (don't, it's) and possession (Riya's bag, the students' room, children's park).</li>
<li><b>Quotation marks (" ")</b> for exact words: She said, "I am ready."</li>
<li><b>Colon (:)</b> introduces a list or explanation; <b>semicolon (;)</b> joins two related complete sentences.</li></ul>`,
eg:['Riya\'s brother lives in Pune.','The boys\' hostel is near the gate.','We need three things: water, food and rest.'],
mis:[['i live in surat.','I live in Surat.','Capital I and place names.'],['Its a good idea.','It\'s a good idea.','It\'s = it is.'],['The dog\'s are barking.','The dogs are barking.','Plural, not possession.']],
q:[['Which is correctly punctuated?',['the students\' results are out.','The students\' results are out.','The student\'s\' results are out.','The students results\' are out.'],1,'Plural possession: students\'.'],
['Choose the correct capitals.',['we celebrate holi in march.','We celebrate Holi in March.','We Celebrate holi in march.','we celebrate Holi In March.'],1,'Sentence start, festival, month.'],
['___ raining again.',['Its','It\'s','Its\'','It is\''],1,'It\'s = it is.'],
['The children___ toys were everywhere.',['s','\'s','s\'','es'],1,'Children is already plural → children\'s.'],
['Where is my book___',['.','!','?',','],2,'Direct question.'],
['He said___ "I am late."',[',',';',':','.'],0,'Comma before a quotation.']]},

{id:'phrasal',lv:'B2',t:'Common phrasal verbs',hi:'फ्रेज़ल वर्ब',
learn:`<table><tr><th>Phrasal verb</th><th>Meaning</th><th>Example</th></tr>
<tr><td>look after</td><td>take care of</td><td>She looks after her grandmother.</td></tr>
<tr><td>look up</td><td>search for information</td><td>Look up the word in a dictionary.</td></tr>
<tr><td>give up</td><td>stop trying / quit</td><td>Never give up.</td></tr>
<tr><td>put off</td><td>postpone</td><td>The match was put off.</td></tr>
<tr><td>carry on</td><td>continue</td><td>Carry on with your work.</td></tr>
<tr><td>find out</td><td>discover</td><td>I found out the truth.</td></tr>
<tr><td>get along (with)</td><td>have a good relationship</td><td>I get along with my classmates.</td></tr>
<tr><td>turn down</td><td>refuse; lower volume</td><td>He turned down the offer.</td></tr>
<tr><td>run out of</td><td>have no more</td><td>We ran out of milk.</td></tr>
<tr><td>bring up</td><td>raise a child; mention</td><td>She was brought up in Jaipur.</td></tr>
<tr><td>come across</td><td>find by chance</td><td>I came across an old photo.</td></tr>
<tr><td>set up</td><td>start (a business, system)</td><td>They set up a library.</td></tr></table>`,
eg:['Please <b>turn off</b> the fan.','We have <b>run out of</b> sugar.','I will <b>look into</b> the problem.'],
mis:[['Please switch off it.','Please switch it off.','Pronoun goes in the middle of separable phrasal verbs.']],
q:[['The meeting was ___ till Monday.',['put off','put on','put up','put out'],0,'Postponed.'],
['Who will ___ your dog while you are away?',['look up','look after','look for','look out'],1,'Take care of.'],
['We ___ petrol on the highway.',['ran out of','ran into','ran over','ran up'],0,'Have no more.'],
['I ___ an old letter while cleaning.',['came across','came over','came up','came off'],0,'Found by chance.'],
['She ___ the job offer.',['turned up','turned down','turned in','turned on'],1,'Refused.'],
['Don\'t ___; you are almost there!',['give in to','give up','give out','give away'],1,'Stop trying.']]}
]);
