import Wave from "@/components/Wave";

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
      <section className="bg-navy text-white relative overflow-hidden pt-16">
        <div className="glow glow-blue w-96 h-96 -top-32 -left-24" />
        <div className="glow glow-gold w-80 h-80 -bottom-32 -right-20" />
        <div className="relative mx-auto max-w-3xl px-6 pt-16 pb-10 md:pt-20 md:pb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{title}</h1>
          {subtitle && <p className="text-white/60 text-sm md:text-base">{subtitle}</p>}
        </div>
        <Wave className="relative h-10 md:h-14 -mb-px" fill="#ffffff" />
      </section>
      <article className="legal mx-auto max-w-3xl px-6 py-12 md:py-16">{children}</article>
    </>
  );
}
