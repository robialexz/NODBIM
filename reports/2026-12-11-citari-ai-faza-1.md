# Citări AI — Faza 1 și pagina pilon — 11 decembrie 2026

## Ce exista deja (verificat în cod)

- robots.txt permite explicit GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot și alții, plus Bingbot și Googlebot.
- /llms.txt, /agent-instructions.txt, /agent.json și variante Markdown prin `Accept: text/markdown`.
- sitemap.xml dinamic, cheia IndexNow publicată (`/09cc0f49373bfe3e74afbd962e8ac392.txt`) și scriptul `scripts/indexnow-ping.mjs`.
- Schema: Organization (sitewide), Service + FAQPage + BreadcrumbList pe paginile de servicii, Article pe articole, Offer din politica de prețuri.

## Ce s-a adăugat

- Pagina pilon `/proiectare-3d-instalatiilor`: definiția în prima frază, diferența proiectare / modelare BIM, tabel 2D vs 3D vs BIM, pașii de lucru, tabel LOD 100–500, software, factori de cost cu tariful aprobat (de la 400 RON pe planșă completă), factori de termen, clash detection, linkuri spre toate paginile de discipline, 6 întrebări frecvente. Schema Article (cu dateModified), FAQPage și BreadcrumbList; variantă Markdown; link în llms.txt („Ghid principal”), în sitemap și în footer.
- robots.txt: Claude-SearchBot și Claude-User (agenții de căutare și de cerere ai Anthropic).
- BreadcrumbList pe articolele din jurnal.

## Ce nu s-a inventat

Fără prețuri pe m², durate pe suprafață, studii de caz, nume de ingineri sau atestate. Ghidul spune explicit că NOD BIM face modelarea și planșele, nu calculele și semnătura.

## Verificări

`bun test`: 167 trec, 1 pică (testul de bundle cere build-ul complet de client, nerulat aici). TypeScript: singurele erori sunt modulul `@supabase/supabase-js`, neinstalat în mediul de verificare. Prettier aplicat. ESLint și Knip nu au rulat aici. Cloudflare rulează build-ul complet la publicare.

## Pași pentru proprietar

1. Publică pe `main`, apoi rulează `bun scripts/indexnow-ping.mjs`.
2. Search Console și Bing Webmaster Tools: retrimite sitemap-ul și cere indexarea pentru `/`, `/proiectare-3d-instalatiilor`, `/revit-mep`.
3. Bing Webmaster Tools: verifică dacă site-ul e adăugat (poate importa din Search Console).
4. Google Business Profile, LinkedIn, Wikidata: doar după decizia brand vs. societate (schema actuală tratează NOD BIM ca brand).
5. Autor nominal cu poză și funcție: decizia proprietarului; fără atestate nedeclarate.
6. Măsurare: aceleași 3 întrebări în ChatGPT, Perplexity, Gemini, Claude, de 2 ori pe săptămână, notate cu data și sursele citate.
