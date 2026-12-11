type SectionHeadingProps = {
  title: string;
  subtitle: string;
  id?: string;
  as?: "h1" | "h2";
  inverse?: boolean;
  className?: string;
};

export function SectionHeading({ title, subtitle, id, as: Heading = "h2", inverse = false, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mx-auto max-w-3xl text-center ${className}`}>
      <Heading id={id} className={`${Heading === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"} font-semibold tracking-tight leading-tight ${inverse ? "text-white" : "text-foreground"}`}>{title}</Heading>
      <p className={`mt-4 text-base sm:text-lg leading-relaxed ${inverse ? "text-white/80" : "text-muted-foreground"}`}>{subtitle}</p>
    </div>
  );
}
