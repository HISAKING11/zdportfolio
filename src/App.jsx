import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { CSSTransition, TransitionGroup } from 'react-transition-group'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Project from './components/Project.jsx'
import Resume from './components/Resume.jsx'
import initTubesCursor from './bg.js'
import './App.css'

function Home() {
  const canvasRef = useRef(null)

  useEffect(() => {
    let cleanup
    let isMounted = true

    initTubesCursor(canvasRef.current).then((dispose) => {
      if (!isMounted && typeof dispose === 'function') {
        dispose()
        return
      }

      cleanup = dispose
    })

    return () => {
      isMounted = false
      if (typeof cleanup === 'function') {
        cleanup()
      }
    }
  }, [])

  return (
    <div id="app">
      <canvas id="canvas" ref={canvasRef} />
      <section className="hero">
        <p className="hero-eyebrow">Creative Developer</p>
        <h1>Ramdinmawia Zadeng</h1>
        <h2>Portfolio</h2>
        <a className="scroll-link" href="#sections">
          Scroll to explore
        </a>
      </section>

      <section className="sections" id="sections">
        <div className="section-grid">
          <Link className="section-card" to="/component/about" aria-label="About">
            About
          </Link>

          <Link className="section-card" to="/component/projects" aria-label="Projects">
            Projects
          </Link>

          <Link className="section-card" to="/component/contact" aria-label="Contact">
            Contact
          </Link>

          <Link className="section-card" to="/component/resume" aria-label="Resume">
            Resume
          </Link>
        </div>
      </section>
    </div>
  )
}

function App() {
  const location = useLocation()
  const routeRef = useRef(null)

  return (
    <TransitionGroup className="route-transition">
      <CSSTransition
        key={location.pathname}
        classNames="fade"
        timeout={300}
        nodeRef={routeRef}
      >
        <div ref={routeRef} className="route-view">
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/component/about" element={<About />} />
            <Route path="/component/projects" element={<Project />} />
            <Route path="/component/contact" element={<Contact />} />
            <Route path="/component/resume" element={<Resume />} />
          </Routes>
        </div>
      </CSSTransition>
    </TransitionGroup>
  )
}

export default App
