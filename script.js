(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();const header=document.querySelector('.site-header'),menu=document.querySelector('.menu-btn'),nav=document.querySelector('.main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');header.classList.toggle('nav-open',open);menu.setAttribute('aria-expanded',String(open))});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');header.classList.remove('nav-open')}));if(!reduce&&window.gsap){gsap.registerPlugin(ScrollTrigger);let lenis;if(window.Lenis){lenis=new Lenis({duration:1.2,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}const loader=document.querySelector('.preloader');gsap.timeline({defaults:{ease:'power3.out'}}).to('.load-track i',{scaleX:1,duration:.8}).to(loader,{yPercent:-100,duration:.9,ease:'power4.inOut'}).from('.hero h1>*',{yPercent:120,opacity:0,stagger:.14,duration:1.15},'-.35').from('.hero-content .eyebrow,.hero-foot,.hero-topline',{opacity:0,y:20,stagger:.12,duration:.7},'-.75').from('.hero-image',{scale:1.18,duration:1.8,ease:'power2.out'},'-=1.2').set(loader,{display:'none'});gsap.to('.hero-image',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});gsap.utils.toArray('.studio-main,.feature-copy,.services-head,.service-item,.work-heading,.gallery-card,.materials-head,.material-card,.enquire h2,.enquire-bottom').forEach(el=>gsap.from(el,{y:38,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));gsap.to('.studio-orbit',{rotation:70,ease:'none',scrollTrigger:{trigger:'.studio',start:'top bottom',end:'bottom top',scrub:true}});gsap.from('.feature-photo',{scale:1.12,ease:'none',scrollTrigger:{trigger:'.feature',start:'top bottom',end:'bottom top',scrub:true}});gsap.to('.enquire-mark',{xPercent:12,ease:'none',scrollTrigger:{trigger:'.enquire',start:'top bottom',end:'bottom top',scrub:true}});const track=document.querySelector('.process-track'),panels=[...document.querySelectorAll('.process-panel')],bar=document.querySelector('.process-progress i'),processRoot=document.querySelector('.process');
if(track&&processRoot&&panels.length){
 const mm=gsap.matchMedia();
 const progressTo=p=>{if(bar)bar.style.transform='scaleX('+Math.max(0,Math.min(1,p))+')';};
 mm.add('(min-width: 768px)',()=>{
   const distance=()=>Math.max(0,track.scrollWidth-(innerWidth*0.82));
   gsap.set(track,{x:0});
   const tween=gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{
     trigger:processRoot,start:'top top',end:()=>'+='+Math.max(900,distance()),
     pin:true,scrub:.85,anticipatePin:1,invalidateOnRefresh:true,
     onUpdate:self=>progressTo(self.progress)
   }});
   gsap.from('.process-intro .section-label,.process-intro h2,.process-intro>p,.process-controls',{
     y:26,opacity:0,duration:.8,stagger:.1,ease:'power3.out',
     scrollTrigger:{trigger:processRoot,start:'top 72%',once:true}
   });
   panels.forEach(panel=>{
     const heading=panel.querySelector('h3'),line=panel.querySelector('.panel-line');
     if(heading)gsap.fromTo(heading,{y:28,opacity:.35},{y:0,opacity:1,ease:'none',
       scrollTrigger:{trigger:panel,containerAnimation:tween,start:'left 92%',end:'left 48%',scrub:true}});
     if(line)gsap.fromTo(line,{scaleX:0},{scaleX:1,transformOrigin:'left center',ease:'none',
       scrollTrigger:{trigger:panel,containerAnimation:tween,start:'left 85%',end:'left 35%',scrub:true}});
   });
   const move=dir=>{
     const st=tween.scrollTrigger;if(!st)return;
     const step=Math.max(320,innerWidth*.62);
     st.scroll(Math.max(st.start,Math.min(st.end,st.scroll()+dir*step)));
   };
   const next=document.querySelector('.process-next'),prev=document.querySelector('.process-prev');
   next?.addEventListener('click',()=>move(1));prev?.addEventListener('click',()=>move(-1));
   return()=>{next?.replaceWith(next.cloneNode(true));prev?.replaceWith(prev.cloneNode(true));};
 });
 mm.add('(max-width: 767px)',()=>{
   const win=processRoot.querySelector('.process-track');
   const update=()=>progressTo(win&&win.scrollWidth>win.clientWidth?win.scrollLeft/(win.scrollWidth-win.clientWidth):0);
   win?.addEventListener('scroll',update,{passive:true});update();
   return()=>win?.removeEventListener('scroll',update);
 });
}const cursor=document.querySelector('.cursor-ring');if(cursor&&matchMedia('(pointer:fine)').matches){addEventListener('mousemove',e=>gsap.to(cursor,{x:e.clientX,y:e.clientY,opacity:1,duration:.22,overwrite:true}));document.querySelectorAll('a,button,.service-item,.gallery-card').forEach(el=>{el.addEventListener('mouseenter',()=>gsap.to(cursor,{scale:2.5,duration:.2}));el.addEventListener('mouseleave',()=>gsap.to(cursor,{scale:1,duration:.2}))})}}else{document.querySelector('.preloader')?.remove();document.querySelector('.process-track')?.style.setProperty('overflow-x','auto');}})();
/* Scroll-synchronised engineering lab: one source of truth for the active step */
(()=> {
 const steps=[...document.querySelectorAll('.engineering-step')];
 const stage=document.querySelector('.engineering-stage');
 if(!steps.length||!stage)return;
 const scenes=[...stage.querySelectorAll('.stage-scene')];
 const counter=stage.querySelector('.stage-counter'),topic=stage.querySelector('.stage-topic');
 const names=['GROUND / SOIL INVESTIGATION','CONCRETE / MIX DESIGN','FRESH CONCRETE / SLUMP','HARDENED CONCRETE / CUBE TEST','CURING / STRENGTH DEVELOPMENT','STEEL / REINFORCEMENT','MATERIALS / QUALITY CONTROL'];
 let active=-1;
 const activate=(index)=>{
   const i=Math.max(0,Math.min(steps.length-1,index));
   if(i===active)return;
   active=i;
   steps.forEach((step,n)=>step.classList.toggle('is-current',n===i));
   scenes.forEach(scene=>{
     const on=scene.dataset.scene===steps[i].dataset.step;
     scene.classList.toggle('is-active',on);
     scene.setAttribute('aria-hidden',String(!on));
   });
   if(counter)counter.textContent=String(i+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0');
   if(topic)topic.textContent=names[i]||steps[i].dataset.step.toUpperCase();
   if(window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const scene=scenes.find(el=>el.dataset.scene===steps[i].dataset.step);
     if(scene)gsap.fromTo(scene,{y:18,scale:.975},{y:0,scale:1,duration:.55,ease:'power2.out',overwrite:true});
   }
 };
 activate(0);
 if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   gsap.registerPlugin(ScrollTrigger);
   steps.forEach((step,index)=>ScrollTrigger.create({
     trigger:step,start:'top 52%',end:'bottom 52%',
     onEnter:()=>activate(index),onEnterBack:()=>activate(index)
   }));
   window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
 }else{
   let queued=false;
   const update=()=>{
     queued=false;let nearest=0,distance=Infinity;
     steps.forEach((step,index)=>{
       const rect=step.getBoundingClientRect();
       const d=Math.abs((rect.top+rect.bottom)/2-innerHeight*.52);
       if(d<distance){distance=d;nearest=index;}
     });
     activate(nearest);
   };
   const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update);}};
   addEventListener('scroll',schedule,{passive:true});
   addEventListener('resize',schedule,{passive:true});
   schedule();
 }
 steps.forEach((step,index)=>step.addEventListener('click',()=>{
   steps[index].scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
 }));
})();

