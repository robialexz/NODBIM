# Familii Revit pentru echipamente — 23 decembrie 2026

Cererea proprietarului: serviciu nou, echipamentul din fișa tehnică sau din desenul 2D modelat 3D ca familie Revit; pe site, la prețuri, pe OLX, pe LinkedIn și în celelalte locuri unde NOD BIM are cont.

## Decizii

- Proprietarul a lăsat sumele la alegerea noastră: de la 300 RON și de la 150 EUR pe familie, pentru un echipament simplu, într-o singură mărime. Planșa completă rămâne de la 400 RON.
- Repere: BIM Concepts 150–250 $ (simplă), 300–450 $ (standard), 500–750 $ (complexă); NY Engineers 350 $. Nu am găsit tarife publice în România.

## Ce s-a schimbat

- Pagina `/familii-revit`, cu un recuperator de căldură fictiv: vederile 2D, modelul 3D și parametrii vin din `src/lib/family-demo.ts`.
- Tariful `familie` în `src/lib/pricing.ts`, în calculatorul de pe prima pagină, pe pagina nouă și pe pagina EN de Revit.
- Meniu, subsol, formular, sitemap și llms.txt.

## Dovezi înainte de publicare

Tipuri, lint, Knip, 191 de teste, build de producție; pagina verificată la 320, 375 și 1280 px.

## Limite

Exemplul este desenat în pagină, nu exportat din Revit. Nu există încă o familie RFA reală de arătat.

## Publicare, 23 decembrie 2026

- Site: PR 36 în `main`, build Cloudflare reușit, `https://nodbim.com/familii-revit` răspunde 200, cu prețul afișat.
- LinkedIn, pagina NOD BIM: postare publicată, `https://www.linkedin.com/feed/update/urn:li:ugcPost:7541513111829213184`.
- CAD Crowd: serviciul și „from 150 EUR” adăugate în descrierea profilului. Oferta separată a rămas ciornă: cere preț ferm în USD și termen în zile, nestabilite de proprietar.
- OLX: anunțul 313216702 este creat, dar inactiv. Categoria cere plată: 3,73 € (Basic), 6,29 € (Standard) sau 7,64 € (Ultra) pentru un anunț, 30 de zile. Nu s-a plătit nimic.
- Facebook: nepublicat; contul din Chrome nu administrează pagina.

## CAD Crowd, 24 decembrie 2026

- Proprietarul a stabilit termenul (4–5 zile afișate) și a aprobat publicarea și confirmarea drepturilor asupra imaginilor.
- Oferta `https://www.cadcrowd.com/service/4710-mep-revit-family-modeling` a fost trimisă: 165 USD, 5 zile, o mărime, fără revizii. Starea pe site: „Pending”, în așteptarea aprobării lor.
