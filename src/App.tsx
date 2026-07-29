import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'

function App() {
  return (
    <>
      <a
        href="#main"
        className="focus:bg-accent sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
      </main>
    </>
  )
}

export default App
