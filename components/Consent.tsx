'use client'
import {useEffect,useState} from 'react'
export default function Consent(){
 const [open,show]=useState(false)
 useEffect(()=>{
 if('serviceWorker' in navigator&&process.env.NODE_ENV==='production')navigator.serviceWorker.register('/sw.js').catch(()=>{})
 try{
 const mode=localStorage.consent,id=process.env.NEXT_PUBLIC_GA_ID,domain=process.env.NEXT_PUBLIC_PLAUSIBLE
 if(!mode)show(true)
 const s=document.createElement('script')
 if(mode==='GA4'&&id){
 s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id)
 const w=window as Window & {dataLayer?:unknown[]}
 w.dataLayer=w.dataLayer||[]
 function track(...args:unknown[]){if(args.length)w.dataLayer?.push(arguments)}
 track('js',new Date());track('config',id,{page_location:location.origin+location.pathname,page_referrer:''})
 }else if(mode==='Plausible'&&domain){s.src='https://plausible.io/js/script.js';s.dataset.domain=domain}else return
 document.head.append(s)
 }catch{}},[])
 return open?<div className="box"><p>Essential local storage saves your settings. Analytics is optional. Links may contain your inputs.</p>{['Essential only',...(process.env.NEXT_PUBLIC_GA_ID?['GA4']:[]),...(process.env.NEXT_PUBLIC_PLAUSIBLE?['Plausible']:[])].map(x=><button key={x} onClick={()=>{localStorage.consent=x;location.reload()}}>{x}</button>)}</div>:<button onClick={()=>show(true)}>Privacy settings</button>}
