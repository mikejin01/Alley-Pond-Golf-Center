import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  { title: "Private Fairway Practice", subtitle: "Exclusive access", image: "/venue-1.avif" },
  { title: "Team-Building Sessions", subtitle: "Professional coaching", image: "/venue-2.avif" },
  { title: "Social Leagues & Tournaments", subtitle: "Competitive play", image: "/venue-3.avif" },
  { title: "The Clubhouse Lounge", subtitle: "Unwind in style", image: "/venue-4.avif" },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="course" ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-dawn">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-light tracking-wide text-foreground leading-tight"
          >
            Why choose
            <br />
            Alley Pond Golf Center
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-body text-sm text-muted-foreground max-w-sm mt-6 md:mt-0 leading-relaxed"
          >
            Whether you're a weekend golfer or chasing a low handicap, our facilities, coaching, and community make every visit worthwhile.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden aspect-[3/4] cursor-pointer"
            >
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-body text-[10px] tracking-[0.2em] uppercase text-gold mb-1">{feature.subtitle}</p>
                <h3 className="font-display text-xl font-light text-dawn tracking-wide">{feature.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
