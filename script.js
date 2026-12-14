const events = [
 {id:"CG-2408",name:"Unusual authentication pattern",severity:"Critical",asset:"WS-014",time:"2 min ago",status:"Open"},
 {id:"CG-2407",name:"Multiple failed login attempts",severity:"High",asset:"AUTH-01",time:"8 min ago",status:"Open"},
 {id:"CG-2406",name:"Unexpected service connection",severity:"High",asset:"APP-02",time:"14 min ago",status:"Under review"},
 {id:"CG-2405",name:"Privilege change detected",severity:"Medium",asset:"AUTH-01",time:"21 min ago",status:"Under review"},
 {id:"CG-2404",name:"Unusual outbound data pattern",severity:"High",asset:"FILE-01",time:"32 min ago",status:"Open"},
 {id:"CG-2403",name:"New device on monitored segment",severity:"Medium",asset:"NET-EDGE",time:"46 min ago",status:"Contained"}
];
let toastTimer;
function renderEvents(){
 const query=document.getElementById('eventSearch').value.toLowerCase();
 const severity=document.getElementById('severityFilter').value;
 const filtered=events.filter(e=>(severity==='all'||e.severity===severity)&&`${e.name} ${e.id} ${e.asset}`.toLowerCase().includes(query));
 document.getElementById('eventRows').innerHTML=filtered.map(e=>`<tr><td><span class="event-name">${e.name}</span><span class="event-id">${e.id}</span></td><td><span class="badge ${e.severity}">${e.severity}</span></td><td><span class="asset-code">${e.asset}</span></td><td>${e.time}</td><td class="${e.status==='Open'?'status-open':e.status==='Contained'?'status-contained':'status-review'}">${e.status}</td><td><button class="row-menu" data-event="${e.id}" aria-label="View event">···</button></td></tr>`).join('');
 document.getElementById('eventCountLabel').textContent=`Showing ${filtered.length} of ${events.length} events`;
}
function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function openModal(title,message){document.getElementById('modalTitle').textContent=title;document.getElementById('modalText').textContent=message;document.getElementById('modalBackdrop').classList.add('open')}
function closeModal(){document.getElementById('modalBackdrop').classList.remove('open')}
document.getElementById('eventSearch').addEventListener('input',renderEvents);
document.getElementById('severityFilter').addEventListener('change',renderEvents);
document.getElementById('refreshBtn').addEventListener('click',()=>{document.getElementById('lastUpdated').textContent='JUST NOW';renderEvents();toast('Demo dashboard refreshed.')});
document.getElementById('simulateBtn').addEventListener('click',()=>{
 const newEvent={id:`CG-${2409+events.length-6}`,name:"Simulated lateral movement alert",severity:"High",asset:"WS-014",time:"Just now",status:"Open"};
 events.unshift(newEvent);
 document.getElementById('activeThreats').textContent=String(events.length).padStart(2,'0');
 document.getElementById('riskScore').textContent='81';
 document.getElementById('riskMeter').style.width='81%';
 document.getElementById('riskTag').textContent='HIGH RISK';
 document.getElementById('blastRadius').textContent='09';
 document.getElementById('lastUpdated').textContent='JUST NOW';
 renderEvents();
 openModal('Threat simulation complete','A sample lateral-movement alert was added to the event log. The demo risk score and potential blast radius have been increased to illustrate how a cascade could be visualized.');
});
document.querySelectorAll('[data-action]').forEach(btn=>btn.addEventListener('click',()=>{
 const actions={isolate:['Endpoint isolation simulated','WS-014 is marked as contained in this demo scenario. No real device or network connection was changed.'],revoke:['Session revocation simulated','A sample response record was created. No real identity provider or session was modified.'],review:['Access review initiated','The database access policy has been flagged for a simulated analyst review.']};
 openModal(actions[btn.dataset.action][0],actions[btn.dataset.action][1]);
}));
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalOk').addEventListener('click',closeModal);
document.getElementById('modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});
document.getElementById('dismissBanner').addEventListener('click',()=>document.querySelector('.demo-banner').remove());
document.getElementById('focusMap').addEventListener('click',()=>document.getElementById('attack-map').scrollIntoView({behavior:'smooth'}));
document.getElementById('showAllBtn').addEventListener('click',()=>{document.getElementById('eventSearch').value='';document.getElementById('severityFilter').value='all';renderEvents();toast('Showing all sample security events.')});
document.getElementById('eventRows').addEventListener('click',e=>{const btn=e.target.closest('[data-event]');if(!btn)return;const item=events.find(x=>x.id===btn.dataset.event);if(item)openModal(item.name,`${item.id} · ${item.severity} severity · Asset ${item.asset} · Status: ${item.status}. This is sample event data for the prototype.`)});
document.getElementById('mobileMenu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.querySelectorAll('.nav-item').forEach(link=>link.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));link.classList.add('active');document.getElementById('sidebar').classList.remove('open')}));
renderEvents();
