// Facts for the Space Mission page. Text is [English, Hindi].
// d: diameter km, rot: rotation in hours (negative = backwards), year: orbit in Earth days, g: m/s2,
// au: average distance from the Sun (1 au = 149.6 million km). Moon counts are as announced up to 2025.
export const BODIES = {
  Sun: { n: ['Sun', 'सूर्य'], k: ['Star', 'तारा'], d: 1392700, rot: 609, g: 274, solid: false,
    f: ['A star that makes light by nuclear fusion. It holds more than 99% of all the mass in the Solar System. Never look straight at it.', 'यह एक तारा है जो नाभिकीय संलयन से प्रकाश बनाता है। सौरमंडल का 99% से अधिक द्रव्यमान इसी में है। इसे सीधे कभी न देखें।'],
    v: ['India’s Aditya-L1 has watched the Sun from about 15 lakh km away from Earth since January 2024.', 'भारत का आदित्य-L1 जनवरी 2024 से पृथ्वी से लगभग 15 लाख किमी दूर रहकर सूर्य को देख रहा है।'] },
  Mercury: { n: ['Mercury', 'बुध'], k: ['Rocky planet', 'पथरीला ग्रह'], d: 4879, rot: 1407.6, year: 88, g: 3.7, au: .387, moons: 0,
    f: ['The smallest planet and the closest to the Sun. It has almost no air to hold heat, so days are scorching and nights are freezing.', 'सबसे छोटा और सूर्य के सबसे पास का ग्रह। गर्मी रोकने के लिए हवा लगभग नहीं है, इसलिए दिन झुलसाते हैं और रातें जमा देती हैं।'],
    v: ['NASA’s MESSENGER orbited Mercury from 2011 to 2015.', 'नासा का मैसेंजर 2011 से 2015 तक बुध की परिक्रमा करता रहा।'] },
  Venus: { n: ['Venus', 'शुक्र'], k: ['Rocky planet', 'पथरीला ग्रह'], d: 12104, rot: -5832.5, year: 224.7, g: 8.87, au: .723, moons: 0,
    f: ['The hottest planet. Thick carbon dioxide traps heat, and the surface can melt lead. It spins backwards, and one spin takes longer than its year.', 'सबसे गर्म ग्रह। घनी कार्बन डाइऑक्साइड गर्मी रोक लेती है और सतह पर सीसा भी पिघल सकता है। यह उल्टा घूमता है और इसका एक घूर्णन इसके वर्ष से भी लंबा है।'],
    v: ['NASA’s Magellan mapped Venus through its clouds with radar in the early 1990s.', 'नासा के मैगलन ने 1990 के दशक की शुरुआत में रडार से बादलों के पार शुक्र का नक्शा बनाया।'] },
  Earth: { n: ['Earth', 'पृथ्वी'], k: ['Rocky planet', 'पथरीला ग्रह'], d: 12742, rot: 23.93, year: 365.25, g: 9.8, au: 1, moons: 1,
    f: ['The only place where life is known to exist. Liquid water, air and a magnetic field protect it.', 'एकमात्र स्थान जहाँ जीवन होने की जानकारी है। तरल जल, वायु और चुंबकीय क्षेत्र इसकी रक्षा करते हैं।'],
    v: ['People have lived on the International Space Station, about 400 km up, without a break since November 2000.', 'नवंबर 2000 से लगभग 400 किमी ऊपर अंतरराष्ट्रीय अंतरिक्ष स्टेशन पर मनुष्य लगातार रह रहे हैं।'] },
  Moon: { n: ['Moon', 'चंद्रमा'], k: ['Earth’s natural satellite', 'पृथ्वी का प्राकृतिक उपग्रह'], d: 3475, rot: 655.7, year: 27.3, g: 1.62, au: 1,
    f: ['The same face always points to Earth, because the Moon spins once in the time it takes to go around us once.', 'इसका एक ही भाग हमेशा पृथ्वी की ओर रहता है, क्योंकि चंद्रमा जितने समय में हमारी एक परिक्रमा करता है, उतने ही समय में एक बार घूमता है।'],
    v: ['Chandrayaan-3 made the first landing near the Moon’s south pole on 23 August 2023.', 'चंद्रयान-3 ने 23 अगस्त 2023 को चंद्रमा के दक्षिणी ध्रुव के पास पहली लैंडिंग की।'] },
  Mars: { n: ['Mars', 'मंगल'], k: ['Rocky planet', 'पथरीला ग्रह'], d: 6779, rot: 24.62, year: 687, g: 3.71, au: 1.524, moons: 2,
    f: ['Iron rust colours it red. Dry river beds show that water once flowed here, and Olympus Mons is the tallest volcano known in the Solar System.', 'लोहे की जंग से यह लाल दिखता है। सूखे नदी मार्ग बताते हैं कि यहाँ कभी पानी बहता था। ओलंपस मॉन्स सौरमंडल का सबसे ऊँचा ज्ञात ज्वालामुखी है।'],
    v: ['India’s Mangalyaan reached Mars orbit on 24 September 2014, on the country’s first try.', 'भारत का मंगलयान 24 सितंबर 2014 को पहले ही प्रयास में मंगल की कक्षा में पहुँचा।'] },
  Jupiter: { n: ['Jupiter', 'बृहस्पति'], k: ['Gas giant', 'गैसीय दानव'], d: 139820, rot: 9.93, year: 4331, g: 24.79, au: 5.203, moons: 97, solid: false,
    f: ['The largest planet and the fastest to spin. Its Great Red Spot is a storm wider than Earth.', 'सबसे बड़ा और सबसे तेज़ घूमने वाला ग्रह। इसका ग्रेट रेड स्पॉट पृथ्वी से भी चौड़ा तूफ़ान है।'],
    v: ['NASA’s Juno has been in orbit around Jupiter since July 2016.', 'नासा का जूनो जुलाई 2016 में बृहस्पति की कक्षा में पहुँचा।'] },
  Saturn: { n: ['Saturn', 'शनि'], k: ['Gas giant', 'गैसीय दानव'], d: 116460, rot: 10.56, year: 10747, g: 10.44, au: 9.537, moons: 274, solid: false,
    f: ['Its rings are countless pieces of ice and rock. Saturn’s average density is less than that of water.', 'इसके वलय बर्फ़ और चट्टान के अनगिनत टुकड़े हैं। शनि का औसत घनत्व पानी से भी कम है।'],
    v: ['Cassini studied Saturn from orbit from 2004 to 2017, and its Huygens probe landed on the moon Titan.', 'कैसिनी ने 2004 से 2017 तक शनि का अध्ययन किया और इसका ह्यूजेंस यान टाइटन उपग्रह पर उतरा।'] },
  Uranus: { n: ['Uranus', 'अरुण'], k: ['Ice giant', 'हिम दानव'], d: 50724, rot: -17.24, year: 30589, g: 8.87, au: 19.19, moons: 29, solid: false,
    f: ['It lies on its side as it goes around the Sun, so each pole gets about 42 years of light and then 42 years of dark.', 'यह लगभग लेटकर सूर्य की परिक्रमा करता है, इसलिए हर ध्रुव पर लगभग 42 वर्ष उजाला और फिर 42 वर्ष अँधेरा रहता है।'],
    v: ['Only one spacecraft has visited: Voyager 2, in January 1986.', 'केवल एक यान यहाँ पहुँचा है: वॉयेजर 2, जनवरी 1986 में।'] },
  Neptune: { n: ['Neptune', 'वरुण'], k: ['Ice giant', 'हिम दानव'], d: 49244, rot: 16.11, year: 59800, g: 11.15, au: 30.07, moons: 16, solid: false,
    f: ['The farthest planet, with the fastest winds. Astronomers worked out where it must be with mathematics before they saw it in 1846.', 'सबसे दूर का ग्रह, जहाँ सबसे तेज़ हवाएँ चलती हैं। 1846 में दिखने से पहले खगोलविदों ने गणित से इसका स्थान निकाल लिया था।'],
    v: ['Only Voyager 2 has visited, in August 1989.', 'यहाँ केवल वॉयेजर 2 अगस्त 1989 में पहुँचा है।'] },
  'Milky Way': { n: ['Milky Way', 'आकाशगंगा'], k: ['Spiral galaxy, our home', 'सर्पिल मंदाकिनी, हमारा घर'], galaxy: true,
    size: ['About 1,00,000 light years across', 'लगभग 1,00,000 प्रकाश वर्ष चौड़ी'], dist: ['We live inside it', 'हम इसी के अंदर रहते हैं'],
    f: ['It holds more than 100 billion stars, with gas, dust and dark matter. The Sun lies in one of its arms and takes about 23 crore years to go around once.', 'इसमें 100 अरब से अधिक तारे, गैस, धूल और डार्क मैटर हैं। सूर्य इसकी एक भुजा में है और एक चक्कर में लगभग 23 करोड़ वर्ष लेता है।'],
    v: ['Voyager 1, launched in 1977, is the farthest spacecraft from Earth and is still deep inside the Milky Way.', '1977 में भेजा गया वॉयेजर 1 पृथ्वी से सबसे दूर का यान है और अब भी आकाशगंगा के भीतर ही है।'] },
  Andromeda: { n: ['Andromeda', 'देवयानी'], k: ['Spiral galaxy, M31', 'सर्पिल मंदाकिनी, M31'], galaxy: true,
    size: ['About 2,20,000 light years across', 'लगभग 2,20,000 प्रकाश वर्ष चौड़ी'], dist: ['About 25 lakh light years away', 'लगभग 25 लाख प्रकाश वर्ष दूर'],
    f: ['The nearest large galaxy to ours. On a dark, clear night you can see it without a telescope, as light that left it 25 lakh years ago.', 'हमारी सबसे नज़दीकी बड़ी मंदाकिनी। अँधेरी साफ़ रात में यह बिना दूरबीन के दिखती है, वह भी 25 लाख वर्ष पहले चले प्रकाश से।'],
    v: ['No spacecraft can reach it. We study it with telescopes such as Hubble.', 'कोई यान वहाँ नहीं पहुँच सकता। हम हबल जैसी दूरबीनों से इसका अध्ययन करते हैं।'] }
};
export const PLANETS = ['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

export const ERAS = [
  [['13.8 billion years ago', '13.8 अरब वर्ष पहले'], ['The Big Bang: the universe is hot and dense, and starts to expand.', 'बिग बैंग: ब्रह्मांड गर्म और घना है और फैलना शुरू करता है।']],
  [['About 13.6 billion years ago', 'लगभग 13.6 अरब वर्ष पहले'], ['The first stars shine and begin to make heavier elements.', 'पहले तारे चमकते हैं और भारी तत्व बनाना शुरू करते हैं।']],
  [['About 13.2 billion years ago', 'लगभग 13.2 अरब वर्ष पहले'], ['Young galaxies grow as gravity pulls gas, stars and dark matter together.', 'गुरुत्वाकर्षण गैस, तारों और डार्क मैटर को खींचता है और नई मंदाकिनियाँ बढ़ती हैं।']],
  [['4.6 billion years ago', '4.6 अरब वर्ष पहले'], ['The Sun and planets form from a spinning cloud of gas and dust.', 'गैस और धूल के घूमते बादल से सूर्य और ग्रह बनते हैं।']],
  [['About 3.8 billion years ago', 'लगभग 3.8 अरब वर्ष पहले'], ['Earth has liquid water. Life begins early in its history.', 'पृथ्वी पर तरल जल है। जीवन इसके आरंभिक इतिहास में शुरू होता है।']],
  [['Today', 'आज'], ['You are looking up and asking how it all works.', 'आप ऊपर देखकर पूछ रहे हैं कि यह सब कैसे चलता है।']],
  [['About 5 billion years from now', 'लगभग 5 अरब वर्ष बाद'], ['The Sun runs out of hydrogen in its core and swells into a red giant.', 'सूर्य के केंद्र में हाइड्रोजन खत्म होती है और वह फूलकर लाल दानव बन जाता है।']]
];

// First option is the right one; the page shuffles them.
export const QUIZ = [
  [['Which planet takes longer to spin once than to go around the Sun?', 'कौन सा ग्रह सूर्य की परिक्रमा से अधिक समय एक बार घूमने में लेता है?'], ['Venus', 'Mars', 'Earth', 'Jupiter'], ['Venus spins once in 243 Earth days and orbits the Sun in 225.', 'शुक्र 243 पृथ्वी दिनों में एक बार घूमता है और 225 दिनों में सूर्य की परिक्रमा करता है।'], 'Venus'],
  [['Where would you weigh the least?', 'आपका भार सबसे कम कहाँ होगा?'], ['Moon', 'Mars', 'Earth', 'Saturn'], ['Moon gravity is 1.62 m/s², about one sixth of Earth’s.', 'चंद्रमा का गुरुत्व 1.62 m/s² है, पृथ्वी का लगभग छठा भाग।'], 'Moon'],
  [['Which planet is less dense than water?', 'किस ग्रह का घनत्व पानी से कम है?'], ['Saturn', 'Earth', 'Mercury', 'Neptune'], ['Saturn is mostly hydrogen and helium, about 0.69 g/cm³ on average.', 'शनि अधिकतर हाइड्रोजन और हीलियम है, औसतन लगभग 0.69 g/cm³।'], 'Saturn'],
  [['Why is Venus hotter than Mercury?', 'शुक्र बुध से अधिक गर्म क्यों है?'], [['Its thick air traps heat', 'इसकी घनी वायु गर्मी रोक लेती है'], ['It is closer to the Sun', 'यह सूर्य के अधिक पास है'], ['It is much bigger than Earth', 'यह पृथ्वी से बहुत बड़ा है'], ['It spins very fast', 'यह बहुत तेज़ घूमता है']], ['This is the greenhouse effect at work. Mercury has almost no air.', 'यह ग्रीनहाउस प्रभाव है। बुध पर वायु लगभग नहीं है।'], 'Venus'],
  [['Where did Mangalyaan go?', 'मंगलयान कहाँ गया था?'], ['Mars', 'Moon', 'Venus', 'Jupiter'], ['It entered Mars orbit on 24 September 2014.', 'यह 24 सितंबर 2014 को मंगल की कक्षा में पहुँचा।'], 'Mars'],
  [['Which planet spins fastest?', 'कौन सा ग्रह सबसे तेज़ घूमता है?'], ['Jupiter', 'Earth', 'Mars', 'Neptune'], ['Jupiter turns once in just under 10 hours.', 'बृहस्पति 10 घंटे से कम में एक बार घूम जाता है।'], 'Jupiter'],
  [['How long does sunlight take to reach Earth?', 'सूर्य का प्रकाश पृथ्वी तक कितने समय में पहुँचता है?'], [['About 8 minutes', 'लगभग 8 मिनट'], ['About 8 seconds', 'लगभग 8 सेकंड'], ['About 8 hours', 'लगभग 8 घंटे'], ['About 8 days', 'लगभग 8 दिन']], ['149.6 million km ÷ 3 lakh km/s is about 499 seconds.', '14.96 करोड़ किमी ÷ 3 लाख किमी/से लगभग 499 सेकंड।'], 'Earth'],
  [['Your mass is 40 kg on Earth. What is it on the Moon?', 'पृथ्वी पर आपका द्रव्यमान 40 kg है। चंद्रमा पर कितना होगा?'], [['40 kg', '40 kg'], ['6.6 kg', '6.6 kg'], ['0 kg', '0 kg'], ['240 kg', '240 kg']], ['Mass does not change from place to place. Only weight does.', 'द्रव्यमान जगह बदलने से नहीं बदलता, केवल भार बदलता है।'], 'Moon']
];
