import { useEffect, useState } from "react"

export default function PopupWork({ project, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => onClose(), 1000)
  }

  if (!project) return null

  const transition = { transition: "opacity 1s ease, transform 1s ease" }

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4"
      style={{ ...transition, opacity: visible ? 1 : 0 }}
      onClick={handleClose}
    >
      <div
        className="bg-[#0a101f] text-white w-full max-w-3xl rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto"
        style={{ ...transition, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={project.image} alt={project.title} className="w-full h-48 sm:h-60 object-cover" />
        <div className="mt-6 p-5 sm:p-6">
          <p className="border border-cyan-400/40 w-fit px-2 py-1 rounded-lg mb-2 text-xs text-cyan-400 bg-gray-800">{project.category}</p>
          <h1 className="text-2xl sm:text-3xl font-bold mb-3 text-amber-400">{project.title}</h1>
          <p className="text-sm text-gray-400">{project.description}</p>
          <div className="flex my-6 border-2 border-cyan-400 justify-between px-6 sm:px-10 py-2 rounded-md text-sm">
            <div>
              <p className="text-amber-400 font-bold text-xs">Tools</p>
              <p className="font-extrabold mt-2 text-cyan-400">{project.tools}</p>
            </div>
            <div>
              <p className="text-amber-400 font-bold text-xs">Date</p>
              <p className="font-extrabold mt-2 text-cyan-400">{project.date}</p>
            </div>
          </div>
          <div className="flex justify-between">
            <button className="bg-amber-400 text-black py-1.5 px-4 text-base font-bold rounded-md hover:bg-cyan-500 hover:text-white transition cursor-pointer">
              {project.button}
            </button>
            <button
              onClick={handleClose}
              className="border border-white/20 text-white py-1.5 px-4 rounded-md font-bold hover:bg-amber-400 hover:text-black hover:border-amber-400 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}