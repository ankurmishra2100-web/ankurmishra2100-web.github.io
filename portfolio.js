const select = s => document.querySelector(s);
const toggle = select('#motion');
const stage = select('.stage');
let animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateMotion(){
  stage.classList.toggle('still', !animate);
  toggle.setAttribute('aria-pressed',String(animate));
  toggle.querySelector('b').textContent = animate ? 'On' : 'Off';
}
updateMotion();
toggle.addEventListener('click',()=>{animate=!animate;updateMotion()});
stage.addEventListener('pointermove', e=>{
  if (!animate || e.pointerType!=='mouse') return;
  stage.style.setProperty('--px',(e.clientX/innerWidth-.5)*24+'px');
  stage.style.setProperty('--py',(e.clientY/innerHeight-.5)*20+'px');
});
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
function setTime(){select('#clock').textContent=clock.format(new Date())+' IST'}
setTime();setInterval(setTime,15000);
const form=select('#test'),input=select('#task'),result=select('#result');
const samples=document.querySelectorAll('[data-n]');
function validate(){
 const n=Array.from(input.value).length;
 const valid=n>=3 && n<=100;
 const status=valid?'200 OK · Accepted':'422 · Rejected';
 const feedback=valid?'The title fits the allowed range.':n<3?'Use at least 3 characters.':'Use 100 characters or fewer.';
 result.classList.toggle('invalid',!valid);
 result.textContent=status+'\n'+n+(n===1?' character':' characters')+' · '+feedback;
 samples.forEach(b=>b.classList.toggle('active',n===Number(b.dataset.n)));
}
form.addEventListener('submit',e=>{e.preventDefault();validate()});
samples.forEach(btn=>btn.addEventListener('click',()=>{
 const n=Number(btn.dataset.n);
 input.value=n===2?'Hi':n===3?'Fix':'Check task data after server restart '.repeat(3).slice(0,n);
 validate();
}));
input.addEventListener('input',()=>{
 result.textContent=Array.from(input.value).length+' characters · Press Check to validate.';
 result.classList.remove('invalid');
 samples.forEach(b=>b.classList.remove('active'));
});
validate();
const parts=[...document.querySelectorAll('main section')];
function markActive(){
 const current=parts.filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop()||parts[0];
 document.querySelectorAll('nav a:not(.logo)').forEach(a=>{
  if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
addEventListener('scroll',markActive,{passive:true});markActive();
