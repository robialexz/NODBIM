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
