// Set current year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle (accessible)
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('primary-navigation');
if(navToggle && navLinks){
  navToggle.addEventListener('click', ()=>{
    const isOpen = navLinks.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navLinks.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close mobile menu on link click and update ARIA
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
    navLinks.classList.remove('show');
    navToggle.setAttribute('aria-expanded','false');
    navLinks.setAttribute('aria-hidden','true');
  }));
}

// Scroll reveal using IntersectionObserver
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      if(entry.target.classList.contains('skills-grid')) animateSkills();
    }
  });
},{threshold:0.12});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Animate skill progress bars
function animateSkills(){
  document.querySelectorAll('.progress span').forEach(span=>{
    const val = span.getAttribute('data-value')||0;
    span.style.width = val + '%';
  });
}

// Make project cards keyboard-activatable (Enter / Space)
document.querySelectorAll('.project').forEach(p=>{
  p.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' '){
      const link = p.querySelector('.project-actions a');
      if(link){ link.focus(); link.click(); }
    }
  });
});

// Form validation (set aria-invalid where appropriate)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailRE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // reset invalid states
    ['name','email','message'].forEach(id=>{
      const el = form[id];
      if(el) el.removeAttribute('aria-invalid');
    });

    if(!name || !email || !message){
      if(!name) form.name.setAttribute('aria-invalid','true');
      if(!email) form.email.setAttribute('aria-invalid','true');
      if(!message) form.message.setAttribute('aria-invalid','true');
      showMsg('Please complete all fields.', false);
      return;
    }
    if(!emailRE.test(email)){
      form.email.setAttribute('aria-invalid','true');
      showMsg('Please enter a valid email.', false);
      return;
    }

    // Simulate success
    showMsg('Message sent! Thank you — I will reply soon.', true);
    form.reset();
  });
}

function showMsg(text, success){
  if(formMsg){
    formMsg.textContent = text;
    formMsg.style.color = success ? '#a7f3d0' : '#ffb4b4';
    formMsg.animate([{opacity:0, transform:'translateY(6px)'},{opacity:1, transform:'none'}],{duration:360,easing:'ease-out'});
  }
}

// Smooth scroll accessible fallback for keyboard users
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.length>1){
      const target = document.querySelector(href);
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    }
  });
});
