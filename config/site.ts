import {tools} from './registry'
export const origin=process.env.NEXT_PUBLIC_SITE_URL||'https://calculator.example'
export const email=process.env.NEXT_PUBLIC_EMAIL||'hello@calculator.example'
export const categories=Array.from(new Set(tools.map(t=>t.category)))
export const pages=['about','contact','privacy','terms','disclaimer','sitemap','guides','guides/emi','guides/salary','guides/cgpa']
export const paths=['',...tools.map(t=>t.slug),...categories.map(c=>'category/'+c),...pages]
export function alternates(p:string,hi:boolean){
 const en=origin+'/'+p,h=origin+'/hi'+(p?'/'+p:'')
 return {canonical:hi?h:en,languages:{en,hi:h,'x-default':en}}
}
