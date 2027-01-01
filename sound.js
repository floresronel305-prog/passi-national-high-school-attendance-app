'use strict';
/* Notification sounds made with Web Audio: no sound files, works offline.
   Browsers only allow sound after the user has tapped or typed at least once. */
(()=>{
let ac,muted=false;try{muted=localStorage.getItem('muted')==='1'}catch(e){}
const TUNES={notify:[[880,0],[1174.7,.12],[1568,.24]],ok:[[659.3,0],[987.8,.09]],error:[[330,0],[247,.13]]};
const unlock=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=ac||new C;if(ac.state==='suspended')ac.resume()};
addEventListener('pointerdown',unlock);addEventListener('keydown',unlock);
window.Sound={
 get muted(){return muted},
 toggle(){muted=!muted;try{localStorage.setItem('muted',muted?'1':'0')}catch(e){}if(!muted){unlock();this.play('notify')}return muted},
 play(name='notify'){
  if(muted||!ac||ac.state!=='running')return;
  for(const [f,at] of TUNES[name]){
   const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;
   o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.5);
   o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.52);
  }
 }
};
})();
