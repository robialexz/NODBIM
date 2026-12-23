import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type Props = {
  heading: string;
  intro: string;
  roles: [string, string[]][];
  sheetsHeading?: string;
  sheetTypes: string[];
  sheetsNote?: ReactNode;
  inputs: string[];
  /** Link to the MEP files guide under the input list. */
  filesGuide?: boolean;
};

const linkClass = "underline underline-offset-4 hover:text-primary";

/** "Who does what" + sheet list + input list, shared by the service pages. */
export function ProjectScope({
  heading,
  intro,
  roles,
  sheetsHeading = "Ce planșe intră de obicei",
  sheetTypes,
  sheetsNote,
  inputs,
  filesGuide = true,
}: Props) {
  return (
    <div className="grid gap-12">
      <div>
        <h2 className="text-3xl md:text-4xl">{heading}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/80 md:text-base">
          {intro}
        </p>
        <div className="mt-8 grid gap-px bg-border-strong md:grid-cols-2">
          {roles.map(([who, tasks]) => (
            <div key={who} className="bg-background p-6">
              <h3 className="tech-label text-muted-foreground">{who}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/80">
                {tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-2xl md:text-3xl">{sheetsHeading}</h2>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/80">
            {sheetTypes.map((t) => (
              <li key={t} className="border-b border-border pb-2">
                {t}
              </li>
            ))}
          </ul>
          {sheetsNote && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{sheetsNote}</p>
          )}
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl">Ce îmi trimiți</h2>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/80">
            {inputs.map((t) => (
              <li key={t} className="border-b border-border pb-2">
                {t}
              </li>
            ))}
          </ul>
          {filesGuide && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Lista completă de fișiere este în{" "}
              <Link
                to="/blog/$slug"
                params={{ slug: "ce-fisiere-trimiti-pentru-modelare-mep" }}
                className={linkClass}
              >
                ghidul despre ce trimiți pentru modelare MEP
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Note under the sheet list pointing to the DTAC/PT phase article. */
export const phaseNote = (
  <>
    Conținutul exact pe fiecare fază îl stabilește proiectantul. Diferențele dintre faze sunt
    explicate în{" "}
    <Link
      to="/blog/$slug"
      params={{ slug: "documentatie-instalatii-dtac-pt" }}
      className={linkClass}
    >
      articolul despre documentația de instalații pentru DTAC și PT
    </Link>
    .
  </>
);
