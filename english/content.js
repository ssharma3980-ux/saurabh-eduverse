/* English Academy — level test, speaking, pronunciation, vocabulary, reading, writing.
   All original content for Saurabh Eduverse. Status: Teacher reviewed (Saurabh Sharma, 1 Dec 2026). */

/* Level test: 40 gap-fill questions, A1 → C2 (CEFR). [level, question, options, answer] */
window.EA_TEST = [
['A1','My name ___ Aarav.',['am','is','are','be'],1],
['A1','I ___ from India.',['is','are','am','be'],2],
['A1','There are two ___ on the desk.',['book','books','bookes','a book'],1],
['A1','She ___ to school every day.',['walk','walks','walking','is walk'],1],
['A1','___ you like ice cream?',['Does','Is','Do','Are'],2],
['A1','This is ___ orange.',['a','an','the','some'],1],
['A1','We ___ playing now.',['is','am','are','be'],2],
['A2','I ___ to Goa last year.',['go','gone','went','goes'],2],
['A2','He is ___ than his brother.',['tall','taller','tallest','more tall'],1],
['A2','We met ___ Monday morning.',['in','at','on','by'],2],
['A2','You ___ wear a seat belt. It\'s the law.',['must','may','could','might'],0],
['A2','How ___ water do you drink?',['many','much','often','long'],1],
['A2','I\'m tired. I think I ___ go to bed.',['will','am','do','have'],0],
['A2','She didn\'t ___ the email.',['sent','sending','send','sends'],2],
['B1','I ___ here since 2019.',['live','am living','have lived','lived'],2],
['B1','If it ___ tomorrow, we will cancel the trip.',['rains','will rain','rained','rain'],0],
['B1','The novel ___ by Premchand.',['wrote','was written','has wrote','is writing'],1],
['B1','He asked me where I ___.',['live','lived','do live','am living'],1],
['B1','I\'m looking forward to ___ you.',['see','seeing','saw','be seeing'],1],
['B1','The man ___ car was stolen called the police.',['who','which','whose','whom'],2],
['B1','When we arrived, the film ___ already started.',['has','had','was','did'],1],
['B2','If I ___ you, I would accept the offer.',['am','was being','were','will be'],2],
['B2','She must ___ the train; she isn\'t here yet.',['miss','have missed','missed','be missed'],1],
['B2','___ the rain, the match continued.',['Although','Despite','However','Even'],1],
['B2','By next June, I ___ here for ten years.',['will work','will have worked','am working','work'],1],
['B2','The new policy has been heavily criticised; ___, the government defended it.',['moreover','nevertheless','therefore','besides'],1],
['B2','He denied ___ the window.',['to break','breaking','break','broke'],1],
['B2','I\'d rather you ___ smoke in here.',['don\'t','didn\'t','won\'t','not'],1],
['C1','Not only ___ late, but he also forgot the tickets.',['he was','was he','he did','did he be'],1],
['C1','Had I known about the strike, I ___ a taxi.',['would take','would have taken','will take','took'],1],
['C1','The report, ___ findings were published today, is controversial.',['which','whose','that','its'],1],
['C1','It\'s high time the council ___ the roads.',['repairs','repaired','will repair','repair'],1],
['C1','She is ___ to be the best candidate for the post.',['considered','considering','consider','to consider'],0],
['C1','Little ___ that the surprise was for him.',['he knew','did he know','he did know','knew he'],1],
['C2','The minister\'s speech was so ___ that nobody could tell what he really meant.',['equivocal','candid','lucid','concise'],0],
['C2','Her argument, ___ persuasive at first, collapsed under scrutiny.',['albeit','whereas','notwithstanding','however'],0],
['C2','The committee will not ___ any further delays.',['countenance','contend','conceive','concur'],0],
['C2','So ___ was the evidence that the jury reached a verdict in minutes.',['compelling','compelled','compel','compulsion'],0],
['C2','He was ___ to admit his mistake, preferring to blame others.',['loath','loathe','loathing','loathed'],0],
['C2','The two accounts of the event are ___ irreconcilable.',['fundamentally','fundamental','fundament','fundamentalist'],0]
];

