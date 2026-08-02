import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Brisanje naloga",
  description:
    "Kako da zatražiš brisanje svog INNERA naloga i podataka — iz aplikacije ili putem imejla.",
};

export default function BrisanjeNaloga() {
  return (
    <LegalShell
      title="Brisanje naloga"
      subtitle="Zahtev za brisanje INNERA naloga i povezanih podataka"
    >
      <p>
        Svoj INNERA nalog i sve povezane podatke možeš obrisati u bilo kom
        trenutku. Zahtev možeš podneti na dva načina:
      </p>

      <h2 id="iz-aplikacije">1. Iz aplikacije (preporučeno)</h2>
      <p>
        U aplikaciji otvori <strong>Profil → Podešavanja → Obriši nalog</strong> i
        prati uputstva. Podrška te može kontaktirati radi potvrde da zahtev zaista
        potiče od tebe i provere posledica brisanja.
      </p>

      <h2 id="putem-imejla">2. Putem imejla</h2>
      <p>
        Pošalji zahtev sa imejl adrese registrovane na nalogu na{" "}
        <a href="mailto:app.innera@gmail.com?subject=Zahtev%20za%20brisanje%20naloga">
          app.innera@gmail.com
        </a>{" "}
        sa naslovom „Zahtev za brisanje naloga“. U poruci navedi ime i prezime sa
        naloga. Radi zaštite tvojih podataka, možemo tražiti razumno potrebnu
        potvrdu identiteta.
      </p>

      <h2 id="sta-se-brise">Šta se briše</h2>
      <p>Nakon konačne potvrde zahteva, iz INNERA sistema brišu se:</p>
      <ul>
        <li>korisnički nalog i podaci o nalogu;</li>
        <li>svi dnevnički unosi i ocene raspoloženja;</li>
        <li>korisnički i terapeutski AI sažeci;</li>
        <li>termini u kalendaru;</li>
        <li>beleške terapeuta povezane sa tim nalogom.</li>
      </ul>

      <h2 id="rokovi">Rokovi brisanja</h2>
      <table>
        <thead>
          <tr>
            <th>Šta</th>
            <th>Rok</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Brisanje iz aktivnog sistema</td>
            <td>najkasnije 30 dana od potvrde zahteva</td>
          </tr>
          <tr>
            <td>Brisanje ili prepisivanje rezervnih kopija</td>
            <td>najkasnije 90 dana</td>
          </tr>
          <tr>
            <td>
              Minimalna evidencija saglasnosti (bez sadržaja dnevnika), radi
              zakonskih obaveza
            </td>
            <td>do 5 godina nakon brisanja naloga</td>
          </tr>
        </tbody>
      </table>

      <div className="callout">
        <p>
          <strong>Važno:</strong> Nakon konačnog brisanja podaci se ne mogu
          vratiti. U MVP verziji ne postoji izvoz podataka kao fajla, ali pre
          završetka brisanja možeš podneti zakonski zahtev za pristup ili kopiju
          svojih podataka na{" "}
          <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a>.
        </p>
      </div>

      <p>
        Više o obradi podataka pročitaj u{" "}
        <a href="/politika-privatnosti">Politici privatnosti</a>.
      </p>
    </LegalShell>
  );
}
