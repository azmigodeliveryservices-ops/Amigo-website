const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const read=k=>JSON.parse(localStorage.getItem('azmigo_'+k)||'[]');const write=(k,v)=>localStorage.setItem('azmigo_'+k,JSON.stringify(v));const add=(k,v)=>{const a=read(k);a.unshift({...v,id:'AZ-'+Date.now().toString().slice(-8),created:new Date().toLocaleString()});write(k,a)};
$('#year').textContent=new Date().getFullYear();$('#hamb').onclick=()=>$('#nav').classList.toggle('open');$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
function show(id){$('#'+id).classList.remove('hidden')}function hideAll(){$$('.modal').forEach(m=>m.classList.add('hidden'))}$$('[data-close]').forEach(b=>b.onclick=hideAll);$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)hideAll()}));$('#accountBtn').onclick=()=>show('accountModal');$('#adminBtn').onclick=()=>{renderAdmin('bookings');show('adminModal')};
$('#bookingForm').onsubmit = async e => {
  e.preventDefault();

  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const msg = $('#bookingMsg');

  msg.textContent = 'Sending your booking...';

  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Booking failed');
    }

    msg.textContent =
      'Booking successful! Reference: ' + result.bookingId;

    form.reset();

  } catch (error) {
    msg.textContent =
      'Unable to submit booking. Please try again.';
  }
};
$('#riderForm').onsubmit=e=>{e.preventDefault();add('riders',Object.fromEntries(new FormData(e.target)));$('#riderMsg').textContent='Application saved in this browser demo. No live application was sent.';e.target.reset()};
$('#merchantForm').onsubmit=e=>{e.preventDefault();add('merchants',Object.fromEntries(new FormData(e.target)));$('#merchantMsg').textContent='Business interest saved in this browser demo. No live registration was sent.';e.target.reset()};
$('#customerForm').onsubmit = async e => {
  e.preventDefault();

  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  const msg = $('#customerMsg');

  msg.textContent = 'Creating your account...';

  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Registration failed');
    }

    msg.textContent = 'Account created successfully!';
    form.reset();

  } catch (error) {
    msg.textContent = error.message || 'Unable to create account.';
  }
};
let activeTab='bookings';$$('[data-tab]').forEach(b=>b.onclick=()=>{activeTab=b.dataset.tab;$$('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));renderAdmin(activeTab)});
function renderAdmin(tab){const bookings=read('bookings'),riders=read('riders'),merchants=read('merchants'),customers=read('customers');$('#stats').innerHTML=`<div class="stat"><b>${bookings.length}</b><span>BOOKING REQUESTS</span></div><div class="stat"><b>${riders.length}</b><span>RIDER APPLICATIONS</span></div><div class="stat"><b>${merchants.length}</b><span>MERCHANT INTERESTS</span></div><div class="stat"><b>${customers.length}</b><span>DEMO CUSTOMERS</span></div>`;const data=tab==='bookings'?bookings:tab==='riders'?riders:merchants;let heads=tab==='bookings'?['Reference','Customer','Service','Route','Payment','Status']:tab==='riders'?['Applicant','Phone','Vehicle','Area','Submitted']:['Business','Contact','Phone','Type','Address'];let rows=data.map((x,i)=>{let cells=tab==='bookings'?[x.id,x.name+'<br>'+x.phone,x.service,x.pickup+' → '+x.destination,x.payment,`<select class="status-select" data-index="${i}"><option ${x.status==='Pending'?'selected':''}>Pending</option><option ${x.status==='Accepted'?'selected':''}>Accepted</option><option ${x.status==='In Progress'?'selected':''}>In Progress</option><option ${x.status==='Completed'?'selected':''}>Completed</option><option ${x.status==='Cancelled'?'selected':''}>Cancelled</option></select>`]:tab==='riders'?[x.name,x.phone,x.vehicle,x.area,x.created]:[x.business,x.name,x.phone,x.type,x.address];return '<tr>'+cells.map(c=>`<td>${c??''}</td>`).join('')+'</tr>'}).join('');$('#adminContent').innerHTML=data.length?`<div class="table-wrap"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty">No records yet. New demo submissions will appear here.</div>';$$('.status-select').forEach(s=>s.onchange=()=>{let a=read('bookings');a[Number(s.dataset.index)].status=s.value;write('bookings',a);renderAdmin('bookings')})}
$('#exportBtn').onclick=()=>{const data={bookings:read('bookings'),customers:read('customers'),riderApplications:read('riders'),merchantApplications:read('merchants')};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='azmigo-demo-records.json';a.click();URL.revokeObjectURL(a.href)};
