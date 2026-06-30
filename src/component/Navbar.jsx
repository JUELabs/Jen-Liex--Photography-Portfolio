import { useState } from "react"

export default function Navbar({ goTo }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { label: "Home",    index: 0 },
    { label: "About",   index: 1 },
    { label: "Work",    index: 4 },
    { label: "Contact", index: 5 },
  ]

  const handleGoTo = (index) => {
    goTo(index)
    setMenuOpen(false)
  }

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between md:justify-evenly">

        {/* Desktop links right — hidden on mobile */}
        <ul className="hidden md:flex text-amber-300 gap-6 text-sm uppercase tracking-widest font-medium">
          {links.slice(0, 2).map((link) => (
            <li key={link.label} className="hover:bg-gray-700 px-2.5 py-1 rounded-lg hover:text-cyan-400 transition cursor-pointer">
              <a onClick={() => handleGoTo(link.index)}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* Logo */}
        <a
          onClick={() => handleGoTo(0)}
          className="text-cyan-400 text-xl font-[Inter] font-extrabold tracking-widest uppercase cursor-pointer"
        >
          Jen Liex
        </a>

        {/* Desktop links left — hidden on mobile */}
        <ul className="hidden md:flex text-amber-300 gap-6 text-sm uppercase tracking-widest font-medium">
          {links.slice(2).map((link) => (
            <li key={link.label} className="hover:bg-gray-700 px-2.5 py-1 rounded-lg hover:text-cyan-400 transition cursor-pointer">
              <a onClick={() => handleGoTo(link.index)}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* Hamburger button — visible on mobile only */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-1"
        >
          <span className={`block h-0.5 w-6 bg-amber-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-amber-300 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-amber-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-black/90 backdrop-blur-sm transition-all duration-500 md:hidden
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {links.map((link) => (
          <a
            key={link.label}
            onClick={() => handleGoTo(link.index)}
            className="text-2xl uppercase tracking-widest font-extrabold text-amber-300 hover:text-cyan-400 transition cursor-pointer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}