import { useState, useEffect, useRef, useCallback } from "react"
import './App.css'
import Navbar from './component/Navbar'
import Background from './component/Background'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Services from './pages/Services'
import Work from './pages/Work'
import Contact from './pages/Contact'

const pages = [Home, About, Skills, Services, Work, Contact]

export default function App() {
  const [current, setCurrent] = useState(0)
  const isScrolling = useRef(false)
  const pageRefs = useRef([])
  const touchStartY = useRef(null)

  const goTo = useCallback((index) => {
    if (index < 0 || index >= pages.length) return
    isScrolling.current = true
    setCurrent(index)
    // reset scroll للصفحة الجديدة
    setTimeout(() => {
      if (pageRefs.current[index]) pageRefs.current[index].scrollTop = 0
      isScrolling.current = false
    }, 1000)
  }, [])

  const canNavigate = (dir) => {
    const el = pageRefs.current[current]
    if (!el) return true
    const { scrollTop, scrollHeight, clientHeight } = el
    if (dir > 0) return scrollTop + clientHeight >= scrollHeight - 2
    if (dir < 0) return scrollTop <= 2
    return true
  }

  useEffect(() => {
    const handleWheel = (e) => {
      if (isScrolling.current) return
      const dir = e.deltaY > 0 ? 1 : -1
      if (!canNavigate(dir)) return
      goTo(current + dir)
    }

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchEnd = (e) => {
      if (isScrolling.current || touchStartY.current === null) return
      const delta = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(delta) < 50) return
      const dir = delta > 0 ? 1 : -1
      if (!canNavigate(dir)) return
      goTo(current + dir)
      touchStartY.current = null
    }

    window.addEventListener("wheel", handleWheel)
    window.addEventListener("touchstart", handleTouchStart)
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [current, goTo])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Background />
      <Navbar goTo={goTo} />
      {pages.map((Page, i) => (
        <div
          key={i}
          ref={(el) => (pageRefs.current[i] = el)}
          className={`absolute inset-0 overflow-y-auto transition-all duration-700 ease-in-out ${
            i === current
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 translate-y-8 invisible"
          }`}
        >
          <Page isActive={i === current} goTo={goTo} />
        </div>
      ))}
    </div>
  )
}