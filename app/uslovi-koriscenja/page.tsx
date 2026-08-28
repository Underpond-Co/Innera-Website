import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Uslovi korišćenja",
  description:
    "Uslovi korišćenja aplikacije Innera — pravila i uslovi pod kojima korisnici mogu pristupiti i koristiti aplikaciju.",
};

export default function UsloviKoriscenja() {
  return (
    <LegalShell
      title="Uslovi korišćenja"
      subtitle="Aplikacija Innera · Datum stupanja na snagu: 11.08.2026."
    >
      <h2 id="opste">1. Opšte odredbe</h2>
      <p>Dobrodošli u aplikaciju Innera.</p>
      <p>
        Ovi Uslovi korišćenja predstavljaju pravila i uslove pod kojima
        korisnici mogu pristupiti i koristiti aplikaciju. Korišćenjem aplikacije
        potvrđujete da ste pročitali, razumeli i prihvatili ove Uslove
        korišćenja.
      </p>
      <p>
        Aplikacija je namenjena pružanju digitalnog okruženja za lični razvoj,
        samorefleksiju i rad na ličnim ciljevima kroz sadržaje, programe i
        pitanja kreirana od strane verifikovanih stručnjaka.
      </p>
      <p>
        Ukoliko se ne slažete sa ovim Uslovima korišćenja, molimo vas da ne
        koristite aplikaciju.
      </p>

      <h2 id="opis">2. Opis aplikacije</h2>
      <p>
        Aplikacija Innera predstavlja platformu koja korisnicima omogućava
        pristup strukturisanim programima, vežbama i sadržajima namenjenim
        ličnom razvoju.
      </p>
      <p>
        Sadržaj aplikacije pripremaju verifikovani stručnjaci iz relevantnih
        oblasti. Cilj aplikacije je da korisnicima pruži podršku u procesu
        samorazvoja, unapređenja ličnih veština, razumevanja sopstvenih obrazaca
        ponašanja i postavljanja ličnih ciljeva.
      </p>
      <p>
        Aplikacija nije namenjena zameni stručnog savetovanja, psihoterapije,
        medicinske pomoći ili drugih profesionalnih usluga.
      </p>

      <h2 id="uslovi">3. Uslovi za korišćenje</h2>
      <p>
        Tokom početne test faze aplikacija je dostupna isključivo punoletnim
        korisnicima, odnosno osobama koje imaju navršenih 18 godina života.
      </p>
      <p>
        Registracijom i korišćenjem aplikacije korisnik potvrđuje da ispunjava
        navedeni uslov.
      </p>
      <p>
        Korisnik je odgovoran za tačnost podataka koje dostavlja prilikom
        registracije i korišćenja aplikacije.
      </p>

      <h2 id="nalog">4. Korisnički nalog</h2>
      <p>
        Za korišćenje određenih funkcionalnosti aplikacije može biti potrebno
        kreiranje korisničkog naloga.
      </p>
      <p>Korisnik je odgovoran za:</p>
      <ul>
        <li>čuvanje poverljivosti svojih pristupnih podataka;</li>
        <li>korišćenje tačnih i ažurnih informacija;</li>
        <li>sprečavanje neovlašćenog pristupa svom nalogu.</li>
      </ul>
      <p>
        Korisnik ne sme ustupati svoj nalog drugim licima niti koristiti tuđe
        korisničke naloge.
      </p>
      <p>
        Radi zaštite korisničkih naloga mogu se primenjivati bezbednosne mere,
        uključujući ograničenje broja uzastopnih neuspešnih pokušaja
        prijavljivanja, upravljanje aktivnim korisničkim sesijama, mogućnost
        odjavljivanja sa svih uređaja i druge mere usmerene na sprečavanje
        neovlašćenog pristupa korisničkom nalogu.
      </p>

      <h2 id="strucni-sadrzaj">5. Stručni sadržaj</h2>
      <p>
        Sav sadržaj koji pripremaju stručnjaci u aplikaciji prolazi proces
        verifikacije prema kriterijumima koje određuje vlasnik aplikacije.
      </p>
      <p>
        Pitanja, vežbe, programi i drugi materijali predstavljaju edukativni
        sadržaj namenjen ličnom razvoju.
      </p>
      <p>
        Aplikacija omogućava povezivanje korisničkih odgovora i sadržaja sa
        radom verifikovanih stručnjaka. Stručnjaci deluju kao nezavisni pružaoci
        stručnog sadržaja i mišljenja u okviru svoje oblasti. Vlasnik aplikacije
        ne garantuje određene rezultate rada sa stručnjakom niti odgovara za
        individualna mišljenja, preporuke ili zaključke stručnjaka.
      </p>
      <p>Sadržaj aplikacije ne predstavlja:</p>
      <ul>
        <li>medicinski savet;</li>
        <li>psihološku dijagnozu;</li>
        <li>terapijski postupak;</li>
        <li>garantovano rešenje ličnih ili životnih problema.</li>
      </ul>
      <p>
        Korisnik samostalno odlučuje na koji način će primeniti informacije i
        sadržaje dostupne u aplikaciji.
      </p>

      <h2 id="ai">6. Upotreba veštačke inteligencije (AI)</h2>
      <p>
        Aplikacija može koristiti tehnologiju veštačke inteligencije kao pomoćni
        alat za obradu korisničkog unosa.
      </p>
      <p>
        Korisnik je saglasan da se njegovi unosi mogu tehnički obraditi
        korišćenjem tehnologije veštačke inteligencije isključivo u meri
        neophodnoj za funkcionalnosti opisane u Politici privatnosti.
      </p>
      <p>AI funkcionalnost se koristi isključivo radi:</p>
      <ul>
        <li>sublimacije korisničkih odgovora;</li>
        <li>sažimanja i strukturiranja teksta;</li>
        <li>lakšeg pregleda informacija od strane verifikovanog stručnjaka.</li>
      </ul>
      <p>Veštačka inteligencija:</p>
      <ul>
        <li>ne pruža stručne odgovore korisniku;</li>
        <li>ne donosi odluke;</li>
        <li>ne postavlja dijagnoze;</li>
        <li>ne zamenjuje rad stručnjaka.</li>
      </ul>
      <p>
        Sve stručne procene, preporuke i odgovori dolaze isključivo od
        verifikovanih stručnjaka.
      </p>

      <h2 id="pravila">7. Pravila korišćenja aplikacije</h2>
      <p>Korisnik se obavezuje da aplikaciju neće koristiti za:</p>
      <ul>
        <li>unošenje nezakonitog sadržaja;</li>
        <li>uznemiravanje drugih korisnika ili stručnjaka;</li>
        <li>pokušaje neovlašćenog pristupa sistemu;</li>
        <li>zloupotrebu funkcionalnosti aplikacije;</li>
        <li>narušavanje bezbednosti ili stabilnosti sistema.</li>
      </ul>
      <p>
        Zabranjeno je kopiranje, distribuiranje ili komercijalno korišćenje
        sadržaja aplikacije bez prethodne dozvole vlasnika aplikacije.
      </p>
      <p>
        Sav sadržaj aplikacije, uključujući programe, pitanja, vežbe, tekstove,
        grafičke elemente, dizajn, baze podataka, naziv aplikacije, logotipe i
        druga autorska dela predstavlja intelektualnu svojinu vlasnika
        aplikacije ili trećih lica koja su dala odgovarajuće dozvole za njihovo
        korišćenje. Korisnik nema pravo da kopira, menja, distribuira,
        objavljuje, prodaje, daje u zakup, dekompajlira, vrši reverzni
        inženjering ili na drugi način koristi sadržaj aplikacije osim u meri
        dozvoljenoj ovim Uslovima korišćenja ili važećim propisima. U slučaju
        kršenja ovih Uslova korišćenja, vlasnik aplikacije može privremeno ili
        trajno ograničiti pristup aplikaciji, uz obrazloženje i u skladu sa
        primenljivim propisima.
      </p>
      <p>
        Vlasnik aplikacije može privremeno suspendovati ili trajno ukinuti
        korisnički nalog ukoliko postoji osnovana sumnja na zloupotrebu, pokušaj
        neovlašćenog pristupa, kršenje ovih Uslova korišćenja ili drugih
        propisa, uz poštovanje primenljivih zakonskih obaveza.
      </p>

      <h2 id="privatnost">8. Zaštita podataka i privatnost</h2>
      <p>
        Obrada ličnih podataka korisnika vrši se u skladu sa Politikom
        privatnosti aplikacije.
      </p>
      <p>
        Podaci korisnika mogu biti čuvani na infrastrukturi Amazon Web Services
        (AWS), u regionu Frankfurt, Savezna Republika Nemačka (eu-central-1).
      </p>
      <p>Primenjuju se odgovarajuće mere zaštite, uključujući:</p>
      <ul>
        <li>enkripciju podataka u prenosu putem TLS protokola;</li>
        <li>zaštitu korisničkih lozinki korišćenjem algoritma Argon2id;</li>
        <li>kontrolisan pristup podacima.</li>
      </ul>
      <p>
        Podaci potrebni za autentifikaciju korisnika ili održavanje korisničke
        sesije mogu se bezbedno čuvati na korisničkom uređaju korišćenjem
        bezbednosnih mehanizama operativnog sistema, uključujući iOS Keychain na
        Apple uređajima i Android Keystore na Android uređajima.
      </p>
      <p>
        Poverljivi sistemski podaci, uključujući API ključeve, pristupne tokene
        i druge tajne vrednosti, čuvaju se korišćenjem usluge AWS Secrets
        Manager i ne ugrađuju se u izvorni kod aplikacije.
      </p>
      <p>
        Detalji o obradi podataka dostupni su u dokumentu „Politika
        privatnosti“.
      </p>

      <h2 id="dostupnost">9. Dostupnost aplikacije</h2>
      <p>
        Vlasnik aplikacije zadržava pravo da privremeno ograniči ili prekine
        dostupnost aplikacije radi:
      </p>
      <ul>
        <li>održavanja sistema;</li>
        <li>tehničkih unapređenja;</li>
        <li>bezbednosnih razloga;</li>
        <li>razvoja novih funkcionalnosti.</li>
      </ul>
      <p>
        Uloženi su napori da aplikacija bude dostupna kontinuirano, ali se ne
        garantuje neprekidan rad bez mogućih tehničkih prekida.
      </p>
      <p>
        Tokom test faze pojedine funkcionalnosti aplikacije mogu biti
        ograničene, privremeno nedostupne ili podložne izmenama bez prethodne
        najave. Korisnik je saglasan da test verzija može sadržati greške,
        nedostatke ili nepotpuno implementirane funkcionalnosti.
      </p>

      <h2 id="odgovornost">10. Ograničenje odgovornosti</h2>
      <p>
        Vlasnik aplikacije ne garantuje određene rezultate korišćenja sadržaja
        dostupnih u aplikaciji.
      </p>
      <p>
        Rezultati ličnog razvoja zavise od individualnog angažovanja korisnika,
        okolnosti i drugih faktora.
      </p>
      <p>
        Vlasnik aplikacije ne odgovara za odluke koje korisnik donese na osnovu
        sadržaja dostupnog u aplikaciji.
      </p>

      <h2 id="izmene">11. Izmene uslova korišćenja</h2>
      <p>
        Vlasnik aplikacije zadržava pravo da izmeni ili dopuni ove Uslove
        korišćenja u skladu sa razvojem aplikacije, promenama funkcionalnosti
        ili zakonskim zahtevima.
      </p>
      <p>
        Korisnici će biti obavešteni o značajnim izmenama putem aplikacije ili
        drugog odgovarajućeg kanala komunikacije.
      </p>
      <p>
        Nastavkom korišćenja aplikacije nakon izmene uslova smatra se da
        korisnik prihvata nove uslove.
      </p>

      <h2 id="prestanak">12. Prestanak korišćenja</h2>
      <p>Korisnik može prestati da koristi aplikaciju u bilo kom trenutku.</p>
      <p>
        Vlasnik aplikacije može ograničiti ili ukinuti pristup korisniku ukoliko
        korisnik krši ove Uslove korišćenja, ugrožava bezbednost sistema ili
        koristi aplikaciju suprotno njenoj nameni.
      </p>

      <h2 id="kontakt">13. Kontakt</h2>
      <p>
        Za sva pitanja u vezi sa korišćenjem aplikacije, ovim Uslovima
        korišćenja ili zaštitom privatnosti možete nas kontaktirati putem:
      </p>
      <ul>
        <li>
          E-mail:{" "}
          <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a>
        </li>
        <li>Naziv aplikacije: INNERA</li>
      </ul>

      <h2 id="zavrsne">14. Završne odredbe</h2>
      <p>
        Ovi Uslovi korišćenja stupaju na snagu danom objavljivanja i
        predstavljaju osnovna pravila korišćenja aplikacije.
      </p>
      <p>
        Ako se neka odredba ovih Uslova pokaže nevažećom ili neprimenjivom,
        ostale odredbe ostaju na snazi.
      </p>
      <p>
        Korišćenjem aplikacije korisnik potvrđuje da je upoznat sa ovim Uslovima
        korišćenja i da ih prihvata.
      </p>

      <h2 id="nadleznost">15. Nadležnost i pravo koje se primenjuje</h2>
      <p>
        Na ove Uslove korišćenja primenjuju se propisi Republike Srbije, osim
        ukoliko obavezne odredbe drugog primenljivog prava nalažu drugačije.
      </p>

      <h2 id="verzija">16. Verzija dokumenta</h2>
      <ul>
        <li>Verzija: 1.0</li>
        <li>Datum stupanja na snagu: 11.08.2026.</li>
      </ul>
    </LegalShell>
  );
}
