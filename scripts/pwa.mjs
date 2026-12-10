import {readdir,readFile,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
export default function offlinePWA(){
 return {name:'oddqr-offline',hooks:{'astro:build:done':async({dir})=>{
 const root=fileURLToPath(dir);
 const walk=async(folder)=>{const all=[];for(const f of await readdir(folder,{withFileTypes:true})){const p=join(folder,f.name);if(f.isDirectory())all.push(...await walk(p));else if(f.name!=='sw.js')all.push(p)}return all};
 const assets=(await walk(root)).sort();const hash=createHash('sha256');for(const p of assets)hash.update(await readFile(p));const version='oddqr-'+hash.digest('hex').slice(0,16);
 const paths=assets.map(p=>'/'+p.slice(root.length).replace(/^\//,'').replaceAll('\\','/'));const list=[...new Set(['/',...paths])];
 const code=`const CACHE=${JSON.stringify(version)}, ASSETS=${JSON.stringify(list)};
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('oddqr-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;if(r.mode==='navigate'&&u.pathname==='/'){event.respondWith(fetch(r).catch(()=>caches.match('/')));return}if(ASSETS.includes(u.pathname))event.respondWith(caches.match(u.pathname).then(found=>found||fetch(r)))});
`;
 await writeFile(join(root,'sw.js'),code);
 }}};
}
