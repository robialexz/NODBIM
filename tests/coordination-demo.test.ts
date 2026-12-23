import { expect, test } from "bun:test";
import { checkTrunk, heightRange, widthFor } from "../src/lib/coordination-demo";
import { originalTrunk, resolvedTrunk } from "../src/lib/demo-building";

test("width follows height at constant area and matches both named variants", () => {
  expect(widthFor(originalTrunk.h)).toBe(originalTrunk.w);
  expect(widthFor(resolvedTrunk.h)).toBe(resolvedTrunk.w);
  expect(widthFor(120)).toBe(800);
  expect(widthFor(300)).toBe(300);
});
test("the brief is 50 mm short and the proposal leaves 40 mm at nearly the same velocity", () => {
  const brief = checkTrunk(originalTrunk.h);
  const proposal = checkTrunk(resolvedTrunk.h);
  expect(brief).toMatchObject({ available: 300, required: 350, spare: -50, status: "clash" });
  expect(proposal).toMatchObject({ required: 260, spare: 40, sideGap: 170, status: "ok" });
  expect(brief.velocity).toBeCloseTo(3.89, 2);
  expect(proposal.velocity).toBeCloseTo(4.05, 2);
});
test("flat ducts run out of width, tall ones out of height", () => {
  const steps = (heightRange.max - heightRange.min) / heightRange.step + 1;
  const statuses = Array.from({ length: steps }, (_, i) => {
    const { height, status } = checkTrunk(heightRange.min + i * heightRange.step);
    return `${height} ${status}`;
  });
  expect(statuses.slice(0, 10)).toEqual([
    "120 wide",
    "130 wide",
    "140 wide",
    "150 ok",
    "160 ok",
    "170 ok",
    "180 ok",
    "190 tight",
    "200 tight",
    "210 clash",
  ]);
  expect(statuses.slice(10).every((status) => status.endsWith("clash"))).toBe(true);
  expect(checkTrunk(120).sideGap).toBe(-30);
});
test("between beams the limit is the crossing branch, not the beam", () => {
  expect(checkTrunk(160)).toMatchObject({ availableBetween: 370, spareBetween: 110 });
  expect(checkTrunk(250).spareBetween).toBe(20);
});
