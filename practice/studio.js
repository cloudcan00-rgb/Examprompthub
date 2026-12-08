(()=>{
'use strict';
const $=s=>document.querySelector(s),get=k=>{try{return JSON.parse(localStorage.getItem('eph2:'+k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem('eph2:'+k,JSON.stringify(v))}catch{if($('#notice'))$('#notice').textContent='Storage unavailable. Keep this tab open to retain answers.'}},esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const themeButton = $('[data-theme-toggle]');
const themeKey = 'eph.theme.v1';
let savedTheme;
try { savedTheme = localStorage.getItem(themeKey); } catch {}
function theme(dark) {
  document.body.classList.toggle('dark', dark);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
}
theme(savedTheme === 'dark' || (savedTheme !== 'light' &&
  (get('dark') ?? matchMedia('(prefers-color-scheme:dark)').matches)));
themeButton.hidden = false;
themeButton.onclick = () => {
  const dark = !document.body.classList.contains('dark');
  theme(dark);
  try { localStorage.setItem(themeKey, dark ? 'dark' : 'light'); } catch {}
};
if(!$('#data')){function refresh(){document.querySelectorAll('[data-id]').forEach(a=>{let z=get(a.dataset.id);a.textContent=z?z.rounds.reduce((n,r)=>n+Object.keys(r.first).length,0)+' / 16 answered · Continue →':'Start practice →'})}refresh();addEventListener('pageshow',refresh);return}
const {d,i,k}=JSON.parse($('#data').textContent),all=()=>[0,1,2,3,4,5,6,7],fresh=()=>({first:{},last:{},draft:{},list:all(),pos:0,retry:false,end:false}),blank=()=>({set:0,rounds:[fresh(),fresh()]}),read=$('#read'),task=$('#task');
let state=get(k)||blank(),r,t,id,q,prev=-1;
const save=()=>put(k,state),letter=n=>String.fromCharCode(65+n),needs=a=>a&&(!a.ok||a.guess),jump=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:'start'})};
$('#replay').onclick=()=>document.querySelectorAll('.demo *').forEach(el=>el.getAnimations().forEach(a=>{a.cancel();a.play()}));
$('#size').onclick=()=>$('#size').textContent=document.body.classList.toggle('large')?'Standard text':'Larger text';
let sheet=$('.sheets'),opened;addEventListener('beforeprint',()=>{opened=sheet.open;sheet.open=true});addEventListener('afterprint',()=>sheet.open=opened);$('#print').onclick=()=>print();
$('#reset').onclick=()=>{if(confirm('Erase all attempts and review history for this practice set?')){state.rounds[state.set]=fresh();prev=-1;draw()}};
$('#clear').onclick=()=>{if(confirm('Clear all saved practice answers on this browser?')){state=blank();prev=-1;draw()}};
function showPara(n){let el=$('#p'+n);read.scrollTop+=el.getBoundingClientRect().top-read.getBoundingClientRect().top-16;if(matchMedia('(max-width:800px)').matches)jump(read)}
function draw(focus=false){
 r=state.rounds[state.set];t=d[state.set];id=r.list[r.pos];q=t.q[id];save();
 $('#sets').innerHTML=d.map((x,n)=>'<button data-set="'+n+'" aria-pressed="'+(state.set===n)+'" class="'+(state.set===n?'active':'')+'">Set '+(n+1)+' · '+Object.keys(state.rounds[n].first).length+'/8</button>').join(' ');
 $('#sets').querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{state.set=n;draw()});
 if(prev!==state.set){read.innerHTML='<small>READING PASSAGE</small><h2>'+t.title+'</h2>'+t.p.map((p,n)=>'<p id="p'+n+'"><b>'+letter(n)+'</b> '+p+'</p>').join('')+'<button class="mobile" id="back">Back to question ↓</button>';$('#back').onclick=()=>jump(task);read.scrollTop=0;prev=state.set}
 let a=r.draft[id]||{},checked=a.checked,count=r.list.filter(n=>r.draft[n]?.checked).length;
 $('#meter').innerHTML = '<small>'+(r.retry?'REVIEW ROUND':'FIRST ATTEMPT')+
   ' · '+count+' of '+r.list.length+' checked</small>'+
   '<progress aria-label="Questions checked" value="'+count+'" max="'+r.list.length+'"></progress>';
 read.querySelectorAll('p').forEach((el,n)=>el.classList.toggle('lit',!r.end&&(checked||i===1)&&n===q.p));
 if(r.end){summary();if(focus)jump(task);return}
 let challenge=i===1?'<label>Summarise the paragraph in a few words<input name="clue" type="text" maxlength="100" value="'+esc(a.clue||'')+'" placeholder="My own heading"></label>':'<label>Pick the paragraph with the evidence.<select name="clue"><option value="">Choose a paragraph</option>'+t.p.map((_,n)=>'<option '+(a.clue===letter(n)?'selected':'')+'>'+letter(n)+'</option>').join('')+'</select></label>';
 let compare=!a.clue?'':i===1?'<p>Your heading · '+esc(a.clue)+'</p><p>Compare the main idea with the answer above. Your wording is ungraded.</p>':'<p>You picked '+a.clue+'. '+(a.clue===letter(q.p)?'That matches the reference paragraph.':'Compare it with paragraph '+letter(q.p)+'.')+' This does not affect your score.</p>';
 let choices=i===2?'<input type="text" name="answer" aria-label="One word from the passage" autocomplete="off" spellcheck="false" maxlength="80" placeholder="Type one word" value="'+esc(a.v||'')+'">':t.o.map((o,n)=>{let used=i===1?all().find(j=>j!==id&&(r.draft[j]||r.last[j])?.v===o):undefined;return '<label><input type="radio" name="answer" value="'+esc(o)+'" '+(a.v===o?'checked':'')+'> '+o+'</label>'}).join('');
 task.innerHTML='<div class="row"><small>YOUR TASK</small><button class="mobile" id="up">↑ Passage</button></div><form><fieldset '+(checked?'disabled':'')+'><legend>'+q.q+'</legend>'+(checked?'':'<details class="challenge"><summary>'+(i===1?'Write your own heading':'Find the evidence')+'</summary>'+challenge+'</details>')+choices+'<label class="guess"><input type="checkbox" name="guess" '+(a.guess?'checked':'')+'> Unsure? Review this later</label></fieldset><div role="alert" id="error"></div>'+(checked?'':'<button class="primary">Check answer</button>')+'</form>'+(checked?'<div class="feedback" role="status"><strong>'+(a.ok?'Correct ✓':'Try this again later')+'</strong><p>Answer · <b>'+q.a+'</b></p><p>'+q.w+'</p>'+compare+'<button id="locate">See paragraph '+letter(q.p)+' ↑</button></div>':'')+'<div class="row"><button id="prev" '+(r.pos?'':'disabled')+'>← Previous</button><button id="next" class="'+(checked?'primary':'')+'">'+(count===r.list.length?'See results':'Next question →')+'</button></div>';
 $('#up').onclick=()=>jump(read);if(checked)$('#locate').onclick=()=>showPara(q.p);
 const form=task.querySelector('form');form.oninput=()=>{r.draft[id]={v:form.elements.answer.value,guess:form.elements.guess.checked,clue:form.elements.clue.value};$('#error').textContent='';save()};
 form.onsubmit=ev=>{ev.preventDefault();if(checked)return;form.oninput();let v=r.draft[id],s=v.v.trim();if(!s){$('#error').textContent='Choose or enter an answer first.';return}Object.assign(v,{checked:true,ok:s.toLowerCase()===q.a.toLowerCase()});r.first[id]??={...v};r.last[id]={...v};draw();showParaDesktop();let feedback=$('.feedback');feedback.tabIndex=-1;feedback.focus({preventScroll:true});feedback.scrollIntoView({block:'nearest'})};
 $('#prev').onclick=()=>{r.pos--;draw(true)};$('#next').onclick=()=>{if(count===r.list.length) {
   r.end=true;
 } else if (r.pos < r.list.length-1) {
   r.pos++;
 } else {
   r.pos=r.list.findIndex(n=>!r.draft[n]?.checked);
   $('#notice').textContent='Back to the first unchecked question.';
 }
 draw(true)};
 if(i===1||checked)showParaDesktop();if(focus)jump(task)
}
function showParaDesktop(){let el=$('#p'+q.p);read.scrollTop+=el.getBoundingClientRect().top-read.getBoundingClientRect().top-16}
function summary(){
 let first=Object.values(r.first),miss=all().filter(n=>needs(r.last[n])),score=first.filter(a=>a.ok).length,uncertain=first.filter(a=>a.ok&&a.guess).length;
 task.innerHTML='<small>SET COMPLETE</small><h2>'+score+' / 8 on your first attempt</h2><p>'+uncertain+' correct but unsure · '+(8-score)+' incorrect</p>'+(r.retry?'<p>Latest review · '+r.list.filter(n=>r.draft[n].ok).length+' / '+r.list.length+' correct</p>':'')+'<div class="feedback">'+(miss.length?'<b>Questions to revisit</b><p>Review these questions, then try again.</p><button class="primary" id="retry">Retry '+miss.length+' question'+(miss.length===1?'':'s')+'</button>':'<b>No questions left to review.</b><p>Try again tomorrow to see what you remember.</p>')+'</div><button id="other">More practice →</button><h3>First attempt</h3>'+all().map(n=>'<details><summary>'+(r.first[n].ok?'Correct':'Incorrect')+(r.first[n].guess?' · unsure':'')+'</summary><p>'+t.q[n].q+'</p>Your answer · '+esc(r.first[n].v)+'<p>Answer · '+t.q[n].a+'</p>'+t.q[n].w+'</details>').join('');
 if(miss.length)$('#retry').onclick=()=>{Object.assign(r,{list:miss,pos:0,retry:true,draft:{},end:false});read.scrollTop=0;draw(true)};
 $('#other').onclick=()=>{state.set=1-state.set;draw();jump(read)}
}
draw()
})();
