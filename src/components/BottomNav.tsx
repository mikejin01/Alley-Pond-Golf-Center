const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-8 py-5 md:px-16">
        <div className="flex items-center gap-8 md:gap-12">
          <a href="#bays" className="font-display text-xs tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors">
            The Bays
          </a>
          <a href="#lessons" className="font-display text-xs tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors">
            Lessons
          </a>
          <a href="#events" className="font-display text-xs tracking-[0.2em] uppercase text-foreground hover:text-primary transition-colors">
            Events
          </a>
        </div>
        <a
          href="#book"
          className="font-display text-xs tracking-[0.2em] uppercase bg-primary text-primary-foreground px-6 py-3 hover:opacity-90 transition-opacity"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
};

export default BottomNav;
