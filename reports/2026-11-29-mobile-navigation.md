# NOD BIM — navigație mobilă — 29 noiembrie 2026

Antetul mobil afișează cererea de ofertă ca acțiune principală, păstrează apelul și folosește un buton hamburger cu stare accesibilă. Bara fixă de jos a fost înlocuită cu un buton circular WhatsApp în dreapta. Selectorul manual a fost eliminat. Rutele și metadatele RO/EN rămân accesibile direct.

Build, TypeScript, ESLint, Knip și 158 teste trecute. Markup SSR verificat pe ambele homepage-uri.

În producție, ambele homepage-uri au fost verificate la o lățime de 320 px. Meniul hamburger se deschide în RO. Nu există scroll orizontal, iar butonul WhatsApp este circular și fix în dreapta.

La intrarea din exterior pe homepage, țările cunoscute din afara României primesc o redirecționare temporară la /en. România și țările necunoscute primesc pagina RO. Linkurile directe, navigarea internă și crawlerele își păstrează comportamentul. Worker-ul compilat a trecut scenariile RO și GB cu atribuirea UTM păstrată. Au trecut 164 de teste.

O cerere EN sintetică, marcată pentru excludere comercială, a primit confirmarea site-ului. Căsuța conectată nu a returnat markerul; primirea în inboxul operațional rămâne de verificat.
