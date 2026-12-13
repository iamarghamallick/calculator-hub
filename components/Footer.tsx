import Image from 'next/image'
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { profile, publicEmail } from '../config/profile'
import { categories } from '../config/site'
import Consent from './Consent'

export function ContactLinks({ hi = false }: { hi?: boolean }) {
  return (
    <div className="hub-social">
      {(['github', 'linkedin'] as const).map(key => (
        <a key={key} href={profile[key]} target="_blank" rel="noopener noreferrer">
          {key === 'github' ? 'GitHub' : 'LinkedIn'}
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ))}
      {publicEmail && <a href={'mailto:' + publicEmail}><Mail size={16} aria-hidden="true" />{hi ? 'ईमेल' : 'Email'}</a>}
    </div>
  )
}

const labels: Record<string, string[]> = {
  finance: ['Finance & salary', 'वित्त और वेतन'], student: ['Student', 'शिक्षा'],
  everyday: ['Everyday', 'रोज़मर्रा'], shopping: ['Shopping', 'खरीदारी'],
  general: ['General', 'सामान्य'], lifestyle: ['Lifestyle', 'जीवनशैली'],
  guides: ['Guides', 'गाइड'], about: ['About', 'परिचय'], contact: ['Contact', 'संपर्क'],
  sitemap: ['Sitemap', 'साइटमैप'], privacy: ['Privacy policy', 'गोपनीयता नीति'],
  terms: ['Terms', 'शर्तें'], disclaimer: ['Disclaimer', 'अस्वीकरण'],
}

export default function Footer({ base = '' }: { base?: string }) {
  const hi = base === '/hi'
  const link = (key: string) => (
    <a key={key} href={base + '/' + (categories.includes(key) ? 'category/' : '') + key}>
      {labels[key]?.[hi ? 1 : 0] || key}
    </a>
  )
  return (
    <footer className="site hub-footer" lang={hi ? 'hi' : 'en'}>
      <div className="hub-inner">
        <div className="hub-columns">
          <div className="hub-intro">
            <a className="hub-logo" href={base || '/'}>
              <Image src="/icon192.png" width={40} height={40} alt="" /> Calculator Hub
            </a>
            <p>{hi ? 'पढ़ाई, बजट और रोज़मर्रा के लिए मुफ़्त कैलकुलेटर। सभी गणनाएँ आपके ब्राउज़र में होती हैं।' : 'Free calculators for your studies, budget and everyday decisions. Calculations run in your browser.'}</p>
            <p>
              {hi ? '❤️ और AI की मदद से बनाया गया' : 'Built with ❤️ & AI by'}{' '}
              <b>{profile.name}</b>
            </p>
            <ContactLinks hi={hi} />
          </div>
          <div><h2>{hi ? 'श्रेणियाँ' : 'Categories'}</h2>{categories.map(link)}</div>
          <div><h2>{hi ? 'और देखें' : 'Explore'}</h2>
            {['guides', 'about', 'contact', 'sitemap'].map(link)}
            <a href={publicEmail ? 'mailto:' + publicEmail + '?subject=Calculator%20suggestion' : base + '/contact#suggest'}>
              {hi ? 'सुझाव दें' : 'Suggest a calculator'}
            </a>
          </div>
          <div><h2>{hi ? 'नीतियाँ' : 'Policies'}</h2>{['privacy', 'terms', 'disclaimer'].map(link)}</div>
        </div>
        <div className="hub-baseline">
          <span>© {new Date().getUTCFullYear()} Calculator Hub</span>
          <Consent />
          <a href="#top">{hi ? 'ऊपर जाएँ' : 'Back to top'} <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
