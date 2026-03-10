import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "The Course", href: "#course" },
  { label: "Experience", href: "#experience" },
  { label: "3D View", href: "/3d-view" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 transition-colors duration-300 ${scrolled ? "bg-graphite/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
        <a href="/" className="flex items-center gap-2 group">
          <span className="font-display text-2xl tracking-[0.1em] text-white group-hover:text-gold transition-colors duration-300">
            ALLEY POND GOLF CENTER
          </span>
        </a>
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-xs tracking-[0.2em] uppercase text-white/80 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#membership"
            className="font-body text-xs tracking-[0.15em] uppercase bg-gold text-foreground px-5 py-2.5 hover:bg-gold-light transition-colors duration-300"
          >
            Join Us
          </a>
        </div>
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden font-display text-xl text-white"
          aria-label="Open menu"
        >
          SW
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-graphite flex flex-col items-center justify-center"
          >
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6 font-body text-sm tracking-widest text-dawn/70 hover:text-gold transition-colors"
            >
              CLOSE
            </button>
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="font-display text-4xl font-light tracking-[0.1em] text-dawn/90 hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
