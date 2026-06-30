import { FaFacebook, FaLinkedin, FaWhatsapp, FaTwitter } from "react-icons/fa"

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col gap-5 items-center justify-center text-center px-6 py-20">
      <p className="uppercase text-sm tracking-widest text-amber-400">Talk to me</p>
      <p className="text-2xl md:text-3xl font-extrabold font-[Inter] uppercase text-cyan-400">Start A Work</p>
      <p className="capitalize text-sm text-gray-500 max-w-sm">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi, iste!
      </p>
      <a
        href="mailto:Welcome@jenliex.pho"
        className="text-2xl sm:text-3xl md:text-5xl font-[Inter] text-cyan-400 font-extrabold hover:text-amber-300 transition-colors duration-300 break-all"
      >
        Welcome@jenliex.pho
      </a>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-3.5 mt-6 w-full max-w-lg"
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Your Name"
            className="flex-1 text-white border-amber-400 hover:border-cyan-400 border bg-transparent outline-none px-6 py-2 rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="flex-1 text-white border-amber-400 hover:border-cyan-400 border bg-transparent outline-none px-6 py-2 rounded-lg"
          />
        </div>
        <textarea
          rows={4}
          placeholder="Tell me about your project..."
          className="w-full text-white border-amber-400 hover:border-cyan-400 border bg-transparent outline-none rounded-lg px-4 py-2 resize-none"
        />
        <button className="border py-2 rounded-lg cursor-pointer bg-amber-300 hover:bg-cyan-300 hover:text-black border-amber-300 hover:border-cyan-300 transition-all duration-300 font-medium">
          Send Message
        </button>

        <div className="flex items-center justify-center gap-5 mt-4">
          <a href="" className="border rounded-lg p-2 border-amber-400 text-cyan-400 hover:text-blue-500 hover:border-blue-500 transition-colors duration-300"><FaFacebook size={22} /></a>
          <a href="" className="border rounded-lg p-2 border-amber-400 text-cyan-400 hover:text-blue-400 hover:border-blue-400 transition-colors duration-300"><FaLinkedin size={22} /></a>
          <a href="" className="border rounded-lg p-2 border-amber-400 text-cyan-400 hover:text-green-400 hover:border-green-400 transition-colors duration-300"><FaWhatsapp size={22} /></a>
          <a href="" className="border rounded-lg p-2 border-amber-400 text-cyan-400 hover:text-sky-400 hover:border-sky-400 transition-colors duration-300"><FaTwitter size={22} /></a>
        </div>
      </form>
    </section>
  )
}
