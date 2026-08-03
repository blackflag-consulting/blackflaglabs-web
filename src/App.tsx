import { useLayoutEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Services } from './components/Services'
import { Technologies } from './components/Technologies'

function App() {
  // SPA content mounts after the browser's initial hash scroll, so restore it.
  useLayoutEffect(() => {
    const id = window.location.hash.replace(/^#/, '')
    if (!id) return
    document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <a
        href="#main"
        className="focus:bg-brand sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Technologies />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
