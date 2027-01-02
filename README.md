# Fire på rad

**Adresse:** https://enurpriv.github.io/firepaarad/
**Delekopi (uten spor av GitHub):** https://firepaarad.enurr.workers.dev
**Versjon:** 2.0

## Hva programmet gjør
Fire på rad mot datamaskinen. Du slipper røde brikker ned i brettet, maskinen spiller gule.
Den som først får fire på rad (bortover, oppover eller på skrå) vinner.

- **5 vanskelighetsgrader:** Nybegynner, Lett, Middels, Vanskelig og Ekspert. Maskinen prøver trekk fremover i tid (fra 1 til 10 trekk), og de letteste nivåene gjør bevisst noen tabber.
- **Levende grafikk:** brikkene har øyne som følger fingeren og blunker, og de spretter når de lander. Maskinen er et robotfjes som tenker, kommenterer og danser når den vinner.
- **Overraskelser:** ulike feiringer (konfetti, fyrverkeri, stjerneregn, dansende brikker), sjeldne gullbrikker, fugler og stjerneskudd, og himmelen skifter mellom dag, kveld og natt.
- **Norsk og svensk:** adressen med `#sv` eller `#no` bakerst åpner rett på språket.
- **Hjelp:** gul «?» øverst til høyre åpner hjelp i ni faner (spilleregler, nivåene, valg og app, overraskelser, tips, historien, vis på TV, personvern, hvem står bak). Nederst står «Et Enur-spill · versjon X.Y».
- **💬 Gi tilbakemelding** nederst i «?»-vinduet: feil, forslag, ros eller annet, med frivillig e-post. Sendes til en egen mottaker og blir en sak i et privat repo. Ingenting fra spillet følger med.
- Velg hvem som starter (du, maskinen eller annenhver), slå lyden av og på, og se poengtavle per nivå.

## Filer
| Fil | Hva den er |
| --- | --- |
| `index.html` | Hele spillet, også maskinens «hjerne» |
| `sprak.js` | Den svenske teksten og språkvalget. Ny norsk tekst må også inn her |
| `verktoy/sprak-test.js`, `verktoy/enfil.py` | Prøver begge språk i en nettleser, og samler spillet i én fil til den private prøvesiden |
| `manifest.json` | Navn, farge og ikon når spillet installeres som app |
| `sw.js` | Gjør at spillet kan installeres og spilles uten internett |
| `icon-192.png`, `icon-512.png` | App-ikonet |
| `.github/workflows/del-cloudflare.yml` | Lager en ren delekopi og legger den automatisk ut på Cloudflare hver gang spillet endres |
| `baloo2.woff2`, `nunito.woff2` | Skrifttypene Baloo 2 og Nunito, se `skrifttyper-lisens.txt` |

## Status
Versjon 2.0 (2.1.2027): hele spillet på norsk og svensk. Flaggene øverst bytter språk, også midt i et spill, og valget huskes.

Versjon 1.9 (2.1.2027): hjelpevinduet er bredere på PC, og fanene går over flere linjer, så alle er synlige på både PC og mobil.

Versjon 1.8 (1.1.2027): ny hjelpefane «Vis på TV», som forklarer hvordan skjermen vises på TV fra telefon og nettbrett.

Versjon 1.7 (30.12.2026): ny hjelpefane «Hvem står bak?», med lenke til Enurs verksted.

Versjon 1.6 (30.12.2026): «Hvem har laget dette?» nederst i hjelpefanen «Personvern».

Versjon 1.5 (29.12.2026): 👍 tommel opp ved siden av tilbakemeldingsknappen under «?». Bare programnavnet sendes, og nettleseren husker at den er gitt.

Versjon 1.4 (28.12.2026): skrifttypene ligger nå sammen med spillet, så ingenting hentes fra Google.

Versjon 1.3 (27.12.2026): signaturen og versjonen står bare under «?», likt med de andre programmene.

Versjon 1.2 (27.12.2026): knapp for tilbakemelding og hjelpefane «Personvern».

Versjon 1.0 (25.12.2026): fikk standardpakken med versjonsnummer, hjelp og signatur, og automatisk delekopi på Cloudflare. Ferdig og spillbar, kan installeres som app på mobilen.

Del av Runes programsamling – se startsiden https://enurpriv.github.io

## Besøkstelling (fra versjon 1.1)
Bare delekopien teller besøk, med Cloudflare Web Analytics (sidevisninger, land og type enhet, ikke hvem).
Jobben `.github/workflows/del-cloudflare.yml` setter inn kodelinjen og et avsnitt under «Personvern» i hjelpen der `index.html` har merkene `telling-hjelp` og `telling-kode`.
Adressen på GitHub teller ingenting. Tom `TELLEKODE` i jobben slår tellingen av.