/* Spoken English: situations with phrases and a model dialogue. Lines [speaker, text]. */
window.EA_SPEAK = [
{id:'intro',ic:'👋',t:'Introducing yourself',hi:'अपना परिचय देना',lv:'A1',
ph:['Hello, my name is …','I am from …','I study in Class … at …','My hobbies are … and …','Nice to meet you.','Could you tell me a little about yourself?'],
d:[['A','Hi! I\'m Neha. What\'s your name?'],['B','Hello Neha, I\'m Arjun. Nice to meet you.'],['A','Nice to meet you too. Where are you from?'],['B','I\'m from Anand, in Gujarat. And you?'],['A','I\'m from Jaipur. What do you like doing in your free time?'],['B','I love playing chess and reading science fiction.']]},
{id:'school',ic:'🏫',t:'At school — talking to a teacher',hi:'स्कूल में — शिक्षक से बात',lv:'A1',
ph:['May I come in, please?','Excuse me, ma\'am, I have a doubt.','Could you please explain this again?','Sorry, I didn\'t understand the last part.','May I go to the library?','Thank you for helping me.'],
d:[['S','Good morning, sir. May I come in?'],['T','Good morning. Yes, come in. Why are you late?'],['S','I\'m sorry, sir. My bus broke down on the way.'],['T','All right. Sit down and open page 42.'],['S','Sir, could you please explain the second question again?'],['T','Of course. Listen carefully.']]},
{id:'shop',ic:'🛒',t:'Shopping',hi:'खरीदारी',lv:'A2',
ph:['How much does this cost?','Do you have this in a bigger size?','Can I try it on?','Is there any discount?','I\'ll take it, please.','Can I pay by UPI?'],
d:[['C','Excuse me, how much is this T-shirt?'],['S','It\'s four hundred and fifty rupees.'],['C','Do you have it in a medium size?'],['S','Yes, here you are. The trial room is on the left.'],['C','It fits well. Can I pay by UPI?'],['S','Sure, please scan this QR code.']]},
{id:'directions',ic:'🧭',t:'Asking for directions',hi:'रास्ता पूछना',lv:'A2',
ph:['Excuse me, how do I get to …?','Is it far from here?','Go straight and take the second left.','It\'s next to / opposite / behind …','You can\'t miss it.','Could you show me on the map?'],
d:[['A','Excuse me, could you tell me the way to the railway station?'],['B','Sure. Go straight down this road and turn right at the traffic signal.'],['A','Is it far from here?'],['B','No, it\'s about a ten-minute walk. It\'s opposite the post office.'],['A','Thank you so much.'],['B','You\'re welcome.']]},
{id:'restaurant',ic:'🍽️',t:'At a restaurant',hi:'रेस्टोरेंट में',lv:'A2',
ph:['A table for four, please.','Could we see the menu?','I\'d like a masala dosa, please.','Is this dish very spicy?','Could we have the bill, please?','The food was delicious.'],
d:[['W','Good evening. Are you ready to order?'],['C','Yes, I\'d like a paneer tikka and two butter naans, please.'],['W','Anything to drink?'],['C','A sweet lassi, please. Is the paneer very spicy?'],['W','It\'s medium. I can make it mild if you like.'],['C','Mild, please. Thank you.']]},
{id:'phone',ic:'📞',t:'Phone call',hi:'फ़ोन पर बात',lv:'B1',
ph:['Hello, may I speak to …?','This is … speaking.','Could you hold on a moment?','Sorry, the line is not clear.','Can I leave a message?','I\'ll call you back later.'],
d:[['A','Hello, may I speak to Mr Desai, please?'],['B','I\'m sorry, he\'s in a meeting. May I know who\'s calling?'],['A','This is Pooja Shah from Hanifa School.'],['B','Would you like to leave a message?'],['A','Yes, please ask him to call me back after four o\'clock.'],['B','Certainly. I\'ll pass on the message.']]},
{id:'doctor',ic:'🩺',t:'At the doctor\'s',hi:'डॉक्टर के पास',lv:'B1',
ph:['I have a sore throat and a slight fever.','It started two days ago.','I feel dizzy when I stand up.','Do I need to take any tests?','How often should I take this medicine?','Should I avoid any food?'],
d:[['D','What seems to be the problem?'],['P','I\'ve had a headache and a cough since Monday.'],['D','Do you have a fever?'],['P','Yes, a slight one, especially at night.'],['D','It looks like a viral infection. Rest well and drink plenty of fluids.'],['P','Thank you, doctor. When should I come back?']]},
{id:'opinion',ic:'💬',t:'Giving opinions and agreeing',hi:'राय देना और सहमति',lv:'B1',
ph:['In my opinion, …','I strongly believe that …','I see your point, but …','I completely agree with you.','I\'m not sure I agree.','That\'s a good point.'],
d:[['A','Should mobile phones be allowed in school?'],['B','In my opinion, they should be allowed only for study.'],['A','I see your point, but students might get distracted.'],['B','That\'s true. Maybe teachers could collect them during class.'],['A','I completely agree with that idea.'],['B','Great, let\'s suggest it to the principal.']]},
{id:'interview',ic:'💼',t:'Job or admission interview',hi:'इंटरव्यू',lv:'B2',
ph:['Thank you for giving me this opportunity.','My greatest strength is …','I am particularly interested in this role because …','One area I am working to improve is …','In five years, I see myself …','Do you have any questions for us? — Yes, could you tell me …'],
d:[['I','Tell us a little about yourself.'],['C','I recently completed my B.Sc. in Physics, and I enjoy explaining concepts through experiments.'],['I','Why do you want to join our team?'],['C','Your school focuses on activity-based learning, which matches my teaching style.'],['I','What is one weakness you are working on?'],['C','I used to hesitate in public speaking, so I joined a debating club to improve.']]},
{id:'complaint',ic:'📝',t:'Making a polite complaint',hi:'विनम्र शिकायत',lv:'B2',
ph:['I\'m afraid there is a problem with …','I would like to make a complaint about …','I\'d appreciate it if you could …','Could you look into this, please?','I hope this can be resolved soon.','Thank you for your understanding.'],
d:[['C','Excuse me, I\'m afraid there\'s a problem with the laptop I bought last week.'],['S','I\'m sorry to hear that. What seems to be wrong?'],['C','The battery drains within an hour.'],['S','Let me check it. It\'s still under warranty.'],['C','I\'d appreciate it if you could replace it.'],['S','Certainly. We\'ll arrange a replacement by Friday.']]},
{id:'presentation',ic:'🎤',t:'Giving a presentation',hi:'प्रेज़ेंटेशन देना',lv:'B2',
ph:['Good morning, everyone. Today I am going to talk about …','First, … Then, … Finally, …','Let me give you an example.','As you can see on this slide, …','To sum up, …','Thank you for listening. Are there any questions?'],
d:[['P','Good morning, everyone. Today I\'m going to talk about saving water at school.'],['P','First, I\'ll share some facts. Then, I\'ll suggest three simple steps.'],['P','As you can see on this chart, a dripping tap wastes a lot of water every day.'],['P','Let me give you an example from our own school.'],['P','To sum up, small habits can save thousands of litres.'],['P','Thank you for listening. Are there any questions?']]},
{id:'travel',ic:'✈️',t:'Travel and the airport',hi:'यात्रा और एयरपोर्ट',lv:'B1',
ph:['I\'d like to check in for the flight to …','Window seat or aisle seat?','How many bags are you checking in?','Where is gate number …?','My flight has been delayed.','Could you help me with my luggage?'],
d:[['A','Good afternoon. I\'d like to check in for the flight to Bengaluru.'],['B','May I see your ID and booking, please?'],['A','Here you are. Could I have a window seat?'],['B','Sure. How many bags are you checking in?'],['A','Just one. Is the flight on time?'],['B','Yes, boarding starts at 3:15 from gate 12.']]}
];

