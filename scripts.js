/* scripts.js - shared behavior for all pages */

/* Simple DOM helpers */
const q = sel => document.querySelector(sel);
const qa = sel => document.querySelectorAll(sel);

/* -- Animated Headline -- */
function rotateText(el, words, interval=2000){
  if(!el) return;
  let i=0;
  setInterval(()=>{
    el.textContent = words[i % words.length];
    i++;
  }, interval);
}

/* -- Simple Carousel -- */
function setupCarousel(containerSel, interval=3000){
  const container = q(containerSel);
  if(!container) return;
  const imgs = container.querySelectorAll('img');
  let idx=0;
  function show(n){
    imgs.forEach((im,i)=> im.style.display = i===n ? 'block' : 'none');
    const dots = container.querySelectorAll('.dot');
    dots.forEach((d,i)=> d.classList.toggle('active', i===n));
  }
  // build dots
  const dotsWrap = document.createElement('div'); dotsWrap.className='dots';
  imgs.forEach((_,i)=>{
    const d = document.createElement('div'); d.className='dot'; if(i===0) d.classList.add('active');
    d.addEventListener('click', ()=> { idx=i; show(idx); });
    dotsWrap.appendChild(d);
  });
  container.appendChild(dotsWrap);
  show(idx);
  setInterval(()=>{ idx = (idx+1)%imgs.length; show(idx); }, interval);
}

/* -- Popup notification -- */
function showPopup(text, timeout=3500){
  let p = q('.popup');
  if(!p) {
    p = document.createElement('div'); p.className='popup'; document.body.appendChild(p);
  }
  p.textContent = text;
  p.style.display = 'block';
  setTimeout(()=> p.style.display = 'none', timeout);
}

/* -- Dark mode toggle (persist) -- */
function initDarkMode(buttonSel){
  const btn = q(buttonSel);
  if(!btn) return;
  const saved = localStorage.getItem('bb-dark') === '1';
  if(saved) document.documentElement.classList.add('dark');
  btn.textContent = saved ? 'Light Mode' : 'Dark Mode';
  btn.addEventListener('click', ()=>{
    const on = document.documentElement.classList.toggle('dark');
    localStorage.setItem('bb-dark', on ? '1' : '0');
    btn.textContent = on ? 'Light Mode' : 'Dark Mode';
  });
}

/* -- Contact form validation (client side) -- */
function initContactForm(formSel){
  const form = q(formSel);
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.querySelector('[name=name]').value.trim();
    const email = form.querySelector('[name=email]').value.trim();
    const msg = form.querySelector('[name=message]').value.trim();
    if(!name || !email || !msg){
      showPopup('Please fill in all fields');
      return;
    }
    // simple email check
    if(!/^\S+@\S+\.\S+$/.test(email)){
      showPopup('Please enter a valid email');
      return;
    }
    showPopup('Thanks! Message received (demo).');
    form.reset();
  });
}

/* -- Order page mockup -- */
function initOrderPage(formSel, summarySel){
  const form = q(formSel);
  const summary = q(summarySel);
  if(!form || !summary) return;
  function updateSummary(){
    const items = [...form.querySelectorAll('.menu-checkbox')].filter(i=>i.checked);
    const size = form.querySelector('[name=size]').value;
    const qty = parseInt(form.querySelector('[name=qty]').value || '1',10);
    let subtotal = 0;
    const lines = items.map(i=>{
      const price = parseFloat(i.dataset.price);
      subtotal += price;
      return `${i.dataset.name} - $${price.toFixed(2)}`;
    });
    subtotal = subtotal * qty;
    const sizeAdj = size === 'Large' ? 1.25 : size === 'Medium' ? 1.1 : 1.0;
    const total = subtotal * sizeAdj;
    summary.innerHTML = `<p><strong>Items:</strong><br>${lines.join('<br>') || 'None'}</p>
      <p><strong>Qty:</strong> ${qty}</p>
      <p><strong>Size:</strong> ${size}</p>
      <p><strong>Total (est):</strong> $${total.toFixed(2)}</p>`;
  }
  form.addEventListener('change', updateSummary);
  form.addEventListener('input', updateSummary);
  updateSummary();
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    showPopup('Order placed (demo). Thank you!');
  });
}

/* -- init on DOM ready -- */
document.addEventListener('DOMContentLoaded', ()=>{
  // page specific setups (if elements exist)
  rotateText(q('.animated-sub'), ['Freshly roasted beans','Cozy local hangout','Free Wi-Fi • Student discounts'], 2300);
  setupCarousel('.carousel', 2800);
  initDarkMode('#darkToggle');
  initContactForm('#contactForm');
  initOrderPage('#orderForm', '#orderSummary');
});