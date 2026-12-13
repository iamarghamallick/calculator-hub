import { Directory, Header } from '../components/Directory'
import Footer from '../components/Footer'

export default function Missing() {
  return <>
    <Header base="" p="" />
    <main>
      <h1>404 · Page not found</h1>
      <a href="/">Home</a>
      <Directory modal />
    </main>
    <Footer />
  </>
}
