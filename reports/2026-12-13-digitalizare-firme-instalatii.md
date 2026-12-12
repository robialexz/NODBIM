# Pagina de vânzare: digitalizare firme de instalații — 13 decembrie 2026

## Ce s-a publicat

- Pagina nouă `/digitalizare-firme-instalatii`: hero cu mesaj direct (hârtie, WhatsApp, ore pierdute), CTA WhatsApp/telefon/contact sus și jos, lista durerilor, 3 cifre cu sursă, cele 3 pachete cu prețuri, „De ce eu”, 6 întrebări frecvente.
- Pachete construite doar pe Dalux, n8n și Claude (decizia proprietarului din 12 dec. 2026):
  1. Diagnostic digital: 2.500–4.000 RON, scăzut din implementare dacă se continuă.
  2. De la cerere la factură (n8n + Claude): 12.000–25.000 RON + mentenanță 800–1.500 RON/lună.
  3. Șantier digital Dalux: 8.000–15.000 RON configurare pe proiect; modelul BIM ca add-on premium, de la 400 RON pe planșă completă.
- Link în meniul principal („Digitalizare”), în footer, bandă nouă pe homepage, intrare în llms.txt, variantă Markdown, sitemap.
- Schema: Service cu Offer (min/max RON), FAQPage, BreadcrumbList.
- `docs/pricing-policy.md` actualizat; sursa prețurilor în cod: `src/lib/digitalizare-content.ts`.

## Ce nu s-a inventat

Fără clienți, testimoniale, studii de caz, echipă, atestate, termene contractuale, TVA sau oferte „limitate”. Pagina spune explicit că NOD BIM e un singur specialist. n8n e prezentat ca legătură cu programele existente ale clientului, fără promisiunea de a implementa alte platforme. Cifrele (52%, 46%, 33%) vin din studiul MKOR pentru Uniprest Instal (100 de decidenți, feb.–mar. 2026), verificate pe StartupCafe și citate pe pagină.

## Verificări

`npm run build`, `typecheck`, `lint`, `deadcode`: trec. `bun test`: 172 trec, 0 pică. Serverul local nu a putut porni (sandbox), deci verificarea vizuală s-a făcut pe producție.

## Pași pentru proprietar

1. Search Console: cere indexarea pentru `/digitalizare-firme-instalatii`.
2. Primul client real cu rezultate măsurate devine primul studiu de caz; abia atunci se adaugă pe pagină.
