"use client";

import { useEffect, useRef, useState } from "react";
import { MaskViewer } from "@/components/MaskViewer";
import styles from "./project.module.css";

type StageProps = {
  slug: string;
  name: string;
  angle: number;
  deferred?: boolean;
  focusOnLoad?: boolean;
};

export function ChameleonStage({ slug, name, angle, deferred, focusOnLoad }: StageProps) {
  const container = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(!deferred || !!focusOnLoad);
  const root = "/proyecto-camaleonico/";

  useEffect(() => {
    const stage = container.current;
    if (!stage) return;
    if (focusOnLoad && !location.hash) {
      stage.closest("section")?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    if (mounted) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setMounted(true);
    }, { rootMargin: "120px" });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [focusOnLoad, mounted]);

  return (
    <div className={styles.stage} role="group" aria-label={name} ref={container}>
      {mounted && (
        <MaskViewer collection="camaleon" slug={slug} angle={angle} name={name}
          sharePath={slug === "v1" ? root : root + slug + "/"} />
      )}
    </div>
  );
}
