// Shared helpers for the free planning tools: the email step and small utilities. Load before the tool's own script.
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=(i,a,b)=>Math.min(b,Math.max(a,parseFloat($(i).value)||0));
const open={};
const TOOL={name:'',redraw:()=>{},picked:()=>''}; // each tool fills this in
const SHEET='https://script.google.com/macros/s/AKfycbwtvI0rGuOArY1MPeLBMvxaMQvgMhu_0w9GeaDgrcrnIORDU8fV0MY0lUpERjFW_K6suQ/exec'; // same signup sheet as the newsletter form in site.js
const gate=(k,h,p)=>{const y=new Date().getFullYear();return`<form class="gate" data-g="${k}"><h3>${h}</h3><p class="m">${p}</p><div class="r"><input id="em-${k}" type="email" required placeholder="you@email.com" autocomplete="email" aria-label="Email"><select id="who-${k}" aria-label="I am a"><option value="student">I'm a student</option><option value="parent">I'm a parent</option></select><select id="yr-${k}" aria-label="High school graduation year"><option value="">High school grad year</option><option>Before ${y-2}</option>${[-2,-1,0,1,2,3,4].map(n=>`<option>${y+n}</option>`).join('')}</select></div><label class="ck"><input type="checkbox" id="opt-${k}"><span>Also send me admissions tips (optional)</span></label><button class="b" type="submit">Show my full plan</button><p class="m">We save your email, these answers and the colleges you picked so we can follow up. Under 13? Ask a parent to fill this in.</p></form>`};
const call=t=>`<div class="gate"><h3>${t}</h3><p class="m">Talk it through with an advisor. The first 15 minutes are free.</p><div><a class="b" href="https://calendly.com/myappsuccess">Book a free call</a></div></div>`;
document.addEventListener('submit',e=>{const k=e.target.dataset.g;if(!k)return;e.preventDefault();
  const email=$('em-'+k).value.trim(),role=$('who-'+k).value,year=$('yr-'+k).value,tips=$('opt-'+k).checked?'yes':'no',picked=TOOL.picked();
  fetch(SHEET,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,source:[TOOL.name,role,year&&'grad '+year,'tips '+tips,picked].filter(Boolean).join(' | '),role,grad_year:year,wants_tips:tips,submitted_at:new Date().toISOString()})}).catch(()=>{});
  open[k]=1;TOOL.redraw()});
