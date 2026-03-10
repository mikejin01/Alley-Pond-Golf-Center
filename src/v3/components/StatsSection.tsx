import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "810+", label: "Active Members", description: "A thriving community of passionate golfers" },
  { value: "98%", label: "Satisfaction Rate", description: "Members who recommend us to friends" },
  { value: "20+", label: "Certified Coaches", description: "World-class professionals at your service" },
  { value: "36", label: "Championship Holes", description: "Two signature courses to master" },
];

const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display text-2xl md:text-3xl font-light text-foreground/80 max-w-2xl leading-relaxed tracking-wide mb-16"
        >
          Whether you're here for the challenge, the focus, or the camaraderie — this is where your game finds its home.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border-t border-border pt-6"
            >
              <span className="font-display text-4xl md:text-5xl font-light text-gold">{stat.value}</span>
              <h3 className="font-body text-xs tracking-[0.15em] uppercase text-foreground mt-3 mb-2">{stat.label}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
