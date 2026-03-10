import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const plans = [
  {
    name: "Starter Pass",
    price: "$79",
    period: "/month",
    desc: "Perfect for beginners",
    features: ["Weekend access", "Practice facilities", "Pro shop discount", "1 guest pass/month"],
    highlighted: false,
  },
  {
    name: "Club Member",
    price: "$149",
    period: "/month",
    desc: "Ideal for regular players",
    features: ["Full week access", "Unlimited range", "Group lessons included", "4 guest passes/month"],
    highlighted: true,
  },
  {
    name: "Premier Member",
    price: "$249",
    period: "/month",
    desc: "For the passionate golfer",
    features: ["Priority tee times", "Private coaching", "Clubhouse lounge access", "Unlimited guests"],
    highlighted: false,
  },
  {
    name: "Pay Per Play",
    price: "$25",
    period: "+/round",
    desc: "No strings attached",
    features: ["Walk-in flexibility", "Equipment rental available", "Range access included", "No commitment"],
    highlighted: false,
  },
];

const MembershipSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="membership" ref={ref} className="py-24 md:py-32 px-6 md:px-16 bg-dawn">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-wide text-foreground">
            Membership Plans
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-4 max-w-lg mx-auto">
            Whether you're starting your first day or chasing your next club championship, there's a path for you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`p-6 flex flex-col ${
                plan.highlighted
                  ? "bg-graphite text-dawn"
                  : "bg-background border border-border"
              }`}
            >
              <p className={`font-body text-[10px] tracking-[0.2em] uppercase ${
                plan.highlighted ? "text-gold" : "text-muted-foreground"
              }`}>
                {plan.name}
              </p>
              <p className={`font-body text-xs mt-1 ${
                plan.highlighted ? "text-dawn/60" : "text-muted-foreground"
              }`}>
                {plan.desc}
              </p>
              <div className="mt-4 mb-6">
                <span className={`font-display text-4xl font-light ${
                  plan.highlighted ? "text-dawn" : "text-foreground"
                }`}>
                  {plan.price}
                </span>
                <span className={`font-body text-xs ${
                  plan.highlighted ? "text-dawn/50" : "text-muted-foreground"
                }`}>
                  {plan.period}
                </span>
              </div>
              <a
                href="#contact"
                className={`block text-center font-body text-xs tracking-[0.15em] uppercase py-3 mb-6 transition-colors duration-300 ${
                  plan.highlighted
                    ? "bg-gold text-foreground hover:bg-gold-light"
                    : "border border-border text-foreground hover:border-gold hover:text-gold"
                }`}
              >
                Get Started
              </a>
              <ul className="space-y-2.5 mt-auto">
                {plan.features.map((f) => (
                  <li key={f} className={`font-body text-xs flex items-center gap-2 ${
                    plan.highlighted ? "text-dawn/70" : "text-muted-foreground"
                  }`}>
                    <span className="text-gold text-sm">✓</span> {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;
