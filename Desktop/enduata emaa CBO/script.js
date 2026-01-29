// Small client-side behavior: enhanced contact form and year
document.addEventListener('DOMContentLoaded', function(){
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name || !email || !message){
        alert('Please complete all fields.');
        return;
      }
      // Placeholder behaviour: in a real site this would POST to a server or service.
      alert('Thanks, ' + name + '! Your message was received. We will contact you soon.');
      form.reset();
    });
  }

  // Gallery / lightbox behaviour
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox && lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox && lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox && lightbox.querySelector('.lightbox-close');

  function openLightbox(src, alt){
    if(!lightbox) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightboxCaption.textContent = alt || '';
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox(){
    if(!lightbox) return;
    lightbox.setAttribute('aria-hidden','true');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach(function(btn){
    btn.addEventListener('click', function(){
      const src = btn.getAttribute('data-src');
      const img = btn.querySelector('img');
      const alt = img ? img.alt : '';
      openLightbox(src, alt);
    });
  });

  if(closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if(lightbox) lightbox.addEventListener('click', function(e){ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeLightbox(); });
});
