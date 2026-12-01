export type ProjectBriefLanguage = "ro" | "en";

export interface ProjectBriefInput {
  projectArea: string;
  designReference: string;
  sourceFiles: readonly string[];
  disciplines: readonly string[];
  equipment: string;
  deliverables: readonly string[];
  modelSetup: string;
  targetDate: string;
  openQuestions: string;
}

const labels = {
  ro: {
    title: "Brief inițial pentru estimarea Revit MEP",
    projectArea: "Clădire / zonă / niveluri",
    designReference: "Referință aprobată / revizie / dată",
    sourceFiles: "Fișiere disponibile",
    disciplines: "Discipline și zone incluse",
    equipment: "Echipamente / racorduri / cote de montaj",
    deliverables: "Livrabile și formate cerute",
    modelSetup: "Versiune Revit / șablon / coordonate / modele legate",
    targetDate: "Termen dorit",
    openQuestions: "Constrângeri / întrebări deschise",
    missing: "De clarificat",
  },
  en: {
    title: "Initial brief for a Revit MEP estimate",
    projectArea: "Building / area / levels",
    designReference: "Approved reference / revision / date",
    sourceFiles: "Available reference files",
    disciplines: "Disciplines and included areas",
    equipment: "Equipment / connections / installation heights",
    deliverables: "Required deliverables and formats",
    modelSetup: "Revit version / template / coordinates / linked models",
    targetDate: "Target date",
    openQuestions: "Constraints / open questions",
    missing: "To be confirmed",
  },
} satisfies Record<ProjectBriefLanguage, Record<string, string>>;

function valueOrMissing(value: string, missing: string): string {
  const cleaned = value.trim().replace(/\s+/g, " ");
  return cleaned || missing;
}

function selectionOrMissing(values: readonly string[], missing: string): string {
  const cleaned = values.map((value) => value.trim()).filter(Boolean);
  return cleaned.length > 0 ? cleaned.join(", ") : missing;
}

export function buildProjectBrief(
  input: ProjectBriefInput,
  language: ProjectBriefLanguage,
): string {
  const copy = labels[language];
  return [
    copy.title,
    `${copy.projectArea}: ${valueOrMissing(input.projectArea, copy.missing)}`,
    `${copy.designReference}: ${valueOrMissing(input.designReference, copy.missing)}`,
    `${copy.sourceFiles}: ${selectionOrMissing(input.sourceFiles, copy.missing)}`,
    `${copy.disciplines}: ${selectionOrMissing(input.disciplines, copy.missing)}`,
    `${copy.equipment}: ${valueOrMissing(input.equipment, copy.missing)}`,
    `${copy.deliverables}: ${selectionOrMissing(input.deliverables, copy.missing)}`,
    `${copy.modelSetup}: ${valueOrMissing(input.modelSetup, copy.missing)}`,
    `${copy.targetDate}: ${valueOrMissing(input.targetDate, copy.missing)}`,
    `${copy.openQuestions}: ${valueOrMissing(input.openQuestions, copy.missing)}`,
  ].join("\n");
}
