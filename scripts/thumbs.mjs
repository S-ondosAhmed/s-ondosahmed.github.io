import sharp from "sharp";
import {readdir} from "node:fs/promises";
const root="public/credentials/";
for(const file of await readdir(root)){
 if(file.endsWith(".jpg"))await sharp(root+file).rotate().resize({width:440,withoutEnlargement:true}).webp({quality:78}).toFile(root+file.replace(".jpg",".webp"));
}