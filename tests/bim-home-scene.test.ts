import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const read = (name: string) =>
  readFileSync(new URL(`../src/components/site/${name}`, import.meta.url), "utf8");

/** Atributele de care se leagă modelul 3D, în ordinea din pagină. */
const hooks = (html: string) =>
  [
    ...html.matchAll(
      /(?:data-(?:stage|beat|layer|detail|control|open-stage)|id)="((?:canvas-|bim-|property-|viewer-)?[\w-]+)"/g,
    ),
  ]
    .map((match) => match[0])
    .filter((hook) => !hook.startsWith("id=") || /"(canvas|bim|property|viewer)-/.test(hook));

test("Romanian and English scenes expose the same viewer controls", () => {
  const romanian = hooks(read("BimHomeScene.html"));
  expect(romanian).toEqual(hooks(read("BimHomeScene.en.html")));
  expect(romanian.filter((hook) => hook.startsWith("data-detail"))).toHaveLength(7);
  expect(romanian.filter((hook) => hook.startsWith("data-beat"))).toHaveLength(5);
});
