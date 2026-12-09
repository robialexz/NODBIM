# Repoziționare: modelare 3D în Revit pentru orice instalație — 9 decembrie 2026

## Diagnostic (date verificate în Search Console și GA4, 9 decembrie)

- Search Console, 12 aug – 7 dec 2026: 29 clicuri, 382 afișări, poziție medie 49,4. 22 din 29 clicuri pe prima pagină, poziția 2,3 (căutări de brand).
- Indexare: 2 pagini indexate, 68 neindexate (32 „accesată cu crawlere – neindexată”, 33 „descoperită – neindexată”, 3 redirecționări).
- Interogări cu afișări: „proiect instalații încălzire” (poz. 58,6), „proiect instalații termice” (72,8), „dtac instalații” (74,6), „lod 400/100” (86–93).
- GA4 NOD BIM (proprietatea 549854215, fluxul G-JE6PPTN70M), ultimele 90 de zile: 109 sesiuni, 70 „Organic Social” cu durata 1 s, 31 directe, 6 din căutare organică, 1 eveniment cheie. Contul deschide implicit proprietatea TourismPrime.

## Decizia proprietarului

Site-ul comunică „desenăm orice în 3D, orice tip de instalație”. Magazinul, recomandările afiliate, cursurile și paginile fără legătură cu serviciul se elimină.

## Modificări

- Eliminate: /magazin, /recomandari, /cursuri-revit, /modelare-revit (duplicat al /revit-mep), articolul afiliat FreeMaint /blog/mentenanta-hvac-excel-sau-cmms, imaginile de produse și CSV-urile aferente. Toate au redirect 301 (spre /revit-mep, respectiv /blog).
- Pagini noi: /instalatii-sanitare și /instalatii-stingere-incendiu, cu scheme sintetice marcate ca ilustrative.
- /revit-mep devine hub-ul „Modelare 3D în Revit pentru orice tip de instalație”. Titlurile și H1 pentru /hvac, /instalatii-termice și /instalatii-electrice urmăresc „modelare 3D … în Revit”.
- Prima pagină: H1 nou, secțiunea de servicii, lista de discipline, FAQ (nu mai scrie că instalațiile sanitare sunt excluse).
- Header, footer, formularul de ofertă (fără modul de curs), briefing-ul pilot, llms.txt, agent.json, sitemap, tarife EN/RO, termeni și informații legale aliniate la noua poziționare.

## Verificări

TypeScript (singura eroare: modulul @supabase/supabase-js, nedisponibil în mediul de verificare), ESLint, Knip, 165 din 166 teste trec. Testul care pică cere build-ul complet de client, nerulat aici. Cloudflare rulează build-ul complet la publicare.

## Următorul pas

După publicare: retrimite sitemap-ul în Search Console și cere indexarea pentru /, /revit-mep, /instalatii-sanitare și /instalatii-stingere-incendiu. Măsoară afișările pe „modelare 3D instalații”, „modelare revit instalații sanitare” și „sprinklere revit” la 4 săptămâni. Prospectarea directă a birourilor de proiectare rulează în paralel.
