// Tester språkvalget i en nettleser, på PC og mobil: node verktoy/sprak-test.js [mappe for skjermbilder]   (trenger Playwright)
const http = require("http"), fs = require("fs"), path = require("path"), assert = require("assert"), { chromium } = require("playwright");
const rot = path.join(__dirname, ".."), bilder = process.argv[2];
const type = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };
// Setter inn avsnittet om besøkstelling slik det blir når spillet legges ut
const telling = fs.readFileSync(rot + "/.github/workflows/del-cloudflare.yml", "utf8").match(/hjelp='(.*)'/)[1];
const tjener = http.createServer((q, s) => {
  const f = path.join(rot, q.url.split("?")[0] === "/" ? "index.html" : q.url.split("?")[0]);
  if (!f.startsWith(rot) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  let d = fs.readFileSync(f); if (f.endsWith("index.html")) d = d.toString().replace("<!-- telling-hjelp -->", telling);
  s.writeHead(200, { "Content-Type": type[path.extname(f)] || "text/plain" }); s.end(d);
});
let n = 0; const ok = (b, t) => { assert(b, t); n++; console.log("ok  " + t); };
const NORSK = /[æøÆØ]|\b(ikke|og|jeg|spillet|brikke|brikker|brikken|brikkene|maskinen|hvor|hvem|deg|brettet|noen|lett|middels|vanskelig|nivået|uavgjort|lyd|hva|det var|lukk|starter|annenhver)\b/i;
(async () => {
  await new Promise(r => tjener.listen(0, r)); const adr = `http://localhost:${tjener.address().port}/`, nett = await chromium.launch();
  const html = fs.readFileSync(rot + "/index.html", "utf8");
  await Promise.all([["pc", 1280, 800], ["mobil", 390, 780], ["liten", 320, 568], ["liggende", 800, 390]].map(async ([navn, b, h]) => {   // alle størrelsene samtidig
    const k = await nett.newContext({ viewport: { width: b, height: h }, serviceWorkers: "block" }), s = await k.newPage(), feil = []; s.setDefaultTimeout(15000);
    s.on("pageerror", e => feil.push(e.message));
    const ta = async t => { if (bilder) await s.screenshot({ path: `${bilder}/${navn}-${t}.png` }); };
    const tekst = () => s.evaluate(() => document.body.innerText + " " + [...document.querySelectorAll("*")].filter(e => e.checkVisibility()).map(e => ["aria-label", "title", "placeholder"].map(a => e.getAttribute(a) || "").join(" ")).join(" "));
    const sjekk = async hva => { const x = (await tekst()).match(NORSK); assert(!x, `${navn}, ${hva}: norsk tekst på svensk side, «${x && x.input.slice(Math.max(0, x.index - 40), x.index + 40)}»`); };
    const bredde = async hva => { const ut = await s.evaluate(() => [...document.querySelectorAll("header>*,.niva button,.knapper>*,.poeng table,.boble.vis,dialog[open] button")].filter(e => e.checkVisibility() && (e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1 || e.scrollWidth > e.clientWidth + 2)).map(e => e.id || e.textContent.trim().slice(0, 30))); assert(!ut.length, `${navn}, ${hva}: for lite plass til ${ut}`); assert(await s.evaluate(() => document.documentElement.scrollWidth <= innerWidth), navn + ", " + hva + ": siden kan dras sidelengs"); };
    const topp = l => s.click(`#sprakvalg [data-sprak=${l}]`), status = () => s.innerText("#status"), maskinSier = () => s.textContent("#boble");
    // Maskinens trekk bestemmes her, så spillet alltid går likt
    const nytt = async trekk => { await s.evaluate(l => { l = [...l]; tenk = async () => ({ trekk: l.shift(), poeng: 0, tabbe: false }); nyttSpill(); }, trekk); };
    const legg = async (l, til) => { for (const c of l) { await s.waitForFunction(() => tur === 1 && !opptatt && !ferdig); await s.evaluate(c => hull[c][5].click(), c); } await s.waitForFunction(til); };
    await s.goto(adr); ok(await s.evaluate(() => document.documentElement.lang) === "no" && /Nybegynner/.test(await tekst()) && await status() === "Din tur", navn + ": norsk er standard"); await bredde("norsk"); await ta("start-no");
    await topp("sv"); await sjekk("starten"); await bredde("svensk"); await ta("start-sv");
    ok(await s.evaluate(() => { const r = [...document.querySelectorAll("header>*")].map(e => { const x = e.getBoundingClientRect(); return (x.top + x.bottom) / 2; }); return Math.max(...r) - Math.min(...r) < 6 && document.querySelector("h1").clientHeight < 50; }), navn + ": tittel og knapper står på én linje");
    // Språket byttes midt i et spill, uten at brettet endrer seg
    await nytt([6, 6, 6]); await legg([0], () => tur === 1 && !opptatt && antall === 2); await s.click("#niva button:nth-child(4)"); assert(/^Svår från nästa spel$/.test(await maskinSier())); await sjekk("midt i spillet");
    const brett = () => s.evaluate(() => window.eval("brett.join()") + document.querySelectorAll(".brikke").length); const foer = await brett();
    await topp("no"); assert(await brett() === foer && await maskinSier() === "Vanskelig fra neste spill" && await status() === "Din tur" && await s.getAttribute(".hull", "aria-label") === "Kolonne 1"); await topp("sv"); ok(await brett() === foer && await s.getAttribute(".hull", "aria-label") === "Kolumn 1", navn + ": språket kan byttes midt i et spill");
    // Seier, tap og uavgjort
    await legg([0, 0], () => tur === 1 && !opptatt && antall === 6); await legg([0], () => ferdig); await sjekk("seier"); await bredde("seier"); await ta("seier-sv"); assert(await status() === "Du vann! 🎉");
    await s.evaluate(() => { location.hash = "#no"; }); await s.waitForFunction(() => SPRAK === "no"); ok(await status() === "Du vant! 🎉", navn + ": seieren kan vises på begge språk"); await topp("sv");
    await nytt([6, 6, 6, 6]); await legg([0, 1, 0, 1], () => ferdig); await sjekk("tap"); await ta("tap-sv"); assert(await status() === "Datorn vann");
    await s.evaluate(() => slutt(0)); ok(await status() === "Oavgjort!", navn + ": tap og uavgjort er svenske"); await sjekk("uavgjort");
    await s.evaluate(() => { tenk = () => new Promise(() => {}); innst.starter = "maskin"; nyttSpill(); }); await s.waitForFunction(() => document.getElementById("status").textContent === "Datorn tänker…"); await s.click("#lyd"); await sjekk("lyd av"); await s.click("#lyd");
    // Alt roboten kan si, og om den lengste boblen får plass
    await s.evaluate(() => { for (const [slag, l] of Object.entries(PRAT)) for (const x of l) t(x); });
    for (const l of ["sv", "no"]) { const lengst = await s.evaluate(l => { SPRAK = l; const alt = Object.values(PRAT).flat().map(x => t(x)).concat(NIVA.map(n => t("{0} fra neste spill", t(n.navn)))); let ut = null; for (const x of alt) { si(() => x); const r = document.getElementById("boble").getBoundingClientRect(); if (r.width > innerWidth - 24) ut = x; } return ut; }, l); assert(!lengst, navn + ": boblen er for bred, " + lengst); }
    await topp("sv"); ok(true, navn + ": alt roboten sier, får plass");
    // Hjelpen
    await s.click("#hjelpKnapp"); for (const f of await s.evaluate(() => [...document.querySelectorAll(".faner [data-f]")].map(x => x.dataset.f))) { await s.click(`.faner [data-f=${f}]`); await sjekk("hjelpen, " + f); await bredde("hjelpen, " + f); if (navn === "mobil") await ta("fane-" + f); }
    ok(await s.evaluate(() => document.querySelector("a.flere").href.endsWith("#sv") && /^Ett Enur-spel · version \d+\.\d+$/.test(document.getElementById("sig").textContent)), navn + ": hjelpen er svensk");
    const svar = (kode, body) => r => r.fulfill({ status: r.request().method() === "POST" ? kode : 200, contentType: "application/json", headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, body }), sendt = [];
    await s.route("**/tommel", svar(200, '{"ok":true}')); await s.click("#tommel"); await s.waitForFunction(() => document.getElementById("tommelSvar").textContent); await sjekk("tommel opp");
    await s.click("#tbKnapp"); await sjekk("tilbakemelding"); await s.fill("#tbTekst", "a"); await s.click("#tbSend"); await sjekk("tilbakemelding, feil"); await bredde("tilbakemelding"); await ta("tb-sv");
    await s.route("**/send", r => { if (r.request().method() === "POST") sendt.push(r.request().postDataJSON()); svar(500, '{"feil":"Ikke nå"}')(r); });
    await s.fill("#tbTekst", "Hej, det här är ett prov."); await s.click("#tbSend"); await s.waitForSelector("#tbStatus.feil"); await sjekk("tilbakemelding, svar"); await s.click("#tbLukk");
    ok(sendt.length && sendt[0].program === "Fire på rad" && /^\d+\.\d+$/.test(sendt[0].versjon) && /svenske utgaven/.test(sendt[0].tekst), navn + ": meldingen sier at den kommer fra den svenske utgaven");
    await s.goto(adr + "?igjen"); ok(await s.evaluate(() => SPRAK) === "sv", navn + ": språket huskes"); await s.goto(adr + "?x#no"); ok(await s.evaluate(() => SPRAK + location.hash) === "no", navn + ": #no i adressen gir norsk"); await s.goto(adr + "?y#sv"); await sjekk("åpnet med #sv");
    const uten = await s.evaluate(() => [...mangler]); assert(!uten.length, "mangler svensk: " + uten.join(" / ")); ok(true, navn + ": ingen tekst mangler svensk");
    const ubrukt = (await s.evaluate(() => Object.keys(SV))).filter(x => !(html + telling).includes(x)); assert.deepEqual(ubrukt, [], "svensk uten norsk i spillet");
    assert.deepEqual(feil, []); ok(true, navn + ": ingen feil på siden"); await k.close();
  }));
  await nett.close(); tjener.close(); console.log(n + " kontroller. Alt i orden.");
})().catch(e => { console.error("FEIL: " + e.message); process.exit(1); });
