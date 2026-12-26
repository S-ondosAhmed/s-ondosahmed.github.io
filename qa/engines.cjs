const {firefox,webkit}=require("playwright-core");
const assert=require("node:assert/strict");
(async()=>{
 for(const engine of [firefox,webkit]){
 const b=await engine.launch();
 try{
 const p=await b.newPage({baseURL:"http://localhost:3000",reducedMotion:"reduce",viewport:{width:390,height:844}});
 p.setDefaultTimeout(8000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const path of ["/","/projects/","/projects/analog-ic/","/about/","/overview/?focus=embedded"]){
 await p.goto(path,{waitUntil:"networkidle"});
 for(const width of [320,390,768,1280]){
 await p.setViewportSize({width,height:800});
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+width)
 }}
 await p.goto("/?certificate=mosfets#credentials",{waitUntil:"networkidle"});
 await p.locator("dialog[open]").waitFor();
 await p.keyboard.press("Escape");
 await p.locator(".explode").click();
 assert.equal(await p.locator(".chip").getAttribute("data-exploded"),"true");
 await p.goto("/projects/soda-controller/",{waitUntil:"networkidle"});
 await p.getByText("Test 2 + 2",{exact:true}).click();
 assert.match(await p.locator(".transaction p").innerText(),/Change 1/);
 assert.deepEqual(errors,[]);
 console.log(engine.name(),"passed")
 }finally{await b.close()}
 }
})();