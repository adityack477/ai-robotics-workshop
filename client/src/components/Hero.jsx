// hero section

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 overflow-hidden">
      {/* a few decorative blurred circles in the background, just for visual interest */}
      <div className="absolute -top-10 -left-10 w-72 h-72 bg-pink-400 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-300 rounded-full opacity-20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center text-white">
        <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-wide">
          ENROLLMENTS OPEN FOR SUMMER 2026
        </span>

        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-tight mb-5">
          AI & Robotics Summer Workshop
        </h1>

        <p className="max-w-2xl mx-auto text-purple-50 text-base sm:text-lg mb-8">
          A fun, hands on online workshop where kids learn the basics of
          artificial intelligence and robotics by building real mini
          projects, no prior coding experience needed.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-9 text-sm font-medium">
          <span className="bg-white/15 px-4 py-1.5 rounded-full">Ages 8 to 14</span>
          <span className="bg-white/15 px-4 py-1.5 rounded-full">4 Weeks</span>
          <span className="bg-white/15 px-4 py-1.5 rounded-full">100% Online</span>
        </div>

        <a
          href="#register"
          className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-colors"
        >
          Enroll Now
        </a>
      </div>
    </section>
  );
}

export default Hero;
