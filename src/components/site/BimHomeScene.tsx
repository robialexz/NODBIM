import { useEffect, useRef } from "react";
import preview from "@/assets/nodbim-hvac-sample-preview.webp";
import english from "./BimHomeScene.en.html?raw";
import romanian from "./BimHomeScene.html?raw";
import "./BimHomeScene.css";

const scenes = {
  ro: { __html: romanian.replace("__BIM_SAMPLE__", preview) },
  en: { __html: english.replace("__BIM_SAMPLE__", preview) },
};

export function BimHomeScene({ locale = "ro" }: { locale?: keyof typeof scenes }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sceneRef.current;
    if (!root) return;

    let active = true;
    let dispose: (() => void) | undefined;
    import("./bim-home-viewer.mjs")
      .then(({ mountBimViewer }) => {
        if (active) dispose = mountBimViewer(root, locale);
      })
      .catch(() => {
        if (active) root.querySelector("#canvas-unavailable")?.removeAttribute("hidden");
      });

    return () => {
      active = false;
      dispose?.();
    };
  }, [locale]);

  return <div className="bim-home" ref={sceneRef} dangerouslySetInnerHTML={scenes[locale]} />;
}
