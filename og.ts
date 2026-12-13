import {tools} from './config/registry.ts'
import sharp from 'sharp'
import {mkdirSync} from 'node:fs'
mkdirSync('public/og',{recursive:true})
for(const t of tools){
 const name=t.title.replaceAll('&','&amp;').replaceAll('<','&lt;')
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="100%" height="100%" fill="#10213e"/><g font-family="sans-serif" font-weight="bold" fill="#73f5d4"><text x="70" y="130" font-size="46">∑   Calculator Hub</text><text x="70" y="330" fill="white" font-size="'+Math.min(76,1520/name.length)+'">'+name+'</text><text x="70" y="510" font-size="32">'+t.category.toUpperCase()+'   /   FREE ONLINE TOOL</text></g></svg>'
 await sharp(Buffer.from(svg)).png().toFile('public/og/'+t.slug+'.png')
}