/* Pronunciation: focus areas with minimal pairs to listen and repeat. */
window.EA_PRON = [
{t:'V and W',tip:'For /v/, touch your top teeth to your lower lip. For /w/, round your lips — no teeth.',p:[['vest','west'],['vine','wine'],['very','wary'],['veil','whale'],['vet','wet']]},
{t:'Short i and long ee',tip:'/ɪ/ is short and relaxed; /iː/ is longer with a smile.',p:[['ship','sheep'],['bit','beat'],['live','leave'],['fill','feel'],['sit','seat']]},
{t:'TH sounds',tip:'Put the tip of your tongue lightly between your teeth. "think" is voiceless; "this" is voiced.',p:[['thin','tin'],['three','tree'],['thank','tank'],['they','day'],['those','doze']]},
{t:'S and SH',tip:'/s/ is a thin hiss; for /ʃ/ round your lips and pull the tongue back.',p:[['sip','ship'],['sea','she'],['sell','shell'],['save','shave'],['sort','short']]},
{t:'Short and long vowels: full / fool',tip:'/ʊ/ is short (full, look); /uː/ is long (fool, food).',p:[['full','fool'],['pull','pool'],['look','Luke'],['should','shoed'],['could','cooed']]},
{t:'Silent letters',tip:'Do not say the letters in brackets.',p:[['(k)nife','(w)rite'],['ca(l)m','ta(l)k'],['(h)onest','(h)our'],['lis(t)en','fas(t)en'],['clim(b)','dou(b)t']]},
{t:'Word stress',tip:'Say the CAPITAL part louder and longer.',p:[['PHO-to-graph','pho-TO-gra-phy'],['e-CO-no-my','e-co-NO-mic'],['PRE-sent (noun)','pre-SENT (verb)'],['RE-cord (noun)','re-CORD (verb)'],['COM-fort-a-ble','de-VE-lop']]}
];

