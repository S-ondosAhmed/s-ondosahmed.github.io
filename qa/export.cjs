const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict');
const base=process.env.TEST_URL;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH});
 try{
 const files=fs.readdirSync('out',{recursive:true});
 const ids=new Set();
 for(const file of fs.readdirSync("public",{recursive:true})){
   if(fs.statSync("public/"+file).isDirectory())continue;
   assert(/^(?:README\.md|Sondos-Ahmed-CV\.pdf|portfolio-(?:preview\.jpg|qr\.png)|(?:mosfet|sa)\.svg|credentials\/(?:mosfets|transistors|nilesat|cisco|nti|eui)\.(?:jpg|webp)|credentials\/cisco\.pdf|figures\/(?:[a-z-]+\.svg|home-schematic\.jpg|ber\.png))$/.test(file),"Unreviewed public asset "+file)
 }
 for(const f of files){
  assert(!/\.(zip|docx?|pptx?|pcapng?|ino|env|pem)$/i.test(f),f);
  if(!/\.(html|txt|css)$/.test(f))continue;
  const s=fs.readFileSync('out/'+f,'utf8').replaceAll('\\','');
  for(const [,asset] of s.matchAll(/(_next\/static\/[\w.\-\/]+\.(?:css|js|woff2?|png|svg|jpg))/g))assert(files.includes(asset),f+' missing '+asset);
  if(f.endsWith('.html')){const id=s.match(/"b":"([\w-]+)"/);if(id)ids.add(id[1])}
 }
 assert(ids.size===1,'Mixed builds');
 const routes=[...fs.readFileSync("out/sitemap.xml","utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
 const errors=[];assert(routes.length>=16);
 for(const route of [...routes,'/404.html']){
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 p.on("pageerror",e=>errors.push(e.message));
 p.on("response",r=>{if(r.status()>=400)errors.push(r.url())});
 await p.goto(base+route,{waitUntil:"networkidle"});
 console.log("Checking",route);
 const links=await p.locator("a[href]").evaluateAll(as=>as.map(a=>a.href));
 for(const href of links){
   const url=new URL(href);
   if(url.origin!==base)continue;
   const name=url.pathname.slice(1).replace(/\/$/,"");
   const file=!name?"index.html":files.includes(name+"/index.html")?name+"/index.html":name;
   assert(files.includes(file),route+" broken "+href);
   if(url.hash) assert(fs.readFileSync("out/"+file,"utf8").includes('id="'+url.hash.slice(1)+'"'),route+" missing anchor "+href);
 }
 assert(await p.evaluate(()=>getComputedStyle(document.body).backgroundColor==='rgb(250, 249, 246)'&&document.documentElement.scrollWidth<=innerWidth),route);
 assert(await p.locator('footer a[href="https://github.com/S-ondosAhmed"]').count(),route);
 await p.evaluate(()=>Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode()})));
 if(route==='/'){
 await p.setViewportSize({width:667,height:320});
 if(await p.locator('.toggle').isVisible()){await p.locator('.toggle').click();await p.locator('nav a').last().scrollIntoViewIfNeeded();assert((await p.locator('nav a').last().boundingBox()).y<300);await p.keyboard.press('Escape')}
 assert((await p.locator('.amp input[type=range]').last().evaluate(el=>getComputedStyle(el).backgroundSize)).includes("4px"));
 await p.getByText('Try clipping',{exact:true}).click();
 assert.match(await p.locator('.readings').innerText(),/5 V requested · 2 V delivered/);
 await p.getByRole('checkbox').uncheck();assert.match(await p.locator('.readings').innerText(),/5 V delivered/);
 }
 if(route==='/about/'||route==='/overview/'||route==='/projects/'){
   for(const [width,height] of [[640,360],[320,560],[1024,768]]){
    await p.setViewportSize({width,height});
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+' reflow');
   }
   if(route==='/projects/')assert(await p.locator('.project-atlas').count());
 }
 if(route.startsWith('/projects/')&&route!=='/projects/'){
   const area=p.locator(".scenario-report");
   assert.equal(await area.count(),1);
   if(await area.locator("button").count()){
    await area.locator("button").click();
    const n=await area.locator(".test-case").count();
    assert.equal(await area.locator('[role=status]').textContent(),n+" of "+n+" passed");
   }else{
    assert.equal(await area.locator("summary").count(),3);
    await area.locator("summary").first().click();
    assert.equal(await area.locator("details[open]").count(),1);
   }
 }
 if(route==='/projects/udp-reliability/'){await p.getByText("5% loss",{exact:true}).click();assert.match(await p.locator('.experiment').innerText(),/39 retransmissions/)}
 if(route==='/overview/'){for(const focus of ["analog","communications","embedded"]){
 await p.goto(base+route+"?focus="+focus,{waitUntil:'networkidle'});assert.equal((String((await p.pdf({format:"A4"})).toString("latin1")).match(/\/Type\s*\/Page\b/g)||[]).length,1)
 }}
 await p.close();
 }
 assert.deepEqual(errors,[]);
 console.log('All static routes, CSS, scripts, illustrations, GitHub, print and control checks passed');
 }finally{await b.close()}
})();