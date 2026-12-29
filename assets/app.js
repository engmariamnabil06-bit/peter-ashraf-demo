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
  var fired=false;
  var io=new IntersectionObserver(function(en){fired=true;en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.05,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){
    var r=e.getBoundingClientRect();
    if(r.top<window.innerHeight*0.96){e.classList.add('in')}else{io.observe(e)}
  });
  // failsafe: if the observer never fired, nothing may stay invisible - reveal what is in view
  setTimeout(function(){
    if(fired)return;
    els.forEach(function(e){if(e.getBoundingClientRect().top<window.innerHeight*.98)e.classList.add('in')});
  },2500);
})();

/* ===== v2: exam engine + builder ===== */
(function(){
  var root=document.getElementById('exam-app'); if(!root||!window.EXAM)return;
  var data=window.EXAM, qs=data.questions, picked={}, done=false;
  var list=document.createElement('div');
  qs.forEach(function(item,i){
    var box=document.createElement('div'); box.className='qa'; box.dataset.i=i;
    var h='<span class="qnum">QUESTION '+(i+1)+' / '+qs.length+'</span><div class="q">'+item.q+'</div><div class="opts">';
    item.opts.forEach(function(o,j){h+='<div class="opt" data-j="'+j+'"><span class="k">'+String.fromCharCode(65+j)+'</span><span>'+o+'</span></div>'});
    h+='</div><div class="fb"></div>'; box.innerHTML=h;
    box.querySelectorAll('.opt').forEach(function(op){
      op.addEventListener('click',function(){ if(done)return;
        box.querySelectorAll('.opt').forEach(function(x){x.classList.remove('on')});
        op.classList.add('on'); picked[i]=parseInt(op.dataset.j,10); updateProgress();});
    });
    list.appendChild(box);
  });
  root.appendChild(list);
  var bar=document.getElementById('exam-progress');
  function updateProgress(){var n=Object.keys(picked).length;if(bar)bar.style.width=(n/qs.length*100)+'%'}
  var submit=document.getElementById('exam-submit'), res=document.getElementById('exam-result'), again=document.getElementById('exam-again');
  if(submit)submit.addEventListener('click',function(){
    if(done)return; done=true; var right=0;
    qs.forEach(function(item,i){
      var box=list.querySelector('.qa[data-i="'+i+'"]'); box.classList.add('locked');
      box.querySelectorAll('.opt').forEach(function(op){var j=parseInt(op.dataset.j,10);
        if(j===item.a)op.classList.add('correct'); else if(picked[i]===j)op.classList.add('wrong');});
      var fb=box.querySelector('.fb');
      if(fb){fb.style.display='block';
        fb.innerHTML=(picked[i]===item.a?'✓ Correct — ':'✗ Not this one — ')+item.why+
          ' <a class="fb-ref" href="'+(item.ref||'lesson.html#table')+'">'+(item.refLabel||'Where the lesson explains it')+' &rarr;</a>'}
      if(picked[i]===item.a)right++;
    });
    var pct=Math.round(right/qs.length*100);
    if(res){res.classList.add('show');
      res.querySelector('.big').textContent=right+' / '+qs.length;
      res.querySelector('.sub').textContent='Score '+pct+'% — '+(pct>=80?'solid, keep going':pct>=50?'a few units need a second look':'review the unit and try again');
      var fill=res.querySelector('.bar i'); setTimeout(function(){fill.style.width=pct+'%'},60);
      res.scrollIntoView({behavior:'smooth',block:'center'});}
    submit.disabled=true; submit.textContent='Submitted'; submit.style.opacity='.55';
  });
  if(again)again.addEventListener('click',function(){location.reload()});
})();
(function(){
  var root=document.getElementById('builder'); if(!root||!window.BUILDER)return;
  var data=window.BUILDER, state={chap:0,items:[]};
  var chapBox=document.getElementById('b-chapters'), mainBox=document.getElementById('b-questions'), status=document.getElementById('b-status');
  data.chapters.forEach(function(c,i){
    var b=document.createElement('button'); b.className='b-chap'+(i===0?' on':''); b.type='button';
    b.textContent=c.name+' · '+c.lessons.length+' lessons';
    b.addEventListener('click',function(){state.chap=i;state.items=[];chapBox.querySelectorAll('.b-chap').forEach(function(x){x.classList.remove('on')});b.classList.add('on');render();if(status)status.textContent=''});
    chapBox.appendChild(b);
  });
  function render(){ mainBox.innerHTML='';
    if(!state.items.length){mainBox.innerHTML='<div class="note">اختار الوحدة، وبعدين دوس «ولّد الأسئلة».</div>';return}
    state.items.forEach(function(it,i){
      var d=document.createElement('div'); d.className='b-q';
      d.innerHTML='<div class="qt">Q'+(i+1)+'</div><input type="text" value="'+it.q+'">';
      it.opts.forEach(function(o,j){var row=document.createElement('div');row.className='row';
        row.innerHTML='<input type="text" value="'+o+'"><span class="ok">'+(j===it.a?'answer ✓':'')+'</span>';d.appendChild(row)});
      mainBox.appendChild(d);});
  }
  var gen=document.getElementById('b-generate');
  if(gen)gen.addEventListener('click',function(){var c=data.chapters[state.chap];
    state.items=c.bank.slice(0,data.perExam||4).map(function(x){return {q:x.q,opts:x.opts.slice(),a:x.a}});
    render(); if(status)status.textContent=state.items.length+' questions generated from «'+c.lessons[0]+'» — review and edit before publishing.';});
  var pub=document.getElementById('b-publish');
  if(pub)pub.addEventListener('click',function(){
    if(!state.items.length){if(status)status.textContent='Generate questions first.';return}
    if(status)status.textContent='Published ✓ — the exam is live for '+data.chapters[state.chap].name+' students.';
    pub.textContent='Published ✓'; pub.disabled=true; pub.style.opacity='.6';});
  render();
})();

// hero typewriter: his method, typed then erased
(function(){
  var line=document.querySelector('.tw-i'); if(!line)return;
  var cur=document.querySelector('.tw-cur');
  var lines=[
    "A real foundation, from letters and sounds up.",
    "Words and expressions people actually say.",
    "Grammar understood before it is memorised.",
    "Training on the shape of the exam."
  ];
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){line.textContent=lines[0];return}
  var i=0,pos=0,del=false;
  function step(){
    var s=lines[i];
    if(!del){
      pos++; line.textContent=s.slice(0,pos);
      if(pos===s.length){del=true; return setTimeout(step,1900)}
      return setTimeout(step,44+Math.random()*26);
    }
    pos--; line.textContent=s.slice(0,pos);
    if(pos===0){del=false;i=(i+1)%lines.length;return setTimeout(step,340)}
    return setTimeout(step,20);
  }
  line.textContent=''; setTimeout(step,650);
})();
