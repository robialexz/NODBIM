import { expect, test } from "bun:test";

import { camera, connectors, electricalBox, familyTypes, hull } from "../src/lib/family-demo";

test("racordurile și cutia electrică încap pe carcasă, fără suprapuneri, la toate mărimile", () => {
  for (const type of familyTypes) {
    const list = connectors(type);
    for (const c of list) {
      expect(c.at[2] - c.radius).toBeGreaterThan(0);
      expect(c.at[2] + c.radius).toBeLessThan(type.height);
    }
    const [a, b] = list.filter((c) => c.normal[0] === -1);
    if (!a || !b) throw new Error("lipsesc racordurile de aer");
    expect(Math.abs(a.at[1] - b.at[1])).toBeGreaterThan(type.duct);
    expect(Math.min(a.at[1], b.at[1])).toBeGreaterThan(type.duct / 2);
    const box = electricalBox(type);
    expect(box.max[0]).toBeLessThan(type.length);
    expect(box.max[2]).toBeLessThan(type.height);
  }
});

test("camera arată fața de service din poziția implicită și o ascunde din spate", () => {
  expect(camera(-32).facing([0, -1, 0])).toBeGreaterThan(0);
  expect(camera(148).facing([0, -1, 0])).toBeLessThan(0);
});

test("hull păstrează doar conturul", () => {
  expect(
    hull([
      [0, 0],
      [2, 0],
      [1, 1],
      [2, 2],
      [0, 2],
    ]),
  ).toHaveLength(4);
});
