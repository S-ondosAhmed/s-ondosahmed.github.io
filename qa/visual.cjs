// Compare only reviewed views. Do not refresh baselines in CI.
const sharp=require("sharp");
const assert=require("node:assert/strict");
const fs=require("node:fs");
async function pixels(file){
 const {data,info}=await sharp(file).removeAlpha().toColourspace("srgb").blur(1).raw().toBuffer({resolveWithObject:true});
 return {data,width:info.width,height:info.height};
}
(async()=>{
 const files=fs.readdirSync("qa/reference").filter(name=>name.endsWith(".jpg")&&!["analog.jpg","udp.jpg","fsm.jpg"].includes(name));
 assert(files.length>=5,"Missing approved reference captures");
 for(const name of files){
  const [a,b]=await Promise.all([pixels("qa/reference/"+name),pixels("qa/screens/review/"+name)]);
  assert.equal(a.width,b.width,name);assert.equal(a.height,b.height,name);
  let different=0;
  for(let i=0;i<a.data.length;i+=3){
    if([0,1,2].some(j=>Math.abs(a.data[i+j]-b.data[i+j])>32))different++;
  }
  const ratio=different/(a.width*a.height);
  console.log("Visual comparison",name,(ratio*100).toFixed(2)+"%");
  assert(ratio<0.025,"Review layout change in "+name);
 }
})();