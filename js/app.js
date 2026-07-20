(() => {
  const header=document.querySelector('.site-header');
  const nav=document.querySelector('.main-nav');
  const toggle=document.querySelector('.menu-toggle');
  const progress=document.querySelector('.scroll-progress span');
  toggle?.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    document.body.classList.toggle('menu-open',open);
    toggle.setAttribute('aria-expanded',String(open));
  });
  document.querySelectorAll('.dropdown-toggle').forEach(btn=>btn.addEventListener('click',e=>{
    if(innerWidth<=1100){e.preventDefault();btn.closest('.nav-dropdown').classList.toggle('open');}
  }));
  addEventListener('scroll',()=>{
    header?.classList.toggle('is-scrolled',scrollY>10);
    const h=document.documentElement.scrollHeight-innerHeight;
    if(progress)progress.style.width=`${h?scrollY/h*100:0}%`;
  },{passive:true});

  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');reveal.unobserve(entry.target)}
  }),{threshold:.13});
  document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));

  document.querySelectorAll('.faq-q').forEach(btn=>btn.addEventListener('click',()=>btn.closest('.faq-item').classList.toggle('open')));

  document.querySelectorAll('form[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    localStorage.setItem('stc-last-request',JSON.stringify({...data,createdAt:new Date().toISOString()}));
    const note=form.querySelector('[data-form-note]');
    if(note)note.textContent='Thank you. Your information has been saved in this browser for the demo.';
    form.reset();
  }));
})();
