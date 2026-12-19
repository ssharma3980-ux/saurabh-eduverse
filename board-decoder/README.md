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
