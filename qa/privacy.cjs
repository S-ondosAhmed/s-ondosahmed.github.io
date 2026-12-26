const fs=require("node:fs"),sharp=require("sharp"),assert=require("node:assert/strict");
(async()=>{
 for(const f of fs.readdirSync("public",{recursive:true})){
  const path="public/"+f;
  if(fs.statSync(path).isDirectory())continue;
  if(/\.(jpe?g|png|webp)$/i.test(f)){
   const m=await sharp(path).metadata();
   if(m.exif||m.xmp||m.iptc){
    console.log("Removing embedded metadata from",f);
    const clean=await sharp(path).rotate().toBuffer();
    fs.writeFileSync(path,clean);
    const meta=await sharp(clean).metadata();
    assert(!meta.exif&&!meta.xmp&&!meta.iptc,f);
   }
  }
  if(/\.(svg|md)$/i.test(f)){
   const body=fs.readFileSync(path,"utf8");
   assert(!/(?:api_key|password|auth_token|ssid)\s*[:=]\s*["'][^"']+|BEGIN (?:RSA )?PRIVATE KEY/i.test(body),"Sensitive field in "+f)
  }
  if(/\.pdf$/i.test(f)){
   const data=fs.readFileSync(path,"latin1");
   assert(!/\/(EmbeddedFile|JavaScript|Launch)\b|(?:Users|home)[\\/][a-zA-Z0-9._-]+[\\/]/.test(data),"Review embedded PDF data in "+f)
  }
 }
 console.log("Public asset privacy checks passed");
})();