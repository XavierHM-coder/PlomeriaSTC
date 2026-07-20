(() => {
  const logo = 'assets/images/stc-logo.png';
  document.querySelectorAll('[data-model="stc-medallion"]').forEach(host => {
    host.innerHTML = `
      <div class="medallion-tilt">
        <div class="medallion-spin">
          <div class="medallion-edge"></div>
          <div class="medallion-face medallion-front"><img src="${logo}" alt="Serna Technical Center logo"></div>
          <div class="medallion-face medallion-back"><img src="${logo}" alt="" aria-hidden="true"></div>
          <div class="medallion-shine"></div>
        </div>
      </div>
      <div class="pipe-orbit"></div>`;
    const tilt = host.querySelector('.medallion-tilt');
    host.addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      tilt.style.transform = `rotateX(${-y*18}deg) rotateY(${x*18}deg)`;
    });
    host.addEventListener('pointerleave',()=>tilt.style.transform='rotateX(0deg) rotateY(0deg)');
  });

  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width-.5;
      const y=(e.clientY-r.top)/r.height-.5;
      card.style.setProperty('--ry',`${x*8}deg`);
      card.style.setProperty('--rx',`${-y*8}deg`);
    });
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--ry','0deg');card.style.setProperty('--rx','0deg')});
  });
})();
