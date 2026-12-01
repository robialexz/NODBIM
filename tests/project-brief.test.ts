import { describe, expect, test } from "bun:test";

import { buildProjectBrief, type ProjectBriefInput } from "../src/lib/project-brief";

const emptyBrief: ProjectBriefInput = {
  projectArea: "",
  designReference: "",
  sourceFiles: [],
  disciplines: [],
  equipment: "",
  deliverables: [],
  modelSetup: "",
  targetDate: "",
  openQuestions: "",
};

describe("buildProjectBrief", () => {
  test("creates an English estimate brief from the selected project inputs", () => {
    const brief = buildProjectBrief(
      {
        ...emptyBrief,
        projectArea: "Plant room, basement",
        designReference: "Approved layout, rev 03, 2026-11-29",
        sourceFiles: ["RVT", "DWG"],
        disciplines: ["HVAC", "Heating"],
        equipment: "Boiler, pumps, connection sizes to be confirmed",
        deliverables: ["RVT model", "PDF sheets"],
        modelSetup: "Revit 2025, client template",
        targetDate: "2027-01-15",
        openQuestions: "Confirm the equipment access clearance source.",
      },
      "en",
    );

    expect(brief).toContain("Initial brief for a Revit MEP estimate");
    expect(brief).toContain("Building / area / levels: Plant room, basement");
    expect(brief).toContain("Available reference files: RVT, DWG");
    expect(brief).toContain("Disciplines and included areas: HVAC, Heating");
    expect(brief).toContain("Required deliverables and formats: RVT model, PDF sheets");
    expect(brief).toContain("Target date: 2027-01-15");
  });

  test("labels missing Romanian inputs for clarification", () => {
    const brief = buildProjectBrief(emptyBrief, "ro");

    expect(brief).toContain("Brief inițial pentru estimarea Revit MEP");
    expect(brief).toContain("Clădire / zonă / niveluri: De clarificat");
    expect(brief).toContain("Fișiere disponibile: De clarificat");
    expect(brief).toContain("Termen dorit: De clarificat");
  });

  test("trims input and collapses whitespace in text fields", () => {
    const brief = buildProjectBrief(
      { ...emptyBrief, projectArea: "  Plant room\n  level -1  " },
      "en",
    );

    expect(brief).toContain("Building / area / levels: Plant room level -1");
  });
});
