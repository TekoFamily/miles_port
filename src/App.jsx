import './styles/globals.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Process from './sections/Process'
import Cases from './sections/Cases'
import Tools from './sections/Tools'
import Contact from './sections/Contact'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Cases />
        <Tools />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
