import { useEffect, useState } from 'react'
import { SectionNav } from './SectionNav'

const quotes = ['Welcome', 'Bem-Vindo']

export function Welcome() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const fadeOutTimer = setTimeout(() => setVisible(false), 1000)
    const nextTimer = setTimeout(() => {
      setIndex((current) => (current + 1) % quotes.length)
      setVisible(true)
    }, 2000)

    return () => {
      clearTimeout(fadeOutTimer)
      clearTimeout(nextTimer)
    }
  }, [index])

  return (
    <section id="welcome">
      <div className="container-fluid h-100">
        <div className="row h-25 justify-content-md-center align-items-center"></div>
        <div className="row h-50 justify-content-md-center align-items-center">
          <h1 className={`quote ${visible ? 'quote-visible' : 'quote-hidden'}`}>
            {quotes[index]}
          </h1>
        </div>
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#about" label="About Me" direction="down" />
        </div>
      </div>
    </section>
  )
}
