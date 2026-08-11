/* ============================================================
   Digital Script CRM — Landing site behaviour (index.html only)
============================================================ */

/* Mobile nav toggle */
document.addEventListener('DOMContentLoaded', ()=>{
  const hamBtn = document.getElementById('hamBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if(hamBtn && mobileMenu){
    hamBtn.addEventListener('click', ()=>{
      const open = mobileMenu.style.display === 'flex';
      mobileMenu.style.display = open ? 'none' : 'flex';
      hamBtn.classList.toggle('active');
    });
    document.querySelectorAll('#mobileMenu a').forEach(a=>a.addEventListener('click', ()=>{mobileMenu.style.display='none';}));
  }

  /* Scroll reveal animation */
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* Hero phone chat animation */
  const phoneMsgs = [
    {t:'out', m:'Hi Aditi 👋 flat 30% off today only!'},
    {t:'in', m:'Sounds great, send me the code'},
    {t:'out', m:'Use code FLASH30 — valid till midnight'},
    {t:'in', m:'Done! Just ordered 🎉'},
    {t:'out', m:'Thank you for shopping with us 💚'},
  ];
  let pIdx = 0, sentCount = 0;
  const phoneBody = document.getElementById('phoneBody');
  const sentCounter = document.getElementById('sentCounter');
  function pushBubble(){
    if(!phoneBody) return;
    const msg = phoneMsgs[pIdx % phoneMsgs.length];
    const div = document.createElement('div');
    div.className = 'bubble ' + msg.t;
    div.innerHTML = msg.m + (msg.t==='out' ? '<span class="tick">✓✓</span>' : '');
    phoneBody.appendChild(div);
    if(phoneBody.children.length > 5){ phoneBody.removeChild(phoneBody.firstChild); }
    pIdx++;
    if(msg.t === 'out'){ sentCount += Math.floor(Math.random()*40)+18; if(sentCounter) sentCounter.textContent = sentCount.toLocaleString('en-IN'); }
  }
  if(phoneBody){ pushBubble(); setInterval(pushBubble, 2200); }
});
