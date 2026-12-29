import React from 'react'
import { useTheme } from './hooks/useTheme'

import Navbar            from './components/Navbar'
import Hero              from './components/Hero'
import About             from './components/About'
import Experience        from './components/Experience'
import Projects          from './components/Projects'
import Skills            from './components/Skills'
import ActivityContainer from './features/coding-activity/ActivityContainer'
import Certifications    from './components/Certifications'
import BeyondCode        from './components/BeyondCode'
import Education         from './components/Education'
import Contact           from './components/Contact'
import Footer            from './components/Footer'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="app">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <ActivityContainer />
        <Certifications />
        <BeyondCode />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
