import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx={window:{}};vm.runInNewContext(read('content/hotels-v05.js'),ctx);
const template=read('templates/hotel-profile-v01.html');
const placeholder=JSON.parse(read('templates/hotel-photo-placeholders-v01.json'));
function renderProfile(template,h,placeholder){
 const e=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
 const color=s=>{if(!/^#[0-9a-f]{6}$/i.test(s))throw Error('Invalid palette');return s;};
 const web=s=>{if(!/^https:\/\/[^<>"\s]+$/i.test(s))throw Error('Invalid website');return e(s);};
 const imagePath=s=>{if(!/^[a-zA-Z0-9/_\-.]+\.(webp|jpg|jpeg|png)$/i.test(s)||s.includes('..')||s.startsWith('/')||!fs.existsSync(path.join(root,s)))throw Error('Invalid or missing image '+s);return '../../'+e(s);};
 const image=(p,kind)=>{if(!p)return kind==='hero'?placeholder.hero:'';if(!p.alt||!p.credit)throw Error('Missing image alt or credit');const src=imagePath(p.src);const mobile=p.mobile_src?imagePath(p.mobile_src):null;return '<figure'+(kind==='hero'?(p.kind==='logo'?' class="photo photo-logo"':' class="photo"'):'')+'><picture'+(mobile?' class="has-mobile"':'')+'>'+(mobile?'<source media="(max-width:720px)" srcset="'+mobile+'">':'')+'<img src="'+src+'" alt="'+e(p.alt)+'"'+(kind==='hero'?' fetchpriority="high"':' loading="lazy"')+'></picture><figcaption class="photo-credit">'+e(p.credit)+'</figcaption></figure>';};
 const website=web(h.website);const pending=h.website_status==='pending';
 const cta=pending?'<span class="cta" aria-disabled="true">Zur Hotelwebsite</span>':'<a class="cta" href="'+website+'" target="_blank" rel="noopener noreferrer">Zur Hotelwebsite <span aria-hidden="true">↗</span></a>';
 const map={HOTEL_ID:e(h.id),TITLE:e(h.title),TITLE_LINES:h.title_lines.map(e).join('<br>'),SUBTITLE:h.subtitle===h.place?'':e(h.subtitle),PLACE:e(h.place),REGION:e(h.region),PRIMARY:color(h.palette.primary),ACCENT:color(h.palette.accent),SUBTITLE_COLOR:color(h.palette.subtitle),WEBSITE_CTA:cta,WEBSITE_HINT:pending?'Website-Link wird geprüft und ist in dieser Vorschau deaktiviert.':'Information und Buchung direkt beim Hotel.',SUMMARY:e(h.summary),DESCRIPTION:e(h.description),ADDRESS:h.address.map(e).join('<br>'),DETAILS:e(h.details),REGION_TEXT:e(h.region_text),ATTRACTIONS:(h.attractions??[]).map(s=>'<span>'+e(s)+'</span>').join('')+(h.related_journal??[]).map(a=>{if(!/^journal\/[a-zA-Z0-9/_-]+\/index\.html$/.test(a.href))throw Error('Invalid Journal link');return '<a href="../../'+e(a.href)+'">'+e(a.title)+' ↗</a>';}).join(''),HERO_PHOTO:image(h.hero_photo,'hero'),REGION_PHOTO:image(h.region_photo,'region'),REGION_PHOTO_HIDDEN:h.region_photo?'':' hidden',DETAILS_HIDDEN:h.address.length||h.details?'':' hidden',REGION_HIDDEN:h.region_text||(h.attractions??[]).length||(h.related_journal??[]).length?'':' hidden',PREVIEW_NOTE:h.hero_photo?.kind==='logo'?' Vorläufiges Logo; Nutzungsfreigabe vor Veröffentlichung erforderlich.':h.hero_photo?' Bildfreigabe und Abgleich mit dem Original vor Veröffentlichung erforderlich.':' Bildplatzhalter.'};
 return '<!-- Generated from templates/hotel-profile-v01.html; edit source and run node scripts/build-hotel-profiles.mjs. -->\n'+template.replace(/\{\{([A-Z_]+)\}\}/g,(_,k)=>{if(!(k in map))throw Error('Unknown token '+k);return map[k];})+'\n';
}
const check=process.argv.includes('--check');
for(const h of ctx.window.ZL_HOTELS){if(!/^[a-z0-9-]+$/.test(h.id)||h.href!=='uebernachten/'+h.id+'/index.html')throw Error('Invalid hotel path');const output=renderProfile(template,h,placeholder);const dest=path.join(root,h.href);if(check){if(fs.readFileSync(dest,'utf8')!==output)throw Error('Stale profile '+h.id);}else{fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,output);}}
console.log((check?'Checked ':'Generated ')+ctx.window.ZL_HOTELS.length+' hotel profiles');
