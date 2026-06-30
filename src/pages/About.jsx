import aboutImg from "/src/assets/charlie-about.jpg";

export default function About() {
  const liStyle = "text-sm px-4 py-1.5 bg-gray-800 font-bold border-2 border-amber-300 text-cyan-400 rounded-md";
  return (
    <section id="about" className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6 py-20">
      <div className="relative rounded-xl border-2 border-t-cyan-400 border-l-amber-400 border-b-amber-400 border-r-cyan-400 animate-pulse mr-6">
        {/* Top Glow */}
        <div className="absolute inset-0 rounded-xl shadow-[0_-15px_40px_rgba(34,211,238,.8)]"></div>
        {/* Bottom Glow */}
        <div className="absolute inset-0 rounded-xl shadow-[0_15px_40px_rgba(251,191,36,.8)]"></div>
        <img
          src={aboutImg}
          alt="about"
          className="w-48 sm:w-64 md:w-60 rounded-xl object-cover"
        />
      </div>
      <div className="max-w-xl text-center md:text-left">
        <p className="uppercase text-sm tracking-widest text-amber-300">who i am</p>
        <p className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-1 mb-7 leading-[1.1]">
          <span className="text-cyan-400">Portrait,</span>
          <br />
          <span className="text-amber-400">Wedding</span>
        </p>
        <p className="text-sm md:text-base text-gray-500">
          I'm a versatile photographer with a passion for capturing the world in all its forms — from intimate portraits and joyful weddings to vast landscapes and raw street moments. Every frame tells a story, and I'm here to tell yours.
        </p>
        <p className="my-7 text-sm md:text-base text-gray-500">
          I'm a passionate photographer with an eye for light, emotion, and detail. Every shot I take is a story waiting to be told.
        </p>
        <ul className="flex flex-wrap gap-2.5 justify-center md:justify-start">
          <li className={liStyle}>Portrait</li>
          <li className={liStyle}>Wedding</li>
          <li className={liStyle}>Landscape</li>
          <li className={liStyle}>Street</li>
          <li className={liStyle}>Events</li>
        </ul>
      </div>
    </section>
  )
}
