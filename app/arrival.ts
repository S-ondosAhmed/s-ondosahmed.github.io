export type Artwork={box:DOMRect; image:HTMLImageElement; slug:string; color:string; time:number};
export function rememberArtwork(link:HTMLAnchorElement):Artwork|null{
 const card=link.querySelector<HTMLElement>(".signal-art");
 const image=card?.querySelector("img");
 if(!card||!image?.complete||!image.naturalWidth||link.hash)return null;
 return {box:card.getBoundingClientRect(),image:image.cloneNode() as HTMLImageElement,
   slug:card.dataset.figure||"",color:getComputedStyle(card).backgroundColor,time:performance.now()};
}

export function animateArrival(sign:number,source:Artwork|null){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 const main=document.querySelector("main");
 if(!main||reduced.matches||location.hash||!main.animate)return;
 const animations:Animation[]=[];
 let floating:HTMLImageElement|undefined;
 const ease="cubic-bezier(.2,.78,.25,1)";
 const run=(el:Element,frames:Keyframe[],duration:number,delay=0)=>{
   const a=el.animate(frames,{duration,delay,easing:ease,fill:"backwards"});
   animations.push(a);
   return a;
 };
 const clean=()=>{
   animations.forEach(a=>a.cancel());
   floating?.remove();
   reduced.removeEventListener("change",clean);
 };
 reduced.addEventListener("change",clean);
 const frame=requestAnimationFrame(()=>{
   if(reduced.matches)return;
   const study=main.querySelector<HTMLElement>("[data-project]");
   const plate=study?.querySelector(".case-plate");
   const target=plate?.getBoundingClientRect();
   const strip=document.querySelector<SVGElement>(".route-sweep");
   if(strip){
     strip.style.color=study?.style.getPropertyValue("--tone")||"#815a9f";
     strip.style.top=(document.querySelector("header")?.offsetHeight||78)-18+"px";
     const flip=sign<0?" scaleX(-1)":"";
     const start="translateX(-100%)"+flip,end="translateX(100vw)"+flip;
     run(strip,[
       {transform:sign<0?end:start,opacity:0},{opacity:.9,offset:.14},
       {opacity:.86,offset:.8},{transform:sign<0?start:end,opacity:0}
     ],660);
   }
   if(source&&source.slug===study?.dataset.project&&target&&target.top<innerHeight&&target.bottom>0&&performance.now()-source.time<900){
     const {box,image}=source;
     floating=image;
     image.setAttribute("aria-hidden","true");
     image.alt="";
     image.className="art-transfer";
     Object.assign(image.style,{left:box.left+"px",top:box.top+"px",width:box.width+"px",height:box.height+"px",backgroundColor:source.color});
     document.body.append(image);
     const dx=target.left+target.width/2-box.left-box.width/2;
     const dy=target.top+target.height/2-box.top-box.height/2;
     const finish="translate("+dx+"px,"+dy+"px) scale("+target.width/box.width+")";
     const flight=run(image,[{transform:"none",opacity:1},{transform:finish,opacity:.84,offset:.68},{transform:finish,opacity:0}],470);
     flight.onfinish=()=>image.remove();
   }
   run(main,[{opacity:.58,transform:sign?"translateX("+sign*12+"px)":"translateY(10px)"},{opacity:1,transform:"none"}],310);
   if(plate)run(plate,[{opacity:.15,transform:"scale(.965)"},{opacity:1,transform:"none"}],390,floating?130:20);
   main.querySelectorAll(".case-intro .lead,.case-intro .tools,.atlas-title p,.brief-meta,.bio .intro-line").forEach((el,i)=>{
     run(el,[{opacity:.25,translate:"0 8px"},{opacity:1,translate:"0 0"}],310,50+45*i);
   });
 });
 return ()=>{cancelAnimationFrame(frame);clean()};
}