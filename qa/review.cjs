const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const fs=require("node:fs");
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/chromium"});
  try {
    const home=process.env.TEST_URL||"http://localhost:3000";
    const page=await browser.newPage({baseURL:home,reducedMotion:"reduce",viewport:{width:390,height:844}});
    const folder="qa/screens/review";
    fs.mkdirSync(folder,{recursive:true});
    const capture=async name=>page.screenshot({path:folder+"/"+name+".jpg",quality:86});
    const visit=async route=>{await page.goto(route,{waitUntil:"networkidle"});await page.evaluate(()=>document.fonts.ready)};
    await visit("/");
    await capture("mobile");
    assert.equal(await page.locator(".launch-rail").isVisible(),false);
    for(const width of [390,1360]){
      await page.setViewportSize({width,height:844});
      await page.emulateMedia({reducedMotion:"no-preference"});
      const positions=await page.evaluate(()=>{
        const wave=document.querySelector(".wave-run svg");
        const motion=wave.getAnimations().find(a=>a.animationName==="propagate");
        motion.pause();
        return [820,1520].map(ms=>{
          motion.currentTime=ms;
          return wave.getBoundingClientRect().left;
        });
      });
      assert(positions[1]>positions[0]+50,"Opening wave travels across the header");
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await capture("opening-"+width);
      await page.emulateMedia({reducedMotion:"reduce"});
    }
    console.log("Desktop and mobile startup wave passed");
    await page.setViewportSize({width:390,height:844});
    console.log("Review: mobile work starts at",await page.locator("#work").evaluate(e=>e.offsetTop));
    for(const link of await page.locator(".highlights a").all()){
      const url=await link.getAttribute("href");
      const result=await page.request.get(url);
      assert.equal(result.status(),200);
    }
    await page.locator("#work").evaluate(el=>el.scrollIntoView());
    await capture("projects");
    await page.locator("#credentials").evaluate(el=>el.scrollIntoView());
    await page.locator(".certificate img").evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading="eager";return img.decode()})));
    await capture("credentials");
    await page.locator(".certificate").nth(1).click();
    await page.locator("dialog img").evaluate(el=>el.decode());
    await capture("viewer");
    await page.keyboard.press("Escape");
    assert(await page.locator(".certificate").nth(1).evaluate(el=>el===document.activeElement));
    await visit("/projects/analog-ic");
    await capture("analog");
    for(const [route,selector,name] of [["/","#amplifier","amplifier"],["/projects/udp-reliability",".experiment","udp"],["/projects/soda-controller",".transaction","fsm"],["/projects","h1","index"],["/about","h1","about"],["/","#originals","evidence"]]){
      await visit(route);
      await page.locator(selector).first().evaluate(el=>el.scrollIntoView());
      await capture(name);
    }
    await visit("/about");
    await capture("bio");
    await page.getByText("Turn gate off",{exact:true}).click();
    assert.equal(await page.locator("[data-channel]").getAttribute("data-channel"),"false");
    await visit("/overview");
    await capture("brief");
    await page.locator(".track-picker").getByText("Analog",{exact:true}).click();
    await page.waitForSelector(".profile-list[data-track=Analog]");
    assert.equal(await page.locator(".profile-list section").count(),2);
    await page.goBack();
    await page.waitForSelector(".profile-list[data-track=Overview]");
    await visit("/projects/analog-ic");
    await page.getByText("Enlarge diagram",{exact:true}).click();
    await page.locator("dialog[open]").waitFor();
    await page.keyboard.press("Escape");
    await visit("/projects/udp-reliability");
    await page.getByText("Send a packet",{exact:true}).click();
    await page.getByText("Retry packet",{exact:true}).click();
    await page.getByText("Return acknowledgment",{exact:true}).click();
    await page.locator('[data-packet="3"]').waitFor();
    await visit("/projects/soda-controller");
    await page.getByText("Run verification",{exact:true}).click();
    assert.match(await page.locator(".verification").innerText(),/6 of 6/);
    await page.setViewportSize({width:1360,height:930});
    await visit("/projects"); await capture("projects-wide");
    for(const width of [320,375,390,576,768,1024,1241,1440,1920]){
      await page.setViewportSize({width,height:844});
      await page.evaluate(()=>document.fonts.ready);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Overflow at "+width);
      assert(await page.locator(".filters button").evaluateAll(nodes=>nodes.every(b=>b.clientHeight>=44 && b.scrollWidth<=b.clientWidth)),"Filter layout at "+width);
      if([320,390,768,1241].includes(width))await capture("atlas-"+width);
    }
    await page.setViewportSize({width:1360,height:930});
    await visit("/"); await page.locator("#contact").evaluate(el=>el.scrollIntoView()); await capture("footer");
    await visit("/about"); await capture("about-wide");
    await visit("/overview"); await capture("brief-wide");
    await page.setViewportSize({width:1280,height:800});
    await visit("/projects");
    assert.equal(await page.locator(".project .figure-flow").count(),12);
    assert(await page.locator(".project .figure-flow").evaluateAll(nodes=>nodes.every(n=>n.childElementCount>0)));
    const firstTrace=page.locator(".figure-flow path").first();
    await firstTrace.scrollIntoViewIfNeeded();
    await page.waitForSelector(".signal-art.in-view");
    assert.equal(await firstTrace.evaluate(el=>getComputedStyle(el).animationName),"none");
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.locator(".project").first().focus();
    await page.waitForFunction(()=>getComputedStyle(document.querySelector(".figure-flow path")).animationName==="send-again");
    await page.emulateMedia({reducedMotion:"reduce"});
    console.log("All project overlays present and motion preference passed");
    const urls=await page.locator("a.project").evaluateAll(links=>links.map(link=>link.href));
    for(const url of urls){
      await visit(url);
      const slug=new URL(url).pathname.split("/").filter(Boolean).pop();
      await capture("case-"+slug);
      const plate=page.locator(".case-plate");
      assert.equal(await plate.locator("button").count(),3);
      for(const i of [1,2,0]){
        await plate.locator("button").nth(i).click();
        assert.equal(await plate.getAttribute("data-step"),String(i));
      }
    }
    await page.evaluate(()=>{
      const animate=Element.prototype.animate;
      window.transitions=[];
      Element.prototype.animate=function(...args){
        if(this.tagName==="MAIN")window.transitions.push(args[0][0].transform);
        return animate.apply(this,args);
      };
    });
    for(const i of [0,1,0]){
      const link=page.locator(".paging a").nth(i);
      const href=await link.evaluate(a=>a.href);
      await link.click();
      await page.waitForURL(href);
      if(await page.evaluate(()=>matchMedia("(prefers-reduced-motion: reduce)").matches)){
        assert.equal(await page.evaluate(()=>window.transitions.length),0);
        await page.emulateMedia({reducedMotion:"no-preference"});
      }else{
        await page.waitForFunction(t=>window.transitions?.includes(t),i?"translateX(6px)":"translateX(-6px)");
      }
    }
    await page.emulateMedia({reducedMotion:"reduce"});
    console.log("Reduced and standard navigation motion passed");
    await visit("/projects");
    const figure=page.locator(".signal-figure");
    const before=await page.locator("#sf-wave").getAttribute("d");
    await figure.press("ArrowRight");
    assert.equal(await figure.getAttribute("aria-valuenow"),"10");
    assert.notEqual(await page.locator("#sf-wave").getAttribute("d"),before);
    await figure.press("Escape");
    assert.equal(await page.locator("#sf-wave").getAttribute("d"),before);
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.evaluate(()=>{
      window.motions=[];
      const animate=Element.prototype.animate;
      Element.prototype.animate=function(...args){
        if(this.matches(".route-sweep,.art-transfer"))window.motions.push(this.getAttribute("class"));
        return animate.apply(this,args);
      };
    });
    await page.locator("a.project").first().click();
    await page.waitForSelector(".case-plate");
    await page.waitForFunction(()=>window.motions?.includes("route-sweep"),null,{timeout:5000});
    console.log("Transition layers",await page.evaluate(()=>window.motions));
    async function verifyPace(){
      const report=await page.evaluate(()=>{
        const strip=document.querySelector(".route-sweep");
        const wave=strip.getAnimations()[0];
        const duration=wave.effect.getTiming().duration;
        const samples=[];
        wave.pause();
        for(let i=0;i<=10;i++){
          // At the exact end the transparent strip returns to its resting position.
          wave.currentTime=Math.min(duration-1,duration*i/10);
          samples.push([strip.getBoundingClientRect().left,Number(getComputedStyle(strip).opacity)]);
        }
        wave.finish();
        return {width:innerWidth,duration,samples};
      });
      const {width,duration,samples}=report;
      const speed=Math.max(...samples.slice(1).map(([x],i)=>Math.abs(x-samples[i][0])*10000/duration));
      console.log("Wave pace",width,duration,speed);
      assert(duration>=1500&&duration<=2300);
      assert(speed>0&&speed<650);
      assert(samples.every(([,alpha])=>alpha<=.6));
      assert(samples[0][0]<samples[10][0]);
    }
    await verifyPace();
    await page.waitForSelector(".art-transfer",{state:"detached"});
    await page.setViewportSize({width:390,height:844});
    await page.locator(".paging a").last().click();
    await page.waitForFunction(()=>document.querySelector(".route-sweep").getAnimations().some(a=>a.playState==="running"),null,{timeout:5000});
    await verifyPace();
    await page.setViewportSize({width:1280,height:800});
    await visit("/");
    const control=page.locator(".scope button").first();
    await control.press("ArrowRight");
    assert.equal(await page.locator(".probe").count(),2);
    await control.press("Escape");
    assert.equal(await page.locator(".probe").count(),0);
    await page.emulateMedia({reducedMotion:"reduce"});
    console.log("Signal phase, page transition and paired probes passed");
    for(const id of ["experience","credentials","contact"]){
      const link=page.locator('#links a[href$="#'+id+'"]');
      await link.click();
      await page.waitForFunction(i=>document.querySelector('#links a[href$="#'+i+'"]').getAttribute("aria-current")==="location",id,{timeout:4500});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      console.log("Section position",id,await page.locator("#"+id+" h2").first().evaluate(h=>[h.getBoundingClientRect().top,document.querySelector("header").getBoundingClientRect().bottom]));
      assert(await page.locator("#"+id+" h2").first().evaluate(h=>h.getBoundingClientRect().top>=document.querySelector("header").getBoundingClientRect().bottom-2),id);
    }
    await visit("/projects");
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.locator(".signal-art").first().hover();
    await page.waitForSelector(".signal-art[data-scrub]",{timeout:4000});
    await page.mouse.move(0,0);
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.setViewportSize({width:390,height:844});
    await page.locator(".toggle").click();
    await capture("navigation-mobile");
    await page.keyboard.press("Escape");
    await visit("/projects/radar");
    const graph=page.locator(".drag-axis").first();
    await graph.scrollIntoViewIfNeeded();
    const point=await graph.evaluate(el=>{const pos=new DOMPoint(260,60).matrixTransform(el.getScreenCTM());return [pos.x,pos.y]});
    await page.mouse.click(...point);
    assert.match(await graph.getAttribute("aria-label"),/100 nanoseconds/);
    console.log("Sticky section links, project scrub and radar input passed");
    await visit("/");
    for(const width of [390,1360]){
      await page.setViewportSize({width,height:900});
      for(const selector of ["notebook","placements","guided"]){
        await page.locator("."+selector).evaluate(el=>window.scrollTo({top:el.getBoundingClientRect().top+scrollY-82,behavior:"instant"}));
        await page.evaluate(()=>document.fonts.ready);
        await capture(selector+"-"+width);
      }
    }
    assert.equal(await page.locator(".records .record-link").count(),3);
    for(const i of [1,2,0]){
      await page.locator(".presets button").nth(i).click();
      assert.equal(await page.locator(".presets button").nth(i).getAttribute("aria-pressed"),"true");
      assert.match(await page.locator(".scope svg").getAttribute("aria-label"),new RegExp("gain "+(i+3)));
      assert.equal(await page.locator(".amp .clipped").count(),i===2?1:0);
    }
    assert.match(await page.locator(".observation").textContent(),/0.5 V of headroom/);
    console.log("Amplifier presets passed");
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.locator(".explode").click();
    const key=page.locator(".chip-keys button").first();
    await key.focus();
    const pins=new Set();
    for(let i=0;i<24;i++){
      await key.press("ArrowRight");
      const groups=await page.locator('.chip [data-lit=true]').evaluateAll(els=>els.map(el=>el.dataset.pin));
      assert.equal(groups.length,4);
      assert.equal(new Set(groups).size,1);
      pins.add(groups[0]);
    }
    assert.equal(pins.size,24);
    await capture("chip-trace");
    await key.press("Escape");
    assert.equal(await page.locator('.chip [data-lit=true]').count(),0);
    console.log("All 24 die-to-board paths passed");
    await page.setViewportSize({width:920,height:1050});
    await visit("/overview");
    await page.emulateMedia({media:"print"});
    const bytes=await page.pdf({format:"A4",preferCSSPageSize:true});
    const count=(bytes.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length;
    console.log("Review: recruiter A4 pages",count);
    assert.equal(count,1);
    await capture("print");
  } finally {await browser.close()}
})();