/* Vocabulary: themed sets [word, meaning, Hindi, example]. */
window.EA_VOCAB = [
{t:'Daily routine',ic:'⏰',lv:'A1',w:[['wake up','stop sleeping','जागना','I wake up at six.'],['brush','clean with a brush','ब्रश करना','Brush your teeth twice a day.'],['commute','travel to work or school','आना-जाना','My commute takes 20 minutes.'],['lunch break','time to eat at midday','भोजन अवकाश','We play during the lunch break.'],['chores','small jobs at home','घर के काम','I help with the chores.'],['revise','study again','दोहराना','I revise before tests.'],['punctual','always on time','समय का पाबंद','Be punctual for class.'],['exhausted','very tired','थका हुआ','I was exhausted after the trip.']]},
{t:'School and study',ic:'🎒',lv:'A2',w:[['syllabus','list of topics to study','पाठ्यक्रम','The syllabus has ten chapters.'],['assignment','a task given by a teacher','गृहकार्य/कार्य','Submit the assignment by Friday.'],['attendance','being present','उपस्थिति','Attendance is compulsory.'],['scholarship','money given to a good student','छात्रवृत्ति','She won a scholarship.'],['revise','study again','दोहराना','Revise the formulas daily.'],['curious','eager to know','जिज्ञासु','Scientists are curious people.'],['concept','an idea','अवधारणा','Understand the concept first.'],['diligent','hard-working and careful','मेहनती','He is a diligent student.']]},
{t:'Feelings',ic:'😊',lv:'A2',w:[['delighted','very happy','बहुत खुश','I was delighted with my result.'],['anxious','worried','चिंतित','She felt anxious before the exam.'],['furious','very angry','बहुत गुस्सा','He was furious about the delay.'],['grateful','thankful','आभारी','I am grateful for your help.'],['embarrassed','shy and uncomfortable','शर्मिंदा','I felt embarrassed when I fell.'],['confident','sure of yourself','आत्मविश्वासी','Be confident in the interview.'],['lonely','sad because alone','अकेला','The new boy felt lonely.'],['relieved','free from worry','राहत महसूस','I was relieved to find my phone.']]},
{t:'Environment',ic:'🌍',lv:'B1',w:[['pollution','harmful substances in nature','प्रदूषण','Air pollution is rising.'],['conserve','protect and save','संरक्षण करना','Conserve water and electricity.'],['renewable','that can be replaced naturally','नवीकरणीय','Solar power is renewable.'],['deforestation','cutting down forests','वनों की कटाई','Deforestation harms wildlife.'],['biodegradable','can rot naturally','जैव-अपघटनीय','Use biodegradable bags.'],['emission','gas sent into the air','उत्सर्जन','Car emissions pollute cities.'],['drought','long period without rain','सूखा','The drought hit farmers.'],['sustainable','can continue without harm','टिकाऊ','We need sustainable habits.']]},
{t:'Health',ic:'💪',lv:'B1',w:[['nutritious','good for health','पौष्टिक','Eat nutritious food.'],['symptom','sign of illness','लक्षण','Fever is a symptom.'],['prescription','doctor\'s written order for medicine','पर्चा','Show the prescription at the chemist.'],['immunity','body\'s power to fight disease','रोग-प्रतिरोधक क्षमता','Vaccines build immunity.'],['recover','get better','ठीक होना','She recovered quickly.'],['sedentary','sitting a lot, little exercise','निष्क्रिय (बैठे रहना)','A sedentary life is unhealthy.'],['hygiene','keeping clean','स्वच्छता','Good hygiene stops germs.'],['posture','way you sit or stand','बैठने/खड़े होने का ढंग','Keep a straight posture.']]},
{t:'Work and careers',ic:'💼',lv:'B2',w:[['applicant','person who applies','आवेदक','There were 200 applicants.'],['qualification','exam or skill you have','योग्यता','What are your qualifications?'],['deadline','last date or time','अंतिम तिथि','The deadline is Monday.'],['promotion','move to a higher job','पदोन्नति','She got a promotion.'],['collaborate','work together','मिलकर काम करना','Teams collaborate on projects.'],['negotiate','discuss to reach agreement','मोलभाव/बातचीत करना','They negotiated the salary.'],['resign','leave a job officially','इस्तीफ़ा देना','He resigned last month.'],['entrepreneur','person who starts a business','उद्यमी','She is a young entrepreneur.']]},
{t:'Technology',ic:'💻',lv:'B2',w:[['device','a machine or tool','उपकरण','Charge your device.'],['innovation','a new idea or method','नवाचार','Innovation drives growth.'],['download','copy from the internet','डाउनलोड करना','Download the app.'],['privacy','keeping personal things secret','निजता','Protect your privacy online.'],['update','make newer','अपडेट करना','Update the software.'],['artificial intelligence','computer systems that seem to think','कृत्रिम बुद्धिमत्ता','AI can translate languages.'],['cyberbullying','bullying online','ऑनलाइन धमकाना','Report cyberbullying.'],['obsolete','no longer used','पुराना/अप्रचलित','Floppy disks are obsolete.']]},
{t:'Academic words',ic:'🎓',lv:'C1',w:[['analyse','examine in detail','विश्लेषण करना','Analyse the data carefully.'],['significant','important or large','महत्वपूर्ण','A significant change occurred.'],['hypothesis','idea to be tested','परिकल्पना','Test your hypothesis.'],['evaluate','judge the value','मूल्यांकन करना','Evaluate both arguments.'],['inevitable','certain to happen','अपरिहार्य','Change is inevitable.'],['ambiguous','having more than one meaning','अस्पष्ट/द्विअर्थी','The question was ambiguous.'],['substantiate','support with evidence','प्रमाणित करना','Substantiate your claim.'],['meticulous','extremely careful','अत्यंत सावधान','She keeps meticulous notes.']]}
];

