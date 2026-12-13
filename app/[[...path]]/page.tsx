import {notFound} from 'next/navigation'
import {readFile} from 'node:fs/promises'
import {MDXRemote} from 'next-mdx-remote/rsc'
import {tools} from '../../config/registry'
import {paths,alternates,origin} from '../../config/site'
import {rates} from '../../config/rates'
import {Header,Directory} from '../../components/Directory'
import CalculatorShell from '../../components/CalculatorShell'
import Footer, {ContactLinks} from '../../components/Footer'
import type {Tool} from '../../lib/core'
import type {Metadata} from 'next'
export const dynamicParams=false
export function generateStaticParams(){return paths.flatMap(p=>[p,p?'hi/'+p:'hi'].map(s=>({path:s?s.split('/'):[]})))}
type Props={params:Promise<{path?:string[]}>}
const info:Record<string,string>={
 about:'Calculator Hub brings everyday maths, school planning and financial estimates together. Inspect each formula and try the worked example before using your own numbers.',
 contact:'Send a correction with the tool name, sample inputs and expected result. Please omit identifying information.',
 privacy:'Inputs appear in the address bar and may enter browser history, server logs on reload or shared links. Calculations run locally. Favorites, preferences, scenarios and feedback use local storage. Clear them on the homepage. Optional analytics loads only with consent. Your hosting provider may process connection logs.',
 terms:'Use this site for personal estimates. Check assumptions and results independently before making decisions. Availability and accuracy are not guaranteed.',
 disclaimer:'These illustrations are for informational purposes only. They do not constitute medical, legal or financial advice. Consult a qualified professional for individual guidance.',
 sitemap:'Browse all calculators, categories, guides and policies.',
 guides:'Learn how loan repayment, salary taxation and weighted grades work.',
 'guides/emi':'Learn why interest is highest near the start of a reducing-balance loan.',
 'guides/salary':'Compare take-home salary using historical Indian tax slabs and deductions.',
 'guides/cgpa':'Combine grade points and credits without averaging unequal semesters incorrectly.'}
const guides:Record<string,string>={'guides/emi':'How EMI is calculated','guides/salary':'Old vs new tax regime','guides/cgpa':'How to calculate CGPA'}
async function resolve({params}:Props){
 const parts=(await params).path||[],hi=parts[0]==='hi',base=hi?'/hi':'',p=parts.slice(hi?1:0).join('/')
 if(!paths.includes(p))notFound()
 const t=tools.find(x=>x.slug===p),cat=p.startsWith('category/')?p.split('/')[1]:''
 const name=t?(hi?t.hi+' कैलकुलेटर':t.title):cat?cat[0].toUpperCase()+cat.slice(1)+' Calculators':guides[p]||(p?p[0].toUpperCase()+p.slice(1):hi?'मुफ़्त ऑनलाइन गणना':'Free Online Calculators')
 return {hi,base,p,t,cat,name}
}
export async function generateMetadata(props:Props):Promise<Metadata>{
 const {hi,p,t,name,cat}=await resolve(props),a=alternates(p,hi)
 const title=(name+(hi&&!t?' हिंदी':'')+' | Calculator Hub').slice(0,59),description=((hi?'हिंदी में गणना करें। ':'')+(t?.meta||info[p]||(cat?'Browse '+cat+' calculators. Filter by name and compare results with saved scenarios.':'Calculate EMI, GST, CGPA, SIP and more in your browser. Free tools with worked examples and shareable results.'))).slice(0,159)
 const images=[origin+'/og/'+(t?.slug||'home')+'.png']
 return {title,description,alternates:a,openGraph:{title,description,images,url:a.canonical},twitter:{card:'summary_large_image',title,description,images}}
}
function Json({value}:{value:object}){return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org',...value}).replace(/</g,'\\u003c')}}/>}
function FAQ({t}:{t:Tool}){return <><h2>Frequently asked questions</h2>{t.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}<Json value={{'@type':'FAQPage',mainEntity:t.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}}/></>}
function RelatedCalculators({t,base}:{t:Tool,base:string}){return <><h2>Related calculators</h2><div className="tiles">{tools.filter(x=>t.related.includes(x.slug)).map(x=><a className="box" key={x.slug} href={base+'/'+x.slug}>{x.title}</a>)}</div></>}
function Breadcrumbs({t,base,name}:{t:Tool,base:string,name:string}){
 const crumbs=[['Home',base||'/'],[t.category,base+'/category/'+t.category],[name,base+'/'+t.slug]]
 return <div className="row site">{crumbs.map(([label,url],i)=><a key={url} href={url}>{i?' / ':''}{label}</a>)}<Json value={{'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:origin+path}))}}/></div>}
export default async function Page(props:Props){
 const {hi,base,p,t,name,cat}=await resolve(props)
 return <><Header base={base} p={p}/><main lang={hi?'hi':'en'}>
 {!p?<><Directory base={base}/><Json value={{'@type':'WebSite',name:'Calculator Hub',url:origin,potentialAction:{'@type':'SearchAction',target:origin+'/?q={search_term_string}','query-input':'required name=search_term_string'}}}/><Json value={{'@type':'Organization',name:'Calculator Hub',url:origin}}/></>:t?<><Breadcrumbs t={t} name={name} base={base}/><h1>{name}</h1><p>{t.description}</p>
 {['finance','shopping','everyday'].includes(t.category)&&<small className="block mb-3">Sample assumptions as of {rates.asOf} · {p==='in-hand-salary-calculator'?rates.taxYear:''} Verify applicable rates. For informational purposes only. No financial or medical advice.</small>}
 <CalculatorShell slug={p} hi={hi}/>
 <div className="site"><Json value={{'@type':'WebApplication',name,url:origin+base+'/'+p,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',offers:{'@type':'Offer',price:0,priceCurrency:'INR'}}}/>
 <article><h2>{hi?'गणना कैसे करें':'How it works'}</h2><p>{t.description}</p><h2>Formula</h2><p className="box">{t.formula}</p><h2>Worked example</h2><p>{t.example}</p><FAQ t={t}/><p>Last updated {rates.asOf} · <a href={base+'/disclaimer'}>Disclaimer</a></p></article><RelatedCalculators t={t} base={base}/></div></>:<><h1>{name}</h1>{cat?<Directory category={cat} base={base}/>:<article><p>{info[p]}</p>{p==='contact'&&<section id="suggest" className="box"><h2>{hi?'कैलकुलेटर का सुझाव दें':'Suggest a calculator'}</h2><p>{hi?'LinkedIn पर अर्घ को बताएं कि आपको कौन सी गणना चाहिए।':'Message Argha Mallick on LinkedIn with the calculation you need and a sample result.'}</p><ContactLinks hi={hi}/></section>}{p==='sitemap'&&paths.map(x=><a className="block" key={x} href={base+(x?'/'+x:'')||'/'}>{x||'Home'}</a>)}{p==='guides'&&Object.entries(guides).map(([x,y])=><a className="block" key={x} href={base+'/'+x}>{y}</a>)}{guides[p]&&<MDXRemote source={await readFile(p+'.mdx','utf8')}/>}</article>}</>}
 {process.env.NEXT_PUBLIC_ADS==='true'&&<aside className="h-32 text-center site">Advertisement</aside>}</main>
 <Footer base={base}/></>}
