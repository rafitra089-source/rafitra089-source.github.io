// active nav
  const navLinks = document.querySelectorAll('.sidebar-nav a');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const l = document.querySelector(`.sidebar-nav a[href="#${e.target.id}"]`);
        if (l) l.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('section[id]').forEach(s => obs.observe(s));

  // progress bars
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const pct = entry.target.getAttribute('data-progress') + '%';
        entry.target.querySelector('.bar-fill').style.width = pct;
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-card').forEach(c => barObs.observe(c));

  // form
  const form = document.getElementById('contactForm');
  function getVal(id) { return document.getElementById(id).value.trim(); }
  function setError(fId, eId, show) {
    document.getElementById(fId).classList.toggle('error', show);
    document.getElementById(eId).classList.toggle('show', show);
  }
  function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

  ['name','email','message'].forEach(id => {
    document.getElementById(id).addEventListener('input', function() {
      const eMap = {name:'nameError',email:'emailError',message:'messageError'};
      const ok = id==='email' ? (isValidEmail(this.value.trim())||!this.value.trim()) : !!this.value.trim();
      if (ok) setError(id, eMap[id], false);
    });
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name=getVal('name'), email=getVal('email'), msg=getVal('message');
    let valid=true;
    if (!name) { setError('name','nameError',true); valid=false; } else setError('name','nameError',false);
    if (!email||!isValidEmail(email)) {
      setError('email','emailError',true);
      document.getElementById('emailError').textContent = !email ? 'Email tidak boleh kosong' : 'Format email tidak valid (contoh: nama@email.com)';
      valid=false;
    } else setError('email','emailError',false);
    if (!msg) { setError('message','messageError',true); valid=false; } else setError('message','messageError',false);
    if (!valid) {
      const btn=form.querySelector('.btn-send');
      btn.style.background='linear-gradient(90deg,#dc2626,#f87171)';
      setTimeout(()=>{ btn.style.background=''; },700);
      return;
    }
    document.getElementById('popupName').textContent = name;
    document.getElementById('popupEmail').textContent = email;
    launchConfetti();
    document.getElementById('overlay').classList.add('active');
    form.reset();
  });

  function closePopup() {
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('confetti').innerHTML='';
  }
  document.getElementById('overlay').addEventListener('click', e=>{ if(e.target===document.getElementById('overlay')) closePopup(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePopup(); });

  function launchConfetti() {
    const c=document.getElementById('confetti'); c.innerHTML='';
    const colors=['#2563eb','#38bdf8','#93c5fd','#1d4ed8','#bfdbfe','#0ea5e9','#ffffff'];
    for(let i=0;i<40;i++){
      const d=document.createElement('div'); d.className='dot';
      const sz=4+Math.random()*9;
      d.style.cssText=`left:${Math.random()*100}%;top:${-5+Math.random()*10}%;background:${colors[Math.floor(Math.random()*colors.length)]};width:${sz}px;height:${sz}px;border-radius:${Math.random()>.5?'50%':'3px'};animation-duration:${1.2+Math.random()*1.4}s;animation-delay:${Math.random()*0.5}s;`;
      c.appendChild(d);
    }
  }