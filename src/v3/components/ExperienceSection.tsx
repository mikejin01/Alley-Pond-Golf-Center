import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  { title: "Coaches who get you", desc: "Personalized instruction from PGA-certified professionals who understand your goals." },
  { title: "Vibe-driven community", desc: "Connect with players who share your passion for the game and the lifestyle." },
  { title: "Not just matches — experiences", desc: "From twilight rounds to exclusive tournaments, every visit is memorable." },
  { title: "Spaces that elevate your game", desc: "State-of-the-art practice facilities, simulators, and the finest greens." },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl md:text-6xl font-light tracking-wide text-foreground leading-tight mb-12"
            >
              Built for players who want more than a match
            </motion.h2>

            <div className="space-y-0">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border-t border-border py-6 group cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl md:text-2xl font-light text-foreground group-hover:text-gold transition-colors">
                      {exp.title}
                    </h3>
                    <span className="text-gold text-lg transition-transform group-hover:translate-x-1">→</span>
                  </div>
                  <p className="font-body text-xs text-muted-foreground mt-2 max-w-md leading-relaxed">
                    {exp.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative overflow-hidden aspect-[4/5] lg:aspect-auto"
          >
            <img
              src="/venue-2.avif"
              alt="Golfers enjoying a round on the course"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 bg-gold text-foreground font-body text-[10px] tracking-[0.15em] uppercase px-4 py-2">
              Golf Camp — Open
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
