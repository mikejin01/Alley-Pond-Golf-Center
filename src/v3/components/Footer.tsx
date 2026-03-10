const Footer = () => {
  return (
    <footer id="contact" className="bg-graphite py-16 md:py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-4">
            <h3 className="font-display text-3xl font-light text-dawn tracking-[0.1em]">ALLEY POND GOLF CENTER</h3>
            <p className="text-fog/70 font-body font-light text-sm max-w-xs">
              Where tradition meets the perfect swing. A premier destination for those who understand the game.
            </p>
            <a
              href="mailto:inquiry@alleypond.com"
              className="text-gold hover:text-gold-light transition-colors font-body font-light text-sm mt-2"
            >
              inquiry@alleypond.com
            </a>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-body text-sm text-gold tracking-widest uppercase mb-6">Explore</h4>
            <div className="flex flex-col gap-4 font-body font-light text-fog/80 text-sm">
              <a href="#" className="hover:text-gold transition-colors">The Course</a>
              <a href="#" className="hover:text-gold transition-colors">Membership</a>
              <a href="#" className="hover:text-gold transition-colors">Clubhouse</a>
              <a href="#" className="hover:text-gold transition-colors">Events</a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-body text-sm text-gold tracking-widest uppercase mb-6">Location</h4>
            <div className="flex flex-col gap-2 font-body font-light text-fog/80 text-sm">
              <p>232-01 Northern Blvd</p>
              <p>Douglaston, NY 11362</p>
              <a href="tel:+17182259187" className="mt-4 hover:text-gold transition-colors">+1 718-225-9187</a>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-fog/10 flex flex-col md:flex-row justify-between items-center gap-4 font-body font-light text-xs text-fog/50">
          <p>
            © 2026 ALLEY POND GOLF CENTER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              PRIVACY
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              TERMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
