const f=$('f'),sets=f.querySelectorAll('fieldset');
let step=0,sent=false;const opened=Date.now();
function show(){sets.forEach((s,i)=>s.hidden=i!==step);$('bar').value=step+1;$('count').textContent=`Step ${step+1} of 3 · ${['Let’s start!','Great, nearly there!','Last one!'][step]}`;$('back').hidden=false;$('back').textContent=step?'Back':'Back to home';$('next').textContent=step<2?'Continue':'Send Me a WhatsApp Message';$('msg').textContent=''}
$('back').onclick=()=>{
 if(step>0){step--;show()}else if($('get-started'))location.hash='home';else location.href='index.html'};
// Tapping a team size moves on by itself
let wait;sets[0].querySelectorAll('label').forEach(l=>l.addEventListener('click',e=>{if(e.detail){clearTimeout(wait);wait=setTimeout(()=>{if(step===0)f.requestSubmit()},400)}}));
// Quick choices for business type
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{f.elements.business.value=c.textContent});
function party(){for(let i=0;i<70;i++){const s=document.createElement('span');s.className='confetti';s.style.cssText=`left:${Math.random()*98}vw;background:${['#FCC200','#171717','#A89B8C'][i%3]};animation-delay:${Math.random()*.5}s`;document.body.append(s);setTimeout(()=>s.remove(),3000)}}
show();
f.onsubmit=async e=>{e.preventDefault();
 for(const i of sets[step].querySelectorAll('input')){i.value=i.type==='radio'?i.value:i.value.trim();if(!i.checkValidity()){i.reportValidity();return}}
 if(step<2){step++;show();return}
 const d=Object.fromEntries(new FormData(f));if(d.website||Date.now()-opened<3000){$('msg').textContent='Please wait a moment and try again.';return}
 const text=`Hello BUZDOOR Team!\n\nI am interested in BUZDOOR CRM and would like to book a demo.\n\nMy details:\n\nName: ${d.fullname}\nSales Team Size: ${d.size}\nMobile Number: ${d.mobile}\nEmail: ${d.email}\nBusiness Name: ${d.company}\nBusiness Type: ${d.business}\n\nPlease share more information about BUZDOOR CRM.`;
 if(!contacted){contacted=true;track('Contact')}
 const link=waLink(text),btn=`<br><a class="btn" href="${link}" target="_blank" rel="noopener">Open WhatsApp</a>`;
 // No Google Sheet connected yet: open WhatsApp straight away
 const db=CONFIG.supabaseUrl&&CONFIG.supabaseKey;
 if(!CONFIG.sheetUrl&&!db){party();window.open(link,'_blank','noopener');$('msg').innerHTML='If WhatsApp did not open, tap below.'+btn;return}
 const q=new URLSearchParams(location.search);d.source=q.get('utm_source')||'Website';d.campaign=q.get('utm_campaign')||'';
 $('next').disabled=true;$('msg').textContent='Saving your details…';
 try{
  if(!sent){const signal=AbortSignal.timeout(15000);
   const r=db?await fetch(CONFIG.supabaseUrl.replace(/\/$/,'')+'/rest/v1/leads',{method:'POST',signal,headers:{apikey:CONFIG.supabaseKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({team_size:d.size,mobile:d.mobile,email:d.email,business_type:d.business,business_name:d.company,contact_name:d.fullname,lead_source:d.source,campaign:d.campaign})})
    :await fetch(CONFIG.sheetUrl,{method:'POST',signal,body:JSON.stringify(d)});
   if(db?!r.ok:!(await r.json()).ok)throw 0;sent=true;track('Lead')}
  party();$('msg').innerHTML='Details saved.'+btn;setTimeout(()=>location.href=link,600);
 }catch{$('msg').innerHTML='We could not save your details. Try again, or message us directly.'+btn}
 $('next').disabled=false};

try{f.elements.company.value=sessionStorage.getItem('biz')||''}catch{}
try{f.elements.fullname.value=sessionStorage.getItem('who')||''}catch{}
