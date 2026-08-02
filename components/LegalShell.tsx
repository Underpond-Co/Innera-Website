export default function LegalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="sky-gradient relative overflow-hidden">
        <div className="glow glow-white w-96 h-96 -top-32 -left-24" />
        <div className="glow glow-brand w-80 h-80 -bottom-32 -right-20" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 md:py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{title}</h1>
          {subtitle && <p className="text-ink/60 text-sm md:text-base">{subtitle}</p>}
        </div>
      </section>
      <article className="legal mx-auto max-w-3xl px-6 py-12 md:py-16">{children}</article>
    </>
  );
}
