const FooterInfo = () => {
  return (
    <footer className="border-t border-border py-12 px-8 md:px-16 mb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a href="#" className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            Cookie
          </a>
          <a href="#" className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            Terms
          </a>
          <a href="#" className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors">
            Privacy
          </a>
        </div>
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          2026 © Greensward. All rights reserved
        </p>
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          London, UK
        </p>
      </div>

      {/* Large brand footer */}
      <div className="text-center mt-16">
        <h2 className="font-display text-sm tracking-[0.4em] uppercase text-foreground">
          Greensward
        </h2>
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">
          Est. 1997 — Golf Society
        </p>
      </div>
    </footer>
  );
};

export default FooterInfo;
