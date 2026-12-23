# Demonstrații și exemple noi — 23 decembrie 2026

Cererea proprietarului: demonstrații și exemple mai specifice, fără aceleași imagini slabe.

## Ce s-a schimbat

- `src/lib/demo-building.ts`: un etaj fictiv de 18 × 12 m, cu 8 încăperi, este sursa pentru modelul 3D, planșe, IFC și demonstrația de coordonare. Testul caută intersecții între sisteme și cu structura.
- Prima pagină: model 3D nou în WebGL (`bim-home-*.ts`), cu proprietăți pe element, filtre, secțiune și 7 detalii.
- Demonstrația „canalul nu trece pe sub grindă” (`CoordinationDemo`) înlocuiește `WorkflowShowcase`.
- 6 planșe A2 în RO și EN, plus PDF și IFC4. Regenerare: `bun scripts/demo-sheets.mjs` și `bun scripts/demo-ifc.mjs`.
- `/portofoliu`, `/en/portfolio` și paginile de servicii folosesc planșele noi. Fișierele vechi din `public/resurse` au rămas, ca adresele existente să meargă.
- Au fost scoase 35 de imagini nefolosite din `src/assets`; unele aveau descrieri care le prezentau drept lucrări realizate în Revit.

Clădirea este marcată peste tot ca fictivă. Planșele nu se folosesc la execuție.

## Dovezi

- Tipuri, lint, Knip, 187 de teste și build de producție: trecute.
- IFC: 0 erori de schemă în ifcopenshell (regulile EXPRESS nu au fost rulate).
- 13 pagini la 390 px, pe build-ul de producție: nicio imagine lipsă, nicio depășire pe lățime.
- Calcul pe cadru în timpul construirii modelului: mediană 0,4 ms, față de 3,2–4,1 ms. În afara ecranului: 0 cadre.
- Prima încărcare, la 390 px: 506 KB, față de 499 KB pe site-ul publicat. Fișierul modelului a crescut de la 16,4 la 22,9 KB comprimat, plus 3,3 KB de date.

## Limite

- Netestat în Safari și pe un telefon real.
- În serverul de dezvoltare, modelul poate rămâne gol după editarea fișierelor lui; reîncărcarea rezolvă. Cauza nu a fost găsită. Build-ul de producție a trecut toate încărcările proaspete.
- Nu sunt modelate: racordurile CTA la exterior, alimentarea distribuitorului DC-01. Conductele de încălzire stau la +30 mm.

## Următorul pas

Aprobarea proprietarului, apoi publicare din `main` și verificare live. Când există planșe reale care pot fi arătate, ele înlocuiesc mostrele.
