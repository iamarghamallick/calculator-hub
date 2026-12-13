import './style.css'
import {Inter,Manrope} from 'next/font/google'

const body = Inter({ subsets: ['latin'] })
const head = Manrope({ subsets: ['latin'], variable: '--head' })

export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{document.documentElement.lang=/^\\/hi(\\/|$)/.test(location.pathname)?'hi':'en';document.documentElement.dataset.theme=localStorage.theme||'system';if(new URLSearchParams(location.search).has('embed'))document.documentElement.dataset.embed='1'}catch{}`}}/></head><body id="top" className={body.className+' '+head.variable}>{children}</body></html>}
