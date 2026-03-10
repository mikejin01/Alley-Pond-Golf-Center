import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import clubhouseImg from "@/v3/assets/clubhouse.jpg";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative h-[70vh] overflow-hidden">
      <img
        src="/venue-2.avif"
        alt="Alley Pond Golf Center clubhouse at golden hour"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-graphite/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl md:text-7xl font-light text-dawn tracking-wide leading-tight max-w-3xl"
        >
          Be part of a club that feels like home
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-sm text-dawn/60 mt-6 max-w-md"
        >
          A close-knit community of players who elevate each other on and off the course.
        </motion.p>
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 font-body text-xs tracking-[0.2em] uppercase bg-gold text-foreground px-8 py-4 hover:bg-gold-light transition-colors duration-300"
        >
          Start Your Journey
        </motion.a>
      </div>
    </section>
  );
};

export default CTASection;
