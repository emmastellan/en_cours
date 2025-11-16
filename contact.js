(function(){
  const form = document.getElementById('contactForm');
  const clearBtn = document.getElementById('clearBtn');
  const toast = document.getElementById('toast');
  const coords = document.getElementById('coords');
  const mapPin = document.getElementById('mapPin');
  const mapMock = document.getElementById('mapMock');

  // ----- Animation carte -----
  mapMock.addEventListener('mouseenter', () => {
    mapPin.style.transform = 'translateY(-10px) scale(1.08)';
    coords.textContent = '48.8566° N, 2.3522° E • Atelier';
  });

  mapMock.addEventListener('mouseleave', () => {
    mapPin.style.transform = '';
    coords.textContent = '48.8566° N, 2.3522° E';
  });

  // ----- Effacer -----
  clearBtn.addEventListener('click', () => {
    form.reset();
    showToast('Formulaire effacé');
  });

  // ----- Toast -----
  function showToast(message){
    toast.textContent = message;
    toast.style.display = 'block';
    toast.style.opacity = '1';
    setTimeout(()=> {
      toast.style.opacity = '0';
      setTimeout(()=> toast.style.display = 'none',400);
    }, 2200);
  }

  // ----- Validation & faux envoi -----
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
      showToast('Merci de compléter tous les champs');
      form.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:380});
      return;
    }

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email.value.trim())){
      showToast('Adresse e-mail invalide');
      email.focus();
      return;
    }

    const elements = form.querySelectorAll('input, textarea, select, button');
    elements.forEach(el => el.disabled = true);

    const submitBtn = form.querySelector('.btn-primary');
    const prevText = submitBtn.textContent;
    submitBtn.textContent = 'Envoi...';

    setTimeout(()=> {
      showToast('Message envoyé — merci !');
      submitBtn.textContent = prevText;
      form.reset();
      elements.forEach(el => el.disabled = false);
    }, 1200);
  });

  // ----- Copier email -----
  const copyMail = document.getElementById('copyMail');
  copyMail.addEventListener('click', () => {(function(){
  const form = document.getElementById('contactForm');
  const clearBtn = document.getElementById('clearBtn');
  const toast = document.getElementById('toast');
  const coords = document.getElementById('coords');
  const mapPin = document.getElementById('mapPin');
  const mapMock = document.getElementById('mapMock');

  mapMock.addEventListener('mouseenter', () => {
    mapPin.style.transform = 'translateY(-10px) scale(1.08)';
    coords.textContent = '48.8566° N, 2.3522° E • Atelier';
  });

  mapMock.addEventListener('mouseleave', () => {
    mapPin.style.transform = '';
    coords.textContent = '48.8566° N, 2.3522° E';
  });

  clearBtn.addEventListener('click', () => {
    form.reset();
    showToast('Formulaire effacé');
  });

  function showToast(message){
    toast.textContent = message;
    toast.style.display = 'block';
    toast.style.opacity = '1';
    setTimeout(()=> {
      toast.style.opacity = '0';
      setTimeout(()=> toast.style.display = 'none',400);
    }, 2200);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    if(!name.value.trim() || !email.value.trim() || !message.value.trim()){
      showToast('Merci de compléter tous les champs');
      form.animate(
        [
          {transform:'translateX(0)'},
          {transform:'translateX(-6px)'},
          {transform:'translateX(6px)'},
          {transform:'translateX(0)'}
        ],
        {duration:380}
      );
      return;
    }

    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email.value.trim())){
      showToast('Adresse e-mail invalide');
      email.focus();
      return;
    }

    Array.from(form.querySelectorAll('input, textarea, select, button'))
      .forEach(el => el.disabled = true);

    const submitBtn = form.querySelector('.btn-primary');
    const prevText = submitBtn.textContent;
    submitBtn.textContent = 'Envoi...';

    setTimeout(()=> {
      showToast('Message envoyé — merci !');
      submitBtn.textContent = prevText;
      form.reset();
      Array.from(form.querySelectorAll('input, textarea, select, button'))
        .forEach(el => el.disabled=false);
    }, 1200);
  });

  document.querySelectorAll('.quick-item').forEach(item=>{
    item.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        item.click();
      }
    });
  });

})();

    navigator.clipboard?.writeText('contact@gridwear.fr');
    showToast('Adresse copiée !');
  });

  // Accessibilité Enter/Espace
  document.querySelectorAll('.quick-item').forEach(item=>{
    item.addEventListener('keydown', (ev)=>{
      if(ev.key === 'Enter' || ev.key === ' '){
        ev.preventDefault();
        item.click();
      }
    });
  });

})();
