import {
  FaCamera, FaVideo, FaImage,
  FaPeopleGroup, FaWandMagicSparkles, FaPrint,
} from "react-icons/fa6"

export default function Services() {
  const services = [
    { icon: <FaCamera />,            title: "Portrait Photography", description: "Capture natural and professional portraits with creative lighting and composition." },
    { icon: <FaPeopleGroup />,       title: "Event Photography",    description: "Document weddings, parties, and corporate events with stunning memorable shots." },
    { icon: <FaVideo />,             title: "Videography",          description: "Create cinematic videos for personal, commercial, and promotional projects." },
    { icon: <FaImage />,             title: "Photo Retouching",     description: "Enhance photos with professional editing, color correction, and detailed retouching." },
    { icon: <FaWandMagicSparkles />, title: "Creative Editing",     description: "Transform ordinary images into eye-catching visual stories with artistic effects." },
    { icon: <FaPrint />,             title: "Print Services",       description: "Deliver high-quality printed photos and albums with premium finishing options." },
  ]

  return (
    <section id="services" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <p className="mb-2 uppercase text-sm tracking-widest text-cyan-400">What i do</p>
      <h1 className="mb-12 uppercase font-extrabold text-3xl md:text-4xl text-amber-400 font-[Inter]">Services</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        {services.map((service) => (
          <div
            key={service.title}
            className="border p-7 rounded-lg transition-all duration-300 hover:-translate-y-3 bg-gray-500/30 hover:border-cyan-400 hover:shadow-[0_0_20px_#22d3ee]"
          >
            <p className="text-3xl mb-2 border w-fit p-2 rounded-lg bg-amber-400 text-black">{service.icon}</p>
            <h2 className="font-bold mb-2 text-cyan-400">{service.title}</h2>
            <p className="text-xs text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