/* Reading: graded passages with questions. */
window.EA_READ = [
{t:'A Day at the Science Fair',lv:'A2',p:`<p>Last Saturday, our school held its annual science fair. More than forty students showed their projects. Kabir and Sana built a small model of a solar-powered water pump. It used a panel the size of a notebook to run a tiny motor.</p><p>Many parents stopped at their table. Kabir explained how sunlight is changed into electricity, and Sana showed how the pump lifted water from one bottle to another. At the end of the day, the judges gave them second prize. "We learnt that even a small idea can solve a real problem," said Sana.</p>`,
q:[['When was the science fair held?',['Last Sunday','Last Saturday','Next Saturday','On Monday'],1],['What did the pump use for power?',['A battery','Sunlight','Wind','Water'],1],['Who explained how sunlight becomes electricity?',['Sana','The judges','Kabir','A parent'],2],['What prize did they win?',['First','Second','Third','No prize'],1]]},
{t:'The Woman Who Planted a Forest',lv:'B1',p:`<p>In a dry village, an elderly woman began planting trees along a dusty road. Her neighbours laughed at first; they said the saplings would never survive the heat. Every morning, however, she carried water in two buckets and cared for each plant as if it were her own child.</p><p>Years passed. The thin saplings became tall trees that gave shade to travellers and homes to birds. The road, once empty, now looked like a green tunnel. Children who had once laughed began helping her, and the village panchayat named the road after her. Her story shows that patience and steady effort can change a whole community.</p>`,
q:[['How did the neighbours react at first?',['They helped her','They laughed','They gave money','They ignored the road'],1],['What does "saplings" mean?',['Old trees','Young trees','Seeds','Flowers'],1],['What did the road look like later?',['A desert','A green tunnel','A river','A market'],1],['What is the main message?',['Trees need no water','Patience and effort can change a community','Villages are dry','Roads should be wide'],1]]},
{t:'Should Homework Be Banned?',lv:'B2',p:`<p>Few school topics divide opinion as sharply as homework. Supporters argue that regular practice outside the classroom strengthens memory and builds self-discipline. They point out that skills such as solving equations or writing essays improve only with repetition.</p><p>Critics, on the other hand, claim that excessive homework leads to stress, reduces time for play and family, and may widen the gap between students who have support at home and those who do not. Some researchers suggest that the quality of homework matters far more than the quantity: short, purposeful tasks that review the day's learning appear to be more effective than long worksheets.</p><p>Perhaps the real question is not whether homework should exist, but how it can be designed to help every learner.</p>`,
q:[['What do supporters say homework builds?',['Stress','Self-discipline','Inequality','Boredom'],1],['According to critics, homework may widen the gap between…',['teachers and parents','students with and without support at home','boys and girls','cities and villages'],1],['What do some researchers say matters more?',['Quantity','Quality','Length','Difficulty'],1],['What is the writer\'s final view?',['Ban homework completely','Give more homework','Design homework better','Homework is useless'],2]]}
];

