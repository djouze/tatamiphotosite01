// basic interactions: filters + lightbox + mobile menu + form status
document.addEventListener('DOMContentLoaded', ()=>{

  // mobile menu
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', ()=> {
    nav.style.display = nav.style.display === 'flex' ? '' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.background = '#fff';
    nav.style.position = 'absolute';
    nav.style.right = '10px';
    nav.style.top = '60px';
    nav.style.padding = '1rem';
    nav.style.boxShadow = '0 6px 18px rgba(0,0,0,0.08)';
  });

  // filters
  const buttons = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('#gallery .card');
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=> {
      buttons.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      items.forEach(i=>{
        const cat = i.getAttribute('data-category');
        if(filter === '*' || cat === filter) i.style.display = 'inline-block';
        else i.style.display = 'none';
      });
    });
  });

  // lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImage');
  const lbCaption = document.getElementById('lbCaption');
  let gallery = Array.from(document.querySelectorAll('#gallery .card img'));
  let currentIndex = -1;

  function openLightbox(index){
    const img = gallery[index];
    lbImg.src = img.src;
    lbCaption.textContent = img.alt || '';
    lb.style.display = 'flex';
    lb.setAttribute('aria-hidden','false');
    currentIndex = index;
  }

  function closeLightbox(){
    lb.style.display = 'none';
    lb.setAttribute('aria-hidden','true');
  }

  document.querySelectorAll('.open-lightbox').forEach((btn)=>{
    btn.addEventListener('click', (e)=>{
      const card = e.target.closest('.card');
      const imgs = Array.from(document.querySelectorAll('#gallery .card img'));
      const index = imgs.indexOf(card.querySelector('img'));
      openLightbox(index);
    });
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e)=> {
    if(e.target === lb) closeLightbox();
  });
  document.getElementById('lbPrev').addEventListener('click', ()=> {
    if(currentIndex > 0) openLightbox(currentIndex-1);
  });
  document.getElementById('lbNext').addEventListener('click', ()=> {
    if(currentIndex < gallery.length-1) openLightbox(currentIndex+1);
  });

  // form submit status (for Formspree or similar)
  const form = document.getElementById('bookingForm');
  const status = document.getElementById('formStatus');
  form?.addEventListener('submit', (e)=>{
    // optional: intercept and send with fetch (for nicer UX)
    e.preventDefault();
    const data = new FormData(form);
    const action = form.action;
    status.textContent = 'A enviar...';
    fetch(action, {method:'POST', body: data, headers: {'Accept': 'application/json'}})
      .then(res => {
        if(res.ok){
          status.textContent = 'Reserva enviada — obrigado! Nós respondemos em breve.';
          form.reset();
        } else {
          status.textContent = 'Ocorreu um erro ao enviar. Tenta novamente ou envia um email.';
        }
      }).catch(err=>{
        status.textContent = 'Erro de rede. Tenta novamente mais tarde.';
      });
  });

  // footer year
  document.getElementById('ano').textContent = new Date().getFullYear();
});
