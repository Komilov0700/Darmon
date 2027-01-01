// Brauzer testi: bolalar alohida, foiz, tabletka bo'laklari, til. Playwright kerak (bulutda o'rnatilgan).
const assert=require('node:assert'),fs=require('node:fs'),path=require('node:path'),{chromium,devices}=require('playwright');
const PUB=path.join(__dirname,'../public/');
(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();p.setDefaultTimeout(8000);const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2027-01-02T12:45:00')});
await c.route('http://darmon.test/**',r=>{const f=new URL(r.request().url()).pathname,q=PUB+(f==='/'?'index.html':f.slice(1));return fs.existsSync(q)?r.fulfill({path:q}):r.fulfill({status:404,body:''})});
await p.goto('http://darmon.test/');
const T=async s=>(await p.textContent(s)).replace(/\s+/g,' ').trim(),meds=()=>p.evaluate(()=>JSON.parse(localStorage['sch-meds']));
const kid=async n=>{await p.click('[data-j=kidadd]');await p.fill('#kName',n);await p.click('[data-j=kidsave]')};
const add=async(n,q,sl)=>{await p.click('[data-j=add]:visible');await p.fill('#wName',n);await p.click('[data-j=wnext]');await p.click(`[data-k=q][data-v="${q}"]`);await p.click('[data-j=wnext]');for(const s of sl)await p.click(`[data-k=s][data-v="${s}"]`);await p.click('[data-j=wnext]');await p.click('[data-k=f] >> nth=2');await p.click('[data-j=wnext]');await p.click('[data-k=d][data-v="7"]');await p.click('[data-j=wnext]')};
assert(await p.isVisible('#nowBox'),'jadval birinchi ochiladi');
await kid('Amina');await add('Paratsetamol 200 mg',2,[1,2]);await add('Sink 10 mg',0,[1]);
await kid('Osiyo');assert.match(await T('#nowBox .oth'),/Amina/);await add('Paratsetamol 200 mg',3,[1]);
assert.equal(await p.$$eval('#doses .it',a=>a.length),1,'Osiyoda faqat oz dorisi');
await p.click('.kids button >> nth=0');assert.equal(await p.$$eval('#doses .it',a=>a.length),3);assert.match(await T('.pg'),/0%/);
await p.click('[data-j=give]');assert.match(await T('.pg'),/50%/);await p.click('[data-j=undo]');assert.match(await T('.pg'),/ 0 tasi/);
assert.deepEqual((await meds()).map(m=>m.doza),['Tabletkaning yarmi','Tabletkaning 4 dan 1 qismi','1 tabletka']);
// eski "0,5 tabletka" yozuvi so'zga o'giriladi
await p.evaluate(()=>{const m=JSON.parse(localStorage['sch-meds']);m[0].doza='0,5 tabletka';localStorage['sch-meds']=JSON.stringify(m)});await p.reload();assert.match(await T('#doses'),/Tabletkaning yarmi/);
await p.selectOption('#lng','ru');await p.waitForTimeout(100);
assert.deepEqual(await p.evaluate(()=>{const o=[],w=document.createTreeWalker(document.querySelector('#v-jadval'),4);let n;while(n=w.nextNode())if(!n.parentElement.closest('[data-ai]')&&/[A-Za-z]{2,}/.test(n.data))o.push(n.data.trim());return o}),[],'tarjima qilinmagan yozuv');
await p.click('.kids button >> nth=1');await p.click('.kids button >> nth=1');await p.click('[data-j=kiddel]');await p.click('[data-j=kiddel]');assert.equal((await meds()).length,2,'bola bilan dorilari ochadi');
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);assert.deepEqual(errs,[]);console.log('ui: hammasi togri');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