/* Writing: formats with structure, useful phrases and a model. */
window.EA_WRITE = [
{t:'Informal letter / email to a friend',lv:'A2',s:['Greeting: Dear Riya, / Hi Riya,','Opening: Hope you are doing well.','Body: news, invitation or reply (2–3 short paragraphs)','Closing: Write back soon. / Take care.','Sign off: Love, / Best wishes, + your name'],
m:`Dear Riya,\n\nHope you and your family are well. I'm writing to invite you to my birthday party next Sunday at 5 p.m.\n\nWe are planning games, music and a small treasure hunt in the garden. My mother is making her famous pav bhaji!\n\nPlease let me know if you can come.\n\nLove,\nAnanya`},
{t:'Formal letter (to the principal / editor)',lv:'B1',s:['Sender\'s address and date','Receiver\'s designation and address','Subject: one clear line','Salutation: Sir / Madam,','Body: purpose → details → request','Closing: Yours faithfully / Yours sincerely,','Name (and class/designation)'],
m:`The Principal\nHanifa School, Borsad\n\n1 December 2026\n\nSubject: Request to start an English speaking club\n\nRespected Sir,\n\nI am a student of Class 9-A. I wish to request permission to start an English speaking club that would meet every Saturday for one hour.\n\nThe club would help students practise conversation, debates and presentations. Our English teacher has kindly agreed to guide us.\n\nI request you to grant permission and allot a room for the activity.\n\nYours faithfully,\nArjun Patel\nClass 9-A`},
{t:'Paragraph / short essay',lv:'B1',s:['Topic sentence: the main idea in one line','Supporting sentences: reasons, facts, examples','Linkers: firstly, moreover, for example, however','Concluding sentence: sum up or give your view'],
m:`Reading every day is one of the best habits a student can build. Firstly, it improves vocabulary and writing skills without much effort. Moreover, stories and articles help us understand people and places we may never visit. For example, a book about space can inspire a child to study science. However, it is important to choose books that match our level and interests. In short, a few pages a day can make us smarter, calmer and more creative.`},
{t:'Notice',lv:'A2',s:['Name of the school/organisation','NOTICE (in a box)','Date','Heading','What, when, where, who, how — briefly (about 50 words)','Name and designation of the writer'],
m:`HANIFA SCHOOL, BORSAD\nNOTICE\n1 December 2026\n\nINTER-HOUSE QUIZ COMPETITION\n\nAn inter-house quiz competition will be held on 10 December 2026 at 10 a.m. in the school auditorium. Each house may send a team of three students from Classes 6–10. Interested students should give their names to their house teachers by 5 December.\n\nAarav Shah\nSecretary, Quiz Club`},
{t:'Formal email',lv:'B2',s:['Subject: clear and specific','Greeting: Dear Mr/Ms Surname,','First line: purpose of the email','Details in short paragraphs','Polite request or next step','Closing: Kind regards, + full name and contact'],
m:`Subject: Request for internship information\n\nDear Ms Mehta,\n\nI am a second-year B.Sc. student and I am writing to ask about summer internships at your laboratory.\n\nI have completed courses in organic chemistry and data analysis, and I am keen to gain practical research experience.\n\nCould you please let me know whether any positions are available and how to apply?\n\nKind regards,\nKavya Joshi\nkavya.joshi@example.com`}
];

