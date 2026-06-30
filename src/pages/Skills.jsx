import { useState, useEffect } from "react"

const stats = [
  { value: 120, label: "Projects done" },
  { value: 85,  label: "Happy clients" },
  { value: 12,  label: "Awards won" },
  { value: 7,   label: "Years Active" },
]

const skillsPhoto = [
  { name: "Portrait",  level: 95, color: "oklch(78.9% 0.154 211.53)" },
  { name: "Wedding",   level: 90, color: "oklch(78.9% 0.154 211.53)" },
  { name: "Landscape", level: 85, color: "oklch(78.9% 0.154 211.53)" },
  { name: "Street",    level: 80, color: "oklch(78.9% 0.154 211.53)" },
  { name: "Events",    level: 92, color: "oklch(78.9% 0.154 211.53)" },
]

function CountUp({ target, duration = 2000, start }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) {
      setCount(0)
      return
    }
    let startTime = null
    let frame

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(elapsed * elapsed * target))
      if (elapsed < 1) {
        frame = requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [start, target, duration])

  return count
}

export default function Skills({ isActive }) {
  const statsStyle = "border p-5 md:p-7 text-center uppercase rounded-lg transition-all duration-300 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] bg-amber-400"
  const statsNumber = "font-extrabold text-3xl md:text-4xl mb-2.5"
  const statsTitle  = "font-bold text-xs"

  const [progress, setProgress] = useState(skillsPhoto.map(() => 0))

  useEffect(() => {
    setProgress(isActive ? skillsPhoto.map((s) => s.level) : skillsPhoto.map(() => 0))
  }, [isActive])

  return (
    <section id="skills" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <p className="text-center mb-3 uppercase text-sm tracking-widest text-amber-400">Numbers</p>
      <h1 className="text-center mb-12 text-4xl md:text-5xl text-cyan-400 font-bold uppercase">The Stats</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl">
        {stats.map((stat) => (
          <div key={stat.label} className={statsStyle}>
            <p className={statsNumber}><CountUp target={stat.value} start={isActive} /></p>
            <p className={statsTitle}>{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col mt-10 w-full max-w-2xl gap-4">
        {skillsPhoto.map((skill, index) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1.5">
              <span className="text-sm text-amber-400 font-bold">{skill.name}</span>
              <span className="text-sm text-cyan-400 font-bold">{skill.level}%</span>
            </div>
            <div className="w-full h-2 bg-amber-400 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{ width: `${progress[index]}%`, backgroundColor: skill.color, transition: "width 2s ease-out" }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}