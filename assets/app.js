// word of the lesson switcher
(function(){
  var cards=document.querySelectorAll('[data-word]');
  if(!cards.length)return;
  var dots=document.querySelectorAll('.wdots button');
  function show(i){cards.forEach(function(c,k){c.style.display=k===i?'block':'none'});
    dots.forEach(function(d,k){d.classList.toggle('on',k===i)})}
  dots.forEach(function(d,i){d.addEventListener('click',function(){show(i)})});
  show(0);
})();
// waveform bars
(function(){
  var w=document.querySelector('.wave');
  if(!w)return;
  for(var i=0;i<26;i++){var b=document.createElement('i');
    b.style.height=(18+Math.round(Math.random()*44))+'px';
    b.style.animationDelay=(-Math.random()*1.6).toFixed(2)+'s';
    w.appendChild(b)}
})();
document.querySelectorAll('.qa[data-mcq]').forEach(function(q){
  var opts=q.querySelectorAll('.opt');
  opts.forEach(function(o){o.addEventListener('click',function(){
    if(q.dataset.done==='1')return;
    opts.forEach(function(x){x.classList.remove('on')});o.classList.add('on');
    var ok=o.dataset.ok==='1';o.classList.add(ok?'correct':'wrong');
    if(!ok){opts.forEach(function(x){if(x.dataset.ok==='1')x.classList.add('correct')})}
    q.dataset.done='1';var fb=q.querySelector('.fb');
    if(fb){fb.textContent=ok?'Correct ✓':'الإجابة الصحيحة مظللة ✓';fb.style.display='block'}
  })});
});
document.querySelectorAll('[data-model]').forEach(function(b){
  b.addEventListener('click',function(){var m=document.getElementById(b.dataset.model);m.classList.toggle('show');
    b.textContent=m.classList.contains('show')?'Hide the model answer':'اعرض الإجابة النموذجية'});
});
var t=document.getElementById('timer');
if(t){var total=parseInt(t.dataset.min||'15',10)*60;
  setInterval(function(){if(total<=0){t.querySelector('span').textContent='00:00';return}total--;
    t.querySelector('span').textContent=String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0')},1000)}
(function(){
  var qs=document.querySelectorAll('.qa[data-mcq]');if(!qs.length)return;
  var last=qs[qs.length-1];var btn=document.createElement('button');
  btn.className='btn btn-navy';btn.type='button';btn.textContent='Check answers';btn.style.marginTop='6px';
  var out=document.createElement('div');out.className='note';out.style.display='none';out.style.marginTop='14px';
  last.parentNode.insertBefore(btn,last.nextSibling);btn.parentNode.insertBefore(out,btn.nextSibling);
  btn.addEventListener('click',function(){var total=qs.length,right=0,ans=0;
    qs.forEach(function(q){var on=q.querySelector('.opt.on');if(on){ans++;if(on.dataset.ok==='1')right++}});
    out.style.display='block';out.textContent='Score: '+right+' / '+total+(ans<total?' — '+(total-ans)+' unanswered':'')+(right===total?' · Perfect':'')});
})();
(function(){
  var els=document.querySelectorAll('section, .card, .step, .qtype, .wordcard');
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){return}
  els.forEach(function(e){e.classList.add('reveal')});
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.05,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
