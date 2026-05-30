(function(){
  'use strict';

  // PRELOADER
  window.addEventListener('load',function(){
    var p=document.getElementById('preloader');
    if(p){setTimeout(function(){p.classList.add('hidden');setTimeout(function(){p.remove();},700);},600);}
  });

  // SPA ROUTER
  var sections=document.querySelectorAll('.page-section');
  var navLinks=document.querySelectorAll('.nav-link');
  function showSection(id){
    var t=document.getElementById(id);
    if(!t)return;
    sections.forEach(function(s){s.classList.add('hidden');s.classList.remove('active');});
    t.classList.remove('hidden');
    setTimeout(function(){t.classList.add('active');},30);
    navLinks.forEach(function(l){l.classList.remove('active');if(l.dataset.target===id)l.classList.add('active');});
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function handleRoute(){var h=window.location.hash.replace('#','')||'home';showSection(h);}
  navLinks.forEach(function(l){l.addEventListener('click',function(e){e.preventDefault();var t=this.dataset.target;if(t){history.pushState(null,'','#'+t);showSection(t);document.getElementById('mobileMenu').classList.add('hidden');}});});
  document.querySelectorAll('.mobile-link').forEach(function(l){l.addEventListener('click',function(e){e.preventDefault();var t=this.dataset.target;if(t){history.pushState(null,'','#'+t);showSection(t);var m=document.getElementById('mobileMenu');m.classList.add('hidden');var i=document.querySelector('#menuBtn i');if(i){i.classList.remove('fa-times');i.classList.add('fa-bars');}}});});
  window.addEventListener('popstate',handleRoute);
  handleRoute();

  // MOBILE MENU
  var menuBtn=document.getElementById('menuBtn');
  var mobileMenu=document.getElementById('mobileMenu');
  if(menuBtn&&mobileMenu){
    menuBtn.addEventListener('click',function(){
      mobileMenu.classList.toggle('hidden');
      var icon=this.querySelector('i');
      if(mobileMenu.classList.contains('hidden')){icon.classList.remove('fa-times');icon.classList.add('fa-bars');}
      else{icon.classList.remove('fa-bars');icon.classList.add('fa-times');}
    });
  }

  // NAVBAR SCROLL
  var navbar=document.getElementById('navbar');
  window.addEventListener('scroll',function(){if(navbar)navbar.classList.toggle('scrolled',window.scrollY>50);});

  // BACK TO TOP
  var btt=document.getElementById('backToTop');
  window.addEventListener('scroll',function(){if(btt)btt.classList.toggle('visible',window.scrollY>400);});
  if(btt)btt.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});

  // CONTACT FORM
  var cf=document.getElementById('contactForm');
  if(cf){cf.addEventListener('submit',function(e){
    e.preventDefault();var b=this.querySelector('button[type="submit"]');var ot=b.innerHTML;
    b.disabled=true;b.innerHTML='<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';b.style.opacity='0.7';
    setTimeout(function(){
      b.innerHTML='<i class="fas fa-check mr-2"></i> Sent!';b.style.opacity='1';b.style.background='linear-gradient(135deg,#10b981,#06b6d4)';
      showToast('✅ Message sent! I will get back to you soon.');cf.reset();
      setTimeout(function(){b.disabled=false;b.innerHTML=ot;b.style.background='';},3000);
    },1500);
  });}

  // TOAST
  function showToast(msg){
    var ex=document.querySelector('.toast');if(ex)ex.remove();
    var t=document.createElement('div');t.className='toast';t.textContent=msg;document.body.appendChild(t);
    setTimeout(function(){t.classList.add('show');},10);
    setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove();},500);},4000);
  }

  // PROJECT FILTER
  document.querySelectorAll('.filter-btn').forEach(function(btn){
    btn.addEventListener('click',function(){
      var f=this.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(function(b){b.classList.remove('bg-cyan-500','text-white');b.classList.add('bg-gray-800','text-gray-400');});
      this.classList.remove('bg-gray-800','text-gray-400');this.classList.add('bg-cyan-500','text-white');
      document.querySelectorAll('.project-card').forEach(function(c){
        if(f==='all'||c.dataset.category===f){c.classList.remove('hidden-card');}
        else{c.classList.add('hidden-card');}
      });
    });
  });

  // SKILL BARS
  var skObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.querySelectorAll('.skill-fill').forEach(function(f){if(f.dataset.width)f.style.width=f.dataset.width;});
        skObs.unobserve(e.target);
      }
    });
  },{threshold:0.3});
  document.querySelectorAll('.skill-bar').forEach(function(b){var p=b.parentElement;if(p)skObs.observe(p);});

  // COUNTERS
  var cObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.querySelectorAll('.counter').forEach(function(c){
          var tgt=parseInt(c.dataset.target,10);if(isNaN(tgt))return;
          var dur=2000,start=null;
          function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/dur,1);var eased=1-Math.pow(1-p,3);c.textContent=Math.floor(eased*tgt)+'+';if(p<1)requestAnimationFrame(step);}
          requestAnimationFrame(step);
        });
        cObs.unobserve(e.target);
      }
    });
  },{threshold:0.3});
  document.querySelectorAll('.counter').forEach(function(el){var p=el.closest('.grid');if(p)cObs.observe(p);});

  // SCROLL ANIMATIONS
  var sObs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('animate-fade-in-up');});},{threshold:0.1});
  document.querySelectorAll('.service-card,.project-card,article').forEach(function(el){sObs.observe(el);});

  // ACTIVE SECTION
  window.addEventListener('scroll',function(){
    var sp=window.scrollY+200;
    sections.forEach(function(s){
      var top=s.offsetTop,h=s.offsetHeight,id=s.getAttribute('id');
      if(sp>=top&&sp<top+h){navLinks.forEach(function(l){l.classList.remove('active');if(l.dataset.target===id)l.classList.add('active');});}
    });
  });

  console.log('%c✅ Abraham Web — Loaded!','color:#06b6d4;font-size:14px;font-weight:bold;');
})();
