'use strict';
/* Notification sounds made with Web Audio: no sound files, works offline.
   Browsers only allow sound after the user has tapped or typed at least once. */
(()=>{
let ac,muted=false;try{muted=localStorage.getItem('muted')==='1'}catch(e){}
/* [pitch, start time]. Each note gets a soft overtone so it rings like a small bell. */
const TUNES={notify:[[1046.5,0],[1318.5,.11],[1568,.22],[2093,.36]],ok:[[783.99,0],[1174.7,.1]],error:[[392,0],[293.7,.15]]};
const unlock=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=ac||new C;if(ac.state==='suspended')ac.resume()};
addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
window.Sound={
 get muted(){return muted},
 toggle(){muted=!muted;try{localStorage.setItem('muted',muted?'1':'0')}catch(e){}if(!muted){unlock();this.play('notify')}return muted},
 play(name='notify'){
  if(muted||!ac||ac.state!=='running')return;
  for(const [f,at] of TUNES[name]){
   const t=ac.currentTime+at;
   for(const [times,vol,len] of [[1,.14,.9],[2.01,.04,.4]]){
    const o=ac.createOscillator(),g=ac.createGain();
    o.frequency.value=f*times;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+len);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02);
   }
  }
 }
};
})();
