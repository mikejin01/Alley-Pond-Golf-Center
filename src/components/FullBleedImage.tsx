interface FullBleedImageProps {
  src: string;
  alt: string;
  label?: string;
  title?: string;
  meta?: string;
}

const FullBleedImage = ({ src, alt, label, title, meta }: FullBleedImageProps) => {
  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      {(label || title) && (
        <div className="absolute bottom-8 left-8 md:left-16 bg-background/90 backdrop-blur-sm px-6 py-4 max-w-sm">
          {label && (
            <span className="font-display text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
              {label}
            </span>
          )}
          {title && (
            <h3 className="font-display text-xl md:text-2xl text-foreground mt-1">
              {title}
            </h3>
          )}
          {meta && (
            <p className="font-body text-xs text-muted-foreground mt-2">{meta}</p>
          )}
        </div>
      )}
    </section>
  );
};

export default FullBleedImage;
