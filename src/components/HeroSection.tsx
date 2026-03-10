import heroImage from "@/assets/hero-golfer.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <img
        src={heroImage}
        alt="Golfer silhouette in a dramatic indoor simulator bay"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

      {/* Logo / brand at top */}
      <div className="absolute top-8 left-0 right-0 flex justify-center">
        <div className="text-center">
          <h1 className="font-display text-sm tracking-[0.4em] uppercase text-foreground">
            Greensward
          </h1>
          <p className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">
            Est. 1997 — Golf Society
          </p>
        </div>
      </div>

      {/* Hero text at bottom */}
      <div className="absolute bottom-32 left-0 right-0 flex flex-col items-center px-8">
        <h2 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase tracking-tight text-foreground text-center leading-[0.9]">
          Tradition<br />on the tee
        </h2>
        <p className="font-body text-sm text-muted-foreground text-center mt-6 max-w-md leading-relaxed">
          Those who come here do so regularly.<br />
          Not for attention, but for the round itself.
        </p>

        {/* Trajectory line animation */}
        <div className="mt-10 w-48 h-[1px] overflow-hidden">
          <div className="h-full bg-primary animate-trajectory" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