/* Scroll-pinned service repeater with object motion and progress */
(()=>{const root=document.querySelector('#serviceReel');if(!root)return;const win=root.querySelector('.service-reel-window'),track=root.querySelector('.service-reel-track'),cards=[...root.querySelectorAll('[data-service-card]')],progress=root.querySelector('.service-reel-progress i'),counter=root.querySelector('.service-reel-current');if(!cards.length)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const update=p=>{const n=Math.min(cards.length,Math.max(1,Math.round(p*(cards.length-1))+1));if(counter)counter.innerHTML=String(n).padStart(2,'0')+' <b>/</b> '+String(cards.length).padStart(2,'0');if(progress)progress.style.transform='scaleX('+Math.max(.02,p)+')';};
if(window.gsap&&window.ScrollTrigger&&!reduced){gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();mm.add('(min-width: 768px)',()=>{const dist=()=>Math.max(0,track.scrollWidth-win.clientWidth),duration=()=>Math.max(1000,dist()*1.2);gsap.set(track,{x:0});gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:root,start:'top 17%',end:()=>'+='+duration(),pin:true,scrub:1.15,invalidateOnRefresh:true,anticipatePin:1,onUpdate:s=>update(s.progress)}});cards.forEach((card,i)=>{const img=card.querySelector('img');gsap.fromTo(img,{scale:1.25,x:i%2?34:-34},{scale:1.03,x:0,ease:'none',scrollTrigger:{trigger:root,start:'top 17%',end:()=>'+='+duration(),scrub:1.3}});gsap.fromTo(card,{y:i%2?24:-12,rotate:i%2?1.2:-.8},{y:0,rotate:0,ease:'none',scrollTrigger:{trigger:root,start:'top 17%',end:()=>'+='+duration(),scrub:1.2}});});return()=>{ScrollTrigger.getAll().filter(t=>t.trigger===root).forEach(t=>t.kill());};});}else{if(win)win.addEventListener('scroll',()=>{const max=win.scrollWidth-win.clientWidth;update(max>0?win.scrollLeft/max:0)},{passive:true});}
window.addEventListener('resize',()=>ScrollTrigger&&ScrollTrigger.refresh(),{passive:true});})();
