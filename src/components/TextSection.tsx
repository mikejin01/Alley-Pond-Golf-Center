interface TextSectionProps {
  eyebrow: string;
  heading: string;
  body: string;
}

const TextSection = ({ eyebrow, heading, body }: TextSectionProps) => {
  return (
    <section className="py-24 md:py-40 px-8 flex flex-col items-center text-center">
      <span className="font-display text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl md:text-5xl uppercase tracking-tight text-foreground leading-[0.95] max-w-xl">
        {heading}
      </h2>
      <p className="font-body text-sm md:text-base text-muted-foreground mt-6 max-w-md leading-relaxed">
        {body}
      </p>
    </section>
  );
};

export default TextSection;
