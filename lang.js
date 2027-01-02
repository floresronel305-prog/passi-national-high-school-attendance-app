(()=>{
const D={'Dashboard':'Pangunahin','Attendance':'Pagpasok','Students':'Mga Estudyante','Profile':'Profile','Grades':'Mga Marka','Schedule':'Iskedyul','Reports':'Mga Ulat','Announcements':'Mga Anunsyo','Announce':'Anunsyo','Themes':'Tema','About':'Tungkol','Home':'Simula','More':'Iba pa','Main':'Pangunahin','Academics':'Akademiko','School':'Paaralan','Settings':'Mga Setting',
'Take attendance':'Mag-attendance','Total students':'Lahat ng estudyante','Present today':'Pumasok ngayon','Late today':'Huli ngayon','Absent today':'Lumiban ngayon','Excused today':'May pahintulot','Classes':'Mga Klase','Classes today':'Mga klase ngayon','Add student':'Magdagdag ng estudyante','Add a student':'Magdagdag ng estudyante','Add':'Idagdag','Save grades':'I-save ang marka','Print':'I-print','Delete':'Burahin','Final result':'Huling resulta','Subject':'Asignatura','Print report card / PDF':'I-print ang report card / PDF','Incomplete grades':'Kulang pa ang mga marka','Add schedule':'Magdagdag ng iskedyul','This date only':'Sa petsang ito lang','Every week':'Bawat linggo','No schedule on this day.':'Walang iskedyul sa araw na ito.','No schedule yet.':'Wala pang iskedyul.','Today and the next 7 days':'Ngayon at susunod na 7 araw','Open calendar':'Buksan ang kalendaryo','Awardees':'Mga Awardee','Print list / PDF':'I-print ang listahan / PDF','About this app':'Tungkol sa app','Features':'Mga tampok','Developer':'Gumawa ng app'};
const tl=()=>localStorage.getItem('lang')==='tl',orig=new WeakMap();
const apply=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){const o=orig.get(n),src=o&&n.data===o.out?o.src:n.data,k=src.trim(),out=tl()&&Object.hasOwn(D,k)?src.replace(k,D[k]):src;orig.set(n,{src,out});if(n.data!==out)n.data=out}};
const b=Object.assign(document.createElement('button'),{className:'pbtn',id:'plang'});
const label=()=>{b.textContent=tl()?'EN':'TL';b.ariaLabel=tl()?'Switch to English':'Lumipat sa Tagalog'};
b.onclick=()=>{localStorage.setItem('lang',tl()?'en':'tl');label();apply()};label();document.body.append(b);
screens.abt=()=>`<div class="card" style="text-align:center">${logo('xl')}<h2>Passi National High School App</h2><p class="mut">Enter to learn. Since 1945.</p></div>
<div class="card"><h2>About this app</h2><p>A school app for managing students, attendance, grades, schedules, reports and announcements of Passi National High School. It can be installed on a phone or computer and keeps working with saved data when offline.</p></div>
<div class="card"><h2>Features</h2><ul><li>Attendance and student profiles</li><li>Grades, awards and printable report cards</li><li>Calendar schedule and announcements</li><li>Excel import and reports</li><li>English and Tagalog menu</li></ul></div>
<div class="card"><h2>Developer</h2><p><b>Ronel Sigaya Flores</b><br>BSIT Student, PHINMA UI</p><p class="mut">© 2027 Passi National High School</p></div>`;
new MutationObserver(apply).observe(document.body,{childList:true,subtree:true,characterData:true});
draw();apply();
})();
