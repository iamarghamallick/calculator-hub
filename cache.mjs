import {readdirSync,writeFileSync} from 'node:fs'
const assets=readdirSync('out',{recursive:true}).filter(s=>/\.(js|css|woff2|html|webmanifest)$/.test(s)&&!s.startsWith('404')&&!s.includes('/404.')).map(s=>'/'+s.replace(/^(index|(.+))\.html$/, '$2'))
writeFileSync('out/sw.js',`
const version='hub-'+${Date.now()}
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>Promise.allSettled(${JSON.stringify(assets.concat(['/icon192.png','/icon512.png']))}.map(x=>c.add(x)))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hub-')&&k!==version).map(k=>caches.delete(k)))))
self.onfetch=e=>{const u=new URL(e.request.url);if(u.origin===location.origin&&e.request.method==='GET')e.respondWith(caches.match(u.pathname).then(x=>x||fetch(e.request)))}
`)
