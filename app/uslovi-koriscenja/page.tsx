import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Uslovi korišćenja",
  description:
    "Uslovi korišćenja INNERA mobilne aplikacije i internet stranice — MVP verzija.",
};

// Žuto označena polja iz radnog nacrta prikazana su kao <mark> dok se ne popune.
export default function UsloviKoriscenja() {
  return (
    <LegalShell
      title="Uslovi korišćenja"
      subtitle="INNERA mobilna aplikacija i internet stranica — MVP verzija · Datum početka primene: [biće objavljen pre početka primene]"
    >
      <h2 id="prihvatanje">1. Prihvatanje Uslova</h2>
      <p>
        Ovi Uslovi uređuju pristup i korišćenje MVP verzije aplikacije INNERA.
        Kreiranjem naloga i označavanjem kućice „Prihvatam Uslove korišćenja
        aplikacije INNERA“, korisnik zaključuje elektronski ugovor sa pružaocem
        usluge: Marko Srdanović, fizičko lice, Pavla Orlovića b.b., 15350 Bogatić,
        Republika Srbija.
      </p>
      <p>
        Korisnik posebno potvrđuje Politiku privatnosti i daje izričit pristanak za
        obradu podataka o mentalnom i emocionalnom stanju. Ako ne prihvata Uslove
        ili ne daje pristanak neophodan za osnovne funkcije, ne može koristiti MVP.
      </p>

      <h2 id="priroda">2. Priroda i obim MVP usluge</h2>
      <p>
        INNERA MVP je besplatan, kontrolisan digitalni alat za podršku kontinuitetu
        između terapijskih seansi. Obuhvata naloge klijenta i terapeuta,
        strukturirani dnevnik, uvid terapeuta u unose, AI „Pripremu za seansu“,
        beleške terapeuta, kalendar, podsetnike, podršku i osnovnu administraciju.
      </p>
      <p>
        MVP ne uključuje javnu pretragu terapeuta, javne profile, ocene, naplatu,
        pretplate, čet, pozive, „Dežurnog psihologa“, profile sa fotografijama,
        lokaciju, više terapeuta, privatne unose „Samo za mene“, izvoz fajlova niti
        druge funkcije planirane za buduće verzije.
      </p>
      <p>
        INNERA može menjati ili unapređivati MVP kroz ažuriranja. Planirano
        trajanje testiranja nije javno garantovani rok i korisnički pristup nema
        unapred određeni datum isteka, osim ako je nalog suspendovan, ugašen ili
        više ne ispunjava uslove kontrolisanog pristupa.
      </p>

      <h2 id="pristup">3. Uslovi pristupa</h2>
      <ul>
        <li>Korisnik mora imati najmanje 18 godina.</li>
        <li>Korisnik mora dobiti pozivni link od odobrenog terapeuta.</li>
        <li>Administrator INNERA mora odobriti nalog.</li>
        <li>Korisnik mora verifikovati imejl adresu.</li>
        <li>Korisnik mora biti povezan sa jednim odobrenim terapeutom.</li>
        <li>Pristup je tokom MVP-a namenjen korisnicima u Srbiji.</li>
      </ul>
      <p>
        Administrator može odobriti ili odbiti zahtev za pristup prema
        kriterijumima testnog programa i nije dužan da otkriva detaljne interne
        kriterijume, uz poštovanje prinudnih propisa i zabrane diskriminacije.
      </p>

      <h2 id="nalog">4. Korisnički nalog i bezbednost</h2>
      <p>
        Korisnik se prijavljuje imejlom i lozinkom. Dužan je da unosi tačne
        podatke, čuva lozinku, ne deli nalog i odmah prijavi sumnju na
        kompromitovanje.
      </p>
      <p>
        Promena imena, prezimena, datuma rođenja, pola, imejla ili drugih osnovnih
        podataka vrši se preko INNERA podrške. Podrška procenjuje zahtev, može
        tražiti potvrdu identiteta i obaveštava korisnika o odluci.
      </p>
      <p>
        Resetovanje lozinke vrši se putem linka na registrovani imejl. Nakon
        promene ili resetovanja lozinke sve postojeće sesije se prekidaju i
        potrebna je nova prijava.
      </p>

      <h2 id="dnevnik">5. Dnevnik i vidljivost terapeutu</h2>
      <p>
        Korisnik razume i prihvata da su u MVP verziji svi dnevnički unosi dostupni
        povezanom terapeutu. Ne postoji privatni režim „Samo za mene“. Korisnik ne
        treba da unosi podatke koje ne želi da njegov povezani terapeut vidi.
      </p>
      <p>
        Dnevnik je poverljiv i nije javno dostupan drugim korisnicima. INNERA nije
        društvena mreža. Korisnik zadržava prava na svoj sadržaj, a INNERA dobija
        samo ograničeno pravo da ga tehnički čuva, prikazuje povezanom terapeutu i
        obrađuje radi ugovorenih funkcija.
      </p>
      <p>
        Korisnik može iskreno opisivati emocije, misli i teška iskustva. Zabrana
        zloupotrebe ne odnosi se na iskren privatni sadržaj dnevnika, već na
        pretnje ili uznemiravanje upućeno kroz funkcije kontakta/podrške,
        neovlašćeno otkrivanje tuđih podataka i tehničku zloupotrebu.
      </p>

      <h2 id="terapeut">6. Terapeut i profesionalni odnos</h2>
      <p>
        Terapeut je nezavisan stručnjak i nije zaposleni, zastupnik niti
        podizvođač INNERA samo zato što koristi aplikaciju. On samostalno odgovara
        za svoj profesionalni rad, kvalifikacije, komunikaciju, procene, preporuke
        i poštovanje profesionalnih pravila.
      </p>
      <p>
        INNERA ne bira terapijski metod, ne garantuje rezultat terapije i ne
        zamenjuje stručni odnos. Podaci i sažeci iz aplikacije služe kao pomoć i
        sami po sebi nisu dijagnoza, nalaz, terapijski plan niti zvanična
        zdravstvena dokumentacija. Ako terapeut ima obavezu vođenja zvanične
        dokumentacije, vodi je u skladu sa sopstvenim pravnim i profesionalnim
        obavezama izvan INNERA MVP-a.
      </p>
      <p>
        Korisnik u MVP-u može biti povezan samo sa jednim terapeutom. Terapeut u
        aplikaciji vidi ime i prezime korisnika, dnevničke unose, termine, AI
        pripreme i sopstvene beleške.
      </p>

      <h2 id="ai">7. AI funkcije</h2>
      <p>
        Terapeut može pokrenuti „Pripremu za seansu“. Pri prvom pokretanju bira
        početni datum, najviše 180 dana unazad u okviru podataka kojima ima
        pristup. Naredne pripreme po pravilu obuhvataju nove, ranije nesažete
        unose. Korisnik nakon približno 90 dana može automatski dobiti lični
        tromesečni pregled.
      </p>
      <p>
        AI rezultat je pomoćni i može sadržati greške, pogrešno tumačenje ili
        propust. Terapeut mora koristiti sopstveno stručno rasuđivanje. Korisnik ne
        treba da donosi medicinske, bezbednosne ili druge važne odluke samo na
        osnovu AI sažetka.
      </p>
      <p>
        INNERA može ograničiti ili isključiti AI funkcije radi održavanja,
        bezbednosti ili kontrole kvaliteta. Korisnik i terapeut mogu prijaviti
        problem sa sažetkom.
      </p>

      <h2 id="kalendar">8. Kalendar, podsetnici i otkazivanje</h2>
      <p>
        Terapeut, nakon dogovora sa klijentom, unosi termin u INNERA kalendar.
        Klijent ne može sam zakazati novi termin, ali i klijent i terapeut mogu
        otkazati postojeći termin. Druga strana dobija obaveštenje i novi termin
        dogovaraju van aplikacije, nakon čega ga terapeut unosi.
      </p>
      <p>
        Podsetnici se šalju 24 sata i 1 sat pre termina. Korisnik može isključiti
        ove podsetnike i podsetnik za dnevni unos. INNERA ne uređuje cenu, naknadu
        za otkazivanje niti druge uslove redovne seanse, koji se dogovaraju
        direktno između klijenta i terapeuta.
      </p>

      <h2 id="beleske">9. Beleške terapeuta</h2>
      <p>
        Terapeut može uz „Pripremu za seansu“ uneti belešku o seansi. Beleška je
        vidljiva samo terapeutu, ne korisniku. Terapeut je može menjati najduže
        sedam dana, a nakon toga se zaključava i više se ne može menjati, brisati
        niti dopunjavati.
      </p>
      <p>
        Zaključana beleška može biti korišćena kao kontekst za narednu AI pripremu
        radi kontinuiteta, ali AI ne menja originalni tekst. Ako korisnik obriše
        nalog u MVP-u, beleške povezane sa tim nalogom brišu se iz INNERA sistema u
        rokovima utvrđenim Politikom privatnosti.
      </p>

      <h2 id="podrska">10. Podrška, povratne informacije i prijave</h2>
      <p>
        Podrška je dostupna putem zvaničnog imejla{" "}
        <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a> i telefona{" "}
        <a href="tel:+381611652803">+381 61 1652803</a>. Na opšte prigovore i
        zahteve podrška nastoji da odgovori u roku od 15 dana, ne dovodeći u
        pitanje kraće ili drugačije zakonske rokove za određena prava.
      </p>
      <p>
        Korisnici i terapeuti mogu slati komentare i predloge. INNERA može
        koristiti anonimizovane povratne informacije i zbirne rezultate MVP
        testiranja za unapređenje i predstavljanje aplikacije, bez identiteta i bez
        sadržaja dnevnika.
      </p>
      <p>
        Korisnik ili terapeut može prijaviti netačan AI sažetak, tehnički problem
        ili bezbednosni incident. Ako je za rešavanje neophodan uvid u sadržaj,
        pristup se ograničava na najmanji potreban obim i evidentira se.
      </p>

      <h2 id="zabrane">11. Zabranjene radnje</h2>
      <ul>
        <li>neovlašćen pristup tuđem nalogu ili pokušaj zaobilaženja zaštite;</li>
        <li>deljenje lozinke ili ustupanje naloga;</li>
        <li>
          ometanje rada aplikacije, automatizovani napadi ili unošenje zlonamernog
          koda;
        </li>
        <li>lažno predstavljanje ili unošenje svesno netačnih osnovnih podataka;</li>
        <li>
          uznemiravanje, pretnje ili zloupotreba komunikacije sa stručnjacima i
          podrškom;
        </li>
        <li>unošenje nepotrebnih identifikacionih podataka trećih lica;</li>
        <li>
          korišćenje aplikacije za nezakonitu svrhu ili povredu prava drugog lica.
        </li>
      </ul>

      <h2 id="suspenzija">12. Suspenzija, gašenje naloga i prigovor</h2>
      <p>
        INNERA može upozoriti korisnika ili terapeuta i zahtevati prestanak spornog
        ponašanja. Kod ozbiljne povrede, pretnje, ugrožavanja podataka, pokušaja
        neovlašćenog pristupa ili drugog hitnog rizika nalog može biti odmah
        suspendovan.
      </p>
      <p>
        Tokom suspenzije pristup aplikaciji može biti potpuno onemogućen. Korisnik
        ili terapeut može podneti prigovor u roku od 15 dana od prijema
        obaveštenja. INNERA razmatra prigovor i odgovara u roku od 15 dana, dok
        nalog može ostati suspendovan ako postoji rizik.
      </p>
      <p>
        Administrator može ugasiti nalog zbog ozbiljnog ili ponovljenog kršenja
        Uslova, prestanka uslova kontrolisanog MVP pristupa, zahteva korisnika ili
        drugih opravdanih pravnih i bezbednosnih razloga.
      </p>

      <h2 id="brisanje">13. Brisanje naloga</h2>
      <p>
        Korisnik može pokrenuti brisanje naloga iz aplikacije. Podrška može
        proveriti identitet i potvrditi da korisnik razume posledice. Brisanje
        obuhvata nalog, dnevnik, termine, AI sažetke i beleške terapeuta koje se
        čuvaju u INNERA MVP sistemu, u rokovima iz Politike privatnosti.
      </p>
      <p>
        Nakon konačnog brisanja podaci se ne mogu vratiti. U MVP-u ne postoji
        automatsko preuzimanje ili izvoz podataka kao fajla pre brisanja, ne
        dovodeći u pitanje zakonska prava korisnika na pristup podacima pre nego
        što je brisanje završeno.
      </p>

      <h2 id="dostupnost">14. Dostupnost i odgovornost</h2>
      <p>
        INNERA nastoji da aplikacija radi pouzdano i bezbedno, ali ne garantuje
        neprekidan rad, odsustvo svih grešaka, gubitka konekcije, kašnjenja
        obaveštenja ili privremene nedostupnosti. Usluga može biti privremeno
        ograničena radi održavanja, bezbednosti ili više sile.
      </p>
      <div className="callout">
        <p>
          <strong>VAŽNO:</strong> INNERA nije hitna služba i ne prati dnevničke
          unose u realnom vremenu. U slučaju neposredne opasnosti po život ili
          bezbednost, korisnik treba odmah da kontaktira nadležnu hitnu službu ili
          osobu koja može neposredno pomoći, a ne da čeka reakciju kroz aplikaciju.
        </p>
      </div>
      <p>
        U najvećem obimu dopuštenom zakonom, INNERA ne odgovara za profesionalne
        odluke terapeuta, postupke korisnika zasnovane isključivo na AI rezultatu,
        prekide usluga trećih pružalaca ili štetu nastalu kršenjem ovih Uslova od
        strane korisnika. Ništa u ovim Uslovima ne isključuje odgovornost koja se
        po prinudnom propisu ne može isključiti ili ograničiti.
      </p>

      <h2 id="svojina">15. Intelektualna svojina</h2>
      <p>
        Aplikacija, dizajn, naziv INNERA, softver, struktura pitanja i drugi
        elementi platforme zaštićeni su odgovarajućim pravima. Korisnik ne stiče
        pravo na kopiranje, prodaju, obrnuti inženjering ili korišćenje platforme
        van dozvoljene svrhe.
      </p>
      <p>
        Korisnik zadržava prava na sadržaj svog dnevnika. Terapeut zadržava prava
        na originalni tekst svojih beležaka, uz pravo INNERA da ih tehnički
        obrađuje samo radi pružanja funkcija, bez javnog objavljivanja ili
        komercijalne upotrebe sadržaja.
      </p>

      <h2 id="izmene">16. Izmene, merodavno pravo i sporovi</h2>
      <p>
        INNERA može ažurirati Uslove zbog izmene funkcija, zakona ili bezbednosti.
        Značajne izmene biće prikazane korisniku pri narednom ulasku. Ako korisnik
        ne prihvati novu obaveznu verziju, ne može nastaviti korišćenje, ali može
        zatražiti brisanje naloga.
      </p>
      <p>
        Na Uslove se primenjuje pravo Republike Srbije. Strane će spor prvo
        pokušati da reše mirnim putem kroz podršku. Opšti rok odgovora na prigovor
        je 15 dana. Nadležni sud: <mark>biće potvrđen pre početka primene</mark>.
      </p>
      <p>
        Uslovi mogu biti prevedeni na engleski i ruski. U slučaju razlike,
        merodavna je srpska verzija.
      </p>
    </LegalShell>
  );
}
