import project1 from "/src/assets/projects-photos/project1.jpg"
import project2 from "/src/assets/projects-photos/project2.jpg"
import project3 from "/src/assets/projects-photos/project3.jpg"
import project4 from "/src/assets/projects-photos/project4.jpg"
import project5 from "/src/assets/projects-photos/project5.jpg"
import project6 from "/src/assets/projects-photos/project6.jpg"
import PopupWork from "../component/PopupWork"
import { useState } from "react"

const projects = [
  { image: project1, title: "Above the Clouds",   category: "Landscape Photography",    description: "A breathtaking mountain landscape captured above the clouds during the golden sunrise.",                       tools: "Photoshop",       date: "March 2026",    button: "View Gallery" },
  { image: project2, title: "Historic Prague",     category: "Architecture Photography", description: "Exploring the timeless beauty of Prague through detailed architectural photography.",                          tools: "Adobe Lightroom", date: "January 2026",  button: "View Gallery" },
  { image: project3, title: "Studio Essentials",  category: "Product Photography",      description: "Professional studio setup showcasing photography equipment with clean commercial lighting.",                   tools: "Photoshop",       date: "February 2026", button: "View Gallery" },
  { image: project4, title: "Silent Emotions",    category: "Portrait Photography",     description: "A creative portrait session focused on natural expressions, mood, and dramatic lighting.",                     tools: "Adobe Lightroom", date: "April 2026",    button: "View Gallery" },
  { image: project5, title: "Live Concert Vibes", category: "Event Photography",        description: "Capturing unforgettable moments and vibrant energy from a live music performance.",                            tools: "Photoshop",       date: "May 2026",      button: "View Gallery" },
  { image: project6, title: "Crystal Lake",       category: "Travel Photography",       description: "A peaceful lakeside landscape highlighting nature, reflections, and outdoor adventure.",                       tools: "Adobe Lightroom", date: "June 2026",     button: "View Gallery" },
]

export default function Work() {
  const [selectProject, setSelectProject] = useState(null)

  return (
    <section id="work" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <p className="mb-2 uppercase text-sm tracking-widest text-amber-400">portfolio</p>
      <h1 className="mb-12 uppercase font-extrabold text-3xl md:text-4xl text-cyan-400 font-[Inter]">Selected Work</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {projects.map((project) => (
          <div
            key={project.title}
            onClick={() => setSelectProject(project)}
            className="group relative overflow-hidden rounded-lg border cursor-pointer transition-all duration-300 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee] "
          >
            <img src={project.image} alt={project.title} className="w-full h-60 object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">
              <p className="text-cyan-400 text-sm uppercase tracking-widest">{project.category}</p>
              <h3 className="text-amber-400 text-xl font-bold mt-2">{project.title}</h3>
              <button
                onClick={(e) => { e.stopPropagation(); setSelectProject(project) }}
                className="mt-5 px-5 py-2 border border-amber-400 text-amber-400 rounded-lg hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      <PopupWork
        key={selectProject?.title}
        project={selectProject}
        onClose={() => setSelectProject(null)}
      />
    </section>
  )
}