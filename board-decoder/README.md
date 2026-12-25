# Board Decoder (Class 10 CBSE)

Live at https://saurbheduverse.in/board-decoder/ . One hub page and five subject pages
(science, maths, social-science, english, hindi). All pages share `bd.js` and `bd.css`.
English by default; Hindi when the site language (`localStorage.se_lang`) is `"hi"`.

Board Decoder is a priority signal for preparation, never a guaranteed prediction. Keep that wording.

## Adding content

Edit `data/<subject>.js`. Each subject has five question worlds and a list of model papers:

```js
window.BD_DATA['science']={subject:'science',updated:'2026-12-20',
 worlds:{m1:[ITEM,...],m2:[],m3:[],m5:[],case4:[]},   // m1 = 1-mark MCQ and Assertion-Reason, case4 = 4-mark case-based
 papers:[{title:'Model Paper 1',url:'../papers/science-1.pdf'}]};  // up to 5, 80 marks each, Saurabh Eduverse watermark
```

ITEM (only `q` is required):

```js
{q:'Question text', options:['a','b','c','d'], answer:'(b) ...', why:'Why it is correct', concept:'Concept',
 chapter:'Chemical Reactions', signal:'high'|'medium',
 supplementary:[{q:'...',answer:'...'}, x5], similar:[{q:'...',answer:'...'}, x5]}
```

After editing a data file, bump `?v=` on the data script in `bd.js` (line `../data/'+sid+'.js?v=`), commit to the
`hostinger` branch, push, then run Hostinger's Git deploy. Never edit files on the server.

## Large subjects: chapter-wise lazy loading (Science)

Science is too big to load at once, so `data/science.js` is only an index and each world and chapter has its own file:

```js
window.BD_DATA['science']={subject:'science',updated:'2026-12-20',lazy:true,
 worlds:{m1:[{id:'reactions',name:'Chemical Reactions and Equations',n:10,all:110},...],...},papers:[]};
// data/science/m1-reactions.js
window.BD_CH['science/m1/reactions']=[ITEM,...];   // ITEM may also carry credit and tip; sub-items may carry options and why
```

The page loads a chapter file only when that chapter is opened (`?v=` is the index's `updated`, so change `updated`
whenever chapter files change). Science files are generated from the analysis workspace by
`content/science/publish/build_site.py`, which keeps only student-facing fields. Do not hand-edit them.
