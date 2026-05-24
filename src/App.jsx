import { motion } from "framer-motion";

function App() {
  return (
    <div className="bg-[#090705] text-[#F5EBE0] overflow-hidden relative">

      {/* GLOBAL GLOW */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#D4A373]/5 blur-[180px] rounded-full pointer-events-none"></div>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden">

        {/* BG IMAGE */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=2070&auto=format&fit=crop"
            alt="music"
            className="w-full h-full object-cover opacity-30"
          />
        </div>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/80 to-[#090705]" />

        {/* FILM TEXTURE */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>

        {/* GOLD GLOW */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#D4A373]/10 blur-[140px] rounded-full"></div>

        {/* CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-5xl"
        >

          <p className="uppercase tracking-[8px] text-[#D4A373] text-sm mb-6">
            Tamil Retro Melody Studio
          </p>

          <h1
            className="text-7xl md:text-[120px] font-black leading-[0.9]"
            style={{
              fontFamily: "Cormorant Garamond, serif",
            }}
          >
            AADITHYA
            <br />
            MUSIC STUDIO
          </h1>

          <p className="italic text-[#D4A373] mt-6 text-2xl">
            “Echoes Of Golden Tamil Music”
          </p>

          {/* RETRO DOTS */}
          <div className="mt-10 flex justify-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#D4A373]"></div>
            <div className="w-3 h-3 rounded-full bg-[#D4A373]/50"></div>
            <div className="w-3 h-3 rounded-full bg-[#D4A373]/20"></div>
          </div>

          <p className="text-xl md:text-2xl text-[#E6CCB2] mt-10 leading-relaxed">
            Bringing timeless Tamil melodies,
            <br />
            nostalgia, and soulful performances
            <br />
            to the modern generation.
          </p>

          {/* BUTTONS */}
          <div className="flex justify-center gap-5 mt-14 flex-wrap">

            <button className="bg-[#D4A373] text-black px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition duration-300">
              Book Studio
            </button>

            <button className="border border-white/20 bg-white/5 backdrop-blur-xl px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/10 transition">
              Explore Music
            </button>

          </div>

        </motion.div>
      </section>

      {/* ABOUT SECTION */}
<section className="px-6 md:px-16 py-16 max-w-7xl mx-auto">

  <div className="grid lg:grid-cols-2 gap-10 items-center bg-gradient-to-br from-[#120D0B] to-[#1A120F] border border-[#D4A373]/10 rounded-[35px] p-8 md:p-10 relative overflow-hidden">

    {/* GOLD GLOW */}
    <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-[#D4A373]/10 blur-[100px] rounded-full"></div>

    {/* IMAGE SIDE */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="flex justify-center"
    >

      <div className="relative">

        {/* IMAGE GLOW */}
        <div className="absolute inset-0 bg-[#D4A373]/20 blur-3xl rounded-[30px] scale-95"></div>

        <img
          src="/aadithya.jpg"
          alt="aadithya"
          className="relative w-[280px] md:w-[320px] h-[360px] object-cover rounded-[30px] border border-[#D4A373]/20 shadow-2xl"
        />

        {/* LABEL */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md border border-[#D4A373]/20 px-5 py-2 rounded-full text-[#F5D7B2] text-xs tracking-[4px] uppercase whitespace-nowrap">
          Tamil Melody Artist
        </div>

      </div>

    </motion.div>

    {/* CONTENT SIDE */}
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >

      <p className="uppercase tracking-[5px] text-[#D4A373] text-sm">
        About The Artist
      </p>

      <h2
        className="text-4xl md:text-5xl font-black mt-4 leading-tight text-[#F8EFE7]"
        style={{
          fontFamily: "Cormorant Garamond, serif",
        }}
      >
        Reviving The Golden
        <br />
        Era Of Tamil Music.
      </h2>

      {/* GOLD LINE */}
      <div className="w-20 h-[2px] bg-[#D4A373] mt-6 mb-6"></div>

      <p className="text-gray-300 text-base leading-loose">
        Inspired by SPB and Ilaiyaraaja, Aadithya blends
        nostalgia, emotion, and soulful expression into
        modern musical storytelling.
      </p>

      {/* FEATURE BOXES */}
      <div className="space-y-3 mt-8">

        <div className="flex items-start gap-4 bg-black/30 border border-[#D4A373]/10 rounded-2xl p-4 hover:border-[#D4A373]/30 transition-all duration-300">

          <div className="text-xl mt-1">🎙️</div>

          <div>
            <h3 className="font-semibold text-lg">
              Live Melody Performances
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              Emotional performances inspired by timeless Tamil classics.
            </p>
          </div>

        </div>

        <div className="flex items-start gap-4 bg-black/30 border border-[#D4A373]/10 rounded-2xl p-4 hover:border-[#D4A373]/30 transition-all duration-300">

          <div className="text-xl mt-1">🎵</div>

          <div>
            <h3 className="font-semibold text-lg">
              Retro Tamil Recordings
            </h3>

            <p className="text-gray-400 text-sm mt-1">
              Vintage-inspired melody recordings and covers.
            </p>
          </div>

        </div>

      </div>

    </motion.div>

  </div>

</section>

      {/* SERVICES */}
      <section className="px-6 md:px-16 py-24 bg-[#0E0A08]">

        <div className="text-center max-w-4xl mx-auto">

          <p className="uppercase tracking-[6px] text-[#D4A373] text-sm">
            Studio Services
          </p>

          <h2
            className="text-5xl md:text-6xl font-black mt-6"
            style={{
              fontFamily: "Cormorant Garamond, serif",
            }}
          >
            Crafted For Melody Lovers
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-20 max-w-7xl mx-auto">

          {/* CARD 1 */}
          <div className="bg-[#161314] border border-[#D4A373]/10 rounded-[35px] overflow-hidden hover:-translate-y-2 transition-all duration-500">

            <img
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop"
              alt="music class"
              className="w-full h-72 object-cover"
            />

            <div className="p-8">

              <h3
                className="text-3xl font-black"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                }}
              >
                Music Classes
              </h3>

              <p className="text-gray-400 mt-5 leading-relaxed">
                Learn soulful Tamil melodies and classical singing styles.
              </p>

            </div>

          </div>

          {/* CARD 2 */}
          <div className="bg-[#161314] border border-[#D4A373]/10 rounded-[35px] overflow-hidden hover:-translate-y-2 transition-all duration-500">

            <img
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop"
              alt="recording"
              className="w-full h-72 object-cover"
            />

            <div className="p-8">

              <h3
                className="text-3xl font-black"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                }}
              >
                Recording Sessions
              </h3>

              <p className="text-gray-400 mt-5 leading-relaxed">
                Vintage-inspired Tamil retro melody recording sessions.
              </p>

            </div>

          </div>

          {/* CARD 3 */}
          <div className="bg-[#161314] border border-[#D4A373]/10 rounded-[35px] overflow-hidden hover:-translate-y-2 transition-all duration-500">

            <img
              src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?q=80&w=2070&auto=format&fit=crop"
              alt="live performance"
              className="w-full h-72 object-cover"
            />

            <div className="p-8">

              <h3
                className="text-3xl font-black"
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                }}
              >
                Live Performances
              </h3>

              <p className="text-gray-400 mt-5 leading-relaxed">
                Emotional live performances celebrating Tamil classics.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="py-28 px-6 text-center relative">

        <div className="absolute inset-0 bg-[#120D0B]"></div>

        <div className="relative z-10 max-w-5xl mx-auto">

          <h2
            className="text-5xl md:text-7xl leading-relaxed"
            style={{
              fontFamily: "Cormorant Garamond, serif",
            }}
          >
            “Music Is Not Just Heard.
            <br />
            It Is Remembered.”
          </h2>

        </div>

      </section>

      {/* CONTACT */}
      <section className="px-6 md:px-16 py-24">

        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#161314] to-[#221814] border border-white/10 rounded-[40px] p-14 text-center">

          <p className="uppercase tracking-[6px] text-[#D4A373] text-sm">
            Connect
          </p>

          <h2
            className="text-5xl md:text-6xl font-black mt-6"
            style={{
              fontFamily: "Cormorant Garamond, serif",
            }}
          >
            Book Your Musical Experience
          </h2>

          <p className="text-gray-400 text-lg leading-loose mt-8 max-w-3xl mx-auto">
            Collaborations, live performances, studio sessions, and retro
            Tamil melody experiences.
          </p>

          <div className="flex justify-center gap-5 mt-12 flex-wrap">

            <button className="bg-[#D4A373] text-black px-8 py-4 rounded-xl text-lg font-bold hover:scale-105 transition">
              Contact Studio
            </button>

            <a
              href="https://www.instagram.com/aadithya.sm"
              target="_blank"
              className="border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white hover:text-black transition"
            >
              Instagram
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 text-center text-gray-400 bg-[#0E0A08]">

        <h2
          className="text-4xl font-black text-[#F5EBE0]"
          style={{
            fontFamily: "Cormorant Garamond, serif",
          }}
        >
          AADITHYA MUSIC STUDIO
        </h2>

        <p className="mt-6">
          Inspired by timeless Tamil melodies and soulful performances.
        </p>

        <p className="mt-3 text-sm text-gray-500">
          Designed with retro cinematic Tamil aesthetics.
        </p>

      </footer>

    </div>
  );
}

export default App;