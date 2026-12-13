'use client'
import {words} from '../lib/words'
import {rates} from '../config/rates'
import dynamic from 'next/dynamic'
import {useState,useEffect} from 'react'
import {tools} from '../config/registry'
import {calculate,type Tool,type Output} from '../lib/core'
const ChartCard=dynamic(()=>import('./ChartCard'),{loading:()=> <div className="h-24 animate-pulse"/>})
export function read(key:string):string[]{try{const a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a)&&a.every(x=>typeof x==='string'))return a}catch{}return []}
export function save(key:string,list:string[]){try{localStorage.setItem(key,JSON.stringify(list));window.dispatchEvent(new Event('hub'))}catch{alert('Storage unavailable')}}
export function download(name:string,s:string){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s]));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function InputField({field,value,set}:{field:Tool['fields'][number],value:string,set:(s:string)=>void}){
 const type=field.label.includes('Date')?'date':field.label.includes('Time')?'time':'number'
 return <label>{field.label.replace('*','')}{field.options.length?<select className="block w-full" value={value} onChange={e=>set(e.target.value)}>{field.options.map((o,i)=><option value={i} key={o}>{o}</option>)}</select>:<input required type={type} list={field.label==="Rate %"?"rate-options":undefined} inputMode={type==='number'?'decimal':undefined} min={type==='number'?field.min:undefined} max={type==='number'?field.max:undefined} step={type==='number'?(field.label.endsWith('*')?1:'any'):undefined} value={value} onChange={e=>set(e.target.value)}/>}{!value&&<small>Enter a value</small>}</label>}
function CopyButton({value,label='Copy'}:{value:string,label?:string}){return <button onClick={()=>navigator.clipboard?.writeText(value).then(()=>alert('Copied')).catch(()=>prompt('Copy',value))??prompt('Copy',value)}>{label}</button>}
function ShareButton(){return <button onClick={()=>navigator.share?navigator.share({url:location.href}).catch(()=>{}):prompt('Share link',location.href)}>Share</button>}
function ExportButton({data}:{data:Output}){return <button onClick={()=>download('results.csv',[data.headers,...data.rows||[]].map(r=>r?.join(',')).join('\n'))}>CSV</button>}
function ResultCard({data,fmt}:{data:Output,fmt:(x:number)=>string}){
 const [[key,n],...rest]=Object.entries(data.values)
 return <section aria-live="polite" className="result">{key}<strong key={fmt(n)}>{fmt(n)}</strong>{key.includes('₹')&&n>=100000&&<div>{words(Math.floor(n))} whole rupees</div>}{rest.map(([k,v])=><p key={k}>{k}<b>{fmt(v)}</b></p>)}{data.rows&&data.headers?.[0]==='Month'&&<ChartCard rows={data.rows}/>}<div>{data.note}</div></section>}
export default function CalculatorShell({slug,hi}:{slug:string,hi:boolean}){
 const t=tools.find(x=>x.slug===slug)!,defaults=t.fields.map(f=>f.initial)
 const [raw,set]=useState(defaults),[d,precision]=useState(2),[fav,favorite]=useState(false),[url,link]=useState(''),[history,hist]=useState<string[]>([])
 useEffect(()=>{const q=new URLSearchParams(location.search)
 set(t.fields.map((f,i)=>q.get('v'+i)??f.initial));precision(Math.min(8,Math.max(0,Number(q.get('dp')??2)|0)));favorite(read('favorites').includes(slug));save('recent',[slug,...read('recent').filter(s=>s!==slug)].slice(0,10));hist(read('history'))},[slug,t])
 const [live,update]=useState(raw)
 useEffect(()=>{const timer=setTimeout(()=>{update(raw);const q=new URLSearchParams();raw.forEach((v,i)=>q.set('v'+i,v));q.set('dp',String(d));if(document.documentElement.dataset.embed)q.set('embed','1');const path=location.pathname+'?'+q;window.history.replaceState(null,'',path);link(location.href)
 try{calculate(t,raw)}catch{return}
 const h=[path,...read('history').filter(v=>v!==path)].slice(0,20);save('history',h);hist(h)},300);return()=>clearTimeout(timer)},[raw,d,t])
 const fmt=(x:number)=>x!==0&&Math.abs(x)<10**-d/2?x.toExponential(d):x.toLocaleString(hi?'hi-IN':'en-IN',{maximumFractionDigits:d})
 let data:Output|undefined,error=''
 try{data=calculate(t,live)}catch(e){error=(e as Error).message}
 const summary=data?Object.entries(data.values).map(([k,v])=>k+' '+fmt(v)):[error]
 return <><div className="pair"><section className="box">{slug.startsWith("gst")&&<datalist id="rate-options">{rates.gst.map(r=><option key={r} value={r}/>)}</datalist>}<div className="fields">{t.fields.map((f,i)=><InputField field={f} key={i} value={raw[i]} set={s=>set(raw.map((v,j)=>i===j?s:v))}/>)}</div>
 {slug==='emi-calculator'&&<div className="row mt-4">{[5,10,25].map(n=><button key={n} onClick={()=>set([String(n*1e5),raw[1],'60',...raw.slice(3)])}>₹{n}L · 5y</button>)}</div>}
 <div className="row mt-5"><button onClick={()=>set(defaults)}>{hi?'रीसेट':'Reset'}</button><button onClick={()=>set(t.fields.map(f=>f.options.length?f.initial:''))}>Clear</button><select aria-label="Decimal places" value={d} onChange={e=>precision(+e.target.value)}>{Array.from({length:9},(_,i)=><option key={i} value={i}>{i} decimals</option>)}</select><button aria-pressed={fav} onClick={()=>{save('favorites',fav?read('favorites').filter(x=>x!==slug):[slug,...read('favorites')]);favorite(!fav)}}>{fav?'★ Saved':'☆ Favorite'}</button></div></section>
 <div>{data?<><ResultCard data={data} fmt={fmt}/><div className="row mt-3"><CopyButton value={summary.join('\n')}/><ShareButton/><button onClick={()=>window.print()}>Print / PDF</button>{data.rows&&<ExportButton data={data}/>}<button onClick={()=>{const name=prompt('Scenario name');if(name&&!name.includes('|'))save('scenarios',[name+'|'+location.pathname+location.search,...read('scenarios')])}}>Save scenario</button></div></>:<p className="box" role="alert">{error}</p>}</div></div>
 {data?.rows&&<details><summary>View schedule</summary><div className="overflow-auto"><table><thead><tr>{data.headers?.map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{data.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{fmt(v)}</td>)}</tr>)}</tbody></table></div></details>}
 <div className="site"><details><summary>Recent calculations · {history.length}</summary>{history.map(x=><a className="block break-all py-2" key={x} href={/^\/(hi\/)?[a-z-]+\?/.test(x)?x:'#'}>{x}</a>)}</details><CopyButton label="Copy embed code" value={'<iframe title="'+t.title+'" src="'+url+'&embed=1" width="100%" height="850"></iframe>'}/> Was this helpful? {['Yes','No'].map(x=><button key={x} onClick={()=>{save('feedback',[slug+x,...read('feedback')]);alert('Saved locally')}}>{x}</button>)}</div>
 <a href={url.split('?')[0]} target="_blank">Powered by Calculator Hub</a><div className="stickyResult">{summary[0]}</div></>}
