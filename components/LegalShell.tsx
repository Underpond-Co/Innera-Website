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
      <section className="sky-gradient">
        <div className="mx-auto max-w-3xl px-6 py-14 md:py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-black mb-3">{title}</h1>
          {subtitle && <p className="text-ink/60 text-sm md:text-base">{subtitle}</p>}
        </div>
      </section>
      <article className="legal mx-auto max-w-3xl px-6 py-12 md:py-16">{children}</article>
    </>
  );
}
