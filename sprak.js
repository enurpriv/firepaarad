/* SPRÅK: spillet er skrevet på norsk, og her ligger den svenske teksten til alt.
   t("norsk tekst") gir teksten på språket som gjelder. {0}, {1} … byttes ut med det som følger etter.
   Endres en norsk tekst, må nøkkelen her endres likt, ellers vises den på norsk. verktoy/sprak-test.js finner det som mangler. */
const SPRAKVALG = "firepaarad-sprak";
let SPRAK = "no";
const hashSprak = () => (location.hash.match(/^#(no|sv)$/) || [])[1];
function settSprak(l) { SPRAK = l; try { localStorage.setItem(SPRAKVALG, l); } catch (e) {} }
// #sv eller #no i adressen velger språk og huskes. Ellers gjelder valget fra forrige gang.
function sprakFraAdressen() { const l = hashSprak(); if (!l) return false; settSprak(l); try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} return true; }
try { const l = localStorage.getItem(SPRAKVALG); if (l === "no" || l === "sv") SPRAK = l; } catch (e) {}
sprakFraAdressen();

const mangler = new Set();                             // norsk tekst uten svensk utgave, brukes av testen
const t = (s, ...a) => {
  if (SPRAK === "sv" && !(s in SV)) mangler.add(s);
  return (SPRAK === "sv" && SV[s] || s).replace(/\{(\d)\}/g, (_, i) => a[i]);
};

// Egne tegnede flagg, for flagg som emoji vises ikke på Windows
const FLAGG = {
  no: '<path fill="#ba0c2f" d="M0 0h22v16H0z"/><path fill="#fff" d="M6 0h4v16H6zM0 6h22v4H0z"/><path fill="#00205b" d="M7 0h2v16H7zM0 7h22v2H0z"/>',
  sv: '<path fill="#006aa7" d="M0 0h22v16H0z"/><path fill="#fecc02" d="M6.500 0h3v16h-3zM0 6.500h22v3H0z"/>'
};

/* Bytter den faste teksten på siden. Den norske huskes, så det går an å bytte tilbake.
   Et avsnitt med lenker eller fet skrift byttes i ett stykke. Skjemafelt røres ikke, så det som er skrevet, blir stående. */
const fastTekst = (() => {
  let liste = null;
  const samle = () => {
    liste = [];
    const gaa = el => {
      if (/^(SCRIPT|STYLE|SVG)$/i.test(el.tagName)) return;
      for (const a of ["aria-label", "title", "placeholder", "alt"]) if (el.getAttribute(a)) { const n = el.getAttribute(a); liste.push([n, v => el.setAttribute(a, v)]); }
      const tekst = [...el.childNodes].filter(n => n.nodeType === 3 && /\p{L}/u.test(n.data));
      if (tekst.length && !el.querySelector("input,select,textarea")) { const n = el.innerHTML.trim(); liste.push([n, v => { el.innerHTML = v; }]); return; }
      for (const n of tekst) { const s = n.data.trim(), hel = n.data; liste.push([s, v => { n.data = hel.replace(s, () => v); }]); }
      for (const b of el.children) gaa(b);
    };
    gaa(document.body);
  };
  return () => { if (!liste) samle(); document.documentElement.lang = SPRAK; for (const [norsk, sett] of liste) sett(t(norsk)); };
})();

const SV = {
  // Forsiden
  "<span class=\"fire\">Fire</span> på rad": "<span class=\"fire\">Fire</span> på rad",
  "Hjelp og informasjon": "Hjälp och information",
  "Du": "Du",
  "Din tur": "Din tur",
  "Maskinen tenker…": "Datorn tänker…",
  "Du vant! 🎉": "Du vann! 🎉",
  "Maskinen vant": "Datorn vann",
  "Uavgjort!": "Oavgjort!",
  "Spillebrett, 7 kolonner": "Spelbräde, 7 kolumner",
  "Kolonne {0}": "Kolumn {0}",
  "Vanskelighetsgrad": "Svårighetsgrad",
  "Nybegynner": "Nybörjare",
  "Lett": "Lätt",
  "Middels": "Medel",
  "Vanskelig": "Svår",
  "Ekspert": "Expert",
  "{0} fra neste spill": "{0} från nästa spel",
  "Nytt spill": "Nytt spel",
  "Starter:": "Börjar:",
  "Maskinen": "Datorn",
  "Annenhver": "Varannan gång",
  "🔊 Lyd": "🔊 Ljud",
  "🔇 Lyd av": "🔇 Ljud av",
  "Nivå": "Nivå",
  "Du vant": "Du vann",
  "Uavgjort": "Oavgjort",
  // Det roboten sier
  "Klar for en runde?": "Redo för en omgång?",
  "Jeg har varmet opp kretsene!": "Jag har värmt upp kretsarna!",
  "Lykke til – du trenger det 😉": "Lycka till – du behöver det 😉",
  "La oss se hva du kan!": "Nu ska vi se vad du kan!",
  "Ny runde, nye muligheter!": "Ny omgång, nya möjligheter!",
  "Jeg føler meg heldig i dag.": "Jag känner att jag har tur i dag.",
  "Hmm…": "Hmm…",
  "La meg se…": "Få se nu…",
  "Tenker, tenker…": "Tänker, tänker…",
  "Regner litt…": "Räknar lite…",
  "Ett øyeblikk…": "Ett ögonblick…",
  "Interessant…": "Intressant…",
  "Hva gjør jeg nå…": "Vad gör jag nu…",
  "Den så jeg ikke!": "Den såg jag inte!",
  "Oi, smart!": "Oj, smart!",
  "Hmm, ikke dumt…": "Hmm, inte dumt…",
  "Æsj, du er god!": "Attans, du är bra!",
  "Nå ble jeg svett 😅": "Nu blev jag svettig 😅",
  "Hehe, nå har jeg deg": "Hehe, nu har jag dig",
  "Dette ser lovende ut…": "Det här ser lovande ut…",
  "Pass deg nå!": "Se upp nu!",
  "Jeg ser noe du ikke ser 😏": "Jag ser något du inte ser 😏",
  "Oi, der trykket jeg feil…": "Oj, där tryckte jag fel…",
  "Ups!": "Hoppsan!",
  "Hmm, var det lurt?": "Hmm, var det smart?",
  "Jippi! 🎉": "Jippi! 🎉",
  "Bedre lykke neste gang!": "Bättre lycka nästa gång!",
  "Det var gøy!": "Det var kul!",
  "Robot 1 – menneske 0!": "Robot 1 – människa 0!",
  "Seiersdans!": "Segerdans!",
  "Neiii! Godt spilt!": "Nejjj! Bra spelat!",
  "Du er jo flink!": "Du är ju duktig!",
  "Revansj!": "Revansch!",
  "Hvordan gjorde du det?!": "Hur gjorde du det där?!",
  "Jeg lot deg vinne… kanskje.": "Jag lät dig vinna… kanske.",
  "Uavgjort! Vi er like gode.": "Oavgjort! Vi är lika bra.",
  "Ingen vant – gøy likevel!": "Ingen vann – kul ändå!",
  "Helt jevnt!": "Helt jämnt!",
  "Tar du deg en kaffe?": "Tar du en fika?",
  "Jeg venter…": "Jag väntar…",
  "Zzz…": "Zzz…",
  "Tenk i fred, jeg har god tid.": "Tänk i lugn och ro, jag har gott om tid.",
  "Hallo? 👀": "Hallå? 👀",
  "Zzz… 💤": "Zzz… 💤",
  "Oi, en gullbrikke! ✨": "Oj, en guldbricka! ✨",
  "Wow, den glinser!": "Wow, vad den glänser!",
  "Gull! Heldiggris!": "Guld! Vilken tur du har!",
  // Hjelpen: spillet og nivåene
  "Om Fire på rad": "Om Fire på rad",
  "Slik spiller du": "Så spelar du",
  "Nivåene": "Nivåerna",
  "Valg og app": "Val och app",
  "Overraskelser": "Överraskningar",
  "Historien": "Historien",
  "Målet": "Målet",
  "Få fire av dine røde brikker etter hverandre før maskinen får fire gule. De kan ligge bortover, rett opp eller på skrå.": "Få fyra av dina röda brickor efter varandra innan datorn får fyra gula. De kan ligga åt sidan, rakt upp eller på snedden.",
  "Slik legger du en brikke": "Så lägger du en bricka",
  "Trykk hvor som helst i en kolonne. Brikken faller ned til den nederste ledige plassen. Med mus ser du en svak brikke over kolonnen du peker på. Er kolonnen full, rister brettet litt, og du kan velge en annen.": "Tryck var som helst i en kolumn. Brickan faller ner till den nedersta lediga platsen. Med mus ser du en svag bricka ovanför kolumnen du pekar på. Är kolumnen full skakar brädet lite, och du kan välja en annan.",
  "Maskinens tur": "Datorns tur",
  "Mens maskinen tenker, ser robotfjeset fram og tilbake og lampa på toppen blinker. Du kan ikke legge brikker før den er ferdig.": "Medan datorn tänker tittar robotansiktet fram och tillbaka och lampan på toppen blinkar. Du kan inte lägga brickor förrän den är klar.",
  "Slutt på spillet": "När spelet är slut",
  "De fire brikkene som vant lyser opp. Blir brettet fullt uten fire på rad, er det uavgjort. Trykk «Nytt spill» for å spille igjen.": "De fyra brickorna som vann lyser upp. Blir brädet fullt utan fyra i rad är det oavgjort. Tryck på ”Nytt spel” för att spela igen.",
  "Velg nivå med knappene 1 til 5 under brettet. Byttes nivået midt i et spill, gjelder det fra neste spill.": "Välj nivå med knapparna 1 till 5 under brädet. Byter du nivå mitt i ett spel gäller det från nästa spel.",
  "<b>1 Nybegynner:</b> ser bare ett trekk fram og gjør mange tabber med vilje. Fint for barn og for å lære.": "<b>1 Nybörjare:</b> ser bara ett drag framåt och gör många misstag med flit. Bra för barn och för att lära sig.",
  "<b>2 Lett:</b> ser to trekk fram og gjør av og til en tabbe, men slipper sjelden en enkel seier til deg.": "<b>2 Lätt:</b> ser två drag framåt och gör ett misstag då och då, men ger dig sällan en enkel seger.",
  "<b>3 Middels:</b> ser fire trekk fram og gjør bare sjelden en tabbe.": "<b>3 Medel:</b> ser fyra drag framåt och gör bara sällan ett misstag.",
  "<b>4 Vanskelig:</b> ser sju trekk fram og gjør ingen tabber med vilje.": "<b>4 Svår:</b> ser sju drag framåt och gör inga misstag med flit.",
  "<b>5 Ekspert:</b> ser ti trekk fram. Svært vanskelig å slå, særlig hvis maskinen starter.": "<b>5 Expert:</b> ser tio drag framåt. Mycket svår att slå, särskilt om datorn börjar.",
  "Hvordan maskinen tenker": "Hur datorn tänker",
  "Den prøver alle trekk den kan gjøre, så alle svarene dine, så sine egne svar igjen, så langt nivået tillater. Den antar at du alltid spiller best mulig, og velger trekket som ender best for den. Er flere trekk like gode, velger den tilfeldig blant dem, så spillene blir forskjellige.": "Den provar alla drag den kan göra, sedan alla dina svar, sedan sina egna svar igen, så långt som nivån tillåter. Den utgår från att du alltid spelar så bra som möjligt och väljer draget som slutar bäst för den. Är flera drag lika bra väljer den slumpmässigt bland dem, så att spelen blir olika.",
  // Hjelpen: valg og app
  "Hvem starter": "Vem som börjar",
  "Velg «Du», «Maskinen» eller «Annenhver» ved «Starter». Den som starter har en liten fordel.": "Välj ”Du”, ”Datorn” eller ”Varannan gång” vid ”Börjar”. Den som börjar har en liten fördel.",
  "Lyd": "Ljud",
  "Knappen «Lyd» slår lyden av og på. Valget huskes.": "Knappen ”Ljud” slår av och på ljudet. Valet sparas.",
  "Norsk eller svensk": "Norska eller svenska",
  "Bytt språk med flaggene øverst, også midt i et spill. Spillet husker valget til neste gang.": "Byt språk med flaggorna högst upp, även mitt i ett spel. Spelet minns valet till nästa gång.",
  "Poengtavlen": "Poängtavlan",
  "Tavlen under knappene teller seire, tap og uavgjorte spill for hvert nivå. Den lagres bare på denne enheten, og ingen andre ser den.": "Tavlan under knapparna räknar segrar, förluster och oavgjorda spel för varje nivå. Den sparas bara på den här enheten, och ingen annan ser den.",
  "Som app på mobilen": "Som app på mobilen",
  "Åpne spillet i Chrome, trykk ⋮ og velg «Legg til på startskjermen» eller «Installer app». Da får du et eget ikon, og spillet virker også uten nett.": "Öppna spelet i Chrome, tryck på ⋮ och välj ”Lägg till på startskärmen” eller ”Installera app”. Då får du en egen ikon, och spelet fungerar även utan nät.",
  // Hjelpen: overraskelser, tips og historien
  "Ingen spill er helt like. Dette kan du oppleve:": "Inget spel är det andra helt likt. Det här kan du få uppleva:",
  "<b>Robotfjeset</b> kommenterer spillet, blir overrasket når du gjør noe lurt, og danser når det vinner.": "<b>Robotansiktet</b> kommenterar spelet, blir överraskat när du gör något smart och dansar när det vinner.",
  "<b>Brikkene</b> har øyne som følger fingeren eller musa, og de blunker av og til. Nøler du lenge, ser de opp på deg. Venter du veldig lenge, sovner roboten.": "<b>Brickorna</b> har ögon som följer fingret eller musen, och de blinkar då och då. Tvekar du länge tittar de upp på dig. Väntar du väldigt länge somnar roboten.",
  "<b>Feiringer:</b> vinner du, får du konfetti, fyrverkeri, stjerneregn eller dansende brikker.": "<b>Firande:</b> vinner du får du konfetti, fyrverkeri, stjärnregn eller dansande brickor.",
  "<b>Gullbrikker:</b> en sjelden gang blir brikken din av gull.": "<b>Guldbrickor:</b> någon enstaka gång blir din bricka av guld.",
  "<b>Himmelen</b> skifter mellom dag, kveld og natt ved hvert nytt spill. Følg med etter fugler om dagen og stjerneskudd om natta.": "<b>Himlen</b> växlar mellan dag, kväll och natt vid varje nytt spel. Håll utkik efter fåglar på dagen och stjärnfall på natten.",
  "Overraskelsene er bare pynt og påvirker ikke spillet.": "Överraskningarna är bara på skoj och påverkar inte spelet.",
  "<b>Ta midten.</b> Midtkolonnen er med i flest mulige firere. Start der når du kan.": "<b>Ta mitten.</b> Mittkolumnen ingår i flest möjliga fyror. Börja där när du kan.",
  "<b>Se etter trusler.</b> Før hvert trekk: kan maskinen få fire neste gang? Da må du blokkere.": "<b>Leta efter hot.</b> Före varje drag: kan datorn få fyra nästa gång? Då måste du blockera.",
  "<b>Lag doble trusler.</b> Har du to steder der du kan få fire samtidig, klarer ikke maskinen å stoppe begge.": "<b>Skapa dubbla hot.</b> Har du två ställen där du kan få fyra samtidigt kan datorn inte stoppa båda.",
  "<b>Tenk på hvem som må legge under.</b> Ikke legg en brikke rett under en plass maskinen trenger, for da kan den legge oppå.": "<b>Tänk på vem som måste lägga under.</b> Lägg inte en bricka precis under en plats som datorn behöver, för då kan den lägga ovanpå.",
  "<b>Øv deg oppover.</b> Slår du nivå 3 ofte, prøv 4. Nivå 5 er en ordentlig utfordring.": "<b>Öva dig uppåt.</b> Slår du ofta nivå 3, prova 4. Nivå 5 är en riktig utmaning.",
  "Et gammelt spill": "Ett gammalt spel",
  "Spill der man skal få brikker på rad er svært gamle. Bondesjakk (tre på rad) er kjent fra oldtiden. Fire på rad med brikker som faller ned i et stående brett ble et kjent brettspill på 1970-tallet.": "Spel där man ska få brickor i rad är mycket gamla. Luffarschack med tre i rad är känt från antiken. Fyra i rad med brickor som faller ner i ett stående bräde blev ett känt brädspel på 1970-talet.",
  "Løst av datamaskiner": "Löst av datorer",
  "I 1988 viste to forskere hver for seg at spillet kan «løses»: Starter du i midtkolonnen og spiller helt perfekt, vinner du alltid. Det krever likevel så mye regning at ingen mennesker klarer det i hodet.": "1988 visade två forskare var för sig att spelet kan ”lösas”: Börjar du i mittkolumnen och spelar helt perfekt vinner du alltid. Det kräver ändå så mycket räkning att ingen människa klarar det i huvudet.",
  "Dette spillet": "Det här spelet",
  "Brett, brikker, robot og overraskelser er laget fra bunnen av for dette spillet.": "Bräde, brickor, robot och överraskningar är gjorda från grunden för det här spelet.",
  // Personvern og tommel opp
  "Poengtavlen, språket og valgene dine lagres bare i nettleseren din. Ingen andre ser det.": "Poängtavlan, språket och dina val sparas bara i din webbläsare. Ingen annan ser det.",
  "Da får vi det du skriver, sammen med programnavn, versjon, nettlesertype og land. Meldingene lagres hos en amerikansk nettjeneste.": "Då får vi det du skriver, tillsammans med programnamn, version, typ av webbläsare, land och att spelet var på svenska. Meddelandena sparas hos en amerikansk webbtjänst.",
  "Tommel opp for Fire på rad": "Tummen upp för Fire på rad",
  // Felles med de andre spillene
  "Tips": "Tips",
  "Spillet har ingen reklame og ingen innlogging, og det bruker ikke informasjonskapsler (cookies). Hvis noe av dette endrer seg, står det her.": "Spelet har ingen reklam och ingen inloggning, och det använder inte kakor (cookies). Om något av det här ändras står det här.",
  "Språk": "Språk",
  "Lukk": "Stäng",
  "Vis på TV": "Visa på tv",
  "Personvern": "Integritet",
  "Hvem står bak?": "Vem ligger bakom?",
  "Fra telefon og nettbrett kan skjermen vises på TV-en. TV-en og telefonen må være på samme nett.": "Från telefon och surfplatta kan skärmen visas på tv:n. Tv:n och telefonen måste vara på samma nät.",
  "<b>Samsung-telefon:</b> Åpne spillet, sveip ned fra toppen og trykk på «Smart View». Velg TV-en, og velg å vise hele skjermen. Er noe av bildet borte på TV-en, sett sideforholdet i Smart View tilbake til det vanlige.": "<b>Samsung-telefon:</b> Öppna spelet, svep ned från toppen och tryck på ”Smart View”. Välj tv:n och välj att visa hela skärmen. Saknas en del av bilden på tv:n ändrar du tillbaka bildförhållandet i Smart View till det vanliga.",
  "<b>Andre Android-telefoner:</b> Sveip ned og se etter «Cast» eller «Skjermcasting».": "<b>Andra Android-telefoner:</b> Svep ned och leta efter ”Casta” eller ”Cast”.",
  "<b>iPhone og iPad:</b> Åpne Kontrollsenter og trykk på «Skjermspeiling». Det krever en TV med AirPlay eller en Apple TV.": "<b>iPhone och iPad:</b> Öppna Kontrollcenter och tryck på ”Skärmdubblering”. Det kräver en tv med AirPlay eller en Apple TV.",
  "TV-en viser det samme som telefonen. Det virker både i nettleseren og i appen.": "Tv:n visar samma sak som telefonen. Det fungerar både i webbläsaren och i appen.",
  "<b>Vi henter ikke inn opplysninger som kan knyttes til deg som person.</b> Eneste unntak er det du selv velger å skrive i en tilbakemelding.": "<b>Vi samlar inte in uppgifter som kan knytas till dig som person.</b> Enda undantaget är det du själv väljer att skriva i en återkoppling.",
  "Det som blir på din enhet": "Det som stannar på din enhet",
  "Det vi teller": "Det vi räknar",
  "Besøk på denne siden telles med Cloudflare Web Analytics: antall besøk, land, nettleser, operativsystem, type enhet og hvilken side du kom fra. Vi ser ikke hvem du er.": "Besök på den här sidan räknas med Cloudflare Web Analytics: antal besök, land, webbläsare, operativsystem, typ av enhet och vilken sida du kom från. Vi ser inte vem du är.",
  "Hvis du sender en tilbakemelding": "Om du skickar en återkoppling",
  "<b>E-post er frivillig.</b> Tilbakemeldinger fungerer like fint uten. Skriv den bare hvis du vil åpne for et svar, men det er ikke sikkert du får det. Adressen knyttes kun til den ene tilbakemeldingen, og blir ikke samlet eller brukt på noen annen måte.": "<b>E-post är frivilligt.</b> Återkoppling fungerar lika bra utan. Skriv den bara om du vill kunna få ett svar, men det är inte säkert att du får det. Adressen knyts bara till den här återkopplingen och samlas inte eller används på något annat sätt.",
  "Hvis du gir tommel opp": "Om du ger tummen upp",
  "Da får vi vite at spillet har fått én tommel opp til, og ingenting om hvem som ga den. Antallet lagres hos Cloudflare og kan vises på Enurs verksted. Nettleseren din husker at du har trykket. Trykk en gang til for å ta tommelen tilbake.": "Då får vi veta att spelet har fått en tumme upp till, och ingenting om vem som gav den. Antalet sparas hos Cloudflare och kan visas på Enurs verkstad. Din webbläsare minns att du har tryckt. Tryck en gång till för att ta tillbaka tummen.",
  "Slik er det i dag": "Så är det i dag",
  "Hvem har laget dette?": "Vem har gjort det här?",
  "Dette er et hobbyprosjekt. Ideene er mine, og jeg bestemmer hvordan alt skal virke. Claude, en KI-assistent, tegner og skriver koden etter mine beskrivelser. Ingen programmer regnes som ferdige før jeg har prøvd dem og godkjent at de er blitt slik jeg vil ha dem.": "Det här är ett hobbyprojekt. Idéerna är mina, och jag bestämmer hur allt ska fungera. Claude, en AI-assistent, ritar och skriver koden efter mina beskrivningar. Inga program räknas som färdiga förrän jag har provat dem och godkänt att de har blivit som jag vill ha dem.",
  "Liker du dette spillet?": "Gillar du det här spelet?",
  "Da finner du kanskje flere du liker i Enurs verksted. Alt er gratis, og ingenting må installeres.": "Då hittar du kanske fler som du gillar i Enurs verkstad. Allt är gratis, och inget behöver installeras.",
  "Se flere programmer": "Se fler program",
  "Et Enur-spill · versjon {0}": "Ett Enur-spel · version {0}",
  "Meld fra om feil, forslag eller ros": "Berätta om fel, förslag eller beröm",
  "💬 Gi tilbakemelding": "💬 Ge återkoppling",
  "Gi tilbakemelding": "Ge återkoppling",
  "Liker du spillet? Gi en tommel opp": "Gillar du spelet? Ge tummen upp",
  "Tommelen kom ikke fram.": "Tummen kom inte fram.",
  "Takk for tommelen!": "Tack för tummen!",
  "Tommelen er tatt tilbake.": "Tummen är tillbakatagen.",
  "Fikk ikke kontakt. Sjekk nettet og prøv igjen.": "Det gick inte att ansluta. Kontrollera nätet och försök igen.",
  "Har du funnet en feil, har du et forslag, eller er det noe du liker? Skriv det her, så kommer det fram til den som har laget spillet.": "Har du hittat ett fel, har du ett förslag, eller är det något du gillar? Skriv det här, så kommer det fram till den som har gjort spelet.",
  "Hva gjelder det?": "Vad gäller det?",
  "🐞 Feil": "🐞 Fel",
  "💡 Forslag": "💡 Förslag",
  "👍 Ros": "👍 Beröm",
  "💬 Annet": "💬 Annat",
  "Din melding": "Ditt meddelande",
  "Skriv så konkret du kan. Ved feil: hva gjorde du, og hva skjedde?": "Skriv så konkret du kan. Vid fel: vad gjorde du, och vad hände?",
  "{0} av 4000 tegn": "{0} av 4000 tecken",
  "0 av 4000 tegn": "0 av 4000 tecken",
  "<b>E-post</b> (frivillig, kan stå tomt)": "<b>E-post</b> (frivilligt, kan lämnas tomt)",
  "<b>Tilbakemeldingen fungerer like fint uten e-post.</b> Skriv den bare hvis du vil åpne for et svar. Det er ikke sikkert du får svar.": "<b>Återkopplingen fungerar lika bra utan e-post.</b> Skriv den bara om du vill kunna få ett svar. Det är inte säkert att du får svar.",
  "navn@eksempel.no": "namn@exempel.se",
  "Nettside": "Webbplats",
  "Med meldingen følger programnavn, versjon, nettlesertype og land. Ikke skriv passord eller andre personlige opplysninger. Les mer under «Personvern» i hjelpen.": "Med meddelandet följer programnamn, version, typ av webbläsare, land och att spelet är på svenska. Skriv inte lösenord eller andra personliga uppgifter. Läs mer under ”Integritet” i hjälpen.",
  "Takk! Meldingen er sendt.": "Tack! Meddelandet är skickat.",
  "Den blir lest. Skrev du e-post, kan det hende du får svar, men det er ikke sikkert.": "Det blir läst. Skrev du e-post kan det hända att du får svar, men det är inte säkert.",
  "Avbryt": "Avbryt",
  "Send": "Skicka",
  "Skriv litt mer før du sender.": "Skriv lite mer innan du skickar.",
  "E-postadressen ser ikke riktig ut. Rett den, eller la feltet stå tomt.": "E-postadressen ser inte rätt ut. Rätta den, eller lämna fältet tomt.",
  "Sender …": "Skickar …",
  "Meldingen kom ikke fram.": "Meddelandet kom inte fram.",
  " Teksten din er tatt vare på.": " Din text finns kvar.",
};
