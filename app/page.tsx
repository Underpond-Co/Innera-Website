import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

function FeatureIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center size-12 rounded-2xl bg-white text-brand shadow-soft mb-5 shrink-0">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {children}
      </svg>
    </span>
  );
}

function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col sm:flex-row items-center gap-3 ${className}`}>
      <Image
        src="/app-store-badge.svg"
        alt="Download on the App Store"
        width={120}
        height={40}
        className="h-[52px] w-auto transition-transform hover:scale-[1.03]"
      />
      <Image
        src="/google-play-badge.png"
        alt="Get it on Google Play"
        width={646}
        height={250}
        className="h-[78px] w-auto transition-transform hover:scale-[1.03]"
      />
    </div>
  );
}

const steps = [
  {
    n: "1",
    title: "Terapeut te pozove",
    text: "Pristup aplikaciji dobijaš putem pozivnog linka od svog terapeuta, uz odobrenje INNERA administratora.",
  },
  {
    n: "2",
    title: "Napraviš svoj prostor",
    text: "Registracija traje manje od minuta. Potvrdiš imejl, prihvatiš uslove i tvoj prostor je spreman.",
  },
  {
    n: "3",
    title: "Vodiš dnevnik između seansi",
    text: "Beležiš raspoloženje i iskustva, a terapeut dolazi na seansu pripremljen, uz AI sažetak tvojih unosa.",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="sky-gradient relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
        {/* decorative glows */}
        <div className="glow glow-white w-[480px] h-[480px] -top-40 -left-40" />
        <div className="glow glow-brand w-[420px] h-[420px] top-1/3 -right-32" />
        <div className="glow glow-white w-[360px] h-[360px] -bottom-32 left-1/3" />

        <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-8 grid md:grid-cols-2 gap-12 items-center w-full">
          <div className="text-center md:text-left">
            <p className="hero-enter inline-flex items-center gap-2 bg-white/80 backdrop-blur text-brand text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-7 shadow-soft">
              <span className="size-1.5 rounded-full bg-brand animate-pulse" />
              Mobilna aplikacija
            </p>
            <h1
              className="hero-enter text-[2.75rem] md:text-6xl font-black leading-[1.08] tracking-tight mb-6"
              style={{ animationDelay: "100ms" }}
            >
              Tvoj unutrašnji
              <br />
              <span className="text-brand">prostor</span>
            </h1>
            <p
              className="hero-enter text-base md:text-lg text-ink/65 leading-relaxed mb-9 max-w-md mx-auto md:mx-0"
              style={{ animationDelay: "200ms" }}
            >
              INNERA je digitalni dnevnik raspoloženja, emocija i iskustava između
              terapijskih seansi, povezan sa tvojim terapeutom, privatan za sve
              ostale.
            </p>
            <div
              id="preuzmi"
              className="hero-enter scroll-mt-24"
              style={{ animationDelay: "300ms" }}
            >
              <StoreBadges className="justify-center md:justify-start" />
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-medium text-ink/55">
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full">
                  Uskoro dostupno
                </span>
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full">
                  18+
                </span>
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full">
                  Na poziv terapeuta
                </span>
                <span className="bg-white/70 backdrop-blur px-3 py-1.5 rounded-full">
                  Srbija
                </span>
              </div>
            </div>
          </div>

          <div
            className="hero-enter relative flex justify-center md:justify-end"
            style={{ animationDelay: "250ms" }}
          >
            {/* halo behind the phone */}
            <div className="absolute top-1/2 left-1/2 md:left-2/3 -translate-x-1/2 -translate-y-1/2 size-[340px] md:size-[420px] rounded-full bg-white/45 blur-2xl" />
            <Image
              src="/screens/home.png"
              alt="Početni ekran INNERA aplikacije sa dnevnim izveštajem i sledećim terminom"
              width={490}
              height={944}
              priority
              className="float-slow relative w-auto max-h-[46vh] md:max-h-[calc(100vh-10rem)]"
            />
          </div>
        </div>
      </section>

      {/* ============ FEATURES (bento) ============ */}
      <section id="funkcije" className="relative scroll-mt-16 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
          <Reveal className="text-center mb-14">
            <p className="inline-block text-brand text-xs font-bold uppercase tracking-widest bg-surface border border-sky-start/60 px-4 py-1.5 rounded-full mb-4">
              Funkcije
            </p>
            <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
              Sve što ti treba između seansi
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              Jednostavan, miran prostor za tvoje misli i most ka terapeutu koji te
              prati.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {/* big card: dnevnik */}
            <Reveal className="md:col-span-2">
              <div className="sky-gradient relative overflow-hidden rounded-[2rem] p-8 md:p-10 h-full min-h-[300px] shadow-soft">
                <div className="glow glow-white w-72 h-72 -top-20 -left-20" />
                <div className="relative max-w-[55%]">
                  <FeatureIcon>
                    <path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm10 13h2m-8-5h8m-8-4h5" />
                  </FeatureIcon>
                  <h3 className="font-black text-2xl mb-3">Dnevnik raspoloženja</h3>
                  <p className="text-ink/65 leading-relaxed">
                    Dnevna ocena raspoloženja, kratka refleksivna pitanja i
                    slobodan unos, sve na jednom mestu, strukturirano kroz vreme.
                  </p>
                </div>
                <Image
                  src="/screens/dnevnik.png"
                  alt="Dnevnik sa kalendarom i prethodnim unosima"
                  width={490}
                  height={944}
                  className="hidden md:block absolute w-[290px] -right-4 top-10"
                />
              </div>
            </Reveal>

            {/* AI */}
            <Reveal delay={100}>
              <div className="bg-ink text-white relative overflow-hidden rounded-[2rem] p-8 h-full shadow-soft">
                <div className="glow glow-brand w-56 h-56 -bottom-16 -right-16" />
                <div className="relative">
                  <span className="inline-flex items-center justify-center size-12 rounded-2xl bg-white/10 text-sky-start mb-5">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M12 3v3m0 12v3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M3 12h3m12 0h3M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
                    </svg>
                  </span>
                  <h3 className="font-black text-xl mb-3">AI priprema za seansu</h3>
                  <p className="text-white/65 text-sm leading-relaxed">
                    Terapeut jednim klikom dobija sažetak tvojih unosa: promene
                    raspoloženja, ponavljajuće teme i predloge za razgovor.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* three small cards */}
            {[
              {
                title: "Povezanost sa terapeutom",
                text: "Tvoj terapeut ima uvid u tvoje unose i bolje razume šta se dešava između seansi, kontinuitet umesto praznine.",
                icon: (
                  <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 2.7-5 6-5s6 2 6 5m2-5c2.6.3 6 1.9 6 5" />
                ),
              },
              {
                title: "Kalendar i podsetnici",
                text: "Termini seansi u kalendaru, podsetnici 24 sata i 1 sat pre termina, i podsetnik za dnevni unos, po tvom izboru.",
                icon: (
                  <path d="M7 3v3m10-3v3M4 8h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 8h2v2H9v-2Z" />
                ),
              },
              {
                title: "Tromesečni pregled",
                text: "Nakon oko 90 dana korišćenja dobijaš lični pregled tema, događaja i promena u svom iskustvu, tvoja priča kroz vreme.",
                icon: <path d="M4 19V5m0 14h16M8 16v-5m4 5V8m4 8v-3" />,
              },
            ].map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="bg-surface border border-sky-start/50 rounded-[2rem] p-8 h-full shadow-soft hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <FeatureIcon>{f.icon}</FeatureIcon>
                  <h3 className="font-bold text-lg mb-2.5">{f.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS (timeline) ============ */}
      <section id="kako-radi" className="relative bg-surface scroll-mt-16 overflow-hidden">
        <div className="glow glow-sky w-[400px] h-[400px] -top-40 right-0" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-28">
          <Reveal className="text-center mb-16">
            <p className="inline-block text-brand text-xs font-bold uppercase tracking-widest bg-white border border-sky-start/60 px-4 py-1.5 rounded-full mb-4">
              Kako radi
            </p>
            <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
              Tri koraka do kontinuiteta
            </h2>
            <p className="text-muted max-w-xl mx-auto">
              INNERA je kontrolisan i besplatan program: koristi se isključivo uz
              terapeuta koji te je pozvao.
            </p>
          </Reveal>

          <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
            {/* connecting line (desktop) */}
            <div
              aria-hidden
              className="hidden md:block absolute top-7 left-[16%] right-[16%] border-t-2 border-dashed border-brand/30"
            />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span className="relative z-10 inline-flex items-center justify-center size-14 rounded-full bg-brand text-white text-xl font-black mb-6 shadow-[0_10px_25px_rgba(62,143,194,0.4)] ring-8 ring-surface">
                    {s.n}
                  </span>
                  <h3 className="font-bold text-lg mb-2.5">{s.title}</h3>
                  <p className="text-sm text-muted leading-relaxed max-w-xs">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SCREENS ============ */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <Reveal className="text-center mb-14">
          <p className="inline-block text-brand text-xs font-bold uppercase tracking-widest bg-surface border border-sky-start/60 px-4 py-1.5 rounded-full mb-4">
            Aplikacija
          </p>
          <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
            Pogled u aplikaciju
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Miran dizajn koji ne opterećuje, jer je ovo tvoj prostor za predah.
          </p>
        </Reveal>

        <Reveal>
          <div className="sky-gradient relative overflow-hidden rounded-[2.5rem] px-6 pt-14 pb-0 md:px-14 shadow-soft">
            <div className="glow glow-white w-96 h-96 -top-24 left-1/2 -translate-x-1/2" />
            <div className="relative flex flex-wrap items-end justify-center gap-8 md:gap-12">
              {[
                {
                  src: "/screens/welcome.png",
                  alt: "Ekran registracije aplikacije INNERA",
                  cls: "w-[200px] md:w-[240px] translate-y-6 md:translate-y-10",
                },
                {
                  src: "/screens/home.png",
                  alt: "Početni ekran sa dnevnim izveštajem",
                  cls: "w-[220px] md:w-[270px]",
                },
                {
                  src: "/screens/termini.png",
                  alt: "Pregled termina seansi u aplikaciji",
                  cls: "w-[200px] md:w-[240px] translate-y-6 md:translate-y-10",
                },
              ].map((s) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  width={490}
                  height={944}
                  className={`${s.cls} transition-transform duration-300 hover:-translate-y-2`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ PRIVACY (dark) ============ */}
      <section className="relative bg-ink text-white overflow-hidden">
        <div className="glow glow-brand w-[500px] h-[500px] -top-40 -right-40" />
        <div className="glow glow-brand w-[300px] h-[300px] -bottom-24 -left-24" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-28 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal>
              <p className="inline-block text-sky-start text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full mb-5">
                Privatnost
              </p>
              <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-5">
                Tvoji podaci su tvoji
              </h2>
              <p className="text-white/60 leading-relaxed mb-9 max-w-md">
                Sadržaj dnevnika nije javan, ne deli se sa oglašivačima i ne
                prodaje se. Vidljiv je samo tebi i tvom povezanom terapeutu.
              </p>
            </Reveal>
            <ul className="space-y-4 mb-10">
              {[
                "Šifrovani podaci u prenosu i mirovanju",
                "Bez oglašivača i bez prodaje podataka",
                "Pristup ima samo tvoj povezani terapeut",
                "Nalog i podatke brišeš kad god poželiš",
              ].map((item, i) => (
                <Reveal key={item} delay={i * 80}>
                  <li className="flex items-center gap-3.5">
                    <span className="inline-flex items-center justify-center size-7 rounded-full bg-brand/25 text-sky-start shrink-0">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="m4.5 12.5 5 5 10-11" />
                      </svg>
                    </span>
                    <span className="text-white/85">{item}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={200}>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/politika-privatnosti"
                  className="bg-brand hover:bg-brand-deep text-white text-center font-bold px-7 py-3.5 rounded-2xl transition-colors"
                >
                  Politika privatnosti
                </Link>
                <Link
                  href="/uslovi-koriscenja"
                  className="bg-white/10 hover:bg-white/20 text-white text-center font-bold px-7 py-3.5 rounded-2xl transition-colors"
                >
                  Uslovi korišćenja
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={150} className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[360px] rounded-full bg-brand/20 blur-3xl" />
              <Image
                src="/screens/welcome.png"
                alt="Ekran registracije aplikacije INNERA"
                width={490}
                height={944}
                className="relative w-[290px]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <Reveal>
          <div className="sky-gradient relative overflow-hidden rounded-[2.5rem] px-6 py-16 md:py-20 text-center shadow-soft">
            <div className="glow glow-white w-80 h-80 -top-24 -left-20" />
            <div className="glow glow-brand w-72 h-72 -bottom-24 -right-16" />
            <div className="relative">
              <span className="inline-block bg-white rounded-full p-2.5 shadow-soft mb-6">
                <Image src="/logo-cloud.svg" alt="" width={56} height={56} />
              </span>
              <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
                Spremni kad i ti
              </h2>
              <p className="text-ink/65 max-w-md mx-auto mb-9">
                INNERA uskoro stiže na App Store i Google Play. Pristup dobijaš na
                poziv svog terapeuta.
              </p>
              <StoreBadges className="justify-center" />
              <p className="mt-7 text-xs text-ink/45 max-w-md mx-auto">
                INNERA ne pruža psihoterapiju i nije hitna služba. Aplikacija je
                podrška kontinuitetu između seansi i ne zamenjuje stručni rad
                terapeuta.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
