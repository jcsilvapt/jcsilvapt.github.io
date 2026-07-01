import { useEffect } from 'react'
import AOS from 'aos'
import { About } from './components/About'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Welcome } from './components/Welcome'

function App() {
  useEffect(() => {
    AOS.init()
  }, [])

  return (
    <>
      <Welcome />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Footer />
    </>
  )
}

export default App
