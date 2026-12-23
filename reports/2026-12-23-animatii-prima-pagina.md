# Homepage animations — 23 December 2026

The owner asked for a much more complex main animation with zoom and close-up views, plus more animations across the homepage.

**3D model (RO and EN homepages, EN outsourcing page).** The canvas model now builds itself on first view and still follows the scroll chapters. New: zoom to a point (buttons, double-click, pinch, Ctrl/⌘ + wheel), tilt and pan, seven close-up views, a movable section plane that opens the air handling unit, animated air/water/power flow with an off switch, full screen, and element names on hover. The model gained a sprinkler network and electrical services, with a matching fifth chapter. An edge-intersection check found no clashes between the new and existing systems, apart from the intended cable connection to the AHU. The model remains labelled as illustrative.

**Smaller animations (RO homepage).** Discipline tiles, guided tour of the HVAC sample sheet, one-time before/after sweep, digitalisation flow, process line. The Revit workflow model (RO and EN) plays its stages once. Repeating animations can be paused, stop off-screen, and stay static with reduced motion. Text remains server-rendered.

**Checks.** Typecheck, lint, Knip, 173 Bun tests and the production build passed. The production build was exercised in headless Chromium on desktop and phone-sized viewports: zoom, drag, keyboard, pinch, full screen, chapters, reduced motion and horizontal overflow. Not tested: Safari, Firefox and physical phones.
