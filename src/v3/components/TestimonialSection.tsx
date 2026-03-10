import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const TestimonialSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-graphite">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-8"
        >
          Real stories from the people
        </motion.p>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-2xl md:text-4xl font-light text-dawn/90 leading-relaxed tracking-wide"
        >
          "I wanted a place to stay active and connect with others — and this club went above and beyond. The welcoming community and supportive environment made a real difference. The coaches make every session enjoyable and approachable."
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8"
        >
          <p className="font-display text-lg text-gold italic">Olivia Henderson</p>
          <p className="font-body text-xs text-dawn/50 tracking-widest uppercase mt-1">Member since 2021</p>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
