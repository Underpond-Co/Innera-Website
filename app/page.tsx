import Image from "next/image";
import Link from "next/link";

const features = [
  {
    title: "Dnevnik raspoloženja",
    text: "Dnevna ocena raspoloženja, kratka refleksivna pitanja i slobodan unos, sve na jednom mestu, strukturirano kroz vreme.",
    icon: (
      <path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Zm10 13h2m-8-5h8m-8-4h5" />
    ),
  },
  {
    title: "Povezanost sa terapeutom",
    text: "Tvoj terapeut ima uvid u tvoje unose i bolje razume šta se dešava između seansi, kontinuitet umesto praznine.",
    icon: (
      <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 2.7-5 6-5s6 2 6 5m2-5c2.6.3 6 1.9 6 5" />
    ),
  },
  {
    title: "AI priprema za seansu",
    text: "Terapeut jednim klikom dobija sažetak tvojih unosa: promene raspoloženja, ponavljajuće teme i predloge za razgovor.",
    icon: (
      <path d="M12 3v3m0 12v3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M3 12h3m12 0h3M5.6 18.4l2.1-2.1m8.6-8.6 2.1-2.1M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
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
  {
    title: "Privatnost i bezbednost",
    text: "Podaci su šifrovani, nisu javni i ne prodaju se. Pristup ima samo tvoj povezani terapeut. INNERA nije društvena mreža.",
    icon: (
      <path d="M12 3 5 6v5c0 4.5 3 8.4 7 10 4-1.6 7-5.5 7-10V6l-7-3Zm-2.5 9 2 2 3.5-4" />
    ),
  },
];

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
      {/* Hero */}
      <section className="sky-gradient overflow-hidden min-h-[calc(100vh-4rem)] flex items-center">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-8 grid md:grid-cols-2 gap-10 items-center w-full">
          <div className="text-center md:text-left">
            <p className="inline-block bg-white/70 text-brand text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Mobilna aplikacija
            </p>
            <h1 className="text-4xl md:text-5xl font-black leading-[1.15] mb-5">
              Tvoj unutrašnji
              <br />
              prostor
            </h1>
            <p className="text-base md:text-lg text-ink/70 leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
              INNERA je digitalni dnevnik raspoloženja, emocija i iskustava između
              terapijskih seansi, povezan sa tvojim terapeutom, privatan za sve ostale.
            </p>
            <div
              id="preuzmi"
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 scroll-mt-24"
            >
              <Image
                src="/app-store-badge.svg"
                alt="Download on the App Store"
                width={120}
                height={40}
                className="h-[52px] w-auto"
              />
              <Image
                src="/google-play-badge.png"
                alt="Get it on Google Play"
                width={646}
                height={250}
                className="h-[78px] w-auto"
              />
            </div>
            <p className="mt-4 text-xs text-ink/50">
              Uskoro dostupno. Pristup: punoletni korisnici u Srbiji, na poziv
              odobrenog terapeuta.
            </p>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <Image
              src="/screens/home.png"
              alt="Početni ekran INNERA aplikacije sa dnevnim izveštajem i sledećim terminom"
              width={490}
              height={944}
              priority
              className="w-auto max-h-[48vh] md:max-h-[calc(100vh-9rem)]"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="funkcije" className="mx-auto max-w-6xl px-6 py-20 md:py-24 scroll-mt-16">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Sve što ti treba između seansi</h2>
          <p className="text-muted max-w-xl mx-auto">
            Jednostavan, miran prostor za tvoje misli i most ka terapeutu koji te prati.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-sky-start/50 rounded-3xl p-7 shadow-soft hover:shadow-card transition-shadow"
            >
              <span className="inline-flex items-center justify-center size-12 rounded-2xl sky-gradient text-brand mb-5">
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
                  {f.icon}
                </svg>
              </span>
              <h3 className="font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="kako-radi" className="bg-surface scroll-mt-16">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black mb-4">Kako INNERA radi</h2>
            <p className="text-muted max-w-xl mx-auto">
              INNERA je kontrolisan i besplatan program: koristi se isključivo uz
              terapeuta koji te je pozvao.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="bg-white rounded-3xl p-8 shadow-soft text-center">
                <span className="inline-flex items-center justify-center size-12 rounded-full bg-brand text-white text-xl font-black mb-5">
                  {s.n}
                </span>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screens */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Pogled u aplikaciju</h2>
          <p className="text-muted max-w-xl mx-auto">
            Miran dizajn koji ne opterećuje, jer je ovo tvoj prostor za predah.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { src: "/screens/welcome.png", alt: "Ekran registracije aplikacije INNERA" },
            { src: "/screens/dnevnik.png", alt: "Dnevnik sa kalendarom i prethodnim unosima" },
            { src: "/screens/termini.png", alt: "Pregled termina seansi u aplikaciji" },
          ].map((s) => (
            <div key={s.src} className="w-[240px] md:w-[270px]">
              <Image src={s.src} alt={s.alt} width={490} height={944} />
            </div>
          ))}
        </div>
      </section>

      {/* Trust / disclaimer */}
      <section className="sky-gradient">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-black mb-4">Tvoji podaci su tvoji</h2>
          <p className="text-ink/75 leading-relaxed max-w-2xl mx-auto mb-8">
            Sadržaj dnevnika nije javan, ne deli se sa oglašivačima i ne prodaje se.
            Vidljiv je samo tebi i tvom povezanom terapeutu. Detalje o tome kako
            čuvamo podatke pročitaj u našoj politici privatnosti.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/politika-privatnosti"
              className="bg-brand hover:bg-brand-deep text-white font-bold px-7 py-3.5 rounded-2xl transition-colors"
            >
              Politika privatnosti
            </Link>
            <Link
              href="/uslovi-koriscenja"
              className="bg-white hover:bg-white/80 text-brand font-bold px-7 py-3.5 rounded-2xl transition-colors"
            >
              Uslovi korišćenja
            </Link>
          </div>
          <p className="mt-8 text-xs text-ink/50 max-w-xl mx-auto">
            INNERA ne pruža psihoterapiju i nije hitna služba. Aplikacija je podrška
            kontinuitetu između seansi i ne zamenjuje stručni rad terapeuta.
          </p>
        </div>
      </section>
    </>
  );
}
