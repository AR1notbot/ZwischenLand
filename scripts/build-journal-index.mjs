import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
function collect(dir,name){const abs=path.join(root,dir);if(!fs.existsSync(abs))return [];return fs.readdirSync(abs,{withFileTypes:true}).flatMap(d=>d.isDirectory()?collect(path.join(dir,d.name),name):d.name===name?[JSON.parse(fs.readFileSync(path.join(abs,d.name),'utf8'))]:[]);}
const data={issues:collect('journal','issue.json'),articles:collect('journal','metadata.json'),cafes:collect('kaffee-wein','metadata.json')};
for(const list of Object.values(data))list.sort((a,b)=>a.id.localeCompare(b.id));
fs.writeFileSync(path.join(root,'content/journal-index.js'),'// Generated from metadata. Run: node scripts/build-journal-index.mjs\nwindow.ZL_CATALOG = '+JSON.stringify(data,null,2)+';\n');
