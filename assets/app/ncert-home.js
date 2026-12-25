/* NCERT Solutions tile on the home page and under More. Remove the script tag in index.html to undo. */
(function(){
 if(typeof UXT==='undefined'||UXT.some(function(t){return t[0]==='ncert'}))return;
 var at=UXT.findIndex(function(t){return t[0]==='practice'});
 UXT.splice(at<0?1:at+1,0,['ncert','NCERT Solutions','एनसीईआरटी समाधान','ncert']);
 var g=go;go=function(v){if(v==='ncert'){location.href='ncert/';return}return g.apply(this,arguments)};
 if(typeof render==='function')render();
})();
