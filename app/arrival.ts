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
 const ease="cubic-bezier(.28,.1,.32,1)";
 const run=(el:Element,frames:Keyframe[],duration:number,delay=0,easing=ease)=>{
   const a=el.animate(frames,{duration,delay,easing,fill:"backwards"});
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
   // The home page already has a signal coming from the monogram.
   if(strip&&!main.querySelector(".hero.intro")){
     strip.style.color=study?.style.getPropertyValue("--tone")||"#815a9f";
     strip.style.top=(document.querySelector("header")?.offsetHeight||78)-18+"px";
     const flip=sign<0?" scaleX(-1)":"";
     // Keep the wave inside the reading column, even on ultrawide displays.
     const bounds=main.getBoundingClientRect();
     const distance=Math.max(0,bounds.width-strip.getBoundingClientRect().width);
     const duration=Math.round(1500+distance*.65);
     const start="translateX("+bounds.left+"px)"+flip;
     const end="translateX("+(bounds.left+distance)+"px)"+flip;
     run(strip,[
       {transform:sign<0?end:start,opacity:0},
       {opacity:.57,offset:.23},{opacity:.57,offset:.73},
       {transform:sign<0?start:end,opacity:0}
     ],duration,0,"cubic-bezier(.32,.18,.68,.82)");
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
     const flight=run(image,[
       {transform:"none",opacity:.86},
       {transform:finish,opacity:.36,offset:.84},
       {transform:finish,opacity:0}
     ],680,0,"cubic-bezier(.32,.12,.32,1)");
     flight.onfinish=()=>image.remove();
   }
   run(main,[{opacity:.8,transform:sign?"translateX("+sign*6+"px)":"translateY(5px)"},{opacity:1,transform:"none"}],420);
   if(plate)run(plate,[{opacity:.48,transform:"scale(.986)"},{opacity:1,transform:"none"}],510,floating?105:20);
   main.querySelectorAll(".case-intro .lead,.case-intro .tools,.atlas-title p,.brief-meta,.bio .intro-line").forEach((el,i)=>{
     run(el,[{opacity:.65,translate:"0 4px"},{opacity:1,translate:"0 0"}],420,35+35*i);
   });
 });
 return ()=>{cancelAnimationFrame(frame);clean()};
}