/* Listening: dictation sentences by level and short audio passages with questions. */
window.EA_LISTEN = {
dict:[
['A1','I have a red bag.'],['A1','My father is a doctor.'],['A1','We go to school by bus.'],['A1','The cat is under the table.'],
['A2','She bought three mangoes yesterday.'],['A2','Can you open the window, please?'],['A2','My brother is taller than me.'],['A2','We will visit our grandparents on Sunday.'],
['B1','I have been learning English for two years.'],['B1','If it rains tomorrow, the match will be cancelled.'],['B1','The book was written by a famous Indian author.'],['B1','She asked me where I had kept the keys.'],
['B2','Despite the heavy traffic, we reached the station on time.'],['B2','The results will be announced at the end of the month.'],['B2','He must have forgotten about the meeting.'],['B2','Not only did she win the race, but she also broke the record.']],
audio:[
{t:'Announcement at school',lv:'A2',s:'Good morning, students. Tomorrow is Sports Day. Please come to school by seven thirty in your house T-shirts. Bring a water bottle and a cap. Parents are welcome to watch the events from ten o\'clock. Lunch will be served in the canteen at one.',
q:[['What is happening tomorrow?',['An exam','Sports Day','A trip','A holiday'],1],['What time should students arrive?',['7:00','7:30','10:00','1:00'],1],['What should students bring?',['A book and pen','A water bottle and a cap','Lunch','Money'],1],['When can parents watch?',['From 7:30','From 10:00','From 1:00','They cannot'],1]]},
{t:'Phone message',lv:'B1',s:'Hi Meera, this is Rohan. I\'m calling about our science project. The library is closed on Saturday, so let\'s meet at my house instead, at four in the afternoon. Could you bring the chart paper and your laptop? I\'ll arrange the batteries and wires. Call me back if four o\'clock doesn\'t suit you.',
q:[['Why are they not meeting at the library?',['It is too far','It is closed on Saturday','It is noisy','They don\'t like it'],1],['Where will they meet?',['At school','At Meera\'s house','At Rohan\'s house','In a park'],2],['What should Meera bring?',['Batteries and wires','Chart paper and a laptop','Food','Books'],1],['What should Meera do if 4 o\'clock is not good?',['Come at 5','Call Rohan back','Send an email','Go to the library'],1]]},
{t:'Radio weather report',lv:'B2',s:'And now the weather. Light showers are expected across Gujarat this evening, with heavier rain likely along the coast overnight. Temperatures will drop by about three degrees, reaching a low of nineteen. Fishermen are advised not to go out to sea until Thursday morning, when the winds are expected to calm down. The weekend should be sunny and pleasant.',
q:[['Where is heavier rain likely?',['Inland','Along the coast','In the mountains','Nowhere'],1],['What will the lowest temperature be?',['16','19','22','3'],1],['Who is given advice?',['Students','Farmers','Fishermen','Drivers'],2],['What will the weekend be like?',['Rainy','Stormy','Sunny and pleasant','Cold and windy'],2]]}]
};
