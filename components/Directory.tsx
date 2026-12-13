'use client'
import {useEffect,useState,useRef} from 'react'
import Image from 'next/image'
import {Search,ArrowUpRight} from 'lucide-react'
import {tools} from '../config/registry'
import {read,save,download} from './CalculatorShell'
const keys=['history','recent','favorites','scenarios','feedback']
function quick(q:string){
 const x=q.match(/^([\d.]+)% of ([\d.]+)$/i),y=q.match(/^emi ([\d.]+) (lakh|crore) ([\d.]+)% (\d+) years?$/i)
 if(x)return 'percentage-calculator?v0='+x[1]+'&v1='+x[2]
 if(y)return 'emi-calculator?v0='+(+y[1]*(y[2].toLowerCase()==='lakh'?1e5:1e7))+'&v1='+y[3]+'&v2='+Number(y[4])*12
}
function matches(text:string,q:string){
 return q.toLowerCase().trim().split(/\s+/).every(w=>{let i=0;for(const c of text.toLowerCase())if(c===w[i])i++;return i===w.length})
}
export function Directory({base='',category='',modal=false}:{base?:string,category?:string,modal?:boolean}){
 const [q,set]=useState(''),[sort,order]=useState('Popular'),[data,sync]=useState<Record<string,string[]>>({})
 useEffect(()=>{if(!modal)set(new URLSearchParams(location.search).get('q')||'');function refresh(){sync(Object.fromEntries(keys.map(k=>[k,read(k)])))}refresh();window.addEventListener('hub',refresh);return()=>window.removeEventListener('hub',refresh)},[modal])
 const list=tools.filter(t=>(!category||t.category===category)&&matches(t.title+' '+t.hi+' '+t.keywords,q)).sort((a,b)=>sort==='A–Z'?a.title.localeCompare(b.title):sort==='Newest'?b.dateAdded.localeCompare(a.dateAdded)||a.weight-b.weight:b.weight-a.weight)
 const go=quick(q)||list[0]?.slug
 function cards(title:string,items:typeof tools){return <section><h2>{title}</h2><div className="tiles">{items.length?items.map(t=><a key={t.slug} href={base+'/'+t.slug} className="box"><div className="row justify-between"><span>{t.icon}　{t.category}</span><ArrowUpRight size={18}/></div><h3 className="mt-4">{base?t.hi:t.title}</h3><small>{t.description}</small></a>):<p>{q?'Try a shorter search.':'Open a calculator or tap ☆ to add it here.'}</p>}</div></section>}
 return <><div className={modal||category?'':'hero'}>{!modal&&!category&&<><span>CALCULATOR HUB　 /　 {tools.length} FREE TOOLS</span><h1>{base?'आज क्या गिनना है?':'What do you want to calculate?'}</h1><p>{base?'बिना साइन अप के अपने ब्राउज़र में गणना करें।':'No signup. Calculations run in your browser.'}</p></>}
 <div className="row"><input className="flex-1" aria-label="Search calculators" placeholder={base?'खोजें':'Search tools or try 20% of 4500'} value={q} onChange={e=>set(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&go)location.assign(base+'/'+go)}}/>{category&&<select aria-label="Sort" onChange={e=>order(e.target.value)}><option>Popular</option><option>A–Z</option><option>Newest</option></select>}</div></div>
 {quick(q)&&<a className="box block" href={base+'/'+quick(q)}>Calculate {q} →</a>}
 {q||modal||category?cards(q?'Matches':'Popular in this category',modal?list.slice(0,8):list):<>
 <h2>{base?'श्रेणियाँ':'Browse by category'}</h2><div className="tiles">{Array.from(new Set(tools.map(t=>t.category))).map(c=><a className="box capitalize" key={c} href={base+'/category/'+c}>{c} · {tools.filter(t=>t.category===c).length} →</a>)}</div>
 {cards('Popular',list.slice(0,8))}{cards('Favorites',list.filter(t=>data.favorites?.includes(t.slug)))}{cards('Recently used',(data.recent||[]).flatMap(x=>list.filter(t=>t.slug===x)))}{cards('Recently added',list.slice(-4).reverse())}
 <h2>Saved scenarios</h2>{data.scenarios?.map((s,i)=>{const [name,path]=s.split('|');return /^\/(hi\/)?[a-z-]+\?/.test(path)?<a key={i} className="block" href={path}>{name}</a>:null})}
 <div className="row"><button onClick={()=>download('hub.json',JSON.stringify({...data,theme:localStorage.theme,consent:localStorage.consent}))}>Export data</button><label className="max-w-xs">Restore JSON<input type="file" accept=".json" onChange={async e=>{try{const file=e.target.files?.[0];if(!file)return;const d=JSON.parse(await file.text());if(!keys.every(k=>Array.isArray(d[k])&&d[k].every((v:unknown)=>typeof v==='string'&& !/[\\\r\n]/.test(v))))throw Error();if(confirm('Replace saved data?')){keys.forEach(k=>save(k,d[k]));localStorage.theme=['light','dark','system'].includes(d.theme)?d.theme:'system';location.reload()}}catch{alert('Invalid backup')}}}/></label><button onClick={()=>{if(confirm('Clear saved calculations and preferences?')){[...keys,'theme','consent'].forEach(k=>localStorage.removeItem(k));location.reload()}}}>Clear data</button></div></>}</>}
export function Header({base,p}:{base:string,p:string}){
 const ref=useRef<HTMLDialogElement>(null),[theme,set]=useState('system')
 useEffect(()=>{set(document.documentElement.dataset.theme||'system');function key(e:KeyboardEvent){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ref.current?.showModal()}}window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 return <nav className="site"><a href={base||'/'} className="row text-xl"><Image src="/icon192.png" width={36} height={36} alt=""/> Calculator Hub</a><div className="row"><button className="row" onClick={()=>ref.current?.showModal()}><Search size={18}/> Search ⌘ K</button><a href={(base?'':'/hi')+(p?'/'+p:base?'/':'')}>{base?'English':'हिन्दी'}</a><select aria-label="Theme" value={theme} onChange={e=>{set(e.target.value);document.documentElement.dataset.theme=localStorage.theme=e.target.value}}>{['system','dark','light'].map(x=><option key={x}>{x}</option>)}</select></div><dialog ref={ref} aria-label="Quick search"><Directory base={base} modal/><button onClick={()=>ref.current?.close()}>Close</button></dialog></nav>}
