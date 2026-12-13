(() => {
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
 const wrap=document.querySelector('.nav-wrap'),toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.desktop-nav');
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');wrap.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');wrap.classList.remove('menu-open');toggle?.setAttribute('aria-expanded','false');}));
 if(!reduced&&window.gsap){gsap.registerPlugin(ScrollTrigger);let lenis;
  if(window.Lenis){lenis=new Lenis({duration:1.15,smoothWheel:true,wheelMultiplier:.9});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);}
  const loader=document.querySelector('.loader');const intro=gsap.timeline({defaults:{ease:'power3.out'}});
  intro.to('.loader-line i',{scaleX:1,duration:.75}).to(loader,{yPercent:-100,duration:.85,ease:'power4.inOut'}).from('.hero-title span',{yPercent:110,stagger:.13,duration:1.05},'-.35').from('.hero-visual',{clipPath:'inset(0 0 0 100%)',duration:1.15},'-.85').from('.hero .eyebrow,.hero-bottom,.hero-stamp',{opacity:0,y:18,stagger:.12,duration:.7},'-.65').from('.nav-wrap',{y:-20,opacity:0,duration:.7},'-.7').set(loader,{display:'none'});
  gsap.utils.toArray('.section-kicker,.intro-small,.intro h2,.intro-bottom,.section-head,.service-row,.work-card,.quote-band p,.process-steps article,.contact h2,.contact-bottom').forEach(el=>gsap.from(el,{y:34,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
  gsap.to('.hero-image',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.from('.manifesto-image',{scale:1.12,ease:'none',scrollTrigger:{trigger:'.manifesto',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('.intro-orbit',{rotation:65,ease:'none',scrollTrigger:{trigger:'.intro',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.contact-outline',{xPercent:15,ease:'none',scrollTrigger:{trigger:'.contact',start:'top bottom',end:'bottom top',scrub:true}});
  const cursor=document.querySelector('.cursor-dot');if(cursor&&matchMedia('(pointer:fine)').matches){window.addEventListener('mousemove',e=>gsap.to(cursor,{x:e.clientX,y:e.clientY,opacity:1,duration:.25,overwrite:true}));document.querySelectorAll('a,button,.service-row').forEach(el=>{el.addEventListener('mouseenter',()=>gsap.to(cursor,{scale:2.5,duration:.2}));el.addEventListener('mouseleave',()=>gsap.to(cursor,{scale:1,duration:.2}));});}
 }else{document.querySelector('.loader')?.remove();}
})();