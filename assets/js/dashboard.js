/* ============================================================
   Digital Script CRM — Dashboard app behaviour (dashboard.html only)
============================================================ */

function goPanel(name){
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  const p = document.getElementById('panel-'+name);
  if(p) p.classList.add('active');
  document.querySelectorAll('.side-link[data-panel]').forEach(l=>l.classList.toggle('active', l.dataset.panel===name));
  closeSidebar();
}
function openSidebar(){ document.getElementById('sidebar').classList.add('open'); document.getElementById('overlay').classList.add('show'); }
function closeSidebar(){ document.getElementById('sidebar').classList.remove('open'); document.getElementById('overlay').classList.remove('show'); }

/* Toast */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2600);
}

/* Campaign compose/history tabs */
function campTab(btn, which){
  document.querySelectorAll('#panel-campaigns .tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('camp-compose').style.display = which==='compose' ? 'block':'none';
  document.getElementById('camp-history').style.display = which==='history' ? 'block':'none';
}

/* Mock data rendering: overview bars, analytics bars, contacts table, chat list */
function buildDashboardData(){
  const overviewData = [40,62,50,78,66,90,72];
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const bars1 = document.getElementById('overviewBars');
  if(bars1){
    overviewData.forEach((v,i)=>{
      const b = document.createElement('div'); b.className='b';
      b.style.height = v+'%'; b.style.animationDelay = (i*0.08)+'s';
      b.innerHTML = '<span>'+days[i]+'</span>';
      bars1.appendChild(b);
    });
  }

  const analyticsData = [55,70,48,82,64,90,76,60,85,72,58,95,80,66,74,88,62,79,91,68,73,86,59,77,94,81,63,75,89,70];
  const bars2 = document.getElementById('analyticsBars');
  if(bars2){
    analyticsData.forEach((v,i)=>{
      const b = document.createElement('div'); b.className='b';
      b.style.height = v+'%'; b.style.animationDelay = (i*0.02)+'s'; b.style.minWidth='4px';
      bars2.appendChild(b);
    });
  }

  const contacts = [
    ['Aditi Sharma','+91 98xxxxxx21','Hot lead','Aarav Realty','2m ago','green','Active'],
    ['Rohan Mehta','+91 90xxxxxx45','Customer','Zaika Foods','1h ago','green','Active'],
    ['Priya Verma','+91 88xxxxxx90','Cold','Nova Coaching','3d ago','gray','Inactive'],
    ['Karan Singh','+91 97xxxxxx12','Hot lead','Digital Script','5m ago','green','Active'],
    ['Neha Gupta','+91 96xxxxxx78','Customer','Aarav Realty','2h ago','green','Active'],
    ['Vikram Rao','+91 95xxxxxx33','Cold','Zaika Foods','1w ago','red','Opted out'],
  ];
  const tbody = document.getElementById('contactsTable');
  if(tbody){
    tbody.innerHTML = contacts.map(c=>`<tr><td><span class="avatar-sm">${c[0].split(' ').map(w=>w[0]).join('')}</span>${c[0]}</td><td>${c[1]}</td><td><span class="tag gray">${c[2]}</span></td><td>${c[3]}</td><td>${c[4]}</td><td><span class="tag ${c[5]}">${c[6]}</span></td></tr>`).join('');
  }

  const chats = [
    ['Riya Sharma','RS','Weekend Maths batch chahiye...','2m',true],
    ['Aarav Patel','AP','Order kab tak deliver hoga?','12m',false],
    ['Zaika Foods Lead','ZF','Thank you for the coupon!','40m',false],
    ['Manish Kumar','MK','Site visit book karna hai','1h',false],
    ['Sonal Desai','SD','Fee structure bhejo please','3h',false],
    ['Anil Joshi','AJ','Class timing change hui kya?','5h',false],
  ];
  const chatList = document.getElementById('chatList');
  if(chatList){
    chatList.innerHTML = chats.map((c,i)=>`<div class="chat-row ${i===0?'active':''}"><div class="avatar-sm">${c[1]}</div><div class="chat-row-info"><b>${c[0]}</b><p>${c[2]}</p></div><div class="chat-row-meta"><span>${c[3]}</span></div></div>`).join('');
  }
}

document.addEventListener('DOMContentLoaded', ()=>{
  buildDashboardData();
  /* Open a specific panel if the link included ?panel=campaigns etc. */
  const params = new URLSearchParams(window.location.search);
  const panel = params.get('panel');
  if(panel && document.getElementById('panel-'+panel)){
    goPanel(panel);
  }
});
