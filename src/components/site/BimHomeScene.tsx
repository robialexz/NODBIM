import { useEffect, useRef } from "react";
import preview from "@/assets/nodbim-hvac-sample-preview.webp";
import markup from "./BimHomeScene.html?raw";
import "./BimHomeScene.css";

const scene = { __html: markup.replace("__BIM_SAMPLE__", preview) };

export function BimHomeScene() {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sceneRef.current;
    if (!root) return;

    let active = true;
    let dispose: (() => void) | undefined;
    import("./bim-home-viewer.mjs")
      .then(({ mountBimViewer }) => {
        if (active) dispose = mountBimViewer(root);
      })
      .catch(() => {
        if (active) root.querySelector("#canvas-unavailable")?.removeAttribute("hidden");
      });

    return () => {
      active = false;
      dispose?.();
    };
  }, []);

  return <div className="bim-home" ref={sceneRef} dangerouslySetInnerHTML={scene} />;
}
