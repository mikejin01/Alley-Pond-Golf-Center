import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/venue-1.avif"
          alt="Alley Pond Golf Center pristine venue"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-graphite/60 via-graphite/40 to-graphite/80" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-end h-full px-6 md:px-16 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tight text-white text-center leading-[0.9] [text-shadow:_0_2px_10px_rgb(0_0_0_/_40%)]">
            Elevate your game
            <br />
            <span className="text-gold italic">with us today</span>
          </h1>
          <p className="font-body text-sm text-white/80 text-center mt-6 max-w-md leading-relaxed [text-shadow:_0_1px_5px_rgb(0_0_0_/_40%)]">
            Unlock your full potential on the course with premium coaching,
            world-class facilities, and a community of passionate players.
          </p>
          <div className="flex gap-4 mt-8">
            <a
              href="#membership"
              className="font-body text-xs tracking-[0.2em] uppercase bg-gold text-foreground px-7 py-3.5 hover:bg-gold-light transition-colors duration-300"
            >
              Explore Membership
            </a>
            <a
              href="#course"
              className="font-body text-xs tracking-[0.2em] uppercase border border-white/30 text-white px-7 py-3.5 hover:border-gold hover:text-gold transition-colors duration-300 backdrop-blur-sm"
            >
              The Course
            </a>
          </div>

          <div className="mt-12 w-48 h-[1px] overflow-hidden">
            <div className="h-full bg-gold animate-trajectory" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-px h-12 bg-dawn/30 mx-auto mb-2 animate-pulse" />
        <span className="font-body text-[10px] tracking-[0.3em] uppercase text-dawn/40">Scroll</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
