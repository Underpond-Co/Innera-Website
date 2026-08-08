import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Wave from "@/components/Wave";
import AnimatedIcon, { type AnimatedIconName } from "@/components/AnimatedIcon";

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

const therapistFeatures: {
  title: string;
  text: string;
  icon: AnimatedIconName;
}[] = [
  {
    title: "Svi klijenti na jednom mestu",
    text: "Lista klijenata sa statusom unosa, poslednjom aktivnošću i brzim pristupom svakom dosijeu.",
    icon: "users",
  },
  {
    title: "Trend raspoloženja klijenta",
    text: "Pregled poslednjih 7 dana na jedan pogled: promene tona, broj unosa i ritam beleženja.",
    icon: "chart",
  },
  {
    title: "AI sažeci pre seanse",
    text: "Umesto čitanja svih unosa, dobijaš sažetak nedelje: teme koje se ponavljaju i predloge za razgovor.",
    icon: "sparkle",
  },
  {
    title: "Termini i podsetnici",
    text: "Kalendar seansi sa potvrdama, otkazivanjima i automatskim podsetnicima za klijente.",
    icon: "calendar",
  },
];

export default function Home() {
  return (
    <>
      {/* ============ HERO (navy + talas kao u aplikaciji) ============ */}
      <section className="relative overflow-hidden bg-navy text-white min-h-screen pt-16 flex flex-col">
        <div className="glow glow-blue w-[520px] h-[520px] -top-40 -left-40" />
        <div className="glow glow-gold w-[420px] h-[420px] top-1/4 -right-32" />
        <div className="glow glow-blue w-[360px] h-[360px] -bottom-20 left-1/3" />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-24 md:pt-10 md:pb-16 grid md:grid-cols-2 gap-12 items-center w-full flex-1">
          <div className="text-center md:text-left">
            <p className="hero-enter inline-flex items-center gap-2 bg-white/10 backdrop-blur text-gold text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-7">
              <span className="size-1.5 rounded-full bg-gold animate-pulse" />
              Mobilna aplikacija
            </p>
            <h1
              className="hero-enter text-[2.75rem] md:text-6xl font-black leading-[1.08] tracking-tight mb-6"
              style={{ animationDelay: "100ms" }}
            >
              Tvoj unutrašnji
              <br />
              <span className="text-gold">prostor</span>
            </h1>
            <p
              className="hero-enter text-base md:text-lg text-white/65 leading-relaxed mb-9 max-w-md mx-auto md:mx-0"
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
              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-medium text-white/60">
                <span className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-full">
                  Uskoro dostupno
                </span>
                <span className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-full">
                  18+
                </span>
                <span className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-full">
                  Na poziv terapeuta
                </span>
                <span className="bg-white/10 backdrop-blur px-3 py-1.5 rounded-full">
                  Srbija
                </span>
              </div>
            </div>
          </div>

          <div
            className="hero-enter relative flex justify-center md:justify-end"
            style={{ animationDelay: "250ms" }}
          >
            <div className="absolute top-1/2 left-1/2 md:left-2/3 -translate-x-1/2 -translate-y-1/2 size-[340px] md:size-[420px] rounded-full bg-brand/20 blur-2xl" />
            <Image
              src="/screens/user-home.png"
              alt="Početni ekran INNERA aplikacije sa dnevnim izveštajem i sledećim terminom"
              width={490}
              height={944}
              priority
              className="float-slow relative w-auto h-[48vh] md:h-[calc(100vh-11rem)] max-h-[820px]"
            />
          </div>
        </div>

        {/* talas ka beloj sekciji */}
        <Wave className="relative h-14 md:h-20 -mb-px" fill="#ffffff" />
      </section>

      {/* ============ FEATURES (bento) ============ */}
      <section id="funkcije" className="relative scroll-mt-16 overflow-hidden bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Reveal className="text-center mb-14">
            <p className="inline-block text-blue text-xs font-bold uppercase tracking-widest bg-surface border border-[rgba(62,143,194,0.25)] px-4 py-1.5 rounded-full mb-4">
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
              <div className="app-card relative overflow-hidden rounded-[2rem] p-8 md:p-10 h-full min-h-[300px] bg-surface">
                <div className="glow glow-sky w-72 h-72 -top-20 -left-20" />
                <div className="relative max-w-[55%]">
                  <AnimatedIcon name="journal" className="size-12 text-navy mb-5" />
                  <h3 className="font-black text-2xl mb-3">Dnevnik raspoloženja</h3>
                  <p className="text-ink/65 leading-relaxed">
                    Dnevna ocena raspoloženja, kratka refleksivna pitanja i
                    slobodan unos, sve na jednom mestu, strukturirano kroz vreme.
                  </p>
                </div>
                <Image
                  src="/screens/user-dnevnik.png"
                  alt="Dnevnik sa kalendarom i prethodnim unosima"
                  width={490}
                  height={944}
                  className="hidden md:block absolute w-[290px] xl:w-[330px] -right-4 top-8"
                />
              </div>
            </Reveal>

            {/* AI — tamna kartica kao u aplikaciji */}
            <Reveal delay={100}>
              <div className="bg-navy text-white relative overflow-hidden rounded-[2rem] p-8 h-full shadow-soft">
                <div className="glow glow-blue w-56 h-56 -bottom-16 -right-16" />
                <div className="relative">
                  <AnimatedIcon name="sparkle" className="size-12 text-gold mb-5" />
                  <p className="text-gold text-xs font-bold uppercase tracking-widest mb-2">
                    Pametna priprema
                  </p>
                  <h3 className="font-black text-xl mb-3">AI priprema za seansu</h3>
                  <p className="text-white/65 text-sm leading-relaxed">
                    Terapeut jednim klikom dobija sažetak tvojih unosa: promene
                    raspoloženja, ponavljajuće teme i predloge za razgovor.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* three small cards */}
            {(
              [
                {
                  title: "Povezanost sa terapeutom",
                  text: "Tvoj terapeut ima uvid u tvoje unose i bolje razume šta se dešava između seansi, kontinuitet umesto praznine.",
                  icon: "users",
                },
                {
                  title: "Kalendar i podsetnici",
                  text: "Termini seansi u kalendaru, podsetnici 24 sata i 1 sat pre termina, i podsetnik za dnevni unos, po tvom izboru.",
                  icon: "calendar",
                },
                {
                  title: "Tromesečni pregled",
                  text: "Nakon oko 90 dana korišćenja dobijaš lični pregled tema, događaja i promena u svom iskustvu, tvoja priča kroz vreme.",
                  icon: "chart",
                },
              ] as { title: string; text: string; icon: AnimatedIconName }[]
            ).map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="app-card rounded-[2rem] p-8 h-full hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                  <AnimatedIcon name={f.icon} className="size-12 text-navy mb-5" />
                  <h3 className="font-bold text-lg mb-2.5">{f.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS (timeline) ============ */}
      <section id="kako-radi" className="relative bg-white scroll-mt-16 overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Reveal className="text-center mb-16">
            <p className="inline-block text-blue text-xs font-bold uppercase tracking-widest bg-surface border border-[rgba(62,143,194,0.25)] px-4 py-1.5 rounded-full mb-4">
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
            <div
              aria-hidden
              className="hidden md:block absolute top-7 left-[16%] right-[16%] border-t-2 border-dashed border-blue/30"
            />
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120} className="relative">
                <div className="flex flex-col items-center text-center">
                  <span className="relative z-10 inline-flex items-center justify-center size-14 rounded-full bg-navy text-gold text-xl font-black mb-6 shadow-[0_10px_25px_rgba(13,39,66,0.35)] ring-8 ring-white">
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

      {/* ============ ZA TERAPEUTE (navy, novi ekrani) ============ */}
      <section
        id="za-terapeute"
        className="relative bg-navy text-white scroll-mt-16 overflow-hidden"
      >
        <Wave className="relative h-12 md:h-16 -mt-px" fill="#ffffff" flip />
        <div className="glow glow-blue w-[480px] h-[480px] -top-32 -right-32" />
        <div className="glow glow-gold w-[320px] h-[320px] bottom-0 -left-24" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
          <Reveal className="text-center mb-14">
            <p className="inline-block text-gold text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full mb-4">
              Za terapeute
            </p>
            <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
              Dođi na seansu pripremljen
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              INNERA za terapeute je pregled prakse na jednom mestu: klijenti,
              trendovi raspoloženja, AI sažeci i termini.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="grid sm:grid-cols-2 gap-5 order-2 md:order-1">
              {therapistFeatures.map((f, i) => (
                <Reveal key={f.title} delay={i * 80}>
                  <div className="bg-white/[0.06] border border-white/10 rounded-[1.5rem] p-6 h-full backdrop-blur-sm hover:bg-white/[0.09] transition-colors">
                    <AnimatedIcon name={f.icon} className="size-11 text-gold mb-4" />
                    <h3 className="font-bold text-base mb-2">{f.title}</h3>
                    <p className="text-sm text-white/55 leading-relaxed">{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="order-1 md:order-2">
              <div className="relative flex justify-center gap-6">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[340px] rounded-full bg-brand/15 blur-3xl" />
                <Image
                  src="/screens/terapeut-home.png"
                  alt="Početni ekran za terapeuta sa današnjim terminima i novim sažecima"
                  width={490}
                  height={944}
                  className="relative w-[240px] xl:w-[260px] translate-y-4"
                />
                <Image
                  src="/screens/terapeut-klijenti.png"
                  alt="Profil klijenta sa trendom raspoloženja za poslednjih 7 dana"
                  width={490}
                  height={944}
                  className="relative hidden sm:max-md:block xl:block w-[240px] xl:w-[260px] -translate-y-4"
                />
              </div>
            </Reveal>
          </div>
        </div>
        <Wave className="relative h-12 md:h-16 -mb-px" fill="#ffffff" />
      </section>

      {/* ============ ZA KLIJENTE (screens) ============ */}
      <section
        id="za-klijente"
        className="mx-auto max-w-6xl px-6 py-20 md:py-24 scroll-mt-16"
      >
        <Reveal className="text-center mb-14">
          <p className="inline-block text-blue text-xs font-bold uppercase tracking-widest bg-surface border border-[rgba(62,143,194,0.25)] px-4 py-1.5 rounded-full mb-4">
            Za klijente
          </p>
          <h2 className="text-3xl md:text-[2.6rem] font-black tracking-tight mb-4">
            Tvoj prostor u aplikaciji
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Dnevni unos, pregled nedelje i termini, sve na jednom mestu, u tvom
            ritmu. Miran dizajn koji ne opterećuje, jer je ovo tvoj prostor za
            predah.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {[
              {
                src: "/screens/user-dnevni-unos.png",
                alt: "Ekran dnevnog unosa sa izborom raspoloženja i emocija",
                cls: "w-[220px] md:w-[280px] md:translate-y-6",
              },
              {
                src: "/screens/user-dnevnik.png",
                alt: "Dnevnik sa kalendarom i prethodnim unosima",
                cls: "w-[240px] md:w-[320px]",
              },
              {
                src: "/screens/user-termini.png",
                alt: "Pregled termina seansi u aplikaciji",
                cls: "w-[220px] md:w-[280px] md:translate-y-6",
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
        </Reveal>
      </section>

      {/* ============ PRIVACY (dark) ============ */}
      <section
        id="privatnost"
        className="relative bg-navy text-white overflow-hidden scroll-mt-16"
      >
        <Wave className="relative h-12 md:h-16 -mt-px" fill="#ffffff" flip />
        <div className="glow glow-blue w-[500px] h-[500px] -top-40 -right-40" />
        <div className="glow glow-gold w-[300px] h-[300px] -bottom-24 -left-24" />
        <div className="relative mx-auto max-w-6xl px-6 py-14 md:py-16 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <Reveal>
              <p className="inline-block text-gold text-xs font-bold uppercase tracking-widest bg-white/10 px-4 py-1.5 rounded-full mb-5">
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
                    <span className="inline-flex items-center justify-center size-7 rounded-full bg-gold/20 text-gold shrink-0">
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
                  className="bg-gold hover:bg-[#c99a48] text-navy text-center font-bold px-7 py-3.5 rounded-2xl transition-colors"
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
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[360px] rounded-full bg-brand/15 blur-3xl" />
              <Image
                src="/screens/user-obavestenja.png"
                alt="Ekran obaveštenja u aplikaciji INNERA sa porukom Sve je mirno"
                width={490}
                height={944}
                className="relative w-[330px]"
              />
            </div>
          </Reveal>
        </div>
        <Wave className="relative h-12 md:h-16 -mb-px" fill="#ffffff" />
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-white">
        <Reveal>
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 text-center">
            <Image
              src="/logo-mark.png"
              alt=""
              width={410}
              height={520}
              className="inline-block h-16 w-auto mb-6"
            />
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
        </Reveal>
      </section>
    </>
  );
}
