/* Saurabh Eduverse app code, moved out of index.html for speed (cached, parsed off the main thread). Edit here; index.html loads it at the same place. */
/* Religious Teachings */
/* ============ Religious Teachings (preview) ============
   Original text (public domain scriptures) + our own simple explanations.
   Admin will add the full texts later from PDFs. */
const FAITH=[
{id:'hindu',name:{en:'Hinduism (Sanatan Dharma)',hi:'हिंदू धर्म (सनातन धर्म)'},color:'#E07A1F',tint:'#FFF1E3',sym:'ॐ',
 books:[
 {id:'gita',data:'gita',name:{en:'Bhagavad Gita',hi:'श्रीमद्भगवद्गीता'},info:{en:'18 chapters · 700 shlokas · Sanskrit',hi:'18 अध्याय · 700 श्लोक · संस्कृत'},script:'sa',
  items:[
  {ref:'2.47',orig:'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
   hi:'तुम्हारा अधिकार केवल अपना कर्म करने पर है, उसके फल पर कभी नहीं। फल पाने की इच्छा को काम करने का कारण मत बनाओ, और काम न करने से भी मोह मत रखो।',
   en:'You have a right only to your work, never to its results. Do not let the wish for results be your reason to act, and do not cling to doing nothing either.'},
  {ref:'2.14',orig:'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥',
   hi:'हे अर्जुन! सर्दी-गर्मी और सुख-दुःख इंद्रियों के विषयों के संपर्क से आते-जाते रहते हैं। ये स्थायी नहीं हैं, इसलिए इन्हें धैर्य से सहना सीखो।',
   en:'Arjuna, heat and cold, pleasure and pain come from the senses meeting their objects. They come and go and do not last, so learn to bear them patiently.'}]},
 {id:'vedas',data:'rigveda',name:{en:'Rigveda',hi:'ऋग्वेद'},info:{en:'10 mandalas · 1028 hymns · 10,562 mantras · Sanskrit',hi:'10 मंडल · 1028 सूक्त · 10,562 मंत्र · संस्कृत'},script:'sa',
  items:[
  {ref:'Rigveda 1.89.1',orig:'आ नो भद्राः क्रतवो यन्तु विश्वतः ।',
   hi:'हमारे पास सब दिशाओं से अच्छे और कल्याणकारी विचार आएँ।',
   en:'Let noble thoughts come to us from every direction.'}]},
 {id:'upanishad',data:'upanishad',name:{en:'Upanishads',hi:'उपनिषद'},info:{en:'8 Upanishads · 60 sections · Sanskrit',hi:'8 उपनिषद · 60 भाग · संस्कृत'},script:'sa',
  items:[
  {ref:'Brihadaranyaka 1.3.28',orig:'असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मा अमृतं गमय ॥',
   hi:'मुझे असत्य से सत्य की ओर ले चलो, अंधकार से प्रकाश की ओर ले चलो, मृत्यु से अमरता की ओर ले चलो।',
   en:'Lead me from the unreal to the real, from darkness to light, from death to immortality.'}]},
 {id:'mahabharata',data:'mahabharata',name:{en:'Mahabharata',hi:'महाभारत'},info:{en:'18 parvas · 1995 adhyayas · Sanskrit (Critical Edition)',hi:'18 पर्व · 1995 अध्याय · संस्कृत (क्रिटिकल एडिशन)'},script:'sa',items:[]},{id:'valmiki',data:'valmiki',name:{en:'Valmiki Ramayana',hi:'वाल्मीकि रामायण'},info:{en:'7 kandas · 648 sargas · Sanskrit',hi:'7 काण्ड · 648 सर्ग · संस्कृत'},script:'sa',items:[]},
 {id:'ramayana',data:'ramcharitmanas',name:{en:'Ramcharitmanas',hi:'श्रीरामचरितमानस'},info:{en:'Tulsidas · 7 kandas · Awadhi',hi:'गोस्वामी तुलसीदास · 7 काण्ड · अवधी'},script:'sa',items:[]},
 {id:'bhagavata',data:'bhag',name:{en:'Shrimad Bhagavata Purana',hi:'श्रीमद्भागवत पुराण'},info:{en:'12 skandhas · 325 adhyayas · Sanskrit',hi:'12 स्कन्ध · 325 अध्याय · संस्कृत'},script:'sa',items:[]},{id:'shivapurana',data:'shiva',name:{en:'Shiva Mahapurana',hi:'शिव महापुराण'},info:{en:'7 samhitas · 457 adhyayas · Sanskrit',hi:'7 संहिता · 457 अध्याय · संस्कृत'},script:'sa',items:[]},{id:'agnipurana',data:'agni',name:{en:'Agni Purana',hi:'अग्नि पुराण'},info:{en:'381 adhyayas · Sanskrit',hi:'381 अध्याय · संस्कृत'},script:'sa',items:[]}]},
{id:'islam',name:{en:'Islam',hi:'इस्लाम'},color:'#1F8A5B',tint:'#E6F6EE',sym:'☪',
 books:[
 {id:'quran',data:'quran',name:{en:'The Holy Quran',hi:'क़ुरआन शरीफ़'},info:{en:'114 Surahs · 6236 ayat · Arabic',hi:'114 सूरह · 6236 आयतें · अरबी'},script:'ar',
  items:[
  {ref:'Surah Al-Fatiha 1:1',orig:'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
   hi:'अल्लाह के नाम से, जो बड़ा कृपालु और अत्यंत दयावान है।',
   en:'In the name of God, the Most Gracious, the Most Merciful.'},
  {ref:'Surah Al-Ikhlas 112:1–4',orig:'قُلْ هُوَ ٱللَّهُ أَحَدٌ\nٱللَّهُ ٱلصَّمَدُ\nلَمْ يَلِدْ وَلَمْ يُولَدْ\nوَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
   hi:'कहो: वह अल्लाह एक है। अल्लाह बेनियाज़ है, सबको उसकी ज़रूरत है। न उसकी कोई संतान है, न वह किसी की संतान है। और कोई उसके बराबर नहीं।',
   en:'Say: He is God, the One. God, the Eternal on whom all depend. He has no child and was not born. And there is none equal to Him.'}]},
 {id:'hadith',name:{en:'Hadith',hi:'हदीस'},info:{en:'Sahih al-Bukhari, Sahih Muslim and more',hi:'सहीह बुख़ारी, सहीह मुस्लिम आदि'},script:'ar',
  items:[
  {ref:'Sahih al-Bukhari 1',orig:'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
   hi:'कर्मों का फल नीयत (इरादे) पर निर्भर करता है।',
   en:'Actions are judged by their intentions.'}]}]},
{id:'christian',name:{en:'Christianity',hi:'ईसाई धर्म'},color:'#3B6FD8',tint:'#E8F0FF',sym:'✝',
 books:[
 {id:'nt',data:'kjv',name:{en:'Holy Bible',hi:'पवित्र बाइबिल'},info:{en:'66 books · 1189 chapters · King James Version',hi:'66 पुस्तकें · 1189 अध्याय · किंग जेम्स संस्करण'},script:'en',
  items:[
  {ref:'John 3:16',orig:'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
   hi:'परमेश्वर ने संसार से इतना प्रेम किया कि उसने अपना एकलौता पुत्र दे दिया, ताकि जो कोई उस पर विश्वास करे वह नष्ट न हो, बल्कि अनंत जीवन पाए।',
   en:'God loved the world so much that He gave His only Son, so that everyone who believes in Him will not be lost but will have eternal life.'},
  {ref:'Matthew 5:9',orig:'Blessed are the peacemakers: for they shall be called the children of God.',
   hi:'धन्य हैं वे जो शांति लाते हैं, क्योंकि वे परमेश्वर की संतान कहलाएँगे।',
   en:'Happy are those who work for peace; they will be called children of God.'}]}]},
{id:'sikh',name:{en:'Sikhism',hi:'सिख धर्म'},color:'#C9971C',tint:'#FFF8E1',sym:'☬',
 books:[
 {id:'ggs',data:'sggs',name:{en:'Sri Guru Granth Sahib Ji',hi:'श्री गुरु ग्रंथ साहिब जी'},info:{en:'1430 Angs · Gurmukhi + Devanagari',hi:'1430 अंग · गुरमुखी + देवनागरी'},script:'pa',
  items:[
  {ref:'Mool Mantar · Ang 1',orig:'ੴ ਸਤਿ ਨਾਮੁ ਕਰਤਾ ਪੁਰਖੁ ਨਿਰਭਉ ਨਿਰਵੈਰੁ ਅਕਾਲ ਮੂਰਤਿ ਅਜੂਨੀ ਸੈਭੰ ਗੁਰ ਪ੍ਰਸਾਦਿ ॥',
   hi:'ईश्वर एक है। उसका नाम सत्य है। वही सृष्टि का रचयिता है, निडर है, किसी से वैर नहीं रखता, कालातीत है, जन्म-मरण से परे है, स्वयं से प्रकट है, और गुरु की कृपा से मिलता है।',
   en:'There is one God, whose Name is Truth: the Creator, without fear and without hate, timeless, beyond birth, self-existent, known by the Guru’s grace.'},
  {ref:'Japji Sahib · Salok · Ang 1',orig:'ਆਦਿ ਸਚੁ ਜੁਗਾਦਿ ਸਚੁ ॥\nਹੈ ਭੀ ਸਚੁ ਨਾਨਕ ਹੋਸੀ ਭੀ ਸਚੁ ॥',
   hi:'ईश्वर आदि में सत्य था, युगों की शुरुआत में भी सत्य था। नानक कहते हैं, वह आज भी सत्य है और आगे भी सत्य रहेगा।',
   en:'True in the beginning, true through the ages. Nanak says: He is true now, and will be true forever.'}]}]}
];
const FICON={"hindu": "M15,2L13.5,3.5L15,5L16.5,3.5L15,2M11,3C10,9 17,10 20,6L18,4.5C17,6 13,8 11,3M9,7C7,7 4.5,8.5 4.5,8.5L6,11C7,10 9,9.5 10,10C12,11 9,13 7,12V15.5C10,14 12,16 11,17.5C8,22 3,16 3,13C1,19 6,22 9,22C12,22 14,20 12.5,15H14C12.5,19.5 18,24 21,18C22,16 22,9.5 17,9.5C13,9.5 14,15 10.5,13.5C14,10 12,7 9,7M19,12C22,15 15,21 15,15C15,13 17,10.5 19,12Z", "islam": "M12.3,2C12.2,2 12.1,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22C15,22 16.7,21 18.5,19.5C13,21 8,17 8,12C8,7 13,3 18.5,4.5C16.86,2.86 14.62,1.96 12.3,2M16.8,6.2L15.3,9.7L11.6,10L14.5,12.5L13.6,16L16.8,14L20,16L19,12.5L22,10L18.3,9.7L16.8,6.2Z", "christian": "M10.5,2H13.5V8H19V11H13.5V22H10.5V11H5V8H10.5V2Z", "sikh": "M16 20C19.72 18 22 15.27 22 12C22 9.34 20.46 6.9 17.89 5H17.82C19 6.35 19.68 8.09 19.68 10C19.68 13 18 15 15.5 16.83C15.5 16.84 14.38 17.54 13 18.41V17.33L15 16C15 16 14.8 15.4 14.58 14.46C16.6 13.58 18 11.69 18 9.5C18 7.34 16.64 5.47 14.65 4.57C14.84 3.63 15 3 15 3L12 1L9 3C9 3 9.16 3.63 9.35 4.57C7.37 5.47 6 7.34 6 9.5C6 11.69 7.4 13.58 9.42 14.46C9.2 15.4 9 16 9 16L11 17.33V18.41C9.62 17.54 8.5 16.84 8.5 16.83C6 15 4.32 13 4.32 10C4.32 8.09 5 6.35 6.18 5H6.12C3.54 6.9 2 9.34 2 12C2 15.27 4.29 18 8 20L9 18.5L10.92 19.73L7.34 22L8 23L11 21.07V23H13V21.07L16 23L16.66 22L13.08 19.73L15 18.5L16 20M16.75 9.5C16.75 11.09 15.76 12.46 14.31 13.19C14.14 12.23 14 11.12 14 10C14 8.67 14.2 7.15 14.42 5.86C15.81 6.6 16.75 7.95 16.75 9.5M7.25 9.5C7.25 7.95 8.19 6.6 9.59 5.86C9.8 7.15 10 8.67 10 10C10 11.12 9.86 12.23 9.69 13.19C8.24 12.46 7.25 11.09 7.25 9.5Z"};
const fIcon=(id,sz)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><path fill="currentColor" d="${FICON[id]}"/></svg>`;
let FAI={r:null,b:null,i:0};
const fL=()=>store.get('faithLang',store.get('lang','en')==='hi'?'hi':'en');
const fT=o=>o[fL()]||o.en;
function fGo(r,b,i){FAI={r:r??null,b:b??null,i:i||0};go('faith')}
function fLang(l){store.set('faithLang',l);render()}
const fScript={sa:'font-family:"Noto Serif Devanagari","Tiro Devanagari Sanskrit",serif;font-size:1.35rem;line-height:1.8',ar:'font-family:"Amiri","Noto Naskh Arabic",serif;font-size:1.6rem;line-height:2.1;direction:rtl;text-align:right',pa:'font-family:"Noto Sans Gurmukhi",sans-serif;font-size:1.3rem;line-height:1.9',en:'font-family:Georgia,serif;font-size:1.15rem;line-height:1.7;font-style:italic'};
const FIMG={hindu:'faith/hindu.webp',islam:'faith/islam.webp',christian:'faith/christian.webp',sikh:'faith/sikh.webp'};
const FHERO={hindu:'faith/hindu_hero.webp'};const FBOOKIMG={gita:'faith/gita.webp'};const FLOTUS=['faith/book_green.webp','faith/book_blue.webp','faith/book_purple.webp'];
const fBookSvg='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"/><path d="M12 6v13.5"/></svg>';
const fChev='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const fBack='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
function fThumb(R,b,k){if(FBOOKIMG[b.id])return `<img src="${FBOOKIMG[b.id]}" alt="" class="fx-th" style="object-position:70% 50%">`;if(R.id==='hindu')return `<img src="${FLOTUS[k%FLOTUS.length]}" alt="" class="fx-th">`;return `<span class="fx-th fx-cssbook" style="--fc:${R.color}">${fIcon(R.id,26)}</span>`}
V.faith=()=>{if(!window._fxFonts){window._fxFonts=1;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Amiri&family=Noto+Sans+Gurmukhi&family=Noto+Serif+Devanagari&family=Libre+Baskerville:wght@700&family=Tiro+Devanagari+Hindi&display=swap';document.head.appendChild(l)} /* speed: scripture fonts load only when Religion opens */const L=fL(),h=L==='hi';const u=db.user();
 const seg=`<div class="fx-seg" role="group" aria-label="${h?'व्याख्या की भाषा':'Explanation language'}">${[['hi','हिंदी'],['en','English']].map(([k,v])=>`<button class="${L===k?'on':''}" aria-pressed="${L===k}" onclick="fLang('${k}')">${v}</button>`).join('')}</div>`;
 const R=FAITH.find(x=>x.id===FAI.r),B=R&&R.books.find(x=>x.id===FAI.b);
 if(!R)return `<div class="fx"><div class="fx-head"><span class="fx-gold">${fBookSvg}</span><h1>${h?'धर्मों को जानिए':'Explore Religions'}</h1><p>${h?'सीखें • समझें • सम्मान करें • साथ बढ़ें':'Learn • Understand • Respect • Grow Together'}</p><div class="fx-div"></div>${seg}</div>
  <div class="fx-grid">${FAITH.map(x=>`<button class="fx-card" style="--fc:${x.color}" onclick="fGo('${x.id}')"><img src="${FIMG[x.id]}" alt="" loading="lazy"><span class="fx-band"><span class="fx-ico">${fIcon(x.id,30)}</span><b>${esc(fT(x.name)).replace(/ \(.*\)/,'')}</b></span></button>`).join('')}</div>
  <p class="fx-note">${h?'व्याख्याएँ सरल भाषा में समझाने के लिए हैं। धार्मिक मार्गदर्शन के लिए अपने गुरु, मौलवी, पादरी या ग्रंथी जी से सलाह लें।':'Explanations are simple summaries for learning. For religious guidance, please ask a teacher of your faith.'}</p></div>`;
 const hero=(img,title,pos)=>`<div class="fx-hero" style="--fc:${R.color}"><img src="${img}" alt="" style="object-position:${pos||'60% 40%'}"><div class="fx-hero-l"><span class="fx-ico big">${fIcon(R.id,34)}</span><h1>${title}</h1><div class="fx-div l"></div></div></div>`;
 if(!B)return `<div class="fx"><button class="fx-back" onclick="fGo()">${fBack} ${h?'सभी धर्म':'All religions'}</button>${hero(FHERO[R.id]||FIMG[R.id],esc(fT(R.name)).replace(/ \(.*\)/,''))}
  <div class="fx-panel"><h2 class="fx-h2"><span class="fx-gold">${fBookSvg}</span>${h?'ग्रंथ चुनिए':'Choose a Scripture'}</h2><div class="fx-div"></div>
  <div class="fx-list">${R.books.map((b,k)=>{const ok=b.data||b.items.length;return `<button class="fx-row ${k===0&&ok?'hi':''}" ${ok?`onclick="fGo('${R.id}','${b.id}')"`:'disabled'}>${fThumb(R,b,k)}<span class="fx-rt"><b>${esc(fT(b.name))}</b><span>${esc(fT(b.info))}</span>${ok?'':`<em>${h?'जल्द आ रहा है':'Coming soon'}</em>`}</span><span class="fx-chev">${fChev}</span></button>`}).join('')}</div>
  ${u&&u.admin?`<div class="fx-admin"><b>${h?'एडमिन: पूरा ग्रंथ जोड़ें':'Admin: add the full scripture'}</b><p>${h?'PDF upload करें। हर श्लोक/आयत मूल पाठ और हिंदी-अंग्रेज़ी व्याख्या के साथ जुड़ेगी।':'Upload a PDF. Each verse is added with its original text and Hindi/English explanation.'}</p><button class="btn ghost sm" style="flex:0" disabled>${h?'PDF upload (setup बाकी)':'Upload PDF (not configured)'}</button></div>`:''}</div></div>`;
 if(B.data)return fReader(R,B,h,L,hero,seg);
 const n=B.items.length,i=Math.min(FAI.i,n-1),it=B.items[i];
 return `<div class="fx"><button class="fx-back" onclick="fGo('${R.id}')">${fBack} ${esc(fT(R.name)).replace(/ \(.*\)/,'')}</button>${hero(FBOOKIMG[B.id]||FHERO[R.id]||FIMG[R.id],esc(fT(B.name)),FBOOKIMG[B.id]?'80% 50%':'')}
  <div class="fx-panel">${seg}<h2 class="fx-h2"><span class="fx-gold">${fBookSvg}</span>${h?'पढ़ें और सीखें':'Read & Learn'}</h2><div class="fx-div"></div>
  <div class="fx-verse"><span class="fx-ref" style="--fc:${R.color}">${esc(it.ref)}</span><div class="fx-orig" style="${fScript[B.script]||''}">${esc(it.orig).replace(/\n/g,'<br>')}</div><div class="fx-div"></div><p class="fx-lbl">${h?'सरल हिंदी व्याख्या':'Simple English explanation'}</p><p class="fx-exp">${esc(it[L]||it.en)}</p></div>
  <div class="fx-nav"><button class="fx-prev" ${i?'':'disabled'} onclick="fGo('${R.id}','${B.id}',${i-1})">${fBack} ${h?'पिछला':'Previous'}</button><span>${i+1} / ${n}</span><button class="fx-next" ${i<n-1?'':'disabled'} onclick="fGo('${R.id}','${B.id}',${i+1})">${h?'अगला':'Next'} <span style="display:inline-flex;transform:scaleX(-1)">${fBack}</span></button></div></div></div>`};
/* ---- Full-book reader (data loaded from faith/data) ---- */
const FDC={},FPC={};
function fLoad(url){if(!FPC[url])FPC[url]=fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});return FPC[url]}
function fBook(id){if(FDC[id])return FDC[id];fLoad('faith/data/'+id+'.json').then(d=>{FDC[id]=d;render()}).catch(()=>{FDC[id]={err:1};render()});return null}
function fChapters(d){return d.idx?d.idx:d.ch.map((c,k)=>({n:k+1,t:c.t,th:c.th}))}
function fChapter(d,ci){if(!d.idx)return d.ch[ci];const e=d.idx[ci],key=d.parts[e.p];const p=FDC['part:'+key];if(p)return p.ch.find(c=>c.n===(e.c||e.n));if(!FDC['load:'+key]){FDC['load:'+key]=1;fLoad('faith/data/'+key).then(x=>{FDC['part:'+key]=x;render()}).catch(()=>{FDC['part:'+key]={ch:[]};render()})}return null}
function fPos(id){return store.get('faithPos_'+id,{c:0,i:0})}
function fSet(id,c,i){store.set('faithPos_'+id,{c,i});render();try{scrollTo({top:0,behavior:'smooth'})}catch(e){}}
function fStep(id,dir){const d=FDC[id];if(!d)return;const P=fPos(id),chs=fChapters(d),C=fChapter(d,P.c);if(!C)return;let c=P.c,i=P.i+dir;
 if(i>=C.v.length){if(c<chs.length-1){c++;i=0}else i=C.v.length-1}else if(i<0){if(c>0){c--;const pc=fChapter(d,c);i=pc?pc.v.length-1:0}else i=0}
 fSet(id,c,i)}
function fJump(id,v){const [c,i]=v.split(':').map(Number);fSet(id,c,i||0)}
function fReader(R,B,h,L,hero,seg){const d=fBook(B.data);
 const top=`<div class="fx"><button class="fx-back" onclick="fGo('${R.id}')">${fBack} ${esc(fT(R.name)).replace(/ \(.*\)/,'')}</button>${hero(FBOOKIMG[B.id]||FHERO[R.id]||FIMG[R.id],esc(fT(B.name)),FBOOKIMG[B.id]?'80% 50%':'')}<div class="fx-panel">${seg}<h2 class="fx-h2"><span class="fx-gold">${fBookSvg}</span>${h?'पढ़ें और सीखें':'Read & Learn'}</h2><div class="fx-div"></div>`;
 const wait=m=>top+`<div class="fx-verse" style="text-align:center"><p class="fx-exp">${m}</p></div></div></div>`;
 if(!d)return wait(h?'ग्रंथ खुल रहा है…':'Opening the book…');
 if(d.err)return wait(h?'ग्रंथ खुल नहीं पाया। Internet जाँचकर फिर कोशिश करें।':'Could not open the book. Check your internet and try again.');
 const chs=fChapters(d),P=fPos(B.data),ci=Math.min(P.c,chs.length-1),C=fChapter(d,ci);
 const ttl=x=>esc(h&&x.th?x.th:x.t);
 const sel=`<label class="fx-lbl" for="fxCh" style="display:block;text-align:left;margin-top:6px">${h?'अध्याय / भाग चुनें':'Choose chapter / part'}</label><select id="fxCh" class="fx-sel" onchange="fJump('${B.data}',this.value)">${chs.map((x,k)=>`<option value="${k}" ${k===ci?'selected':''}>${ttl(x)}</option>`).join('')}</select>`;
 if(!C)return top+sel+`<div class="fx-verse" style="text-align:center"><p class="fx-exp">${h?'खुल रहा है…':'Loading…'}</p></div></div></div>`;
 const n=C.v.length,i=Math.min(P.i,n-1),v=C.v[i],ex=v[L];
 const vsel=`<select class="fx-sel sm" aria-label="${h?'श्लोक / पंक्ति':'Verse'}" onchange="fJump('${B.data}','${ci}:'+this.value)">${C.v.map((x,k)=>`<option value="${k}" ${k===i?'selected':''}>${esc(x.r)}</option>`).join('')}</select>`;
 const origLbl=B.script==='en'&&B.data==='rigveda'?(h?'अंग्रेज़ी अनुवाद (R.T.H. ग्रिफ़िथ, 1896)':'English translation (R.T.H. Griffith, 1896)'):'';
 const first=ci===0&&i===0,last=ci===chs.length-1&&i===n-1;
 return top+sel+`<div class="fx-verse"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px"><span class="fx-ref" style="--fc:${R.color};margin:0">${esc(v.r)}</span>${vsel}</div>
  ${origLbl?`<p class="fx-lbl">${origLbl}</p>`:''}<div class="fx-orig" style="${fScript[B.script]||''}">${esc(v.o).replace(/\n/g,'<br>')}</div>
  ${v.d&&h?`<div class="fx-orig" style="${fScript.sa};font-size:1.15rem;margin-top:8px;color:#5a4a33">${esc(v.d)}</div>`:''}
  <div class="fx-div"></div><p class="fx-lbl">${h?'सरल हिंदी व्याख्या':'Simple English explanation'}</p>
  ${v.nx?`<p class="fx-exp" style="color:#8a7a5c;font-size:.95rem">${h?'इस पंक्ति का अर्थ अपने धर्म-गुरु से समझें।':'Please learn the meaning of this verse from a teacher of your faith.'}</p>`:ex?`<p class="fx-exp">${esc(ex)}</p>`:`<p class="fx-exp" style="color:#8a7a5c;font-size:.95rem">${h?'इस पंक्ति की सरल व्याख्या जल्द जोड़ी जाएगी।':'A simple explanation for this verse will be added soon.'}</p>`}</div>
  <div class="fx-nav"><button class="fx-prev" ${first?'disabled':''} onclick="fStep('${B.data}',-1)">${fBack} ${h?'पिछला':'Previous'}</button><span>${i+1} / ${n}</span><button class="fx-next" ${last?'disabled':''} onclick="fStep('${B.data}',1)">${h?'अगला':'Next'} <span style="display:inline-flex;transform:scaleX(-1)">${fBack}</span></button></div>
  <p class="fx-note">${esc(d.src||'')}<br>${h?'व्याख्याएँ हमारी अपनी सरल भाषा में हैं।':'Explanations are our own simple wording.'}</p></div></div>`}
{const st=document.createElement('style');st.textContent=`.fx{--gold:#C9962B;--ink:#13245A;width:100%;box-sizing:border-box;max-width:560px;margin:0 auto;background:#FBF6EC;border-radius:24px;overflow:hidden;color:#2a2f3a;position:relative;box-shadow:0 2px 14px rgba(120,90,40,.12)}
.fx h1,.fx .fx-h2{font-family:'Libre Baskerville','Tiro Devanagari Hindi',Georgia,serif;color:var(--ink)}
.fx-head{text-align:center;padding:26px 18px 6px;background:radial-gradient(120% 80% at 50% 0,#fff 0,#FBF6EC 70%)}
.fx-head h1{margin:6px 0 4px;font-size:1.9rem}.fx-head p{margin:0;color:#4b5568;font-size:.95rem}
.fx-gold{color:var(--gold);display:inline-flex}
.fx-div{height:12px;margin:10px auto;width:150px;background:linear-gradient(var(--gold),var(--gold)) center/100% 1.5px no-repeat;position:relative}
.fx-div::after{content:'';position:absolute;left:50%;top:50%;width:7px;height:7px;background:#FBF6EC;border:1.5px solid var(--gold);transform:translate(-50%,-50%) rotate(45deg)}
.fx-div.l{margin:8px 0;width:120px}.fx-div.l::after{background:transparent;border-color:#fff}
.fx-seg{display:inline-flex;margin:8px auto 4px;border-radius:999px;background:#fff;border:1px solid #eadfc8;padding:3px;box-shadow:0 1px 4px rgba(0,0,0,.06)}
.fx-panel>.fx-seg{display:flex;width:max-content}
.fx-seg button{border:0;background:none;font:inherit;font-weight:600;padding:9px 22px;min-height:42px;border-radius:999px;cursor:pointer;color:var(--ink)}
.fx-seg button.on{background:#1E78D6;color:#fff;box-shadow:0 2px 6px rgba(30,120,214,.35)}
.fx-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:12px 14px 4px}
.fx-card{position:relative;display:block;padding:0;border:0;border-radius:18px;overflow:hidden;aspect-ratio:4/5;cursor:pointer;background:var(--fc);box-shadow:0 4px 12px rgba(0,0,0,.18);transition:transform .2s}
.fx-card:hover{transform:translateY(-3px)}
.fx-card img{position:absolute;inset:0 0 auto 0;width:100%;height:68%;object-fit:cover}
.fx-band{position:absolute;inset:auto 0 0 0;height:44%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:12px;color:#fff;background:var(--fc);border-radius:55% 55% 0 0/26% 26% 0 0}
.fx-band b{font-family:'Libre Baskerville','Tiro Devanagari Hindi',serif;font-size:1.15rem;text-shadow:0 1px 2px rgba(0,0,0,.3);text-align:center;line-height:1.2}
.fx-ico{width:50px;height:50px;border-radius:50%;background:var(--fc);border:2.5px solid #F3D27A;color:#F8E3A6;display:flex;align-items:center;justify-content:center;margin-top:-26px;margin-bottom:6px;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.fx-ico.big{width:62px;height:62px;margin:0 0 8px}
.fx-note{font-size:.82rem;color:#6b6252;text-align:center;padding:10px 18px 18px;margin:0}
.fx-back{position:absolute;z-index:2;top:12px;left:12px;display:inline-flex;align-items:center;gap:6px;border:0;background:rgba(255,255,255,.92);border-radius:999px;padding:8px 14px;min-height:40px;font:inherit;font-weight:600;color:var(--ink);cursor:pointer;box-shadow:0 1px 6px rgba(0,0,0,.15)}
.fx-hero{position:relative;height:230px;background:var(--fc);overflow:hidden}
.fx-hero img{position:absolute;right:0;top:0;width:62%;height:100%;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 35%);mask-image:linear-gradient(90deg,transparent 0,#000 35%)}
.fx-hero-l{position:absolute;left:18px;bottom:22px;color:#fff;max-width:52%}
.fx-hero-l h1{color:#fff;margin:0;font-size:1.75rem;line-height:1.15;text-shadow:0 2px 6px rgba(0,0,0,.35)}
.fx-panel{background:#FBF6EC;border-radius:22px 22px 0 0;margin-top:-18px;position:relative;padding:18px 14px 6px;text-align:center}
.fx-h2{display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0 0;font-size:1.35rem}
.fx-list{display:flex;flex-direction:column;gap:10px;text-align:left;margin-top:6px}
.fx-row{text-align:left;display:flex;align-items:center;gap:14px;padding:10px 12px;border-radius:16px;border:1.5px solid #efe4cf;background:#fffdf8;font:inherit;color:inherit;cursor:pointer;min-height:64px;box-shadow:0 1px 4px rgba(120,90,40,.08)}
.fx-row.hi{border-color:#F0B54A;background:#FFF6E2}
.fx-row:disabled{cursor:default}.fx-row:disabled .fx-chev{opacity:.45}
.fx-th{width:58px;height:64px;object-fit:cover;border-radius:6px;flex:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))}
.fx-cssbook{display:flex;align-items:center;justify-content:center;background:var(--fc);color:#F8E3A6;border:2px solid #E2C06A;outline:1px solid rgba(0,0,0,.15);outline-offset:-5px;border-radius:4px 8px 8px 4px}
.fx-rt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.fx-rt b{font-family:'Libre Baskerville','Tiro Devanagari Hindi',serif;color:var(--ink);font-size:1.05rem}
.fx-rt span{font-size:.85rem;color:#6b6252}.fx-rt em{font-style:normal;font-size:.78rem;color:#B5651D;font-weight:600}
.fx-chev{width:34px;height:34px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:#FBE7C2;color:#C0761B}
.fx-row.hi .fx-chev{background:#E8731A;color:#fff}
.fx-verse{background:#fff;border:1px solid #efe4cf;border-radius:18px;padding:18px 16px;margin-top:8px;text-align:left;box-shadow:0 1px 6px rgba(120,90,40,.08)}
.fx-ref{display:inline-block;background:var(--fc);color:#fff;font-weight:600;font-size:.82rem;padding:5px 12px;border-radius:999px;margin-bottom:12px}
.fx-orig{color:#2a2117}
.fx-lbl{margin:4px 0;font-size:.75rem;letter-spacing:.06em;text-transform:uppercase;color:#8a7a5c;font-weight:600}
.fx-exp{margin:0;font-size:1.05rem;line-height:1.7;color:#2a2f3a}
.fx-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:16px 0 4px}
.fx-nav span{color:#6b6252;font-size:.9rem}
.fx-prev,.fx-next{display:inline-flex;align-items:center;gap:8px;border-radius:999px;padding:10px 18px;min-height:44px;font:inherit;font-weight:600;cursor:pointer}
.fx-prev{background:#fff;border:1.5px solid #e4d8c0;color:var(--ink)}.fx-next{background:#1E78D6;border:0;color:#fff;box-shadow:0 2px 8px rgba(30,120,214,.35)}
.fx-prev:disabled,.fx-next:disabled{opacity:.45;cursor:default}
.fx-sel{width:100%;margin:6px 0 12px;padding:10px 12px;border-radius:12px;border:1px solid #e4d8c0;background:#fff;font:inherit;color:#13245A;min-height:44px}.fx-sel.sm{width:auto;max-width:55%;margin:0;padding:6px 10px;min-height:40px}
.fx-admin{margin:14px 0 4px;padding:14px;border:1px dashed #d9c9a8;border-radius:14px;text-align:left}.fx-admin p{margin:4px 0 8px;font-size:.85rem;color:#6b6252}
.wrap:has(.fx),#app:has(.fx){padding-left:10px;padding-right:10px}`;document.head.appendChild(st)}

/* Live Quiz moved under Practice */
{const k=NAV.findIndex(n=>n[0]==='live');if(k>=0)NAV.splice(k,1)}
{const _p=V.practice;V.practice=function(){const h=store.get('lang','en')==='hi';return `<div class="card" style="display:flex;gap:14px;align-items:center;margin-bottom:16px;cursor:pointer" onclick="go('live')"><span style="font-size:2.2rem" aria-hidden="true">🎮</span><span style="flex:1"><b>${h?'लाइव क्विज़':'Live Quiz'}</b><br><span class="small dim">${h?'PIN से पूरी class एक साथ quiz खेले':'Host a quiz with a PIN — the whole class plays together'}</span></span><button class="btn p sm" style="flex:0">${h?'खोलें':'Open'}</button></div>`+_p.apply(this,arguments)}}

/* ===== Home redesign (Explore your universe) ===== */
const UXT=[['news','Current Affairs','करंट अफेयर्स','news'],['compete','Competition Quiz Live','प्रतियोगिता क्विज़ लाइव','compete'],['practice','Practice','अभ्यास','practice'],['exams','Exams','परीक्षा','exams'],['live','Live Quiz','लाइव क्विज़','live'],['games','Game Zone','गेम ज़ोन','games'],['english','English Academy','इंग्लिश अकादमी','english'],['kaushal','Kaushal Bodh','कौशल बोध','kaushal'],['langhub','Languages','भाषाएँ','languages'],['nios','NIOS Open School','एनआईओएस','nios'],['faith','Religion','धर्म','religion'],['progress','Progress','प्रगति','progress']];
const uxHi=()=>store.get('lang','en')==='hi';
const UXI={play:'<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12-7.5z"/></svg>',
pause:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
playBig:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
mute:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
sound:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/></svg>'};
function uxTiles(){const h=uxHi();return `<div class="ux-ex"><h2 class="ux-h2"><span>${h?'अपनी <em>दुनिया</em> खोजिए':'Explore your <em>universe</em>'}</span></h2><div class="ux-tiles">${UXT.map(([id,en,hi,img],k)=>`<button class="ux-tile ${UXT.length===9?'w':UXT.length===8||k<4?'s':'w'}" onclick="go('${id}')"><img src="home/${img}.webp" alt=""><b>${h?hi:en}</b></button>`).join('')}</div></div>`}
function uxHero(){const h=uxHi();let sp='';for(let k=0;k<16;k++)sp+=`<i style="left:${58+Math.random()*26}%;animation-delay:${(k*0.45).toFixed(2)}s;animation-duration:${(4+Math.random()*3).toFixed(1)}s"></i>`;return `<section class="hs" aria-label="Welcome">
 <picture><source media="(max-width:700px)" srcset="home/hero-scene-m.webp"><img class="hs-img" src="home/hero-scene.webp" alt="" width="1672" height="595" fetchpriority="high"></picture>
 <img class="hs-dna" src="home/hs-dna.webp" alt=""><img class="hs-text" src="home/hs-text.webp" alt=""><div class="hs-logo"><img src="home/hs-logo.webp" alt=""></div><div class="hs-sweep"></div><div class="hs-glow"></div><div class="hs-orb"></div><div class="hs-sp">${sp}</div>
 <h1 class="sr">Practice smarter. Learn better. Achieve more.</h1>
 <button class="hs-hot hs-a" onclick="go('practice')" aria-label="${h?'अभ्यास शुरू करें':'Start Practice'}"></button><button class="hs-hot hs-b" onclick="go('exams')" aria-label="${h?'मॉक टेस्ट':'Mock Test'}"></button>
</section>`}
{const _h=V.home;V.home=function(){let o=_h.apply(this,arguments);const i=o.indexOf('<section class="vhero"');if(i>=0){const j=o.indexOf('</section>',i)+10;o=o.slice(0,i)+uxHero()+uxTiles()+o.slice(j)}else o=uxHero()+uxTiles()+o;return o}}
heroToggle=function(){const v=document.getElementById('heroVid');if(!v)return;if(v.paused)v.play().catch(()=>{});else v.pause();uxIcons()};
soundLabel=function(){uxIcons()};
function uxIcons(){const v=document.getElementById('heroVid'),p=document.getElementById('vPlay'),s=document.getElementById('vSound');if(!v)return;
 if(p){p.innerHTML=v.paused?UXI.playBig:UXI.pause;p.setAttribute('aria-label',v.paused?'Play video':'Pause video')}
 if(s){s.innerHTML=v.muted?UXI.mute:UXI.sound;s.setAttribute('aria-label',v.muted?'Unmute video':'Mute video')}}
{const _s=setupHero;setupHero=function(){_s();const v=document.getElementById('heroVid');if(v&&!v.dataset.ux){v.dataset.ux=1;v.addEventListener('play',uxIcons);v.addEventListener('pause',uxIcons)}uxIcons()}}
/* Bottom menu: Home · Practice · Exams · Quiz · More */
const UXN={home:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 3.2 2.5 11h2.7v9.3h5.3v-6h3v6h5.3V11h2.7z"/></svg>',
practice:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',
exams:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/></svg>',
live:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="11" r="2"/><path d="M8.5 14.5a5 5 0 117 0M5.6 17.4a9 9 0 1112.8 0M12 13v8"/></svg>',
more:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>'};
NAV.splice(0,NAV.length,...['home','practice','exams','live','more'].map(k=>[k,UXN[k]]));
/* Eduverse Aptitude Test: 3rd item in the main menu, opens the flagship test page */
UXN.eduverse='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>';
NAV.splice(2,0,['eduverse',UXN.eduverse]);Object.assign(T.en,{eduverse:'Eduverse Test'});if(T.hi)T.hi.eduverse='एडवर्स टेस्ट';if(T.gu)T.gu.eduverse='એડવર્સ ટેસ્ટ';
{const _goE=go;go=function(v){if(v==='eduverse'){location.href='personality/aptitude/';return}return _goE(v)}}
Object.assign(T.en,{more:'More',live:'Quiz'});if(T.hi)Object.assign(T.hi,{more:'और',live:'क्विज़'});if(T.gu)Object.assign(T.gu,{more:'વધુ',live:'ક્વિઝ'});

window.COMPETE=[{t:'Saurabh Eduverse Mega Quiz',d:'MIQ Practice Challenge',u:'competition/mega-quiz.html',e:'🏆'},{t:'IndianOil Science Quiz 4.0',d:'30-question live practice · 25 min',u:'indianoil-quiz/index.html',e:'🛢️'},{t:'IndianOil Science Quiz · Mock Test 1',d:'30 marks · picture, AV and match rounds',u:'indianoil-quiz/index.html?test=1',e:'🖼️'},{t:'IndianOil Science Quiz · Mock Test 2',d:'30 marks · picture, AV and match rounds',u:'indianoil-quiz/index.html?test=2',e:'🔬'},{t:'IndianOil Science Quiz · Mock Test 3',d:'30 marks · picture, AV and match rounds',u:'indianoil-quiz/index.html?test=3',e:'🚀'},{t:'IndianOil Science Quiz 4.0 · Sample Practice Set',d:'200-question bank · 30 random each time · practice + test',u:'indianoil-quiz/index.html?test=4',e:'🧪'}];
V.compete=()=>`<div class="ux-ex" style="margin-top:0"><h2 class="ux-h2"><span>Competition <em>Quiz Live</em></span></h2><div class="cq">${COMPETE.map(q=>`<a class="cqc" href="${q.u}"><span>${q.e}</span><b>${q.t}</b><small>${q.d}</small><i>● LIVE</i></a>`).join('')}</div></div>`;
V.more=()=>{const h=uxHi();return `<div class="ux-ex" style="margin-top:0"><h2 class="ux-h2"><span>${h?'सभी <em>sections</em>':'All <em>sections</em>'}</span></h2><div class="ux-tiles">${UXT.map(([id,en,hi,img])=>`<button class="ux-tile w" onclick="go('${id}')"><img src="home/${img}.webp" alt=""><b>${h?hi:en}</b></button>`).join('')}<button class="ux-tile w" onclick="go('physics')"><span class="ux-emo" aria-hidden="true">🌌</span><b>${h?'फ़िज़िक्स वर्ल्ड':'Physics World'}</b></button><button class="ux-tile w" onclick="go('biology')"><span class="ux-emo" aria-hidden="true">🧬</span><b>${h?'बायोलॉजी वर्ल्ड':'Biology World'}</b></button><a class="ux-tile w" href="personality/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">✨</span><b>${h?'पर्सनैलिटी टेस्ट':'Personality Test'}</b></a><a class="ux-tile w" href="tests/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🎒</span><b>${h?'निःशुल्क स्कूल टेस्ट':'Free School Tests'}</b></a><button class="ux-tile w" onclick="go('library')"><span class="ux-emo" aria-hidden="true">📚</span><b>${h?'लाइब्रेरी':'Library'}</b></button><a class="ux-tile w" href="exam-library/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🎯</span><b>${h?'परीक्षा लाइब्रेरी':'Exam Library'}</b></a><a class="ux-tile w" href="chatbot/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🤖</span><b>${h?'एआई ट्यूटर':'AI Tutor'}</b></a><button class="ux-tile w" onclick="location.href='apps/xray-mirror/'"><span class="ux-emo" aria-hidden="true">🩻</span><b>X-Ray Mirror</b></button><a class="ux-tile w" href="aerotech/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">✈️</span><b>AeroTech World</b></a><a class="ux-tile w" href="ai-learning-lab/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🧑‍🏫</span><b>${h?'एआई लर्निंग लैब':'AI Learning Lab'}</b></a><a class="ux-tile w" href="space-mission/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🚀</span><b>${h?'स्पेस मिशन':'Space Mission'}</b></a><a class="ux-tile w" href="sports-quiz/" style="text-decoration:none;color:inherit"><span class="ux-emo" aria-hidden="true">🏏</span><b>${h?'स्पोर्ट्स क्विज़':'Sports Quiz 500'}</b></a></div></div>`};
/* ================= PHYSICS WORLD (More → Physics World) ================= */
const PW_VER='pw4';
const PW_SUBS={phy:{dir:'data/physics-world/',art:'pw-art.js',view:'physics',name:'Physics',title:'Physics World',emo:'🌌',atom:'⚛️',
 L:{1:['Basic','Class 6–8','🌱'],2:['Standard','Class 9–10','📘'],3:['Advanced','Class 11–12','🚀'],4:['Achiever','JEE Main','🏆'],5:['NEET PYQ-style','Asked-before concepts, fresh questions','📜'],6:['NEET Expert','2027-trend, deep concepts and numericals','🎯']},
 hero:'Every physics concept from your first ruler to JEE — start with the basics and climb step by step. Short concept notes, key formulas and practice at four levels.',
 foot:'Levels: 🌱 Basic (Class 6–8) · 📘 Standard (Class 9–10) · 🚀 Advanced (Class 11–12) · 🏆 Achiever (JEE Main). All questions are original Saurabh Eduverse practice questions written to the NCERT and JEE Main syllabus; numerical answers are calculated, not copied. Checked by Saurabh Sir.'},
 bio:{dir:'data/biology-world/',art:'bw-art.js',view:'biology',name:'Biology',title:'Biology World',emo:'🧬',atom:'🧬',
 L:{1:['NEET Basic','NCERT line-by-line','🌱'],2:['NEET Standard','Concept & application','📘'],3:['NEET Achiever','PYQ-level: statements, A–R, match','🏆'],4:['NEET PYQ-style','Asked-before concepts, fresh questions','📜'],5:['NEET Expert','2027-trend: statements, A–R, match lists','🎯']},
 hero:'Every NEET biology chapter of the NMC 2026 syllabus and NCERT Class 11–12 — from NCERT lines to the toughest statement, Assertion–Reason and Match-the-column questions, each with a full answer analysis.',
 foot:'Levels: 🌱 NEET Basic (NCERT recall) · 📘 NEET Standard (concepts and pairs) · 🏆 NEET Achiever (multi-statement, Statement I/II, Assertion–Reason, Match List-I/List-II). Original Saurabh Eduverse questions written in the current NEET pattern on the NMC NEET UG 2026 syllabus and NCERT books — not copied from past papers. Checked by Saurabh Sir.'}};
let pwSub='phy',PWL=PW_SUBS.phy.L;
const PWS=()=>PW_SUBS[pwSub],LV=()=>Object.keys(PWL).map(Number);
function pwUse(x){if(pwSub!==x){pwSub=x;PWL=PW_SUBS[x].L;pwS.dom='';pwS.lvl=0}window.PW_MAP=window.PW_MAPS&&PW_MAPS[x]||null}
/* hand-written Hindi/Gujarati labels and concept text for Physics & Biology World, applied to the rendered page */
const PW_VIEWS=/^(physics|biology|physicsCh|pwq|pwres)$/,pwUiP={};let pwTrBusy=0;
function pwUiLoad(L,f){const u=f||('data/pw-ui-'+L+'.js');return pwUiP[u]||(pwUiP[u]=pwJS(u+'?v='+PW_VER).then(()=>pwTrDom()).catch(()=>{}))}
function pwTrOne(D,s){let v=D[s];if(v!=null)return v;const nums=s.match(/-?\d+(?:\.\d+)?/g);if(nums){v=D[s.replace(/-?\d+(?:\.\d+)?/g,'#')];if(v!=null){let k=0;return v.replace(/#(\d)?/g,(m,d)=>d?nums[+d-1]:nums[k++])}}
 if(s.includes(' › ')){const p=s.split(' › ').map(x=>pwTrOne(D,x));if(p.every(x=>x!=null))return p.join(' › ')}
 const m=s.match(/^([^:]{2,30}:)\s+(.+)$/);if(m&&D[m[1]]!=null)return D[m[1]]+' '+(pwTrOne(D,m[2])??m[2]);
 const e=s.match(/^([^A-Za-z0-9"'(\[\]|.,–-]+\s*)(.+)$/);if(e){const r=pwTrOne(D,e[2]);if(r!=null)return e[1]+r}
 if(!D.__p)D.__p=Object.keys(D).filter(k=>k.includes('{T}')).map(k=>[new RegExp('^'+k.replace(/[.*+?^$()|[\]\\]/g,'\\$&').replace('\\{T\\}','(.+)').replace('{T}','(.+)')+'$'),D[k]]);
 for(const [re,v] of D.__p){const x=s.match(re);if(x){const t=pwTrOne(D,x[1]);if(t!=null)return v.replace('{T}',t)}}
 return null}
function pwTrText(D,t){const s=t.trim();if(!s||!/[A-Za-z]{2}/.test(s))return null;const v=pwTrOne(D,s);return v==null?null:t.replace(s,()=>v)}
function pwTrText_old(D,t){const s=t.trim();if(!s||!/[A-Za-z]{2}/.test(s))return null;let v=D[s];
 if(v==null){const nums=s.match(/-?\d+(?:\.\d+)?/g);if(!nums)return null;v=D[s.replace(/-?\d+(?:\.\d+)?/g,'#')];if(v==null)return null;let k=0;v=v.replace(/#(\d)?/g,(m,d)=>d?nums[+d-1]:nums[k++])}
 return t.replace(s,()=>v)}
function pwTrDom(){const L=store.get('lang','en'),D=window.PWUI&&PWUI[L];if(L==='en'||!D||!PW_VIEWS.test(view))return;
 const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT),ch=[];let n;
 while(n=w.nextNode()){const p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))continue;const r=pwTrText(D,n.nodeValue);if(r!=null&&r!==n.nodeValue)ch.push([n,r])}
 ch.forEach(([n,r])=>n.nodeValue=r)}
function pwTrInit(){const L=store.get('lang','en');if(L!=='en'&&PW_TRN[L])pwUiLoad(L)}
if(window.MutationObserver)new MutationObserver(()=>{if(pwTrBusy)return;pwTrBusy=1;requestAnimationFrame(()=>{try{pwTrDom()}finally{pwTrBusy=0}})}).observe(document.getElementById('app'),{childList:true,subtree:true,characterData:true});
window.PWQ=window.PWQ||{};
var pwS={ch:null,tab:0,lvl:0,n:20,timed:false,dom:''};

function pwJS(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function pwMap(){const x=pwSub;if(window.PW_MAPS&&PW_MAPS[x]){window.PW_MAP=PW_MAPS[x];return Promise.resolve(PW_MAP)}return pwJS(PW_SUBS[x].dir+'pw-map.js?v='+PW_VER).then(()=>{if(pwSub===x)window.PW_MAP=PW_MAPS[x];return PW_MAPS[x]})}
/* translated question banks (hand-written by Saurabh Eduverse); chapter ids listed per language */
const PW_TR={hi:['units','motion1d','plane','laws','friction','wep','circular','rotation','gravitation','elastic','fluids','heat','thermo','ktg','shm','waves','reflection','refraction','waveoptics','charges','potential','current','magnet','emi','ac','emw','dual','atoms','nuclei','semi','universe','b-living','b-bioclass','b-plantk','b-animalk','b-morph','b-anatomy','b-animaltissue','b-cell','b-biomol','b-cellcycle','b-photo','b-resp','b-growth','b-breathing','b-circulation','b-excretion','b-locomotion','b-neural','b-chemical','b-sexrep','b-humanrep','b-rephealth','b-inherit','b-molecular','b-evolution','b-health','b-microbes','b-biotech1','b-biotech2','b-biodiv','b-ecosystem','b-organisms'],gu:['units','motion1d','plane','laws','friction','wep','circular','rotation','gravitation','elastic','fluids','heat','thermo','ktg','shm','waves','reflection','refraction','waveoptics','charges','potential','current','magnet','emi','ac','emw','dual','atoms','nuclei','semi','universe','b-living','b-bioclass','b-plantk','b-animalk','b-morph','b-anatomy','b-animaltissue','b-cell','b-biomol','b-cellcycle','b-photo','b-resp','b-growth','b-breathing','b-circulation','b-excretion','b-locomotion','b-neural','b-chemical','b-sexrep','b-humanrep','b-rephealth','b-inherit','b-molecular','b-evolution','b-health','b-microbes','b-biotech1','b-biotech2','b-biodiv','b-ecosystem','b-organisms']};const pwTrOk=id=>(PW_TR[store.get('lang','en')]||[]).includes(id);
const PW_TRN={hi:['हिन्दी','✅ ये प्रश्न हिन्दी में उपलब्ध हैं।','यह अध्याय अभी केवल अंग्रेज़ी में है — हिन्दी अनुवाद जल्द आ रहा है।'],gu:['ગુજરાતી','✅ આ પ્રશ્નો ગુજરાતીમાં ઉપલબ્ધ છે.','આ પ્રકરણ હાલ ફક્ત અંગ્રેજીમાં છે — ગુજરાતી અનુવાદ જલદી આવશે.']};
function pwTrNote(id){const L=store.get('lang','en');if(L==='en')return '';const n=PW_TRN[L];if(!n)return `<p class="small dim">${esc(LANGS[L]||L)}: English only for now — translation coming soon.</p>`;return `<p class="small ${pwTrOk(id)?'':'dim'}" style="margin:6px 0 0">${pwTrOk(id)?n[1]:n[2]}</p>`}
function pwPyq(id){const b=id.startsWith('b-'),base=(b?PW_SUBS.bio:PW_SUBS.phy).dir,lv=b?4:5,P=b?PW_SUBS.bio:PW_SUBS.phy;if(!P.L[lv])return Promise.resolve([]);const ok=()=>((window.PWPYQ||{})[id]||[]).map(r=>[lv,r[0]+`<div class="small dim" style="margin-top:6px">📜 Original question by Saurabh Eduverse, on a concept from past NEET papers</div>`,r[1],r[2],r[3],'','','en',r[4]]);
 return window.PWPYQ&&PWPYQ[id]?Promise.resolve(ok()):pwJS(base+'pyq/'+id+'.js?v='+PW_VER).then(ok,()=>[])}
function pwAdv(id){const b=id.startsWith('b-'),P=b?PW_SUBS.bio:PW_SUBS.phy,lv=b?5:6;if(!P.L[lv])return Promise.resolve([]);const ok=()=>((window.PWADV||{})[id]||[]).map(r=>[lv,r[0],r[1],r[2],r[3],'','','en','adv']);
 return window.PWADV&&PWADV[id]?Promise.resolve(ok()):pwJS(P.dir+'adv/'+id+'.js?v='+PW_VER).then(ok,()=>[])}
function pwQ(id){return Promise.all([pwQ0(id),pwPyq(id),pwAdv(id)]).then(([a,b,c])=>a.concat(b,c))}
function pwQ0(id){const L=store.get('lang','en'),base=(id.startsWith('b-')?PW_SUBS.bio:PW_SUBS.phy).dir;
 const en=PWQ[id]?Promise.resolve(PWQ[id]):pwJS(base+'q-'+id+'.js?v='+PW_VER).then(()=>PWQ[id]);
 if(!pwTrOk(id))return en;const k=L+':'+id;pwUiLoad(L,base+L+'/n-'+id+'.js');
 const tp=window.PWQL&&PWQL[k]?Promise.resolve():pwJS(base+L+'/q-'+id+'.js?v='+PW_VER).catch(()=>{});
 return Promise.all([en,tp]).then(([raw])=>{const T=window.PWQL&&PWQL[k];return T?raw.map((x,i)=>T[i]?[x[0],T[i][0],T[i][1],x[3],T[i][2],x[5],x[6],L]:x):raw})}
function pwNeed(){if(window.PW_MAPS&&PW_MAPS[pwSub]){window.PW_MAP=PW_MAPS[pwSub];return false}pwMap().then(()=>{if(/^(physics|biology|physicsCh|pwq)$/.test(view))render()}).catch(()=>{app.innerHTML='<div class="card">Could not load Physics World. Please check your internet connection and try again.</div>'});return true}
const pwTot=c=>Object.values(c.n).reduce((a,b)=>a+b,0);
function pwItems(c,raw){return raw.map((x,i)=>({id:'pw_'+c.id+'_'+i,cls:PWL[x[0]][1],subj:PWS().name,chap:c.title,sec:PWL[x[0]][0],diff:['','easy','std','adv','adv','adv','adv'][x[0]],type:{n:'Numerical',m:'Match the column',s:'Statement-based',a:'Assertion–Reason'}[x[5]]||'Concept',lang:x[7]||'en',q:x[1],o:x[2],a:x[3],ex:x[4],status:x[8]==='adv'?'NEET Expert – original question':x[8]?'Original question on a concept asked in '+x[8]:'Teacher reviewed',src:PWS().title+' · '+PWL[x[0]][0],lvl:x[0],cid:c.id,ref:x[6]}))}
function pwStart(){const c=PW_MAP.chapters.find(x=>x.id===pwS.ch);if(!c)return;
 pwQ(c.id).then(raw=>{let it=pwItems(c,raw);if(pwS.lvl)it=it.filter(q=>q.lvl===pwS.lvl);pwGo(pwS.n,PWS().title+' · '+c.title+(pwS.lvl?' · '+PWL[pwS.lvl][0]:''),it)})
 .catch(()=>alert('Could not load questions. Please check your internet connection.'))}
function pwMixed(l){const chs=PW_MAP.chapters.filter(c=>c.n[l]>0);
 Promise.all(chs.map(c=>pwQ(c.id).then(raw=>pwItems(c,raw).filter(q=>q.lvl===l)))).then(a=>pwGo(pwS.n,PWS().title+' · '+PWL[l][0]+' mixed challenge',a.flat()))
 .catch(()=>alert('Could not load questions. Please check your internet connection.'))}
function pwOpen(id){pwS.ch=id;const c=PW_MAP.chapters.find(x=>x.id===id);const ls=LV().filter(l=>c.notes[l]);pwS.tab=ls[0]||1;pwS.lvl=0;go('physicsCh')}
function pwSet(k,v){pwS[k]=v;render()}
const pwDots=c=>LV().map(l=>`<i class="pw-dot l${l}${c.n[l]?'':' off'}" title="${PWL[l][0]}: ${c.n[l]} questions"></i>`).join('');
V.physics=()=>{pwUse('phy');pwTrInit();return pwHub()};V.biology=()=>{pwUse('bio');pwTrInit();return pwHub()};
function pwHub(){const X=PWS();if(pwNeed())return `<div class="card pw-load">Loading ${X.title}… ${X.emo}</div>`;
 const M=PW_MAP,f=pwS.dom;const doms=M.domains.filter(d=>!f||d.id===f);
 return `<div class="pw">
 <button class="btn ghost sm" style="flex:0;margin-bottom:12px" onclick="go('more')">← All sections</button>
 <section class="pw-hero ${pwSub}"><div><p class="eye">New · ${X.title}</p><h1>${X.title} ${X.emo}</h1><p>${X.hero}</p>
 <div class="pw-stats"><span><b>${M.chapters.length}</b> chapters</span><span><b>${M.total.toLocaleString('en-IN')}</b> practice questions</span><span><b>${LV().length}</b> levels</span></div></div>
 <div class="pw-orb" aria-hidden="true"><span>${X.atom}</span><i></i><i></i><i></i></div></section>
 <h2 class="pw-h2">Your learning path</h2>
 <div class="pw-path">${LV().map(l=>{const n=M.chapters.reduce((s,c)=>s+c.n[l],0);return `<div class="pw-lv l${l}"><span class="pw-lvi">${PWL[l][2]}</span><b>${l}. ${PWL[l][0]}</b><small>${PWL[l][1]} · ${n.toLocaleString('en-IN')} Q</small><button class="btn sm" onclick="pwMixed(${l})">Mixed challenge ▶</button></div>`}).join('<span class="pw-arr" aria-hidden="true">→</span>')}</div>
 <div class="pw-opts"><span class="dim small">Questions per practice:</span>${[10,20,30,50].map(n=>`<button class="chip${pwS.n===n?' on':''}" onclick="pwSet('n',${n})">${n}</button>`).join('')}<button class="chip${pwS.timed?' on':''}" onclick="pwSet('timed',${!pwS.timed})">⏱ ${pwS.timed?'Timed':'Untimed'}</button></div>
 <div class="pw-filter"><button class="chip${!f?' on':''}" onclick="pwSet('dom','')">All topics</button>${M.domains.map(d=>`<button class="chip${f===d.id?' on':''}" onclick="pwSet('dom','${d.id}')">${d.icon} ${esc(d.name)}</button>`).join('')}</div>
 ${doms.map(d=>`<h2 class="pw-h2">${d.icon} ${esc(d.name)}</h2><div class="pw-grid">${M.chapters.filter(c=>c.dom===d.id).map(c=>`<button class="pw-card" onclick="pwOpen('${c.id}')"><span class="pw-ci">${c.icon}</span><b>${esc(c.title)}</b><small>${esc(c.cls)}</small><span class="pw-dots">${pwDots(c)}</span><em>${pwTot(c)} questions</em></button>`).join('')}</div>`).join('')}
 <p class="small dim" style="margin-top:18px">${X.foot}</p></div>`}
V.physicsCh=()=>{if(pwNeed())return '<div class="card pw-load">Loading… 🌌</div>';
 const c=PW_MAP.chapters.find(x=>x.id===pwS.ch);if(!c)return pwHub();pwTrInit();if(pwTrOk(c.id)){const L=store.get('lang','en');pwUiLoad(L,PWS().dir+L+'/n-'+c.id+'.js')}
 const ls=LV().filter(l=>c.notes[l]);const tab=c.notes[pwS.tab]?pwS.tab:ls[0];const qls=LV().filter(l=>c.n[l]);
 return `<div class="pw">
 <button class="btn ghost sm" style="flex:0;margin-bottom:12px" onclick="go(PWS().view)">← ${PWS().title}</button>
 <section class="pw-chead"><span class="pw-ci big">${c.icon}</span><div><p class="eye">${esc(c.cls)}</p><h1>${esc(c.title)}</h1><span class="pw-dots">${pwDots(c)}</span> <span class="small dim">${pwTot(c)} practice questions</span>${pwTrNote(c.id)}</div></section>
 <h2 class="pw-h2">📖 Learn the concepts</h2>
 <div class="pw-tabs">${ls.map(l=>`<button class="pw-tab l${l}${l===tab?' on':''}" onclick="pwSet('tab',${l})">${PWL[l][2]} ${PWL[l][0]}<small>${PWL[l][1]}</small></button>`).join('')}</div>
 <div class="pw-notes">${c.notes[tab].map(([t,b,fs,dg,deep,tip])=>`<article class="pw-note l${tab}"><h3>${t}</h3>${b?`<p>${b}</p>`:''}${deep?`<p class="pw-deep">💡 ${deep}</p>`:''}${fs.length?`<div class="pw-f">${fs.map(x=>x.length>48?`<p class="pw-fl">• ${x}</p>`:`<code>${x}</code>`).join('')}</div>`:''}</article>`).join('')}</div>
 ${ls.length>1&&ls.indexOf(tab)<ls.length-1?`<button class="btn ghost sm" style="margin-top:10px" onclick="pwSet('tab',${ls[ls.indexOf(tab)+1]})">Next level: ${PWL[ls[ls.indexOf(tab)+1]][0]} →</button>`:''}
 <h2 class="pw-h2">✍️ Practise</h2>
 <div class="card pw-prac">
  <p class="small dim">Level</p><div class="pw-opts"><button class="chip${!pwS.lvl?' on':''}" onclick="pwSet('lvl',0)">All levels (${pwTot(c)})</button>${qls.map(l=>`<button class="chip${pwS.lvl===l?' on':''}" onclick="pwSet('lvl',${l})">${PWL[l][2]} ${PWL[l][0]} (${c.n[l]})</button>`).join('')}</div>
  <p class="small dim">Number of questions</p><div class="pw-opts">${[10,20,30,50].map(n=>`<button class="chip${pwS.n===n?' on':''}" onclick="pwSet('n',${n})">${n}</button>`).join('')}<button class="chip${pwS.timed?' on':''}" onclick="pwSet('timed',${!pwS.timed})">⏱ ${pwS.timed?'Timed (72 s per question)':'Untimed'}</button></div>
  <button class="btn p" style="margin-top:12px" onclick="pwStart()">Start practice ▶</button>
 </div></div>`};
{const st=document.createElement('style');st.textContent=`
.pw h1{font-size:clamp(1.6rem,4vw,2.4rem);line-height:1.15}.pw-load{text-align:center;padding:40px}
.pw-hero{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center;padding:24px;border-radius:26px;color:#fff;background:radial-gradient(circle at 85% 20%,rgba(255,216,107,.35),transparent 40%),linear-gradient(135deg,#1E3A8A,#4F46E5 55%,#0EA5E9);box-shadow:0 18px 40px rgba(30,58,138,.3)}
.pw-hero .eye{color:#FFE7A3}.pw-hero p{color:rgba(255,255,255,.92);max-width:640px;margin-top:6px}
.pw-stats{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.pw-stats span{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:6px 12px;font-size:.9rem}
.pw-orb{position:relative;width:120px;height:120px;display:grid;place-items:center;font-size:3rem}
.pw-orb i{position:absolute;inset:0;border:2px solid rgba(255,255,255,.55);border-radius:50%;transform:rotateX(70deg) rotateZ(0deg);animation:pwspin 6s linear infinite}
.pw-orb i:nth-child(3){animation-duration:8s;transform:rotateX(70deg) rotateY(60deg)}.pw-orb i:nth-child(4){animation-duration:10s;transform:rotateX(70deg) rotateY(-60deg)}
@keyframes pwspin{to{rotate:360deg}}@media (prefers-reduced-motion:reduce){.pw-orb i{animation:none}}
@media (max-width:620px){.pw-hero{grid-template-columns:1fr}.pw-orb{display:none}}
.pw-h2{font-size:1.2rem;margin:22px 0 10px}
.pw-path{display:flex;gap:8px;align-items:stretch;overflow-x:auto;padding-bottom:4px}.pw-arr{align-self:center;color:var(--dim);font-size:1.3rem}
.pw-lv{flex:1 0 150px;display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:18px;background:var(--sf);border:1px solid var(--line);box-shadow:var(--sh);border-top:5px solid var(--pwc)}
.pw-lv small{color:var(--dim)}.pw-lv .btn{margin-top:auto}.pw-lvi{font-size:1.6rem}
.l1{--pwc:#22C55E}.l2{--pwc:#0EA5E9}.l3{--pwc:#8B5CF6}.l4{--pwc:#F59E0B}.l5{--pwc:#DB2777}.l6{--pwc:#0D9488}
.pw-opts,.pw-filter{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0}
.pw .chip{border:1px solid var(--line);background:var(--sf);border-radius:999px;padding:6px 12px;font:inherit;font-size:.9rem;cursor:pointer;color:inherit}
.pw .chip.on{background:#1E3A8A;color:#fff;border-color:#1E3A8A}
.pw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.pw-card{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(170deg,var(--sf),rgba(14,165,233,.06));box-shadow:var(--sh);cursor:pointer;color:inherit;font:inherit;transition:transform .15s}
.pw-card:hover{transform:translateY(-3px)}.pw-card small{color:var(--dim)}.pw-card em{font-style:normal;font-size:.85rem;color:#4F46E5;margin-top:auto}
.pw-ci{font-size:1.8rem}.pw-ci.big{font-size:3rem}
.pw-dots{display:inline-flex;gap:4px}.pw-dot{width:10px;height:10px;border-radius:50%;background:var(--pwc)}.pw-dot.off{opacity:.18}
.pw-chead{display:flex;gap:14px;align-items:center;padding:18px;border-radius:22px;background:var(--sf);border:1px solid var(--line);box-shadow:var(--sh)}
.pw-tabs{display:flex;gap:8px;flex-wrap:wrap}
.pw-tab{display:flex;flex-direction:column;align-items:flex-start;padding:8px 14px;border-radius:14px;border:1px solid var(--line);background:var(--sf);cursor:pointer;font:inherit;color:inherit;border-bottom:4px solid transparent}
.pw-tab small{color:var(--dim);font-size:.75rem}.pw-tab.on{border-bottom-color:var(--pwc);box-shadow:var(--sh);font-weight:700}
.pw-notes{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:12px;margin-top:12px}
.pw-note{padding:16px;border-radius:18px;background:var(--sf);border:1px solid var(--line);border-left:5px solid var(--pwc);box-shadow:var(--sh)}
.pw-note h3{font-size:1.05rem;margin-bottom:6px}.pw-note p{line-height:1.55}
.pw-f{display:flex;flex-direction:column;gap:6px;margin-top:10px}.pw-f code{font-family:inherit;background:rgba(79,70,229,.08);border:1px dashed rgba(79,70,229,.35);border-radius:10px;padding:6px 10px;font-weight:600}
.pw-prac .small{margin-top:6px}.pw-fl{margin:0;line-height:1.5;font-size:.93rem}.pw-hero.bio{background:radial-gradient(circle at 85% 20%,rgba(253,230,138,.35),transparent 40%),linear-gradient(135deg,#065F46,#0E7490 55%,#7C3AED)}.pw-deep{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(251,191,36,.12);font-size:.93rem;line-height:1.5}`;document.head.appendChild(st)}
/* ===== Physics World · learn-mode player (answer analysis + performance dashboard) ===== */
let pwZ=null;
function pwArt(){const x=pwSub;window.PW_ARTL=window.PW_ARTL||{};if(PW_ARTL[x])return Promise.resolve();return pwJS(PW_SUBS[x].dir+PW_SUBS[x].art+'?v='+PW_VER).then(()=>{PW_ARTL[x]=1}).catch(()=>{})}
function pwCard(q){const c=PW_MAP.chapters.find(x=>x.id===q.cid);if(!c||!q.ref)return null;const [l,i]=q.ref.split(':');const k=c.notes[l]&&c.notes[l][+i];return k?{t:k[0],b:k[1],fs:k[2],diag:k[3],deep:k[4],tip:k[5],lvl:+l}:null}
function pwBegin(items,label,src){pwArt().then(()=>{pwZ={items,label,src:src||pwZ&&pwZ.src,i:0,ans:{},score:0,streak:0,best:0,t0:Date.now(),end:pwS.timed?Date.now()+Math.ceil(items.length*1.2)*60000:0,done:false,review:false,fx:0};
 clearInterval(window.pwTick);if(pwZ.end)window.pwTick=setInterval(pwTimer,1000);go('pwq');scrollTo(0,0)})}
function pwGo(n,lab,items){if(!items.length){alert('No questions for this choice yet.');return}pwBegin(shuffle(items).slice(0,n),lab,{pool:items,n})}
function pwAgain(){const s=pwZ.src;if(s)pwBegin(shuffle(s.pool).slice(0,s.n),pwZ.label.replace(/ · retry$/,''),s);else go(PWS().view)}
function pwTimer(){if(!pwZ||pwZ.done||view!=='pwq'){clearInterval(window.pwTick);return}const s=Math.max(0,Math.round((pwZ.end-Date.now())/1000));const el=document.getElementById('pwClock');if(el)el.textContent='⏱ '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s){pwZ.done=true;pwZ.t1=Date.now();clearInterval(window.pwTick);render()}}
function pwPick(k){const q=pwZ.items[pwZ.i];if(pwZ.review||q.id in pwZ.ans)return;pwZ.ans[q.id]=k;
 if(k===q.a){pwZ.streak++;pwZ.best=Math.max(pwZ.best,pwZ.streak);pwZ.score+=10+Math.min(pwZ.streak-1,5)*2;pwZ.fx=1}else{pwZ.streak=0;pwZ.fx=2}
 render();setTimeout(()=>{const a=document.getElementById('pwAna');if(a)a.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})},500)}
function pwNext(){pwZ.fx=0;if(pwZ.i<pwZ.items.length-1){pwZ.i++}else{pwZ.done=true;pwZ.review=false;if(!pwZ.t1)pwZ.t1=Date.now();clearInterval(window.pwTick);pwSave()}render();scrollTo(0,0)}
function pwPrev(){if(pwZ.i>0){pwZ.i--;pwZ.fx=0;render();scrollTo(0,0)}}
function pwReview(i){pwZ.review=true;pwZ.done=false;pwZ.i=i||0;render();scrollTo(0,0)}
function pwSave(){try{const r=pwRes();const b=JSON.parse(localStorage.getItem('pw_best')||'{}');if(!b[pwZ.label]||r.pct>b[pwZ.label])b[pwZ.label]=r.pct;localStorage.setItem('pw_best',JSON.stringify(b))}catch(e){}}
function pwRes(){const it=pwZ.items,ok=it.filter(q=>pwZ.ans[q.id]===q.a).length,att=it.filter(q=>q.id in pwZ.ans).length;return {ok,att,n:it.length,pct:Math.round(ok*100/it.length),secs:Math.round(((pwZ.t1||Date.now())-pwZ.t0)/1000)}}
function pwRetry(){const w=pwZ.items.filter(q=>pwZ.ans[q.id]!==q.a);if(w.length)pwBegin(shuffle(w),pwZ.label.replace(/ · retry$/,'')+' · retry',pwZ.src)}
document.addEventListener('keydown',e=>{if(view!=='pwq'||!pwZ||pwZ.done||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const q=pwZ.items[pwZ.i];
 const m={'1':0,'2':1,'3':2,'4':3,a:0,b:1,c:2,d:3}[e.key.toLowerCase()];if(m!==undefined&&!pwZ.review&&!(q.id in pwZ.ans)&&m<q.o.length){pwPick(m);e.preventDefault()}else if(e.key==='Enter'&&(pwZ.review||q.id in pwZ.ans)){pwNext();e.preventDefault()}});
const pwConf=()=>`<div class="pwz-conf" aria-hidden="true">${[...Array(26)].map((_,i)=>`<i style="--x:${(Math.random()*260-130).toFixed(0)}px;--y:${(-60-Math.random()*140).toFixed(0)}px;--r:${(Math.random()*720).toFixed(0)}deg;--c:${['#F59E0B','#3B82F6','#8B5CF6','#EC4899','#22C55E'][i%5]};--d:${(i*18)}ms"></i>`).join('')}</div>`;
/* step-by-step from the worked explanation */
function pwSteps(q){if(q.ex.includes('\n'))return q.ex.split('\n').filter(Boolean).slice(0,8).map(t=>['',t,0]);const parts=q.ex.split(/;\s+|(?<=[a-z0-9²³)\]%])\.\s+(?=[A-Z])/).map(s=>s.trim().replace(/\.$/,'')).filter(Boolean);const st=[];
 for(const s of parts){const eq=s.split(' = ');
  if(eq.length>=3&&eq[0].length<60){const lhs=eq[0].replace(/^.*(⇒|:)\s*/,'');st.push(['Use the formula',eq[0]+' = '+eq[1]]);if(eq.length>3)st.push(['Substitute the given values',lhs+' = '+eq.slice(2,-1).join(' = ')]);st.push(['Calculate',lhs+' = '+eq[eq.length-1],1])}
  else st.push([eq.length>=2?'Apply':'Key reason',s,eq.length>=2])}
 return st.slice(0,5)}
/* labelled values from the question, for the visual panel */
const PWU={'kg':'Mass','g':'Mass','m/s²':'Acceleration','m/s':'Velocity','km/h':'Speed','N':'Force','J':'Energy','W':'Power','V':'Voltage','A':'Current','Ω':'Resistance','Hz':'Frequency','s':'Time','min':'Time','h':'Time','m':'Distance','km':'Distance','cm':'Length','mm':'Length','°C':'Temperature','K':'Temperature','eV':'Energy','nm':'Wavelength','Pa':'Pressure','μF':'Capacitance','D':'Power','T':'Magnetic field','μC':'Charge','rad/s':'Angular speed'};
function pwVals(q){if(pwSub!=='phy')return [];const t=q.q.replace(/<sup>([^<]*)<\/sup>/g,'^$1').replace(/<[^>]+>/g,'');const out=[];const seen=new Set();
 const re=/(?<![\w^.])(\d+(?:\.\d+)?)\s?(rad\/s|m\/s²|m\/s|km\/h|kg|km|cm|mm|nm|μF|μC|eV|Hz|Pa|°C|min|Ω|kg|J|W|V|A|N|s|m|K|g|h|T|D)(?![\w/²^])/g;let m;
 while((m=re.exec(t))&&out.length<3){const lab=PWU[m[2]];if(!lab||seen.has(lab))continue;seen.add(lab);out.push([lab,m[1]+' '+m[2]])}return out}
V.pwq=()=>{if(!pwZ||!window.PW_MAP)return V.physics();if(pwZ.done)return V.pwres();
 const q=pwZ.items[pwZ.i],N=pwZ.items.length,pick=pwZ.ans[q.id],done=pwZ.review||q.id in pwZ.ans,ok=pick===q.a,card=done?pwCard(q):null,fx=pwZ.fx;pwZ.fx=0;
 const L='ABCD',art=card&&window.PW_ART&&PW_ART[card.diag],steps=done?pwSteps(q):[],vals=done?pwVals(q):[];
 const badge=!done?'':pick===undefined?'<div class="pwa-badge sk">⏭ Skipped</div>':ok?'<div class="pwa-badge ok"><i>✓</i> Correct!</div>':'<div class="pwa-badge no"><i>✕</i> Not quite</div>';
 const unitBox=pwSub==='phy'&&done&&/\bunit\b/i.test(q.q)&&q.cid!=='units'?(()=>{const u=PW_MAP.chapters.find(x=>x.id==='units'),a=u.notes[1][0],b=u.notes[2][0];return `<section class="pwa-card wide pwa-in d4"><h3><span class="pwa-ic">📏</span> Units · fundamental vs derived</h3><div class="pwa-two"><div><p><b>What is a unit?</b> ${a[4]}</p><p>${b[4]}</p><div class="pwa-pills">${b[2].map(f=>`<code>${f}</code>`).join('')}</div></div>${PW_ART.siunits?`<div class="pwa-mini">${PW_ART.siunits}</div>`:''}</div></section>`})():'';
 return `<div class="pwa"><div class="pwa-blob b1"></div><div class="pwa-blob b2"></div>
 <div class="pwa-top"><div class="pwa-crumbs"><button class="pwa-chip" onclick="if(confirm('Leave this practice?')){clearInterval(window.pwTick);go(PWS().view)}">${PWS().atom} ${PWS().name}</button><span class="pwa-sep">›</span><span class="pwa-chip lite">${esc(q.chap)}${card?' › '+esc(card.t):''}</span>${done?'<span class="pwa-chip lite">📊 Answer Analysis</span>':''}</div>
  <div class="pwa-prog"><span>Question ${pwZ.i+1} of ${N}</span><div class="pwa-bar"><i style="width:${((pwZ.i+(done?1:0))/N*100).toFixed(1)}%"></i></div>${pwZ.review?'':`<span class="pwa-mini-chip">⭐ ${pwZ.score}</span><span class="pwa-mini-chip ${pwZ.streak>1?'hot':''}">🔥 ${pwZ.streak}</span>`}${pwZ.end&&!pwZ.review?'<span class="pwa-mini-chip" id="pwClock">⏱</span>':''}</div></div>
 <section class="pwa-qcard ${fx===2?'shake':''}"><div class="pwa-qhead"><span class="pwa-qn">Q${pwZ.i+1}</span><div class="pwa-q" role="heading" aria-level="2">${q.q}</div>${badge}</div>
  <div class="pwa-tags"><span class="l${q.lvl}">${PWL[q.lvl][2]} ${PWL[q.lvl][0]} · ${PWL[q.lvl][1]}</span><span>${q.type}</span></div>
  <div class="pwa-opts${q.o.some(o=>o.length>42)?' long':''}">${q.o.map((o,k)=>{let c='';if(done){c=k===q.a?'right':k===pick?'wrong':'dim'}return `<button class="pwa-o ${c}" ${done?'disabled':''} onclick="pwPick(${k})"><span class="pwa-k">${L[k]}</span><span class="pwa-ot">${o}</span>${done&&k===q.a?'<span class="pwa-tick">✓</span>':done&&k===pick?'<span class="pwa-tick no">✕</span>':''}</button>`}).join('')}</div>
  ${fx===1?pwConf():''}${!done?'<p class="pwa-hint">Choose an answer (or press 1–4) — the full answer analysis opens straight after.</p>':''}</section>
 ${done?`<div id="pwAna" class="pwa-ana">
  ${!ok&&pick!==undefined?`<div class="pwa-note no pwa-in">You chose <b>${L[pick]}. ${q.o[pick]}</b> — the correct answer is <b>${L[q.a]}. ${q.o[q.a]}</b>. Follow the steps below.</div>`:''}
  <div class="pwa-row">
   <section class="pwa-card pwa-in d1"><h3 class="pwa-ribbon"><span class="pwa-ic">📖</span> Step-by-step explanation</h3>
    <ol class="pwa-steps">${steps.map(([lab,tx,hl],k)=>`<li><span class="pwa-sn">${k+1}</span><div>${lab?`<b>${lab}:</b> `:''}${pwSub==='phy'&&/=/.test(tx)?`<code class="${hl===1||k===steps.length-1?'gold':''}">${tx}</code>`:`<span class="${/^✓/.test(tx)?'pwa-ok':/^✗/.test(tx)?'pwa-no':''}">${tx}</span>`}</div></li>`).join('')}</ol></section>
   <section class="pwa-visual pwa-in d2">${vals.map((v,k)=>`<span class="pwa-val v${k}"><small>${v[0]}</small><b>${v[1]}</b></span>`).join('')}${art?`<div class="pwa-art">${art}</div>`:`<div class="pwa-art pwa-noart">⚛️</div>`}<span class="pwa-ansch">Answer: ${q.o[q.a]}</span></section>
  </div>
  ${card?`<div class="pwa-row three">
   <section class="pwa-card c-blue pwa-in d3"><h3><span class="pwa-ic">💡</span> Understand the concept</h3><p class="pwa-ct">${card.t}</p><p>${card.deep}</p>${card.fs[0]&&card.fs[0].length<=48?`<code class="gold">${card.fs[0]}</code>`:''}</section>
   <section class="pwa-card c-violet pwa-in d4"><h3><span class="pwa-ic">🎯</span> Remember</h3><ul class="pwa-rem">${card.b?`<li>${card.b}</li>`:''}${card.fs.slice(card.fs[0]&&card.fs[0].length<=48?1:0,5).map(f=>`<li>${f.length>48?f:`<code>${f}</code>`}</li>`).join('')}</ul></section>
   <section class="pwa-card c-amber pwa-in d5"><h3><span class="pwa-ic">⚠️</span> Common mistake</h3><p>${card.tip}</p></section>
  </div>`:''}
  ${unitBox}
 </div>`:''}
 <div class="pwa-nav">${pwZ.i>0&&done?`<button class="pwa-btn ghost" onclick="pwPrev()">← Previous question</button>`:'<span></span>'}${done?`<button class="pwa-btn main" onclick="pwNext()">${pwZ.i<N-1?'Next question →':pwZ.review?'Back to results →':'See my performance 🏁'}</button>`:''}</div>
 </div>`};
/* ===== Performance dashboard ===== */
const PW_CRADLE=`<svg viewBox="0 0 260 150" class="pwr-cradle" aria-hidden="true"><defs><linearGradient id="pwm" x1="0" x2="1"><stop offset="0" stop-color="#cbd5f5"/><stop offset="1" stop-color="#64748b"/></linearGradient><radialGradient id="pwb" cx=".35" cy=".35"><stop offset="0" stop-color="#e0e7ff"/><stop offset=".5" stop-color="#3b4a7a"/><stop offset="1" stop-color="#0f172a"/></radialGradient><radialGradient id="pwg" cx=".35" cy=".35"><stop offset="0" stop-color="#fff7cc"/><stop offset=".5" stop-color="#f59e0b"/><stop offset="1" stop-color="#78350f"/></radialGradient></defs><path d="M30 140 L45 20 L215 20 L230 140" fill="none" stroke="url(#pwm)" stroke-width="5" stroke-linecap="round"/><path d="M20 140 H240" stroke="url(#pwm)" stroke-width="6" stroke-linecap="round"/>${[80,105,130,155].map(x=>`<line x1="${x}" y1="20" x2="${x}" y2="105" stroke="#cbd5f5" stroke-width="1.2"/><circle cx="${x}" cy="112" r="12" fill="url(#pwb)"/>`).join('')}<g class="pwr-swing"><line x1="180" y1="20" x2="180" y2="105" stroke="#fde68a" stroke-width="1.2"/><circle cx="180" cy="112" r="12" fill="url(#pwg)"/></g></svg>`;
const PW_HELIX=`<svg viewBox="0 0 220 150" class="pwr-cradle" aria-hidden="true">${[...Array(12)].map((_,i)=>{const x=20+i*16,a=Math.sin(i*.6)*45;return `<line x1="${x}" y1="${75+a}" x2="${x}" y2="${75-a}" stroke="${i%2?'#38BDF8':'#FBBF24'}" stroke-width="3" opacity=".85"/><circle cx="${x}" cy="${75+a}" r="5" fill="#F472B6"/><circle cx="${x}" cy="${75-a}" r="5" fill="#A78BFA"/>`}).join('')}</svg>`;
const PW_ATOM=`<svg viewBox="0 0 120 120" class="pwr-atom" aria-hidden="true">${[0,60,120].map(r=>`<ellipse cx="60" cy="60" rx="52" ry="18" fill="none" stroke="#38bdf8" stroke-width="2" transform="rotate(${r} 60 60)" opacity=".85"/>`).join('')}<circle cx="60" cy="60" r="11" fill="#a78bfa"/><circle cx="60" cy="60" r="18" fill="#a78bfa" opacity=".25"/></svg>`;
V.pwres=()=>{const r=pwRes(),it=pwZ.items,N=it.length;const pct=x=>N?Math.round(x*100/N):0;
 const msg=r.pct>=90?[PWS().name+' champion!','Excellent work on']:r.pct>=70?['Great work!','Strong performance on']:r.pct>=40?['Good effort!','Keep building on']:['Keep going!','Revise and retry'];
 const chap=[...new Set(it.map(q=>q.chap))];const sub=chap.length===1?chap[0]:'Mixed topics';
 const k=Math.min(5,N),sz=Math.ceil(N/k),seg=[];for(let s=0;s<N;s+=sz){const g=it.slice(s,s+sz);seg.push({lab:g.length>1?`Q${s+1}–${s+g.length}`:`Q${s+1}`,v:Math.round(g.filter(q=>pwZ.ans[q.id]===q.a).length*100/g.length)})}
 const cs={};it.forEach(q=>{const c=pwCard(q);if(!c)return;const o=cs[c.t]||(cs[c.t]={c,ok:0,no:0});pwZ.ans[q.id]===q.a?o.ok++:o.no++});const all=Object.values(cs);
 const strong=all.filter(x=>!x.no).sort((a,b)=>b.ok-a.ok).slice(0,3),weak=all.filter(x=>x.no).sort((a,b)=>b.no-a.no).slice(0,2);
 const key=(weak[0]||all.sort((a,b)=>(b.ok+b.no)-(a.ok+a.no))[0]||{}).c;const kart=key&&window.PW_ART&&PW_ART[key.diag];
 return `<div class="pwz pwr"><div class="pwz-stars" aria-hidden="true"></div>
 <div class="pwr-head"><div class="pwr-ttl"><span class="pwr-trophy">🏆</span><div><h1>Your ${PWS().name} <em>Performance</em></h1><p>${esc(sub)}${PWL[it[0].lvl]&&it.every(q=>q.lvl===it[0].lvl)?' · '+PWL[it[0].lvl][0]:''}</p></div></div><div class="pwr-deco">${pwSub==='bio'?PW_HELIX:PW_CRADLE}${PW_ATOM}</div></div>
 <div class="pwr-grid">
  <section class="pwr-c pwr-score"><div class="pwz-ring" style="--p:${r.pct}"><div><b>${r.pct}%</b><small>${r.ok} / ${N}</small></div></div>
   <div class="pwr-badge"><b>🏆 ${msg[0]}</b><span>${msg[1]} ${esc(sub)}!</span></div>
   <div class="pwr-t3"><div><i class="g">✓</i><b>${r.ok}</b><small>Correct</small></div><div class="bad"><i class="r">✕</i><b>${r.att-r.ok}</b><small>Wrong</small></div><div><i class="s">⏸</i><b>${N-r.att}</b><small>Skipped</small></div></div>
   <div class="pwr-t2"><div><i>⭐</i><b>${pwZ.score}</b><small>Score</small></div><div><i>🔥</i><b>${pwZ.best}</b><small>Best streak</small></div></div>
   <p class="pwr-time">⏱ ${Math.floor(r.secs/60)} min ${r.secs%60} s</p></section>
  <div class="pwr-mid">
   <section class="pwr-c"><h3><span class="pwr-ic">🎯</span> Accuracy Breakdown</h3><div class="pwr-stack"><i class="g" style="width:${pct(r.ok)}%"></i><i class="r" style="width:${pct(r.att-r.ok)}%"></i><i class="s" style="width:${pct(N-r.att)}%"></i></div>
    <ul class="pwr-leg"><li><i class="g"></i>Correct Answers<b>${r.ok} (${pct(r.ok)}%)</b></li><li><i class="r"></i>Wrong Answers<b>${r.att-r.ok} (${pct(r.att-r.ok)}%)</b></li><li><i class="s"></i>Skipped<b>${N-r.att} (${pct(N-r.att)}%)</b></li></ul></section>
   <section class="pwr-c"><h3><span class="pwr-ic">📈</span> Performance Trend</h3><div class="pwr-chart"><div class="pwr-yax">${[100,80,60,40,20,0].map(v=>`<span>${v}%</span>`).join('')}</div><div class="pwr-bars">${seg.map((s,i)=>`<div class="pwr-bw"><div class="pwr-b ${i===seg.length-1?'last':''}" style="--h:${Math.max(s.v,3)}%;--d:${i*120}ms">${i===seg.length-1?`<em>${s.v}%</em>`:''}</div><small>${s.lab}</small></div>`).join('')}</div></div></section>
   <div class="pwr-two">
    <section class="pwr-c ok"><h3><span class="pwr-ic">💪</span> Your Strengths</h3><ul class="pwr-list">${strong.length?strong.map(x=>`<li><i>✓</i>${x.c.t}</li>`).join(''):'<li class="dim">Answer a few more correctly to see your strengths here.</li>'}</ul></section>
    <section class="pwr-c imp"><h3><span class="pwr-ic">🎯</span> Area to Improve</h3>${weak.length?weak.map((x,i)=>`<p><b>→ ${x.c.t}</b><span>${(i===0?x.c.tip:(x.c.b||x.c.tip)).slice(0,170)}${(i===0?x.c.tip:(x.c.b||x.c.tip)).length>170?'…':''}</span></p>`).join(''):'<p><b>No weak areas this time 🎉</b><span>Try the next level to stretch yourself.</span></p>'}</section>
   </div></div>
  <div class="pwr-right">
   ${key?`<section class="pwr-c pwr-key"><div class="pwr-kh"><h3><span class="pwr-ic">📖</span> Key Concept: <em>${key.t}</em></h3><span class="pwr-boost">Concept Booster</span></div><div class="pwr-kb"><div><p>${key.deep}</p>${key.fs[0]&&key.fs[0].length<=48?`<code>${key.fs[0]}</code>`:''}${key.fs.length>1?`<ul>${key.fs.slice(key.fs[0]&&key.fs[0].length<=48?1:0,4).map(f=>`<li>${f}</li>`).join('')}</ul>`:''}</div>${kart?`<div class="pwr-kart">${kart}</div>`:''}</div></section>`:''}
   <section class="pwr-c"><div class="pwr-kh"><h3><span class="pwr-ic">☑️</span> Question Review</h3><button class="pwr-boost" onclick="document.querySelectorAll('.pwr-rev .more').forEach(e=>e.classList.toggle('more'));this.remove()">View all (${N}) →</button></div>
    <div class="pwr-rev">${it.map((q,i)=>{const p=pwZ.ans[q.id],g=p===q.a;return `<button class="${i>4?'more':''}" onclick="pwReview(${i})"><i class="${g?'g':p===undefined?'s':'r'}">${g?'✓':p===undefined?'–':'✕'}</i><span>${i+1}. ${q.q.replace(/<sup>([^<]*)<\/sup>/g,'^$1').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,80)}${q.q.length>80?' …':''}</span><b>›</b></button>`}).join('')}</div></section>
   <div class="pwr-acts"><button class="pwr-btn gold" onclick="pwReview(0)">📖 Review answers</button><button class="pwr-btn violet" onclick="pwAgain()">🔄 Practice again</button></div>
   ${r.att-r.ok>0?`<button class="pwr-link" onclick="pwRetry()">Retry only the ${r.att-r.ok} I got wrong →</button>`:''}<button class="pwr-link" onclick="go(PWS().view)">← Back to ${PWS().title}</button>
  </div></div></div>`};
{const st=document.createElement('style');st.textContent=`
.pwa{position:relative;isolation:isolate;overflow:hidden;padding:18px clamp(12px,3vw,30px) 26px;border-radius:28px;color:#1E1B4B;background:linear-gradient(160deg,#F7F5FF,#EEF2FF 45%,#FDF6EC);box-shadow:0 24px 60px rgba(76,64,160,.16);border:1px solid #fff}
.pwa-blob{position:absolute;z-index:-1;border-radius:50%;filter:blur(60px);opacity:.55}.pwa-blob.b1{width:340px;height:340px;background:#C7D2FE;top:-120px;left:-80px}.pwa-blob.b2{width:300px;height:300px;background:#FDE68A;bottom:-120px;right:-60px;opacity:.4}
.pwa-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px}
.pwa-crumbs{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pwa-sep{color:#7C83B5}
.pwa-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;border:1px solid #fff;background:linear-gradient(180deg,#E9FBF5,#D7F3EA);color:#134E4A;font:inherit;font-weight:700;font-size:.9rem;box-shadow:0 4px 12px rgba(30,40,90,.08);cursor:pointer}
.pwa-chip.lite{background:rgba(255,255,255,.75);color:#312E81;font-weight:600;cursor:default}
.pwa-prog{display:flex;align-items:center;gap:10px;font-weight:700;color:#1E1B4B}.pwa-bar{width:clamp(110px,22vw,260px);height:8px;border-radius:99px;background:#E0E7FF;overflow:hidden}.pwa-bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#2563EB,#7C3AED);transition:width .6s}
.pwa-mini-chip{padding:4px 10px;border-radius:99px;background:#fff;font-size:.82rem;box-shadow:0 2px 8px rgba(30,40,90,.08)}.pwa-mini-chip.hot{background:linear-gradient(90deg,#FB923C,#F43F5E);color:#fff}
.pwa-qcard,.pwa-card,.pwa-note{position:relative;background:rgba(255,255,255,.78);backdrop-filter:blur(14px);border:1px solid #fff;border-radius:24px;box-shadow:0 10px 30px rgba(60,60,140,.10),inset 0 1px 0 #fff}
.pwa-qcard{padding:18px 20px 20px;animation:pwain .5s cubic-bezier(.2,.8,.2,1)}
@keyframes pwain{from{opacity:0;transform:translateY(16px)}}
.pwa-qhead{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.pwa-qn{flex:0 0 auto;padding:6px 14px;border-radius:14px;background:linear-gradient(180deg,#FEF3C7,#FDE68A);color:#78350F;font-family:'Libre Baskerville',Georgia,serif;font-weight:700;font-size:1.15rem;box-shadow:0 4px 10px rgba(245,158,11,.25)}
.pwa-q{flex:1 1 300px;font-family:'Libre Baskerville',Georgia,serif;font-size:clamp(1.1rem,2.4vw,1.55rem);line-height:1.35;color:#1E1B4B}.pwa-q img{max-width:100%;border-radius:10px}
.pwa-badge{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;font-family:'Libre Baskerville',Georgia,serif;font-weight:700;font-size:clamp(1.1rem,2.4vw,1.5rem);animation:pwapop .6s cubic-bezier(.2,1.6,.4,1)}
.pwa-badge i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#fff;font-style:normal;font-size:1.1rem}
.pwa-badge.ok{background:linear-gradient(180deg,#F0FDF4,#DCFCE7);color:#14532D;border:2px solid #86EFAC;box-shadow:0 8px 24px rgba(34,197,94,.3)}.pwa-badge.ok i{background:#16A34A}
.pwa-badge.no{background:linear-gradient(180deg,#FFF1F2,#FFE4E6);color:#881337;border:2px solid #FDA4AF;box-shadow:0 8px 24px rgba(244,63,94,.25)}.pwa-badge.no i{background:#E11D48}
.pwa-badge.sk{background:#F1F5F9;color:#334155;border:2px solid #CBD5E1}
@keyframes pwapop{from{opacity:0;transform:scale(.6)}}
.pwa-tags{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 12px}.pwa-tags span{font-size:.76rem;padding:3px 10px;border-radius:99px;background:#EEF2FF;color:#3730A3;font-weight:600}.pwa-tags span[class^=l]{background:var(--pwc);color:#fff}
.pwa-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.pwa-o{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:999px;border:1px solid #E0E7FF;background:linear-gradient(180deg,#fff,#F8FAFF);color:#1E1B4B;font:inherit;font-weight:600;font-size:1rem;text-align:left;cursor:pointer;box-shadow:0 4px 12px rgba(40,50,120,.08);transition:transform .2s,box-shadow .2s,border-color .2s}
.pwa-o:not([disabled]):hover{transform:translateY(-2px);border-color:#A5B4FC;box-shadow:0 10px 22px rgba(79,70,229,.18)}
.pwa-k{flex:0 0 30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#EEF2FF;color:#4338CA;font-weight:800}.pwa-ot{flex:1}
.pwa-tick{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#16A34A;color:#fff;font-weight:900}.pwa-tick.no{background:#E11D48}
.pwa-o.right{background:linear-gradient(180deg,#F0FDF4,#DCFCE7);border-color:#4ADE80;box-shadow:0 0 0 2px rgba(74,222,128,.35),0 10px 24px rgba(34,197,94,.22);animation:pwapop2 .5s}.pwa-o.right .pwa-k{background:#fff;color:#15803D}
.pwa-o.wrong{background:linear-gradient(180deg,#FFF1F2,#FFE4E6);border-color:#FDA4AF}.pwa-o.dim{opacity:.6}.pwa-o[disabled]{cursor:default}
@keyframes pwapop2{40%{transform:scale(1.04)}}
.pwa .shake{animation:pwzshake .5s}@keyframes pwzshake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
.pwa-hint{text-align:center;color:#6B7280;font-size:.9rem;margin-top:12px}
.pwa-q .bw-match{width:100%;border-collapse:separate;border-spacing:0;margin-top:12px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:.95rem;border-radius:14px;overflow:hidden;box-shadow:0 4px 14px rgba(30,40,90,.08)}.pwa-q .bw-match th{background:linear-gradient(180deg,#EEF2FF,#E0E7FF);color:#312E81;text-align:left;padding:8px 12px}.pwa-q .bw-match td{background:#fff;padding:8px 12px;border-top:1px solid #EEF2FF;vertical-align:top;font-weight:500;line-height:1.4}
.pwa-q .bw-st{margin:10px 0 0;padding-left:28px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:1rem;font-weight:500;line-height:1.5;display:grid;gap:6px}.pwa-q .bw-st li::marker{font-weight:800;color:#4338CA}
.pwa-q .bw-s{margin-top:8px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-size:1rem;font-weight:500;line-height:1.5;padding:8px 12px;border-radius:12px;background:#F8FAFF;border:1px solid #E0E7FF}
.pwa-opts.long{grid-template-columns:1fr}.pwa-opts.long .pwa-o{border-radius:18px}.pwa-ok{color:#166534}.pwa-no{color:#9F1239}
.pw-art .gr{stroke:#4ADE80;fill:none;stroke-width:2.2}.pw-art .fgr,.pw-art .fgr2{fill:rgba(74,222,128,.28);stroke:#4ADE80;stroke-width:1.6}.pw-art .tgr{fill:#86EFAC;font-size:12px;font-weight:700}.pw-art .tx{fill:#CBD5F5;font-size:8.5px}
.pw-art .an-slide{animation:pwslide 1.6s ease-in-out infinite alternate}@keyframes pwslide{to{transform:scaleX(.8)}}.pw-art .an-fall2{animation:pwfall2 1.6s ease-in-out infinite alternate}@keyframes pwfall2{to{transform:translateY(18px)}}.pw-art .an-jump2{animation:pwhop 1.6s steps(4) infinite}@keyframes pwhop{to{transform:translateX(80px)}}
.pwa-ana{display:grid;gap:16px;margin-top:16px;scroll-margin-top:84px}
.pwa-note{padding:12px 16px;border-radius:16px}.pwa-note.no{background:linear-gradient(90deg,#FFF1F2,#fff);border-color:#FECDD3;color:#881337}
.pwa-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:16px;align-items:start}.pwa-row.three{grid-template-columns:repeat(3,minmax(0,1fr))}
@media (max-width:900px){.pwa-row,.pwa-row.three{grid-template-columns:1fr}}
.pwa-card{padding:16px 18px}.pwa-card h3{display:flex;align-items:center;gap:8px;font-family:'Libre Baskerville',Georgia,serif;font-size:1.08rem;color:#1E1B4B;margin-bottom:10px}
.pwa-ic{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#fff;box-shadow:0 3px 8px rgba(30,40,90,.1)}
.pwa-ribbon{display:inline-flex!important;padding:6px 16px 6px 8px;border-radius:14px;background:linear-gradient(180deg,#FEF9C3,#FDE68A)}
.pwa-steps{list-style:none;padding:0;margin:0;display:grid;gap:12px;position:relative}
.pwa-steps li{display:flex;gap:12px;align-items:flex-start;line-height:1.5}.pwa-steps li>div{padding-top:3px}
.pwa-sn{flex:0 0 30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;color:#4338CA;background:linear-gradient(180deg,#EEF2FF,#E0E7FF);box-shadow:0 2px 6px rgba(67,56,202,.2)}
.pwa code,.pwr code{font-family:'Libre Baskerville',Georgia,serif;font-style:italic;font-weight:700;display:inline-block;padding:6px 12px;border-radius:12px;background:#EEF2FF;border:1px solid #C7D2FE;color:#1E1B4B;margin:2px 0}
.pwa code.gold{background:linear-gradient(180deg,#FFFBEB,#FDE68A);border-color:#FCD34D;font-size:1.08em;box-shadow:0 4px 12px rgba(245,158,11,.25)}
.pwa-visual{position:relative;min-height:240px;border-radius:24px;overflow:hidden;background:radial-gradient(ellipse at 50% 120%,rgba(56,189,248,.35),transparent 60%),linear-gradient(170deg,#1E3A8A,#0F172A 70%);border:3px solid #fff;box-shadow:0 14px 34px rgba(30,40,110,.25);display:flex;align-items:center;justify-content:center;padding:52px 14px 56px}
.pwa-art{width:100%;display:flex;justify-content:center}.pwa-noart{font-size:5rem}
.pwa-val{position:absolute;top:12px;display:flex;flex-direction:column;align-items:center;padding:6px 14px;border-radius:14px;background:rgba(255,255,255,.92);color:#1E1B4B;box-shadow:0 6px 16px rgba(0,0,0,.25);animation:pwapop .6s backwards}.pwa-val small{font-size:.75rem;font-weight:700;color:#4B5563}.pwa-val b{font-family:'Libre Baskerville',Georgia,serif;font-size:1.15rem}
.pwa-val.v0{left:14px}.pwa-val.v1{left:50%;transform:translateX(-50%);animation-delay:.1s}.pwa-val.v2{right:14px;animation-delay:.2s;background:rgba(220,252,231,.95)}
.pwa-ansch{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);white-space:nowrap;max-width:94%;overflow:hidden;text-overflow:ellipsis;padding:8px 18px;border-radius:999px;background:linear-gradient(180deg,#FFFBEB,#FDE68A);color:#1E1B4B;font-weight:800;font-family:'Libre Baskerville',Georgia,serif;box-shadow:0 6px 16px rgba(0,0,0,.25)}
.pwa-card.c-blue{background:linear-gradient(170deg,rgba(236,254,255,.9),rgba(255,255,255,.8))}.pwa-card.c-violet{background:linear-gradient(170deg,rgba(245,243,255,.92),rgba(255,255,255,.8))}.pwa-card.c-amber{background:linear-gradient(170deg,rgba(255,251,235,.95),rgba(255,255,255,.8))}
.pwa-card p{line-height:1.6;color:#312E81}.pwa-card p+p{margin-top:6px}.pwa-ct{font-weight:800;color:#4338CA!important}
.pwa-rem{margin:0;padding-left:18px;display:grid;gap:6px;color:#312E81;line-height:1.5}.pwa-rem li::marker{color:#8B5CF6}
.pwa-card.wide .pwa-two{display:grid;grid-template-columns:1.2fr 1fr;gap:14px;align-items:center}@media (max-width:700px){.pwa-card.wide .pwa-two{grid-template-columns:1fr}}
.pwa-mini{border-radius:18px;background:linear-gradient(170deg,#1E3A8A,#0F172A);padding:10px}.pwa-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.pwa-in{animation:pwain .6s backwards}.d1{animation-delay:.05s}.d2{animation-delay:.15s}.d3{animation-delay:.25s}.d4{animation-delay:.35s}.d5{animation-delay:.45s}
.pwa-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:20px;flex-wrap:wrap}
.pwa-btn{padding:13px 26px;border-radius:999px;font:inherit;font-weight:800;font-size:1.05rem;cursor:pointer;transition:transform .2s}.pwa-btn:hover{transform:translateY(-2px)}
.pwa-btn.ghost{background:#fff;color:#1E1B4B;border:1px solid #E0E7FF;box-shadow:0 6px 16px rgba(30,40,90,.1)}
.pwa-btn.main{margin-left:auto;color:#fff;border:2px solid #FCD34D;background:linear-gradient(180deg,#7C6CF2,#5B4BD8);box-shadow:0 10px 26px rgba(91,75,216,.45);font-family:'Libre Baskerville',Georgia,serif}
.pwz-conf{position:absolute;left:50%;top:45%;pointer-events:none}.pwz-conf i{position:absolute;width:9px;height:14px;border-radius:2px;background:var(--c);animation:pwzconf 1.3s cubic-bezier(.2,.7,.3,1) var(--d) forwards;opacity:0}
@keyframes pwzconf{0%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 220px)) rotate(var(--r))}}
.pwz{position:relative;overflow:hidden;padding:20px clamp(12px,3vw,28px) 28px;border-radius:28px;color:#E7ECFF;background:radial-gradient(1200px 500px at 85% -10%,rgba(124,58,237,.45),transparent 60%),radial-gradient(900px 500px at -10% 110%,rgba(14,165,233,.35),transparent 60%),linear-gradient(160deg,#070B1F,#0E1438 45%,#151041);box-shadow:0 30px 80px rgba(7,11,31,.55);isolation:isolate}
.pwz-stars{position:absolute;inset:0;z-index:-1;background-image:radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 120px 80px,#cfe,transparent),radial-gradient(1.5px 1.5px at 220px 160px,#fff,transparent),radial-gradient(1px 1px at 320px 40px,#ffe,transparent),radial-gradient(1px 1px at 400px 220px,#fff,transparent);background-size:440px 260px;opacity:.35;animation:pwzdrift 60s linear infinite}
@keyframes pwzdrift{to{background-position:440px 260px}}
.pwr-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}.pwr-ttl{display:flex;align-items:center;gap:16px}
.pwr-trophy{font-size:clamp(2.6rem,6vw,4rem);filter:drop-shadow(0 6px 18px rgba(251,191,36,.55))}
.pwr-ttl h1{font-size:clamp(1.6rem,4.2vw,2.8rem);line-height:1.1;color:#fff}.pwr-ttl h1 em{font-style:normal;color:#FBBF24}.pwr-ttl p{color:#C7D0F5;font-size:clamp(1rem,2.2vw,1.4rem);margin-top:4px}
.pwr-deco{display:flex;align-items:center;gap:10px}.pwr-cradle{width:clamp(140px,20vw,230px)}.pwr-atom{width:clamp(70px,9vw,110px);animation:pwspin2 14s linear infinite;filter:drop-shadow(0 0 12px rgba(56,189,248,.6))}
@keyframes pwspin2{to{transform:rotate(360deg)}}
.pwr-swing{transform-origin:180px 20px;animation:pwrsw 1.4s ease-in-out infinite alternate}@keyframes pwrsw{from{transform:rotate(0)}to{transform:rotate(28deg)}}
@media (max-width:640px){.pwr-deco{display:none}}
.pwr-grid{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr) minmax(0,1.3fr);gap:16px}@media (max-width:1000px){.pwr-grid{grid-template-columns:1fr 1fr}.pwr-right{grid-column:1/-1}}@media (max-width:680px){.pwr-grid{grid-template-columns:1fr}}
.pwr-mid,.pwr-right{display:grid;gap:16px;align-content:start}
.pwr-c{padding:16px 18px;border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(148,163,255,.25);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 18px 40px rgba(0,0,0,.3);animation:pwain .6s backwards}
.pwr-c h3{display:flex;align-items:center;gap:8px;font-size:1.1rem;color:#fff;margin-bottom:12px}.pwr-c h3 em{font-style:normal;color:#fff}.pwr-ic{font-size:1.1rem}
.pwr-score{display:flex;flex-direction:column;align-items:center;gap:12px;border-color:rgba(167,139,250,.45)}
.pwz-ring{--p:0;width:clamp(170px,22vw,220px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:conic-gradient(from 0deg,#FDE68A,#FBBF24 calc(var(--p)*.5%),#F59E0B calc(var(--p)*1%),rgba(255,255,255,.08) 0);box-shadow:0 0 70px -6px rgba(251,191,36,.65);animation:pwapop .9s}
.pwz-ring>div{width:80%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 50% 30%,#1B2250,#0A0F2C);display:grid;place-items:center;align-content:center}.pwz-ring b{font-size:clamp(2.4rem,5vw,3.4rem);color:#fff;line-height:1}.pwz-ring small{color:#C7D0F5;font-size:1.2rem;margin-top:6px}
.pwr-badge{text-align:center;padding:12px 22px;border-radius:22px;background:radial-gradient(ellipse at 50% 0,rgba(251,191,36,.25),rgba(255,255,255,.05));border:1px solid rgba(251,191,36,.35)}.pwr-badge b{display:block;font-size:1.35rem;color:#fff}.pwr-badge span{color:#E0E7FF}
.pwr-t3,.pwr-t2{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}.pwr-t2{grid-template-columns:repeat(2,1fr)}
.pwr-t3 div,.pwr-t2 div{display:flex;flex-direction:column;align-items:center;padding:12px 6px;border-radius:18px;background:rgba(255,255,255,.06);border:1px solid rgba(148,163,255,.2)}.pwr-t3 div.bad{background:rgba(244,63,94,.1)}
.pwr-t3 i,.pwr-t2 i{font-style:normal;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;font-size:.9rem}.pwr-t3 i.g{background:#22C55E;color:#fff}.pwr-t3 i.r{background:#F43F5E;color:#fff}.pwr-t3 i.s{background:#64748B;color:#fff}.pwr-t2 i{font-size:1.4rem}
.pwr-t3 b,.pwr-t2 b{font-size:1.7rem;color:#fff}.pwr-t3 small,.pwr-t2 small{color:#C7D0F5}.pwr-time{color:#9AA6D9;font-size:.9rem}
.pwr-stack{display:flex;height:22px;border-radius:99px;overflow:hidden;background:rgba(255,255,255,.08)}.pwr-stack i{height:100%;animation:pwgrowx 1s ease backwards;transform-origin:left}.pwr-stack .g{background:linear-gradient(90deg,#22C55E,#4ADE80)}.pwr-stack .r{background:#F43F5E}.pwr-stack .s{background:#64748B}
@keyframes pwgrowx{from{transform:scaleX(0)}}
.pwr-leg{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:8px}.pwr-leg li{display:flex;align-items:center;gap:10px;color:#E0E7FF}.pwr-leg li b{margin-left:auto;color:#fff}.pwr-leg i{width:14px;height:14px;border-radius:4px}.pwr-leg .g{background:#22C55E}.pwr-leg .r{background:#F43F5E}.pwr-leg .s{background:#64748B}
.pwr-chart{display:flex;gap:8px;height:180px}.pwr-yax{display:flex;flex-direction:column;justify-content:space-between;font-size:.72rem;color:#9AA6D9;padding-bottom:20px}
.pwr-bars{flex:1;display:flex;align-items:stretch;gap:10px;border-left:1px solid rgba(255,255,255,.15);border-bottom:1px solid rgba(255,255,255,.15);padding:0 6px}
.pwr-bw{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}.pwr-bw small{font-size:.72rem;color:#C7D0F5;margin-top:4px;white-space:nowrap;transform:translateY(20px)}
.pwr-b{position:relative;width:100%;max-width:46px;height:var(--h);border-radius:8px 8px 2px 2px;background:linear-gradient(180deg,#60A5FA,#6366F1);animation:pwgrowy .9s var(--d) cubic-bezier(.2,.8,.2,1) backwards;transform-origin:bottom}.pwr-b.last{background:linear-gradient(180deg,#34D399,#10B981);box-shadow:0 0 24px rgba(52,211,153,.5)}
.pwr-b em{position:absolute;top:-30px;left:50%;transform:translateX(-50%);font-style:normal;font-weight:800;font-size:.85rem;padding:2px 8px;border-radius:99px;background:rgba(16,185,129,.2);border:1px solid #34D399;color:#fff}
@keyframes pwgrowy{from{transform:scaleY(0)}}
.pwr-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media (max-width:440px){.pwr-two{grid-template-columns:1fr}}
.pwr-c.ok{border-color:rgba(74,222,128,.4)}.pwr-c.imp{border-color:rgba(167,139,250,.5)}.pwr-c.imp h3{color:#E9D5FF}
.pwr-list{list-style:none;padding:0;margin:0;display:grid;gap:8px;color:#E0E7FF;font-size:.92rem}.pwr-list li{display:flex;gap:8px}.pwr-list i{color:#4ADE80;font-style:normal;font-weight:900}.pwr-list .dim{color:#9AA6D9}
.pwr-c.imp p{display:grid;gap:2px;font-size:.9rem;color:#C7D0F5;margin-top:6px}.pwr-c.imp b{color:#fff}
.pwr-kh{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.pwr-key h3{color:#FBBF24}
.pwr-boost{padding:5px 12px;border-radius:99px;border:1px solid rgba(96,165,250,.6);background:rgba(37,99,235,.15);color:#BFDBFE;font:inherit;font-size:.8rem;font-weight:700;cursor:pointer}
.pwr-kb{display:grid;grid-template-columns:1.1fr 1fr;gap:12px;align-items:center}@media (max-width:520px){.pwr-kb{grid-template-columns:1fr}}.pwr-kb p{color:#E0E7FF;line-height:1.55;font-size:.93rem}
.pwr-kb code{margin-top:10px;background:rgba(251,191,36,.08);border:2px solid #FBBF24;color:#fff;font-size:1.25rem;padding:6px 18px}.pwr-kb ul{margin:8px 0 0;padding-left:18px;color:#C7D0F5;font-size:.88rem}.pwr-kb li::marker{color:#FBBF24}
.pwr-kart{border-radius:16px;background:radial-gradient(circle at 50% 50%,rgba(56,189,248,.18),transparent 70%)}
.pwr-rev{display:grid;gap:8px}.pwr-rev button{display:flex;align-items:center;gap:10px;text-align:left;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(148,163,255,.18);color:#E7ECFF;font:inherit;font-size:.9rem;cursor:pointer;transition:background .2s}.pwr-rev button:hover{background:rgba(255,255,255,.1)}.pwr-rev button.more{display:none}
.pwr-rev i{flex:0 0 24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:900;color:#fff}.pwr-rev i.g{background:#22C55E}.pwr-rev i.r{background:#F43F5E}.pwr-rev i.s{background:#64748B}.pwr-rev span{flex:1}.pwr-rev b{color:#9AA6D9}
.pwr-acts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.pwr-btn{padding:15px 18px;border-radius:999px;border:0;font:inherit;font-weight:800;font-size:1.08rem;cursor:pointer;transition:transform .2s}.pwr-btn:hover{transform:translateY(-2px)}
.pwr-btn.gold{color:#1E1B4B;background:linear-gradient(180deg,#FDE68A,#FBBF24 60%,#F59E0B);box-shadow:0 12px 30px -8px rgba(251,191,36,.7)}.pwr-btn.violet{color:#fff;background:linear-gradient(180deg,#8B5CF6,#6D28D9);box-shadow:0 12px 30px -8px rgba(139,92,246,.8)}
.pwr-link{background:none;border:0;color:#BFDBFE;font:inherit;cursor:pointer;justify-self:center;text-decoration:underline}
.pw-art{width:100%;max-width:560px;height:auto;overflow:visible}
.pw-art .s,.pw-art .c,.pw-art .g,.pw-art .p,.pw-art .d,.pw-art .gd,.pw-art .bs,.pw-art .bp,.pw-art .bc,.pw-art .bg{fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pw-art .s{stroke:#CBD5F5}.pw-art .c{stroke:#38BDF8}.pw-art .g{stroke:#FBBF24}.pw-art .p{stroke:#F472B6}.pw-art .d{stroke:#64748B;stroke-dasharray:5 5}.pw-art .gd{stroke:#FBBF24;stroke-dasharray:4 4}
.pw-art .bs{stroke:#CBD5F5;stroke-width:5}.pw-art .bp{stroke:#F472B6;stroke-width:6}.pw-art .bc{stroke:#38BDF8;stroke-width:6}.pw-art .bg{stroke:#0E1438;stroke-width:7}
.pw-art .fs{fill:#CBD5F5}.pw-art .fc{fill:#38BDF8}.pw-art .fg{fill:#FBBF24}.pw-art .fp{fill:#F472B6}
.pw-art .fs2{fill:rgba(203,213,245,.12);stroke:#CBD5F5;stroke-width:1.5}.pw-art .fs3{fill:rgba(15,23,42,.7);stroke:#64748B;stroke-width:1.2}
.pw-art .fc2{fill:rgba(56,189,248,.22);stroke:#38BDF8;stroke-width:2}.pw-art .fc3{fill:rgba(56,189,248,.12);stroke:rgba(56,189,248,.5);stroke-width:1.5}
.pw-art .fg2{fill:rgba(251,191,36,.3);stroke:#FBBF24;stroke-width:2}.pw-art .fp2{fill:rgba(244,114,182,.3);stroke:#F472B6;stroke-width:2}
.pw-art text{font-family:inherit}.pw-art .t,.pw-art .ts{fill:#C7D0F5;font-size:11px}.pw-art .tb{fill:#fff;font-size:15px;font-weight:800}.pw-art .tb2{fill:#fff;font-size:9px;font-weight:700}.pw-art .tc{fill:#7DD3FC;font-size:12px;font-weight:700}.pw-art .tg{fill:#FDE68A;font-size:12.5px;font-weight:700}.pw-art .tp{fill:#F9A8D4;font-size:12px;font-weight:700}
.pw-art *{transform-box:fill-box;transform-origin:center}
.pw-art .an-draw{stroke-dasharray:600;stroke-dashoffset:600;animation:pwdraw 1.6s .3s ease forwards}@keyframes pwdraw{to{stroke-dashoffset:0}}
.pw-art .an-fade{animation:pwfade 1.2s .8s backwards}@keyframes pwfade{from{opacity:0}}
.pw-art .an-pulse,.pw-art .an-glow{animation:pwpls 1.6s ease-in-out infinite}@keyframes pwpls{50%{opacity:.45;transform:scale(1.12)}}
.pw-art .an-fall{animation:pwfall 1.8s ease-in infinite}@keyframes pwfall{to{transform:translateY(110px)}}
.pw-art .an-flame{animation:pwflame .25s ease-in-out infinite alternate}@keyframes pwflame{to{transform:scaleY(1.3)}}
.pw-art .an-l{animation:pwl 2s ease-in-out infinite alternate}@keyframes pwl{to{transform:translateX(50px)}}.pw-art .an-r{animation:pwr 2s ease-in-out infinite alternate}@keyframes pwr{to{transform:translateX(30px)}}
.pw-art .an-spring{animation:pwspr 1.4s ease-in-out infinite alternate}@keyframes pwspr{to{transform:scaleX(.82)}}
.pw-art .an-orbit{transform-origin:-60px 0;animation:pworb 4s linear infinite}@keyframes pworb{to{transform:rotate(360deg)}}
.pw-art .an-orbit2{animation:pwpls 2s ease-in-out infinite}.pw-art .an-spin{animation:pwspin2 6s linear infinite}
.pw-art .an-pop{animation:pwfade .6s backwards}.pw-art .an-rise{transform-origin:bottom;animation:pwrise 2s ease-in-out infinite alternate}@keyframes pwrise{from{transform:scaleY(.4)}}
.pw-art .an-grow{transform-origin:left;animation:pwgrow 2s ease-in-out infinite alternate}@keyframes pwgrow{from{transform:scaleX(.82)}}
.pw-art .an-jig0{animation:pwjig .5s ease-in-out infinite alternate}.pw-art .an-jig1{animation:pwjig .4s .1s ease-in-out infinite alternate-reverse}.pw-art .an-jig2{animation:pwjig .6s .2s ease-in-out infinite alternate}@keyframes pwjig{to{transform:translate(4px,-3px)}}
.pw-art .an-swing{transform-origin:160px 15px;transform-box:view-box;animation:pwswing 2s ease-in-out infinite alternate}@keyframes pwswing{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.pw-art .an-wave{animation:pwwave 2s linear infinite}@keyframes pwwave{50%{transform:translateX(-12px)}}
.pw-art .an-stand{animation:pwstand 1s ease-in-out infinite alternate}.pw-art .an-stand2{animation:pwstand 1s ease-in-out infinite alternate-reverse}@keyframes pwstand{to{transform:scaleY(.1)}}
.pw-art .an-dot0,.pw-art .an-dot1,.pw-art .an-dot2{animation:pwpls 1.2s infinite}.pw-art .an-dot1{animation-delay:.4s}.pw-art .an-dot2{animation-delay:.8s}
.pw-art .an-push{animation:pwl 1.6s ease-in-out infinite alternate}.pw-art .an-eject{animation:pweject 1.6s ease-out infinite}@keyframes pweject{to{transform:translate(40px,-35px);opacity:0}}
.pw-art .an-jump{animation:pwjump 2s steps(1) infinite}@keyframes pwjump{50%{transform:translateX(-25px)}}
@media (prefers-reduced-motion:reduce){.pwa *,.pwz *,.pw-art *{animation:none!important;transition:none!important}.pw-art .an-draw{stroke-dashoffset:0}}
@media (max-width:560px){.pwa,.pwz{border-radius:20px;margin:-8px -6px 0}.pwa-prog{width:100%}.pwa-bar{flex:1}.pwa-btn{padding:12px 18px;font-size:.98rem}.pwr-acts{grid-template-columns:1fr}}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@1,700&display=swap');
.ux-hero{position:relative;overflow:hidden;border-radius:26px;aspect-ratio:1/1.02;max-height:640px;background:#0B1A3A url(media/poster_tall.jpg) center 30%/cover;color:#fff;border:2px solid #F2C46B;box-shadow:0 0 0 4px rgba(242,196,107,.18),0 18px 40px rgba(10,30,90,.35)}
@media (min-width:821px){.ux-hero{aspect-ratio:16/8;background-image:url(media/poster_wide.jpg)}}
.ux-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 30%}
.ux-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,14,40,.15) 0,rgba(6,14,40,0) 30%,rgba(6,14,40,.55) 55%,rgba(6,14,40,.92) 100%)}
.ux-badge{position:absolute;top:14px;left:14px;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;background:rgba(10,20,45,.55);border:1px solid rgba(255,255,255,.45);font-weight:600;font-size:.9rem;backdrop-filter:blur(4px)}
.ux-ctl{position:absolute;top:12px;right:12px;display:flex;gap:10px}
.ux-rb{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);background:rgba(10,20,45,.55);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px)}
.ux-txt{position:absolute;left:0;right:0;bottom:96px;text-align:center;padding:0 16px}
.ux-txt h1{margin:0;font-size:clamp(1.6rem,6.4vw,2.6rem);line-height:1.12;font-weight:800;font-style:italic;text-shadow:0 2px 10px rgba(0,0,0,.6)}
.ux-txt em{color:#F6C453}
.ux-line{display:block;width:60%;height:2px;margin:10px auto 0;background:radial-gradient(closest-side,#F6C453,transparent)}
.ux-cta{position:absolute;left:14px;right:14px;bottom:16px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ux-cta button{padding:0 8px;line-height:1.15;white-space:nowrap;font-size:clamp(.9rem,3.8vw,1.05rem)!important;display:flex;align-items:center;justify-content:center;gap:8px;min-height:56px;border-radius:999px;font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer;color:#0F1F4B}
.ux-cta img{width:38px;height:34px;object-fit:contain;flex:none}
.ux-gold{border:1px solid #E8B44A;background:linear-gradient(180deg,#FCE29A,#F3B947);box-shadow:0 4px 14px rgba(243,185,71,.45)}
.ux-white{border:1px solid #fff;background:linear-gradient(180deg,#fff,#E6EFFC);box-shadow:0 4px 14px rgba(0,0,0,.2)}
.ux-ex{margin:26px 0 18px}
.ux-h2{display:flex;align-items:center;gap:14px;justify-content:center;margin:0 0 16px;font-family:'Libre Baskerville',Georgia,'Tiro Devanagari Hindi',serif;font-style:italic;font-weight:700;font-size:clamp(1.45rem,5.6vw,2rem);color:#13245A}
.ux-h2 em{color:#9A6A1E}
.ux-h2 span{white-space:nowrap}.ux-h2::before,.ux-h2::after{content:'';flex:1 1 20px;max-width:80px;height:1.5px;background:linear-gradient(90deg,transparent,#C9962B)}.ux-h2::after{transform:scaleX(-1)}
.ux-tiles{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:10px}
.ux-tile{grid-column:span 3;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:6px;padding:12px 6px 14px;border-radius:20px;border:1px solid #fff;background:linear-gradient(170deg,#FFFFFF 0,#EEF5FF 70%,#DCEBFF 100%);box-shadow:0 6px 16px rgba(40,90,170,.14);font:inherit;cursor:pointer;color:#13245A;transition:transform .15s}
.ux-tile.w{grid-column:span 4}.ux-tile:hover{transform:translateY(-3px)}
.ux-tile img{width:100%;max-width:120px;height:74px;object-fit:contain}
.ux-tile b{font-size:clamp(.82rem,3.4vw,1.05rem);text-align:center;line-height:1.15}
.ux-emo{font-size:2.8rem;height:74px;display:flex;align-items:center}
@media (min-width:821px){.ux-tile img{height:96px}}
#bnav{border-radius:24px 24px 0 0}
#bnav button{display:flex;flex-direction:column;align-items:center;gap:2px;border-radius:18px;margin:6px 4px;padding:6px 2px;font-weight:600}
#bnav button span{display:flex}
#bnav button.on{background:linear-gradient(180deg,#2E7BE0,#1857B8);color:#fff;box-shadow:0 4px 10px rgba(24,87,184,.35)}
#bnav button.on span{color:#F6C453}
[data-theme=dark] .ux-tile{background:linear-gradient(170deg,#1b2a4a,#14203a);border-color:#24365c;color:#e6eefc}[data-theme=dark] .ux-h2{color:#e6eefc}`;document.head.appendChild(st)}

try{render()}catch(e){}

/* ============ PRACTICE: "Practice your way" design layer ============ */
{const _pv=V.practice;
const PV_ATOM='<svg class="pv-atom" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#7FA8E8" stroke-width="2.2"><ellipse cx="50" cy="50" rx="44" ry="16"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="44" ry="16" transform="rotate(120 50 50)"/></g><circle cx="50" cy="50" r="9" fill="#C9D6EA"/><circle cx="94" cy="50" r="3.5" fill="#2F8FE8"/><circle cx="28" cy="12" r="3.5" fill="#2F8FE8"/></svg>';
const PV_BOOKS='<svg class="pv-books" viewBox="0 0 120 90" aria-hidden="true"><g><rect x="18" y="52" width="100" height="22" rx="4" fill="#1D4ED8"/><rect x="22" y="56" width="92" height="14" rx="2" fill="#F8FBFF"/><rect x="18" y="68" width="100" height="6" rx="2" fill="#0B2E8A"/></g><g transform="rotate(-8 70 36)"><rect x="26" y="26" width="92" height="22" rx="4" fill="#2457E6"/><rect x="30" y="30" width="84" height="14" rx="2" fill="#F8FBFF"/><rect x="26" y="42" width="92" height="6" rx="2" fill="#0B2E8A"/><rect x="96" y="26" width="6" height="22" fill="#E3A72F"/></g></svg>';
const PV_OPEN='<svg class="pv-open" viewBox="0 0 200 40" aria-hidden="true"><defs><radialGradient id="pvg" cx="50%" cy="100%" r="70%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="38" rx="90" ry="26" fill="url(#pvg)"/><path d="M100 36 C70 22 40 22 14 30 L14 36 C40 30 70 30 100 40 C130 30 160 30 186 36 L186 30 C160 22 130 22 100 36Z" fill="#fff" stroke="#C9D6EA"/></svg>';
const PV_BIG='<svg class="pv-big" viewBox="0 0 260 120" aria-hidden="true"><defs><radialGradient id="pvb" cx="50%" cy="80%" r="60%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient><linearGradient id="pvp" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E8F0FB"/></linearGradient></defs><ellipse cx="130" cy="96" rx="125" ry="26" fill="url(#pvb)"/><path d="M130 100 L18 104 L8 96 L130 92 L252 96 L242 104Z" fill="#D9E4F4"/><path d="M130 94 C100 60 60 48 14 56 L14 96 C60 88 100 92 130 98Z" fill="url(#pvp)" stroke="#BFD0EA"/><path d="M130 94 C160 60 200 48 246 56 L246 96 C200 88 160 92 130 98Z" fill="url(#pvp)" stroke="#BFD0EA"/><g stroke="#D5E1F2" fill="none"><path d="M30 66 C70 60 100 66 120 82"/><path d="M30 76 C70 70 100 76 120 90"/><path d="M230 66 C190 60 160 66 140 82"/><path d="M230 76 C190 70 160 76 140 90"/></g><path d="M130 94 L130 100" stroke="#E3A72F" stroke-width="3"/></svg>';
V.practice=function(){let h=_pv.apply(this,arguments);if(!/<p class="eye">Build your quiz<\/p>/.test(h))return h;
 const hi=store.get('lang','en')==='hi';
 let live='';if(h.startsWith('<div class="card" style="display:flex;gap:14px')){const e=h.indexOf('</div>')+6;live=h.slice(0,e).replace('margin-bottom:16px','margin-top:18px');h=h.slice(e)}
 // hero
 h=h.replace(/<div class="sechead"><div><p class="eye">Build your quiz<\/p><h2>[\s\S]*?<\/h2><\/div><\/div>/,`<section class="pv-hero">${PV_ATOM}<h2>${hi?'अपने <i>तरीके से</i> अभ्यास':'Practice <i>your way</i>'}</h2><p>${hi?'हर प्रश्न आपको आगे ले जाता है।':'Every question takes you further.'}</p>${PV_OPEN}${PV_BOOKS}</section>`);
 // mode cards
 const sc=pf.mode!=='exam';
 const card=(m,ic,t1,t2,on)=>`<button class="pv-mode ${on?'on':''}" onclick="setPf('mode','${m}')" aria-pressed="${on}"><span class="ic" aria-hidden="true">${ic}</span><span><b>${t1}</b><span class="s">${t2}</span></span>${on?'<span class="tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>':''}</button>`;
 h=h.replace(/<div class="chips" style="margin-bottom:6px">[\s\S]*?Exam preparation<\/button><\/div>/,'');
 h=h.replace('<div class="qwrap"><div class="card">',`<div class="pv-modes">${card('school','🏫',hi?'स्कूल ·':'School ·',hi?'कक्षा 1 – 12':'Class 1 – 12',sc)}${card('exam','🎯',hi?'परीक्षा':'Exam',hi?'तैयारी':'preparation',!sc)}</div><div class="qwrap"><div class="card pv-form">`);
 // label icons
 const L={board:'📚',cls:'🎓',subj:'📖',chap:'🔖',stream:'🧭',cat:'🗂️',state:'🗺️',exam:'🎯',sboard:'🏛️'};
 h=h.replace(/<label for="dd_(\w+)">/g,(m,k)=>`<label for="dd_${k}"><span class="pv-ico" aria-hidden="true">${L[k]||'•'}</span>`);
 // field headings
 const F=[[t('diff'),'📶'],['Question type','🗂️'],[t('num'),'☰'],[t('timed'),'⏱️']];
 F.forEach(([k,ic],i)=>{h=h.replace(`<div class="fld"><b>${k}</b>`,`${i===0?'<div class="pv-div" aria-hidden="true">📖</div>':''}<div class="fld${k==='Question type'?' pv-qt':i===0?' pv-diff':''}"><b><span class="pv-ico" aria-hidden="true">${ic}</span>${k}</b>`);
  h=h.replace(`<div class="fld" style="margin:0"><b>${k}</b>`,`<div class="fld" style="margin:0"><b><span class="pv-ico" aria-hidden="true">${ic}</span>${k}</b>`)});
 h=h.replace('>🟢 '+t('easy')+'<','>🍃 '+t('easy')+'<').replace('>🟡 '+t('std')+'<','>⭐ '+t('std')+'<').replace('>🔴 '+t('adv')+'<','>📶 '+t('adv')+'<');
 // start button
 h=h.replace(/<button class="btn" ([^>]*)onclick="startQuiz\(\)">🚀 ([^<]*)<\/button>/,(m,a,txt)=>`<button class="btn pv-start" ${a}onclick="startQuiz()">${hi?'अभ्यास शुरू करें':'Start practice'}</button>`);
 // ===== desktop premium layer (CSS shows it only on wide screens) =====
 h=h.replace(/<h2>(Practice <i>your way<\/i>|अपने <i>तरीके से<\/i> अभ्यास)<\/h2>/,(m,x)=>`<h2><span class="pv-m">${x}</span><span class="pv-d">${hi?'सुंदर <i>अभ्यास।</i>':'Practice, <i>beautifully.</i>'}</span></h2>`);
 h=h.replace('</section>',PV_BIG+'</section>');
 h=h.replace(/(<div class="pv-modes">[\s\S]*?<\/div>)<div class="qwrap">/,'<div class="qwrap"><div class="pv-left">$1');
 h=h.replace(/\n?\s*<div class="card" style="position:sticky;top:130px;/,'</div><div class="card pv-sum" style="position:sticky;top:130px;');
 h=h.replace(/<div><label( for="dd_chap"|>Chapter<\/label)/,'<div class="pv-wide"><label$1');
 const ex=pf.mode==='exam',dl={'':hi?'मिश्रित':'Mixed',easy:t('easy'),std:t('std'),adv:t('adv')}[pf.diff||''];
 const row=(ic,k,v)=>`<div class="pv-r"><span class="pv-ri" aria-hidden="true">${ic}</span><b>${k}</b><span>${v}</span></div>`;
 const sum=`<div class="pv-sumd"><div class="pv-sh"><span aria-hidden="true">📋</span>${hi?'आपका अभ्यास':'Your practice'}</div><div class="pv-sb">`+
  (ex?row('🎯',hi?'परीक्षा':'Exam',esc(pf.exam||'—')):row('🎓',hi?'कक्षा':'Class',esc(pf.cls||'—')))+
  row('📖',hi?'विषय':'Subject',esc(pf.subj||(hi?'सभी':'All subjects')))+
  (ex?'':row('🔖',hi?'अध्याय':'Chapter',esc(pf.chap||(hi?'सभी':'All chapters'))))+
  `<div class="pv-hr"></div>`+
  row('☰',hi?'प्रश्न':'Questions',`<em class="pv-pill">${pf.num} ${hi?'प्रश्न':'questions'}</em>`)+
  row('⭐',t('diff'),`<em class="pv-pill on">${pf.diff==='std'?'⭐ ':''}${dl}</em>`)+
  row('⏱️',t('timed'),`<em class="pv-pill o">${pf.time?'⏱ '+pf.time+' '+t('min'):'∞ '+t('untimed')}</em>`)+`</div></div>`;
 h=h.replace(/(<div class="card pv-sum"[^>]*>)/,'$1'+sum);
 return h+live}}


/* ===== English Academy (english/ folder) ===== */
V.english=()=>`<iframe class="gzframe" style="background:#F3F8FF" src="english/index.html" title="English Academy" allow="microphone; autoplay; fullscreen"></iframe>`;
{const k=NAV.findIndex(n=>n[0]==='langhub');NAV.splice(k>=0?k:NAV.length,0,['english','🇬🇧'])}
Object.assign(T.en,{english:'English'});if(T.hi)T.hi.english='इंग्लिश';if(T.gu)T.gu.english='અંગ્રેજી';

/* ===== Library: Saurabh Eduverse Q&A notes (local PDFs) ===== */
const KB_DRIVE={"6": "1QZTgkaEEu3NShmttPvxQHBa-wI9rM2MP", "7": "1AOATvkGdV3yygkN59eAUSblZVG78JhDQ", "8": "1ilkie2krL_vZxjFq-Xd9aiNBb6dPiPQt", "9": "1bbsZXOQQN8flASESAEYgx-ZcH2ZzT7Yr"};const SE_NOTES=[{cls:'Class 10',t:'📘 Book: Class 10 Mathematics Practice Book',f:'library/class-10-maths-practice-book.pdf',c:'#1E4E9A',d:'',img:'library/class-10-maths-practice-book-cover.jpg',p:'CBSE 2026-27 · 13 chapters · 55 worked examples · 220 practice questions · answers included · printable PDF'},{cls:'Foundation → Advanced',t:'📘 Book: The Complete Book of Semiconductors',f:'library/semiconductor-book.pdf',c:'#B8860B',d:'',img:'library/semiconductor-cover.jpg'},{cls:'Class 6–12',t:'📘 Book: The Amazing World of Artificial Intelligence',f:'library/ai-book-class-6-12.pdf',c:'#1E40AF',d:'',img:'library/ai-book-cover.jpg'},{cls:'Class 6',t:'📘 Book: AI Explorers — Artificial Intelligence Student Book',f:'library/ai-explorers-class-6.pdf?v=2',c:'#F57C00',d:'',img:'library/ai-explorers-class-6-cover.jpg?v=2',p:'7 chapters · real-life examples · activities · concept maps · exercises · practice sheets · sample paper · watermarked PDF'},{cls:'Class 7',t:'📘 Book: AI Navigators — Artificial Intelligence Student Book',f:'library/ai-navigators-class-7.pdf?v=2',c:'#00897B',d:'',img:'library/ai-navigators-class-7-cover.jpg?v=2',p:'Data, Computer Vision, NLP, smart cities · real-life examples · exercises · practice sheets · sample paper · watermarked PDF'},{cls:'Class 8',t:'📘 Book: AI Inspire — Artificial Intelligence Student Book',f:'library/ai-inspire-class-8.pdf?v=2',c:'#3949AB',d:'',img:'library/ai-inspire-class-8-cover.jpg?v=2',p:'CBSE Inspire module: SDGs, future jobs, AI ethics, AI Project Cycle · case studies · sample paper · watermarked PDF'},{cls:'Class 6',t:'📘 Book: Kaushal Bodh — Complete Guide & NCERT Solutions',f:'library/kaushal-bodh-class-6-guide.pdf',c:'#16A34A',d:'',img:'library/kaushal-guide-6-cover.jpg'},{cls:'Class 7',t:'📘 Book: Kaushal Bodh — Complete Guide & NCERT Solutions',f:'library/kaushal-bodh-class-7-guide.pdf',c:'#7C3AED',d:'',img:'library/kaushal-guide-7-cover.jpg'},{cls:'Class 8',t:'📘 Book: Kaushal Bodh — Complete Guide & NCERT Solutions',f:'library/kaushal-bodh-class-8-guide.pdf',c:'#EA580C',d:'',img:'library/kaushal-guide-8-cover.jpg'},{cls:'Class 9',t:'📘 Book: Kaushal Vikas — Complete Guide & NCERT Solutions',f:'library/kaushal-vikas-class-9-guide.pdf',c:'#0EA5E9',d:'',img:'library/kaushal-guide-9-cover.jpg'},{cls:'Class 6',t:'Kaushal Bodh — Question & Answer Notes',f:'library/kaushal-bodh-class-6-qa.pdf',c:'#2563EB',d:'1QZTgkaEEu3NShmttPvxQHBa-wI9rM2MP'},{cls:'Class 7',t:'Kaushal Bodh — Question & Answer Notes',f:'library/kaushal-bodh-class-7-qa.pdf',c:'#7C3AED',d:'1AOATvkGdV3yygkN59eAUSblZVG78JhDQ'},{cls:'Class 8',t:'Kaushal Bodh — Question & Answer Notes',f:'library/kaushal-bodh-class-8-qa.pdf',c:'#DB2777',d:'1ilkie2krL_vZxjFq-Xd9aiNBb6dPiPQt'},{cls:'Class 9',t:'Kaushal Vikas — Question & Answer Notes',f:'library/kaushal-vikas-class-9-qa.pdf',c:'#0F766E',d:'1bbsZXOQQN8flASESAEYgx-ZcH2ZzT7Yr'}];
{const _lib=V.library;V.library=()=>`<div class="sechead"><div><p class="eye">Library</p><h2>📘 Saurabh Eduverse Notes</h2><p>Colourful question &amp; answer PDFs — short answers, long answers and MCQs with answer key. Free to view and download.</p></div></div>
<div class="grid">${SE_NOTES.map(n=>`<div class="card tile" style="--c:${n.c};background:linear-gradient(135deg,${n.c}14,transparent)">${n.img?`<img src="${n.img}" alt="" loading="lazy" style="width:100%;border-radius:12px;margin-bottom:8px;box-shadow:0 8px 24px rgba(0,0,0,.3)">`:''}<div class="row between"><div class="ico" style="flex:0 0 48px">${n.img?'📘':'🛠️'}</div><span class="pill" style="flex:0 0 auto">${n.cls}</span></div><h3>${n.t}</h3><p class="dim small">${n.p||'NCERT book questions · short &amp; long answers · MCQs · premium watermarked PDF'}</p><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn sm" style="flex:0" href="${n.f}" target="_blank" rel="noopener">📄 Open</a><a class="btn ghost sm" style="flex:0" href="${n.f}" download>⬇ Download</a>${n.d?`<a class="btn ghost sm" style="flex:0" href="https://drive.google.com/uc?export=download&id=${n.d}" target="_blank" rel="noopener">☁️ Google Drive</a>`:''}</div></div>`).join('')}</div><br>`+_lib()}

/* ===== Library: CBSE Class 10 worksheets and chapter pre-board papers (worksheets/) ===== */
{const _l2=V.library;V.library=()=>`<div class="card tile" style="--c:#1d4ed8;background:linear-gradient(135deg,#1d4ed814,transparent);margin-bottom:16px"><div class="row between"><div class="ico" style="flex:0 0 48px">📝</div><span class="pill" style="flex:0 0 auto">Class 10 · 2026-27</span></div><h3>Worksheets and Chapter Pre-Board Papers</h3><p class="dim small">CBSE Class 10 Science and Mathematics: 20 printable worksheets and a full pre-board paper for every chapter, each with a marking scheme, plus JEE Main and NEET worksheets for every unit.</p><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn" href="worksheets/">📝 Open worksheets</a><a class="btn ghost" href="worksheets/#cbse10">CBSE Class 10 chapters</a></div></div>`+_l2()}

/* ===== Library: full-syllabus pre-board papers 2026-27 (preboard/) ===== */
{const _l3=V.library;V.library=()=>`<div class="card tile" style="--c:#b91c1c;background:linear-gradient(135deg,#b91c1c14,transparent);margin-bottom:16px"><div class="row between"><div class="ico" style="flex:0 0 48px">🎯</div><span class="pill" style="flex:0 0 auto">Board Exam 2027</span></div><h3>Pre-Board Papers 2026-27</h3><p class="dim small">Full-syllabus 80-mark CBSE Class 10 papers: 5 in Science, 5 in Mathematics and 5 in Social Science, in the 2026-27 board pattern, each with its complete marking scheme.</p><div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn" href="preboard/">🎯 Open pre-board papers</a></div></div>`+_l3()}

/* ===== Kaushal Bodh menu: choose class → notes PDF + project practice ===== */
let KBSEL=store.get('kbCls',6);
V.kaushal=()=>{const c=KBSEL,chs=(CHAP['Class '+c]||{})[KB]||[];const col={6:'#2563EB',7:'#7C3AED',8:'#DB2777'}[c];
 return `<section class="kbh"><div><p class="eye" style="color:#F4D58D">Skill Education · NCERT</p><h2>🛠️ Kaushal Bodh</h2><p>Choose your class to read the Q&amp;A notes and practise every project.</p></div></section>
 <div class="kbtabs">${[6,7,8].map(n=>`<button class="${n===c?'on':''}" onclick="KBSEL=${n};store.set('kbCls',${n});render()"><b>Class ${n}</b><small>${qCount(q=>q.cls==='Class '+n&&q.subj===KB)} questions</small></button>`).join('')}</div>
 <div class="card kbpdf" style="--c:${col}"><div style="font-size:2.6rem">📘</div><div style="flex:1"><h3 style="margin:0">Class ${c} — Question &amp; Answer Notes (PDF)</h3><p class="dim small" style="margin:4px 0 0">NCERT book questions with model answers · short &amp; long answers · MCQs with answer key</p></div>
 <a class="btn" href="library/kaushal-bodh-class-${c}-qa.pdf" target="_blank" rel="noopener">📄 Open</a><a class="btn ghost" href="library/kaushal-bodh-class-${c}-qa.pdf" download>⬇ Download</a><a class="btn" href="library/kaushal-bodh-class-${c}-guide.pdf" target="_blank" rel="noopener">📘 Complete Guide</a><a class="btn ghost" href="https://drive.google.com/uc?export=download&id=${KB_DRIVE[c]}" target="_blank" rel="noopener">☁️ Drive</a></div>
 <h3 style="margin:18px 0 10px">Practise project-wise</h3><div class="grid">${chs.map((ch,i)=>{const n=qCount(q=>q.cls==='Class '+c&&q.subj===KB&&q.chap===ch);return `<div class="card tile" style="--c:${['#16A34A','#0EA5A4','#EA580C','#7C3AED','#DB2777','#2563EB','#CA8A04'][i%7]}"><div class="ico">${['🌱','🦋','⚙️','💻','🏛️','🥗','🎪'][i%7]}</div><h3>${esc(ch.replace(/^Project \d+: /,''))}</h3><p class="dim small">${esc(ch.match(/^Project \d+/)?ch.match(/^Project \d+/)[0]:'Event')} · ${n} questions</p><button class="btn sm" style="align-self:flex-start" ${n?'':'disabled'} onclick="pf={...pf,mode:'school',board:'CBSE',cls:'Class ${c}',subj:KB,chap:${esc(JSON.stringify(ch))},diff:'',qt:'',num:${Math.max(5,Math.min(n,10))}};startQuiz()">▶ Practise</button></div>`}).join('')}</div>
 <p class="dim small" style="margin-top:14px">Project list follows the NCERT Kaushal Bodh Activity Books (2026-27). Questions and answers are original practice material by Saurabh Eduverse.</p>`};
/* Kaushal Bodh lives in More (not the top menu) */
Object.assign(T.en,{kaushal:'Kaushal Bodh'});if(T.hi)T.hi.kaushal='कौशल बोध';if(T.gu)T.gu.kaushal='કૌશલ બોધ';
document.head.insertAdjacentHTML('beforeend',`<style>.kbh{border-radius:26px;padding:28px 26px;margin:6px 0 16px;color:#fff;background:radial-gradient(120% 90% at 0% 0%,#1E3A8A,#0B1F4D 60%,#060F2B);border-bottom:3px solid #D4AF37}.kbh h2{color:#fff;font:700 clamp(1.8rem,4vw,2.6rem) Georgia,serif;margin:4px 0}.kbh p{opacity:.9;margin:0}
.kbtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}.kbtabs button{border:2px solid var(--line);background:var(--sf);border-radius:18px;padding:14px;cursor:pointer;color:var(--ink);display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit}.kbtabs button b{font:700 1.25rem Georgia,serif}.kbtabs button small{color:var(--dim)}.kbtabs button.on{background:linear-gradient(135deg,#1E3A8A,#0B1F4D);color:#fff;border-color:#D4AF37}.kbtabs button.on small{color:#F4D58D}
.kbpdf{display:flex;align-items:center;gap:14px;flex-wrap:wrap;border-left:6px solid var(--c)!important}</style>`);

/* ===== Religion: read aloud (original text + explanation) ===== */
function fxLang(t){if(/[਀-੿]/.test(t))return'pa-IN';if(/[؀-ۿ]/.test(t))return'ar-SA';if(/[ऀ-ॿ]/.test(t))return'hi-IN';return'en-IN'}
function fxVoice(lang){try{const vs=speechSynthesis.getVoices();return vs.find(v=>v.lang.replace('_','-')===lang)||vs.find(v=>v.lang.slice(0,2)===lang.slice(0,2))||null}catch(e){return null}}
let fxQ=[],fxOn=false;
function fxStop(){fxOn=false;fxQ=[];try{speechSynthesis.cancel()}catch(e){}document.querySelectorAll('.fx-say button').forEach(b=>b.classList.remove('on'))}
function fxSay(which,btn){if(!('speechSynthesis' in window)){alert('This browser cannot read aloud. Please use Chrome, Edge or Safari.');return}
 const box=btn.closest('.fx-verse');if(!box)return;const was=btn.classList.contains('on');fxStop();if(was)return;
 const get=sel=>[...box.querySelectorAll(sel)].map(e=>e.innerText.trim()).filter(Boolean);
 let parts=[];if(which!=='exp')parts.push(...get('.fx-orig'));if(which!=='orig')parts.push(...get('.fx-exp'));
 fxQ=[];parts.forEach(t=>{t.split(/(?<=[.!?।॥\n])\s+/).reduce((a,x)=>{if(a.length&&(a[a.length-1]+' '+x).length<180)a[a.length-1]+=' '+x;else a.push(x);return a},[]).forEach(c=>c.trim()&&fxQ.push(c))});
 if(!fxQ.length)return;fxOn=true;btn.classList.add('on');
 const miss=new Set();
 const next=()=>{if(!fxOn||!fxQ.length){btn.classList.remove('on');fxOn=false;return}const t=fxQ.shift(),lang=fxLang(t),u=new SpeechSynthesisUtterance(t);u.lang=lang;u.rate=lang==='en-IN'?.92:.85;const v=fxVoice(lang);if(v)u.voice=v;else miss.add(lang);
  u.onend=next;u.onerror=next;speechSynthesis.speak(u)};
 next();
 setTimeout(()=>{if(miss.has('pa-IN')||miss.has('ar-SA')){const n=box.querySelector('.fx-saynote');if(n)n.textContent='Your phone may not have a voice for this script. Install it in phone Settings → Text-to-speech → Install voice data.'}},600)}
{const _vf=V.faith;V.faith=()=>{fxStop();const h=fL()==='hi';const bar=`<div class="fx-say"><button onclick="fxSay('all',this)">🔊 ${h?'पूरा सुनें':'Listen'}</button><button onclick="fxSay('orig',this)">📜 ${h?'मूल पाठ':'Original'}</button><button onclick="fxSay('exp',this)">💬 ${h?'व्याख्या':'Explanation'}</button><button onclick="fxStop()" aria-label="Stop">⏹</button><span class="fx-saynote"></span></div>`;
 return _vf().replace(/<div class="fx-verse">(?![\s\S]{0,200}?fx-exp">[^<]{0,40}<\/p><\/div><\/div><\/div>$)/g,'<div class="fx-verse">'+bar)}}
document.head.insertAdjacentHTML('beforeend','<style>.fx-say{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 14px}.fx-say button{border:1.5px solid #E3C98A;background:linear-gradient(180deg,#FFF9EA,#F8ECCB);color:#5A4214;border-radius:999px;padding:8px 14px;font:800 .92rem Nunito,system-ui,sans-serif;cursor:pointer}.fx-say button.on{background:linear-gradient(180deg,#E3A72F,#B7791F);color:#fff;border-color:#B7791F;animation:fxp 1.2s ease-in-out infinite}.fx-saynote{font-size:.82rem;color:#8A6D3B;flex-basis:100%}@keyframes fxp{50%{box-shadow:0 0 0 6px rgba(227,167,47,.25)}}</style>');

/* cinematic */document.head.insertAdjacentHTML('beforeend',`<style>
/* cinematic book v2 */
.fxbook{padding:34px 22px 70px!important;border-radius:26px!important;overflow:hidden;isolation:isolate;
 background:radial-gradient(60% 55% at 50% 38%,rgba(255,190,90,.28),transparent 70%),radial-gradient(130% 100% at 50% 110%,#2a1606 0%,#120a04 55%,#070402 100%)!important;
 box-shadow:0 30px 70px rgba(20,8,0,.55),inset 0 0 0 1px rgba(212,175,55,.35),inset 0 0 80px rgba(0,0,0,.6)!important}
.fxbook>.fxglow{position:absolute;inset:0;z-index:-1;pointer-events:none;background:
 radial-gradient(4px 4px at 12% 18%,rgba(255,210,120,.9),transparent),radial-gradient(3px 3px at 85% 12%,rgba(255,210,120,.8),transparent),radial-gradient(5px 5px at 70% 80%,rgba(255,200,100,.5),transparent),
 radial-gradient(3px 3px at 25% 72%,rgba(255,220,140,.7),transparent),radial-gradient(2px 2px at 50% 8%,rgba(255,230,160,.9),transparent),radial-gradient(4px 4px at 92% 55%,rgba(255,200,110,.6),transparent),radial-gradient(3px 3px at 6% 50%,rgba(255,210,120,.6),transparent);animation:fxtw 5s ease-in-out infinite alternate}
@keyframes fxtw{to{opacity:.45;transform:translateY(-6px)}}
.fxpages{position:relative;filter:drop-shadow(0 22px 22px rgba(0,0,0,.55))}
.fxpages:after{content:"";position:absolute;left:50%;top:-2px;bottom:-2px;width:34px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,rgba(70,40,10,.35) 40%,rgba(40,20,0,.55) 50%,rgba(70,40,10,.35) 60%,transparent);pointer-events:none}
.fxpg{position:relative;min-height:290px!important;padding:30px 26px 28px!important;
 background:repeating-linear-gradient(0deg,rgba(120,85,30,.045) 0 1px,transparent 1px 28px),radial-gradient(120% 90% at 50% 40%,#fdf6e6 0%,#f5e7c6 70%,#e8d3a3 100%)!important;
 border:0!important;outline:2px solid #c9a24a;outline-offset:-10px}
.fxpg:before,.fxpg:after{content:"❦";position:absolute;color:#b8862b;font-size:18px;opacity:.85}.fxpg:before{top:12px;left:16px}.fxpg:after{bottom:10px;right:16px;transform:rotate(180deg)}
.fxpg.l{box-shadow:inset -26px 0 30px -18px rgba(90,55,15,.55),inset 0 0 50px rgba(160,110,40,.22),-6px 6px 0 -2px #d9bf86,-10px 10px 0 -4px #c9a86a!important}
.fxpg.r{box-shadow:inset 26px 0 30px -18px rgba(90,55,15,.55),inset 0 0 50px rgba(160,110,40,.22),6px 6px 0 -2px #d9bf86,10px 10px 0 -4px #c9a86a!important}
.fxpg h4{font:700 .8rem Georgia,serif!important;letter-spacing:.22em!important;color:#8a5a12!important;border:0!important;padding:0!important;margin:0 0 14px!important;display:flex;align-items:center;justify-content:center;gap:10px}
.fxpg h4:before,.fxpg h4:after{content:"";height:1px;flex:1;max-width:60px;background:linear-gradient(90deg,transparent,#b8862b)}.fxpg h4:after{transform:scaleX(-1)}
.fxpg .fx-orig{font-size:1.3rem!important;line-height:1.95!important;color:#5a2e04!important;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.fxpg .fx-exp{font-family:Georgia,'Times New Roman',serif!important;font-size:1.06rem!important;line-height:1.8!important;color:#3b2508!important}
.fxpg .fx-exp.dc:first-letter{float:left;font:700 2.9rem/0.9 Georgia,serif;color:#9a5d0b;margin:6px 8px 0 0;text-shadow:0 2px 0 #f3d991}
.fxbook:before,.fxbook:after{font-size:36px!important;bottom:18px!important;animation:fxfl 1.6s ease-in-out infinite alternate;filter:drop-shadow(0 0 14px rgba(255,170,40,1)) drop-shadow(0 0 30px rgba(255,140,20,.6))!important}
.fxbook:after{animation-delay:.5s}@keyframes fxfl{to{transform:translateY(-2px) scale(1.06);filter:drop-shadow(0 0 20px rgba(255,190,60,1)) drop-shadow(0 0 40px rgba(255,140,20,.7))}}
.fxmarig{bottom:20px!important;font-size:24px!important;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5))}
.fxstand{height:26px!important;margin:-14px 40px 0!important;position:relative;z-index:2;border-radius:0 0 22px 22px!important;background:linear-gradient(180deg,#9a6327,#5a3510 60%,#3a2108)!important;box-shadow:0 10px 18px rgba(0,0,0,.45),inset 0 2px 0 rgba(255,220,150,.35)!important}
.fxbook .fxpg{animation:fxin .6s ease both}.fxbook .fxpg.r{animation-delay:.08s}@keyframes fxin{from{opacity:0;transform:translateY(10px)}}
@media(max-width:640px){.fxbook{padding:24px 14px 62px!important}.fxpg{min-height:0!important;padding:26px 20px!important}.fxpages:after{display:none}.fxpg.l,.fxpg.r{box-shadow:inset 0 0 40px rgba(160,110,40,.22),0 6px 0 -2px #d9bf86!important}}
@media(prefers-reduced-motion:reduce){.fxbook *,.fxbook:before,.fxbook:after{animation:none!important}}
</style>`);
/* ===== Religion: every verse shown as an open book on a stand (both pages) ===== */
document.head.insertAdjacentHTML('beforeend',`<style>
.fx-verse{position:relative;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin-top:8px}
.fxbook{position:relative;padding:22px 14px 54px;border-radius:22px;background:radial-gradient(120% 90% at 50% 0%,#3a2410 0%,#1d1208 70%);box-shadow:0 18px 40px rgba(40,20,0,.35)}
.fxbook:before,.fxbook:after{content:var(--lamp,"🪔");position:absolute;bottom:14px;font-size:30px;filter:drop-shadow(0 0 10px rgba(255,170,40,.9))}.fxbook:before{left:16px}.fxbook:after{right:16px}
.fxpages{display:grid;grid-template-columns:1fr 1fr;gap:0;perspective:1200px}
.fxpg{min-height:250px;padding:22px 18px;background:linear-gradient(90deg,#f6ead0,#fbf3e2 40%,#f3e4c4);color:#3b2a12;border:1px solid #d8c08c;box-shadow:inset 0 0 30px rgba(150,110,40,.18)}
.fxpg.l{border-radius:14px 4px 4px 14px;transform:rotateY(4deg);transform-origin:right;box-shadow:inset -18px 0 22px -14px rgba(90,60,20,.45),inset 0 0 30px rgba(150,110,40,.15)}
.fxpg.r{border-radius:4px 14px 14px 4px;transform:rotateY(-4deg);transform-origin:left;box-shadow:inset 18px 0 22px -14px rgba(90,60,20,.45),inset 0 0 30px rgba(150,110,40,.15)}
.fxpg h4{margin:0 0 10px;font:700 .78rem Georgia,serif;letter-spacing:.14em;text-transform:uppercase;color:#9a6b1f;text-align:center;border-bottom:1px solid #d9bf86;padding-bottom:6px}
.fxpg .fx-orig{font-size:1.18rem!important;line-height:1.85!important;text-align:center;color:#4a2a07!important}
.fxpg .fx-exp{font-size:1rem!important;line-height:1.7!important;color:#3b2a12!important;margin:0!important}
.fxstand{height:22px;margin:-4px 26px 0;border-radius:0 0 18px 18px;background:linear-gradient(180deg,#7a4a1d,#4a2a0d);box-shadow:0 6px 10px rgba(0,0,0,.35)}
.fxmarig{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:20px;letter-spacing:4px;opacity:.95}
@media(max-width:640px){.fxpg{min-height:0}.fxpages{grid-template-columns:1fr}.fxpg.l,.fxpg.r{transform:none;border-radius:14px}.fxpg.l{border-radius:14px 14px 4px 4px}.fxpg.r{border-radius:4px 4px 14px 14px}}
</style>`);
function fxBookify(){document.querySelectorAll('.fx-verse').forEach(v=>{if(v.dataset.bk||!v.querySelector('.fx-orig')||!v.querySelector('.fx-exp'))return;v.dataset.bk=1;
 const origs=[...v.querySelectorAll('.fx-orig')],lbls=[...v.querySelectorAll('.fx-lbl')],exp=v.querySelector('.fx-exp');const h=fL()==='hi';
 const L=document.createElement('div');L.className='fxpg l';L.innerHTML=`<h4>${h?'मूल पाठ':'Original text'}</h4>`;origs.forEach(o=>L.appendChild(o));
 const R=document.createElement('div');R.className='fxpg r';const lb=lbls.find(x=>x.compareDocumentPosition(exp)&Node.DOCUMENT_POSITION_FOLLOWING);R.innerHTML=`<h4>${lb?lb.textContent:(h?'व्याख्या':'Explanation')}</h4>`;if(lb)lb.remove();if(/^[A-Za-z]/.test(exp.textContent.trim()))exp.classList.add('dc');R.appendChild(exp);
 v.querySelectorAll(':scope > .fx-div').forEach(d=>d.remove());
 const bk=document.createElement('div');bk.className='fxbook';bk.insertAdjacentHTML('afterbegin','<div class="fxglow"></div>');const DEC={hindu:['"🪔"','🌼🌼🌼'],islam:['"🌙"','✨🕌✨'],christian:['"🕯️"','✨🕊️✨'],sikh:['"🕯️"','🌼☬🌼']}[FAI.r]||['"🕯️"','✨✨✨'];bk.style.setProperty('--lamp',DEC[0]);const pg=document.createElement('div');pg.className='fxpages';pg.append(L,R);bk.append(pg);bk.insertAdjacentHTML('beforeend','<div class="fxmarig">'+DEC[1]+'</div>');
 const say=v.querySelector('.fx-say');const rf=v.querySelector('.fx-ref');const rr=rf&&(rf.parentElement===v?rf:rf.parentElement);const anchor=(rr&&rr.parentElement===v)?rr:say;if(anchor)anchor.after(bk);else v.prepend(bk);bk.insertAdjacentHTML('afterend','<div class="fxstand"></div>')})}
document.head.insertAdjacentHTML('beforeend',`<style>@media(min-width:900px){.fx{max-width:none!important;width:100%}.fx-hero{height:clamp(280px,32vw,420px)!important}.fx-hero h1{font-size:clamp(2.4rem,4vw,3.6rem)!important}
.fx-panel{padding:28px clamp(24px,5vw,80px) 18px!important}.fx-grid{grid-template-columns:repeat(4,1fr)!important;gap:22px!important;padding:22px clamp(24px,4vw,60px)!important}.fx-list{max-width:1100px;margin:0 auto}
.fxbook{padding:52px 48px 92px!important;max-width:1180px;margin:0 auto}.fxstand{max-width:1100px;margin-left:auto!important;margin-right:auto!important}.fxpg{min-height:380px!important;padding:44px 40px 36px!important}.fxpg .fx-orig{font-size:1.65rem!important}.fxpg .fx-exp{font-size:1.25rem!important}.fxpg h4{font-size:.92rem!important}
.fxbook:before,.fxbook:after{font-size:46px!important}.fxmarig{font-size:30px!important}.fx-say button{font-size:1rem;padding:10px 18px}.fx-sel{max-width:720px}}</style>`);
{const _r=render;render=function(){_r.apply(this,arguments);if(view==='faith')try{fxBookify()}catch(e){}}}
