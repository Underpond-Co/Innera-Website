import Link from "next/link";
import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="bg-white rounded-full p-1">
              <Image src="/logo-cloud.svg" alt="INNERA logo" width={30} height={30} />
            </span>
            <span className="text-lg font-black tracking-wide text-white">INNERA</span>
          </div>
          <p className="text-sm leading-relaxed">
            Tvoj unutrašnji prostor. Strukturirani dnevnik raspoloženja i emocija
            između terapijskih seansi.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Dokumenti</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/politika-privatnosti" className="hover:text-white transition-colors">
                Politika privatnosti
              </Link>
            </li>
            <li>
              <Link href="/uslovi-koriscenja" className="hover:text-white transition-colors">
                Uslovi korišćenja
              </Link>
            </li>
            <li>
              <Link href="/brisanje-naloga" className="hover:text-white transition-colors">
                Brisanje naloga
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Kontakt</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="mailto:app.innera@gmail.com" className="hover:text-white transition-colors">
                app.innera@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+381611652803" className="hover:text-white transition-colors">
                +381 61 1652803
              </a>
            </li>
            <li className="text-white/50">Bogatić, Republika Srbija</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} INNERA. Sva prava zadržana.</p>
          <p>
            INNERA nije hitna služba. U slučaju neposredne opasnosti pozovi 194 ili
            najbližu hitnu službu.
          </p>
        </div>
      </div>
    </footer>
  );
}
