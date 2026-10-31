IFK Bankeryd – digitala programblad

Fast QR-adress: https://tunnisa.github.io/ifk-bankeryd-programblad/
Behåll denna adress. QR-koden pekar på sidan, inte direkt på en PDF.

Status 31 oktober 2026:
- Kommande: USM F16 steg 2. Ingen F16-PDF är publicerad.
- Tidigare: USM F14 steg 1, 17–18 oktober 2026, Djupadalshallen.
- F14-PDF verifierad via publicerad PDF och GitHub-historik (18 oktober).
- F14 finns bevarad i arkiv/usm-f14-steg-1-2026.pdf.
- programblad.pdf finns kvar för äldre direktlänkar och gäller fortfarande F14.
  Den används inte som kommande F16-programblad.

PUBLICERA F16
1. Kontrollera att PDF:ens framsida, turnering, datum och innehåll gäller F16 steg 2.
   En inbjudan är inte ett programblad.
2. Ladda upp PDF:en i GitHub, t.ex. pdf/usm-f16-steg-2-2026.pdf.
   Använd ett eget filnamn per turnering. Ersätt inte arkiverade turneringar.
3. Redigera turneringar.js:
   - current.title: turneringens namn.
   - current.details: verifierade datum och hall.
   - current.pdf: "pdf/usm-f16-steg-2-2026.pdf" (i stället för null).
   - current.version: nytt versionsvärde, t.ex. publiceringsdatum.
4. Spara på main. Vänta tills GitHub Pages-publiceringen lyckats.
5. Kontrollera QR-adressen på mobil och dator: rätt rubrik, öppna, läs och ladda ner.
   Kontrollera även att F14-arkivet fortfarande visar rätt PDF.

NÄSTA TURNERING
1. Lägg den färdiga nuvarande turneringen i archive-listan i turneringar.js.
   Behåll dess PDF-fil. Ange title, details, updated, pdf och version.
2. Ändra current till nästa turnering och sätt pdf: null samt version: "".
   Då visas "Programblad kommer snart" utan någon gammal PDF under nya rubriken.
3. Publicera sedan nästa PDF enligt stegen ovan.
Vid rättning av en PDF: ändra även version så besökare får en ny PDF-adress.
Datum för F16 är avsiktligt inte angivet innan det är verifierat.

FILER
index.html: blåvit responsiv sida och reservlänkar till F14 om JavaScript saknas.
turneringar.js: turneringsnamn, PDF-sökvägar och arkiv.
programblad.js: visar publicerad PDF och arkiv.
logo.png: befintlig logotyp.
arkiv/: bevarade programblad.
PDF öppnas separat på små skärmar; större skärmar har inbäddad läsning.
