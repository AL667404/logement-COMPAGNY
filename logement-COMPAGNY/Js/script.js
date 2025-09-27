// main.js - interactions + dynamic background
document.addEventListener('DOMContentLoaded', () => {
    // update footer year
    const y = new Date().getFullYear();
    document.getElementById('year')?.textContent = y;
    document.getElementById('year-2')?.textContent = y;
    document.getElementById('year-3')?.textContent = y;
  
    // mobile menu toggle (simple)
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');
    if(menuToggle){
      menuToggle.addEventListener('click', ()=> {
        if(nav.style.display === 'flex') {
          nav.style.display = '';
        } else {
          nav.style.display = 'flex';
          nav.style.flexDirection = 'column';
          nav.style.gap = '0.6rem';
        }
      });
    }
  
    // Dynamic gradient shift based on mouse move (desktop)
    const bg = document.getElementById('bg-gradient');
    const shapes = document.getElementById('bg-shapes');
    if(bg && shapes){
      window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y2 = e.clientY / window.innerHeight;
        bg.style.background = `radial-gradient(circle at ${Math.round(x*100)}% ${Math.round(y2*100)}%, rgba(255,122,89,0.08), transparent 8%),
                               radial-gradient(circle at ${Math.round((1-x)*100)}% ${Math.round((1-y2)*100)}%, rgba(80,160,255,0.06), transparent 12%)`;
      });
    }
  
    // Contact form -> build mailto: and open default mail client
    const form = document.getElementById('contactForm');
    if(form){
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const name = data.get('name') || '';
        const email = data.get('email') || '';
        const subject = data.get('subject') || '';
        const message = data.get('message') || '';
  
        // Replace the email below with YOUR email address
        const targetEmail = 'TON_EMAIL@exemple.com';
  
        const mailto = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          Nom: ${name}\nEmail: ${email}\n\n${message}
        )}`;
        window.location.href = mailto;
      });
    }
  
    // Small improvement: lazy load images for performance
    const imgs = document.querySelectorAll('img');
    imgs.forEach(img => {
      if(!('loading' in HTMLImageElement.prototype)){
        // fallback would be to implement IntersectionObserver - simple approach omitted for brevity
      }
    });
  });