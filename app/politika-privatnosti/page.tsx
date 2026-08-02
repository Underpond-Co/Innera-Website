import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Politika privatnosti",
  description:
    "Politika privatnosti INNERA mobilne aplikacije i internet stranice — MVP verzija.",
};

// Žuto označena polja iz radnog nacrta prikazana su kao <mark> dok se ne popune.
export default function PolitikaPrivatnosti() {
  return (
    <LegalShell
      title="Politika privatnosti"
      subtitle="INNERA mobilna aplikacija i internet stranica — MVP verzija · Datum početka primene: [biće objavljen pre početka primene]"
    >
      <h2 id="o-politici">1. O ovoj Politici</h2>
      <p>
        Ova Politika privatnosti objašnjava kako se u okviru MVP verzije mobilne
        aplikacije INNERA i prateće internet stranice prikupljaju, koriste, čuvaju,
        štite i dele podaci o ličnosti korisnika i odobrenih stručnjaka.
      </p>
      <p>
        INNERA je digitalni alat koji punoletnom korisniku omogućava da vodi
        strukturirani dnevnik raspoloženja, emocija i iskustava između terapijskih
        seansi. Korisnik u MVP-u pristupa aplikaciji samo na poziv odobrenog
        terapeuta i nakon administratorskog odobrenja. Svi dnevnički unosi u MVP-u
        dostupni su povezanom terapeutu.
      </p>
      <div className="callout">
        <p>
          <strong>POSEBNO VAŽNO:</strong> Dnevnički unosi mogu sadržati podatke o
          mentalnom i emocionalnom stanju i druge posebno osetljive podatke.
          Korisnik pri registraciji daje izričit pristanak na njihovu obradu na
          način opisan u ovoj Politici. Bez tog pristanka osnovne funkcije MVP-a ne
          mogu biti pružene.
        </p>
      </div>

      <h2 id="rukovalac">2. Ko je rukovalac podacima</h2>
      <p>Rukovalac podacima za obradu koju određuje platforma INNERA je:</p>
      <ul>
        <li>Marko Srdanović, fizičko lice</li>
        <li>Adresa: Pavla Orlovića b.b., 15350 Bogatić, Republika Srbija</li>
        <li>
          Imejl za privatnost i zahteve korisnika:{" "}
          <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a>
        </li>
        <li>
          Imejl podrške: <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a>
        </li>
        <li>
          Telefon podrške: <a href="tel:+381611652803">+381 61 1652803</a>
        </li>
        <li>
          Internet stranica: <a href="https://innera-app.com">https://innera-app.com</a>
        </li>
      </ul>
      <p>
        Izrazi „INNERA“, „mi“, „nas“ i „naš“ u ovoj Politici odnose se na gore
        navedenog rukovaoca.
      </p>

      <h2 id="namena">3. Kome je MVP namenjen</h2>
      <ul>
        <li>Isključivo punoletnim licima (18+) koja se nalaze u Republici Srbiji.</li>
        <li>
          Korisniku koga je pozvao odobreni terapeut i čiji je nalog odobrio
          administrator INNERA.
        </li>
        <li>
          Terapeutu/stručnjaku kome je pristup lično ponuđen i odobren od strane
          administratora.
        </li>
      </ul>
      <p>
        Aplikacija može biti vidljiva u prodavnicama aplikacija i van Srbije i može
        imati srpski, engleski i ruski interfejs, ali se tokom MVP faze pristup
        odobrava samo korisnicima u Srbiji. Korisnicima mlađim od 18 godina pristup
        MVP-u nije dozvoljen.
      </p>

      <h2 id="podaci">4. Koje podatke prikupljamo</h2>
      <h3>4.1. Podaci o nalogu običnog korisnika</h3>
      <ul>
        <li>ime i prezime;</li>
        <li>datum rođenja, radi provere punoletstva;</li>
        <li>imejl adresa;</li>
        <li>
          pol: Muški, Ženski, Ne želim da se izjasnim ili Drugo, uz opcioni
          slobodan unos;
        </li>
        <li>
          status verifikacije imejla, datum kreiranja naloga i administratorsko
          odobrenje;
        </li>
        <li>podaci o prijavama, promeni/resetovanju lozinke i aktivnim sesijama.</li>
      </ul>
      <p>
        U MVP-u ne prikupljamo profilnu fotografiju, broj telefona, preciznu
        lokaciju, audio-snimke niti dokumente običnog korisnika.
      </p>

      <h3>4.2. Dnevnički i emocionalni podaci</h3>
      <ul>
        <li>dnevna ocena raspoloženja;</li>
        <li>odgovori na kratka refleksivna pitanja;</li>
        <li>podaci o socijalnim odnosima, telu, navikama i svakodnevnom funkcionisanju;</li>
        <li>slobodni tekstualni dnevnički unos;</li>
        <li>datum i vreme unosa;</li>
        <li>automatski tromesečni lični sažetak nakon približno 90 dana korišćenja.</li>
      </ul>
      <p>
        Svi navedeni unosi u MVP-u vidljivi su povezanom terapeutu. Ne postoji
        opcija „Samo za mene“. INNERA nije društvena mreža: ovi podaci nisu javni i
        nisu vidljivi drugim korisnicima.
      </p>

      <h3>4.3. Podaci o terapeutu/stručnjaku</h3>
      <ul>
        <li>ime i prezime;</li>
        <li>imejl i podaci za pristup nalogu;</li>
        <li>status administratorskog odobrenja;</li>
        <li>lista povezanih klijenata;</li>
        <li>termini uneseni u kalendar;</li>
        <li>
          beleške o seansama i stručne AI pripreme koje su vidljive samo tom
          terapeutu.
        </li>
      </ul>
      <p>
        U MVP-u ne sprovodimo digitalnu verifikaciju diploma i sertifikata i ne
        čuvamo kopije tih dokumenata. Terapeuti se uključuju kroz neposredan
        kontakt i lično odobrenje administratora.
      </p>

      <h3>4.4. Tehnički podaci</h3>
      <ul>
        <li>IP adresa i osnovni podaci o uređaju i operativnom sistemu;</li>
        <li>
          verzija aplikacije, datum i vreme korišćenja, prijave i bezbednosni
          događaji;
        </li>
        <li>podaci o padovima aplikacije, performansama i korišćenju funkcija;</li>
        <li>evidencija prihvatanja pravnih dokumenata i izričitog pristanka;</li>
        <li>
          evidencija izuzetnog administrativnog ili tehničkog pristupa osetljivim
          podacima.
        </li>
      </ul>
      <p>
        Analitika i tehnički logovi ne smeju sadržati tekst dnevnika, beleške
        terapeuta niti tekst AI sažetaka, osim kada korisnik ili terapeut prijavi
        konkretan problem i ograničeni pristup sadržaju je neophodan za njegovo
        rešavanje.
      </p>

      <h3>4.5. Podaci sa internet stranice i podrške</h3>
      <ul>
        <li>ime, imejl i sadržaj poruke poslati putem kontakt-forme ili imejla;</li>
        <li>broj telefona ako korisnik dobrovoljno kontaktira podršku telefonom;</li>
        <li>tehnički podaci i kolačići potrebni za rad sajta;</li>
        <li>
          analitički kolačići, samo nakon odgovarajućeg izbora korisnika, ako budu
          uvedeni.
        </li>
      </ul>

      <h2 id="izvori">5. Odakle dobijamo podatke</h2>
      <ul>
        <li>
          neposredno od korisnika prilikom registracije, korišćenja dnevnika,
          kalendara, podrške i davanja saglasnosti;
        </li>
        <li>
          od terapeuta kada pozove korisnika, unese termin, otkaže termin, pokrene
          „Pripremu za seansu“ ili napiše belešku;
        </li>
        <li>
          automatski sa uređaja i sistema u meri potrebnoj za bezbednost, rad
          aplikacije i analitiku;
        </li>
        <li>
          od pružalaca hostinga, imejla, push notifikacija, AI i tehničke
          analitike, u meri u kojoj obrađuju podatke po našem nalogu.
        </li>
      </ul>
      <p>
        Korisnik može u dnevniku pomenuti drugo lice imenom, ali ne treba da unosi
        puno ime i prezime, adresu, broj telefona, imejl, identifikacione brojeve
        ili druge podatke kojima se treće lice može neposredno identifikovati, osim
        ako je to zaista neophodno i zakonito.
      </p>

      <h2 id="svrhe">6. Svrhe i pravni osnovi obrade</h2>
      <table>
        <thead>
          <tr>
            <th>Svrha</th>
            <th>Podaci</th>
            <th>Osnov</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kreiranje i zaštita naloga</td>
            <td>ime, prezime, datum rođenja, imejl, lozinka, tehnički podaci</td>
            <td>izvršenje Uslova korišćenja i legitimni interes za bezbednost</td>
          </tr>
          <tr>
            <td>Vođenje dnevnika i prikaz terapeutu</td>
            <td>dnevnički sadržaj, raspoloženje, datum/vreme</td>
            <td>izvršenje usluge i izričit pristanak za posebne vrste podataka</td>
          </tr>
          <tr>
            <td>AI „Priprema za seansu“ i tromesečni sažetak</td>
            <td>
              vidljivi unosi, raniji sažeci i, kada je uključeno, zaključana
              beleška terapeuta
            </td>
            <td>izvršenje usluge i izričit pristanak</td>
          </tr>
          <tr>
            <td>Kalendar i obaveštenja</td>
            <td>termin, status otkazivanja, identifikatori za push/imejl</td>
            <td>izvršenje usluge</td>
          </tr>
          <tr>
            <td>Podrška i rešavanje prijava</td>
            <td>kontakt i sadržaj prijave, nužni tehnički podaci</td>
            <td>izvršenje usluge, legitimni interes i pravne obaveze</td>
          </tr>
          <tr>
            <td>Bezbednost i sprečavanje zloupotrebe</td>
            <td>logovi prijava, IP, uređaj, aktivnosti naloga</td>
            <td>legitimni interes za zaštitu korisnika i sistema</td>
          </tr>
          <tr>
            <td>Anonimna statistika i unapređenje</td>
            <td>anonimizovani zbirni podaci i povratne informacije</td>
            <td>
              legitimni interes; na anonimizovane podatke se ne primenjuju pravila
              o ličnim podacima
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        Kada je izričit pristanak neophodan za osnovnu funkciju dnevnika i AI
        obrade, povlačenje pristanka znači da INNERA više ne može pružati tu
        funkciju i može zahtevati deaktivaciju i brisanje naloga. Povlačenje ne
        utiče na zakonitost obrade izvršene pre povlačenja.
      </p>

      <h2 id="posebne-vrste">7. Posebne vrste podataka i poverljivost dnevnika</h2>
      <p>
        Sadržaj dnevnika može otkriti podatke o mentalnom ili fizičkom zdravlju,
        seksualnom životu, uverenjima, porodičnim odnosima ili druge posebno
        osetljive informacije. Takve podatke obrađujemo samo u obimu potrebnom za
        funkcije MVP-a i na osnovu izričitog pristanka korisnika.
      </p>
      <p>
        Korisnik pri registraciji dobija jasno obaveštenje da su svi unosi u MVP-u
        dostupni njegovom povezanom terapeutu. Pristup imaju samo korisnik,
        povezani terapeut i izuzetno ovlašćena lica kada je pristup nužan radi
        tehničkog problema, bezbednosnog incidenta, sprečavanja zloupotrebe ili
        zakonske obaveze.
      </p>
      <div className="callout">
        <p>
          <strong>NEMA JAVNOG PROFILA KLIJENTA:</strong> Ime, pol, datum rođenja,
          imejl, dnevnik, raspoloženje i druga iskustva korisnika nisu javno
          vidljivi. Povezani terapeut u aplikaciji vidi ime i prezime korisnika i
          njegov dnevnički sadržaj.
        </p>
      </div>

      <h2 id="terapeut">8. Odnos sa povezanim terapeutom</h2>
      <p>
        MVP korisnik može imati samo jednog povezanog terapeuta. Terapeut poziva
        korisnika putem linka, administrator odobrava nalog, a povezivanje je uslov
        za korišćenje MVP-a.
      </p>
      <p>
        Terapeut je nezavisan stručnjak i samostalno odgovara za svoj profesionalni
        rad, komunikaciju sa klijentom, tumačenje podataka i poštovanje
        profesionalne tajne. INNERA ne pruža psihoterapiju, ne postavlja dijagnozu
        i nije strana u profesionalnom odnosu između terapeuta i klijenta.
      </p>
      <p>
        Terapeut u okviru aplikacije može videti sve dnevničke unose klijenta,
        koristiti opciju „Priprema za seansu“, unositi beleške o seansi i
        upravljati terminima. U MVP-u nema preuzimanja dnevnika, sažetaka ili
        beležaka kao fajla.
      </p>
      <p>
        Ako se veza sa terapeutom prekine, korisnik više ne ispunjava osnovni uslov
        MVP pristupa. Administrator može ograničiti pristup, ponuditi povezivanje
        sa drugim odobrenim terapeutom ili, nakon potvrde korisnika, pokrenuti
        brisanje naloga.
      </p>

      <h2 id="ai">9. Veštačka inteligencija</h2>
      <h3>9.1. Priprema za seansu za terapeuta</h3>
      <p>
        Sažetak za terapeuta ne generiše se automatski. Terapeut ga pokreće klikom
        na „Priprema za seansu“, najčešće nakon podsetnika pred termin iz
        kalendara. Pri prvom korišćenju terapeut bira početni datum, pri čemu
        period ne može biti duži od 180 dana. Naredna priprema po pravilu obuhvata
        samo nove, ranije nesažete unose.
      </p>
      <p>
        AI može izdvojiti kratak pregled po danima, značajne događaje, promene
        raspoloženja, ponavljajuće teme i predloge tema koje terapeut može
        razmotriti. Prethodni arhivirani sažeci i zaključana beleška terapeuta mogu
        se koristiti kao kontekst radi kontinuiteta, bez menjanja originalnog
        teksta beleške.
      </p>
      <h3>9.2. Tromesečni sažetak za korisnika</h3>
      <p>
        Nakon približno 90 dana korišćenja, sistem automatski može generisati lični
        tromesečni pregled korisnikovih unosa. Taj pregled je namenjen korisniku i
        prikazuje opšte teme, događaje i promene u njegovom iskustvu tokom perioda.
      </p>
      <h3>9.3. Ograničenja AI</h3>
      <ul>
        <li>AI nije terapeut, lekar niti hitna služba.</li>
        <li>AI ne postavlja dijagnozu, ne određuje terapiju i ne donosi odluke o korisniku.</li>
        <li>
          Sažetak može biti nepotpun, netačan ili bez važnog konteksta; terapeut i
          korisnik moraju ga kritički proveriti.
        </li>
        <li>
          INNERA može privremeno isključiti AI funkcije radi održavanja,
          bezbednosti ili sumnje u kvalitet rezultata.
        </li>
        <li>
          Korisnik i terapeut mogu prijaviti problem sa AI sažetkom; sadržaju se
          pristupa samo ako je to nužno za rešavanje prijave.
        </li>
      </ul>
      <h3>9.4. AI dobavljač i zaštitne mere</h3>
      <ul>
        <li>
          Planirani AI dobavljač: <mark>biće objavljeno pre početka primene</mark>
        </li>
        <li>
          Lokacije obrade i podobrađivači: <mark>biće objavljeno pre početka primene</mark>
        </li>
        <li>
          Rok zadržavanja kod AI dobavljača: <mark>biće objavljeno pre početka primene</mark>
        </li>
      </ul>
      <p>
        Pre produkcije mora biti ugovoreno i tehnički podešeno da se sadržaj INNERA
        korisnika ne koristi za treniranje opštih AI modela. Prema AI dobavljaču
        treba slati samo sadržaj potreban za konkretnu funkciju, bez imena, imejla
        i drugih direktnih identifikatora kada god je to tehnički moguće.
      </p>

      <h2 id="primaoci">10. Sa kim delimo podatke</h2>
      <p>
        Podatke ne prodajemo i ne delimo sadržaj dnevnika sa oglašivačima. Podaci
        mogu biti dostupni samo sledećim kategorijama primalaca:
      </p>
      <ul>
        <li>povezanom terapeutu, u obimu opisanom ovom Politikom;</li>
        <li>hosting i infrastrukturnom dobavljaču;</li>
        <li>AI dobavljaču za generisanje sažetaka;</li>
        <li>pružaocu transakcionog imejla i push notifikacija;</li>
        <li>pružaocu analitike i izveštavanja o greškama, bez sadržaja dnevnika;</li>
        <li>programerima i tehničkoj podršci samo izuzetno, u najmanjem potrebnom obimu;</li>
        <li>
          nadležnim organima kada je otkrivanje zakonska obaveza ili je nužno radi
          zaštite prava i bezbednosti.
        </li>
      </ul>
      <ul>
        <li>
          Hosting provajder: Amazon Web Services (AWS), data-centar Frankfurt,
          Nemačka (region eu-central-1)
        </li>
        <li>
          Imejl servis: <mark>biće objavljeno pre početka primene</mark>
        </li>
        <li>
          Push servis: <mark>biće objavljeno pre početka primene</mark>
        </li>
        <li>
          Analitika / crash reporting: <mark>biće objavljeno pre početka primene</mark>
        </li>
      </ul>

      <h2 id="prenosi">11. Serveri i međunarodni prenosi</h2>
      <p>
        Podaci će se čuvati na zasebnom serveru namenjenom aplikaciji INNERA.
        Država i lokacija servera: Nemačka — AWS data-centar Frankfurt (region
        eu-central-1). Podaci se čuvaju i obrađuju u Nemačkoj (EU).
      </p>
      <p>
        Ako se podaci prenose van Republike Srbije, INNERA će prethodno proveriti
        pravni osnov prenosa i primeniti odgovarajuće ugovorne i tehničke zaštitne
        mere. Konkretne informacije biće unesene u konačnu Politiku pre objave.
      </p>

      <h2 id="bezbednost">12. Bezbednost i ograničeni administrativni pristup</h2>
      <ul>
        <li>enkripcija podataka u prenosu i, gde je primenljivo, u mirovanju;</li>
        <li>kontrola pristupa prema ulozi i princip najmanjih ovlašćenja;</li>
        <li>razdvajanje razvojnih, testnih i produkcionih podataka;</li>
        <li>
          zabrana korišćenja stvarnih dnevničkih podataka za testiranje kada
          postoje testni ili pseudonimizovani podaci;
        </li>
        <li>evidencija izuzetnog pristupa: ko, kada, kom nalogu i iz kog razloga;</li>
        <li>bezbedno upravljanje lozinkama, tajnama i API ključevima;</li>
        <li>redovno ažuriranje, rezervne kopije i plan odgovora na incidente;</li>
        <li>obaveza poverljivosti programera, podrške i drugih ovlašćenih lica.</li>
      </ul>
      <p>
        Administrator i programeri nemaju redovan pristup dnevniku, beleškama ni AI
        sažecima. Pristup je dozvoljen samo kada je neophodan radi rešavanja
        tehničkog problema, bezbednosnog incidenta, sprečavanja zloupotrebe ili
        izvršenja zakonske obaveze.
      </p>
      <p>
        Korisnik je dužan da koristi jaku lozinku, da ne deli nalog i da odmah
        prijavi sumnju na neovlašćen pristup. Nakon promene ili resetovanja lozinke
        korisnik se odjavljuje sa svih uređaja.
      </p>

      <h2 id="rokovi">13. Rokovi čuvanja</h2>
      <table>
        <thead>
          <tr>
            <th>Kategorija</th>
            <th>Rok / kriterijum</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Aktivan nalog, dnevnik, beleške i sažeci</td>
            <td>dok je nalog aktivan i dok su potrebni za MVP funkcije</td>
          </tr>
          <tr>
            <td>Nakon potvrđenog zahteva za brisanje</td>
            <td>brisanje iz aktivnog sistema najkasnije u roku od 30 dana</td>
          </tr>
          <tr>
            <td>Rezervne kopije</td>
            <td>brisanje ili prepisivanje najkasnije u roku od 90 dana</td>
          </tr>
          <tr>
            <td>Tehnički i bezbednosni logovi</td>
            <td>do 12 meseci, osim kada incident ili postupak zahteva duže</td>
          </tr>
          <tr>
            <td>Kontakt sa podrškom</td>
            <td>
              do 12 meseci od zatvaranja zahteva, osim ako je potrebno duže radi
              spora ili incidenta
            </td>
          </tr>
          <tr>
            <td>Evidencija saglasnosti i prihvatanja dokumenata</td>
            <td>do 5 godina nakon brisanja naloga, bez sadržaja dnevnika</td>
          </tr>
          <tr>
            <td>Neaktivan nalog</td>
            <td>može se obrisati nakon 24 meseca bez prijave, uz prethodno obaveštenje</td>
          </tr>
          <tr>
            <td>Potpuno anonimizovana statistika</td>
            <td>
              dok je korisna za statistiku i unapređenje, bez mogućnosti ponovne
              identifikacije
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        U MVP-u, kada korisnik potvrdi brisanje naloga, iz INNERA sistema brišu se
        njegov nalog, svi dnevnički unosi, korisnički i terapeutski AI sažeci,
        termini i beleške terapeuta povezane sa tim nalogom, uz navedene tehničke
        rokove. U MVP-u nema funkcije preuzimanja ili izvoza tih podataka kao
        fajla.
      </p>

      <h2 id="prava">14. Prava korisnika</h2>
      <p>U skladu sa Zakonom o zaštiti podataka o ličnosti, korisnik može zahtevati:</p>
      <ul>
        <li>informacije i pristup svojim podacima;</li>
        <li>ispravku ili dopunu netačnih podataka;</li>
        <li>brisanje, kada su ispunjeni zakonski uslovi;</li>
        <li>ograničenje obrade;</li>
        <li>prenosivost podataka, kada je zakonski primenljiva;</li>
        <li>prigovor obradi zasnovanoj na legitimnom interesu;</li>
        <li>povlačenje pristanka, bez uticaja na prethodnu zakonitost obrade;</li>
        <li>
          podnošenje pritužbe Povereniku za informacije od javnog značaja i zaštitu
          podataka o ličnosti.
        </li>
      </ul>
      <p>
        Zahtev se podnosi putem imejla za privatnost ili kroz dostupnu funkciju
        aplikacije. Možemo tražiti razumno potrebnu potvrdu identiteta. Na zahtev
        odgovaramo bez nepotrebnog odlaganja, najkasnije u zakonskom roku, koji je
        po pravilu 30 dana, uz mogućnost produženja u složenim slučajevima u skladu
        sa zakonom.
      </p>
      <p>
        Poverenik: <a href="https://www.poverenik.rs">www.poverenik.rs</a>
      </p>

      <h2 id="brisanje">15. Brisanje naloga</h2>
      <p>
        Korisnik može pokrenuti zahtev za brisanje naloga direktno iz aplikacije.
        Podrška može kontaktirati korisnika radi potvrde da zahtev zaista potiče od
        njega, provere posledica brisanja i rešavanja eventualnog tehničkog
        problema, ali zahtev se neće svesti samo na privremenu deaktivaciju.
      </p>
      <ul>
        <li>
          Putanja u aplikaciji: <mark>biće objavljena pre početka primene</mark>
        </li>
        <li>
          Javna web-stranica za zahtev za brisanje:{" "}
          <a href="https://innera-app.com/brisanje-naloga">
            https://innera-app.com/brisanje-naloga
          </a>
        </li>
      </ul>
      <p>
        Po konačnoj potvrdi, pristup se onemogućava i brisanje se sprovodi prema
        rokovima iz odeljka 13. Korisniku se ne nudi ugrađeni izvoz podataka pre
        brisanja, ali može posebno podneti zakonski zahtev za pristup ili kopiju
        svojih podataka pre nego što brisanje bude završeno.
      </p>

      <h2 id="obavestenja">16. Obaveštenja i komunikacija</h2>
      <p>
        MVP može slati funkcionalne poruke: potvrdu imejla, resetovanje lozinke,
        obaveštenja o nalogu, pozivu/povezivanju, terminima, otkazivanju,
        bezbednosnim incidentima i važnim izmenama pravnih dokumenata. Ne šaljemo
        marketinške imejlove niti promotivne poruke.
      </p>
      <p>
        Korisnik može isključiti podsetnik za dnevni unos i podsetnike za seansu 24
        sata i 1 sat ranije. Obaveštenja važna za bezbednost naloga i
        funkcionisanje odnosa sa terapeutom mogu ostati uključena.
      </p>

      <h2 id="sajt">17. Internet stranica, kolačići i kontakt-forma</h2>
      <p>
        Javna internet stranica INNERA služi za predstavljanje aplikacije,
        objavljivanje pravnih dokumenata i kontakt sa podrškom. Neophodni kolačići
        mogu se koristiti bez posebnog izbora kada su potrebni za osnovni rad
        sajta. Analitički kolačići, ako budu uvedeni, neće se aktivirati pre
        odgovarajućeg izbora korisnika.
      </p>
      <ul>
        <li>Domen sajta: innera-app.com</li>
        <li>
          Cookie/analytics dobavljač: <mark>biće objavljeno pre početka primene</mark>
        </li>
        <li>
          Primalac kontakt-forme:{" "}
          <a href="mailto:app.innera@gmail.com">app.innera@gmail.com</a>
        </li>
      </ul>

      <h2 id="izmene">18. Izmene Politike i jezik</h2>
      <p>
        Politiku možemo menjati radi izmene zakona, bezbednosti ili
        funkcionalnosti. Ako je izmena značajna, korisniku ćemo je prikazati pri
        narednom ulasku i, kada je potrebno, zatražiti novo prihvatanje ili
        pristanak. Korisnik koji ne prihvati obavezne izmene neće moći da nastavi
        korišćenje aplikacije, ali može zatražiti brisanje naloga.
      </p>
      <p>
        Politika može biti dostupna na srpskom, engleskom i ruskom jeziku. U
        slučaju razlike u prevodu, merodavna je srpska verzija.
      </p>
    </LegalShell>
  );
}
