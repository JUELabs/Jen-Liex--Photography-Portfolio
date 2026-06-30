export default function Home({ goTo }) {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="relative flex items-center gap-4 text-amber-300">
        <div className="home-dash-left"></div>
        <p className="uppercase tracking-widest text-xs md:text-sm">Creative Photographer</p>
      </div>
      <h1 className="text-5xl font-[Plus_Jakarta_Sans] bg-gradient-to-r from-amber-400 via-cyan-300 to-cyan-400 bg-clip-text text-transparent sm:text-7xl md:text-9xl uppercase font-extrabold tracking-[2px] pt-4 pb-5">
        Jen Liex
      </h1>
      <p className="max-w-xl text-center text-sm md:text-base text-gray-300">
        Hi, I'm Jen Liex — a <span className="text-amber-300">Photographer.</span> I shoot everything, miss nothing.
      </p>
      <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
        <button
          onClick={() => goTo(4)}
          className="px-10 py-4 uppercase bg-amber-300 text-black font-bold rounded-lg cursor-pointer w-full sm:w-auto hover:bg-cyan-400 transition-colors duration-300"
        >
          View Projects
        </button>
        <button
          onClick={() => goTo(5)}
          className="px-10 py-4 border rounded-md opacity-70 hover:opacity-100 text-amber-300 hover:text-cyan-300 hover:border-cyan-300 uppercase transition-all duration-300 w-full sm:w-auto"
        >
          Get in Touch
        </button>
      </div>
    </section>
  )
}