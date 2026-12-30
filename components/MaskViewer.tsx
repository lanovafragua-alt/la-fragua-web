"use client";

import Image from "next/image";
import { Link2, Minus, Plus, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { maskPoster } from "@/lib/masks";
import { siteUrl } from "@/lib/site";

type ViewerAction = "in" | "out" | "reset" | "left" | "right" | "up" | "down";
type ViewerProps = { name: string; slug: string; angle: number; collection?: "mascaras" | "camaleon"; sharePath?: string; embedded?: boolean };

const buttons = [
  { action: "in", label: "Acercar", Icon: Plus },
  { action: "out", label: "Alejar", Icon: Minus },
  { action: "reset", label: "Restablecer vista", Icon: RotateCcw },
] as const;

const keyActions: Record<string, ViewerAction> = {
  "+": "in", "=": "in", "-": "out", "0": "reset",
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
};

function disposeModel(object: THREE.Object3D) {
  const textures = new Set<THREE.Texture>();
  object.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) textures.add(value);
      }
      material.dispose();
    }
  });
  for (const texture of textures) {
    const bitmap: unknown = texture.image;
    if (typeof ImageBitmap !== "undefined" && bitmap instanceof ImageBitmap) bitmap.close();
    texture.dispose();
  }
}

export function MaskViewer({ name, slug, angle, collection = "mascaras", sharePath, embedded = collection === "camaleon" }: ViewerProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const act = useRef<(action: ViewerAction) => void>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [share, setShare] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const element = canvas.current;
    const container = viewport.current;
    if (!element || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: element, alpha: embedded, antialias: true, powerPreference: "low-power" });
    } catch {
      const frame = requestAnimationFrame(() => setState("error"));
      return () => cancelAnimationFrame(frame);
    }

    const request = new AbortController();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
    const controls = new OrbitControls(camera, element);
    const draco = new DRACOLoader().setDecoderPath("/draco/").setWorkerLimit(1);
    const loader = new GLTFLoader().setDRACOLoader(draco);
    const direction = new THREE.Vector3(Math.sin(angle), 0.085, Math.cos(angle)).normalize();
    let model: THREE.Object3D | undefined;
    let radius = 0;
    let fitDistance = 0;
    let frame = 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    if (!embedded) scene.background = new THREE.Color("#171a1a");
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.9;
    room.dispose();
    pmrem.dispose();

    scene.add(new THREE.HemisphereLight("#eef5ff", "#7c6860", 1.2));
    const key = new THREE.DirectionalLight("#fff1e5", 2.5);
    key.position.set(-3, 4, 6);
    const fill = new THREE.DirectionalLight("#e6f1ff", 1.1);
    fill.position.set(4, 2, -5);
    scene.add(key, fill);

    controls.enablePan = false;
    if (embedded) {
      // Keep wheel and vertical swipes available for the long project page.
      element.style.touchAction = "pan-y pinch-zoom";
      controls.enableZoom = false;
    }
    controls.minPolarAngle = 0.12;
    controls.maxPolarAngle = Math.PI - 0.12;
    controls.enabled = false;

    const render = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        renderer.render(scene, camera);
      });
    };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (width < 1 || height < 1) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      if (radius > 0) {
        // Fit in the narrower axis so a full orbit stays in frame on mobile.
        const vertical = THREE.MathUtils.degToRad(camera.fov / 2);
        const horizontal = Math.atan(Math.tan(vertical) * camera.aspect);
        const distance = camera.position.length();
        const zoom = fitDistance ? distance / fitDistance : 1;
        fitDistance = radius / Math.sin(Math.min(vertical, horizontal)) * (embedded ? 1.02 : 1.06);
        controls.minDistance = radius * 1.25;
        controls.maxDistance = fitDistance * 1.8;
        camera.near = radius * 0.01;
        camera.far = controls.maxDistance + radius * 2;
        camera.position.copy(distance > 0 ? camera.position.normalize() : direction).multiplyScalar(fitDistance * zoom);
        controls.update();
      }
      camera.updateProjectionMatrix();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    controls.addEventListener("change", render);
    resize();

    act.current = (action) => {
      if (!model) return;
      if (action === "reset") camera.position.copy(direction).multiplyScalar(fitDistance);
      if (action === "left" || action === "right") controls.rotateLeft(action === "left" ? 0.2 : -0.2);
      if (action === "up" || action === "down") controls.rotateUp(action === "up" ? 0.2 : -0.2);
      if (action === "in" || action === "out") {
        camera.position.setLength(THREE.MathUtils.clamp(
          camera.position.length() * (action === "in" ? 0.82 : 1.22),
          controls.minDistance,
          controls.maxDistance,
        ));
      }
      controls.update();
      render();
    };

    const onContextLost = () => setState("error");
    element.addEventListener("webglcontextlost", onContextLost);

    const directory = `/models/${collection}/`;
    void fetch(`${directory}${slug}.glb`, { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Model download failed");
        return response.arrayBuffer();
      })
      .then(async (buffer) => {
        const { scene: imported } = await loader.parseAsync(buffer, directory);
        if (request.signal.aborted) {
          disposeModel(imported);
          return;
        }
        model = imported;
        const bounds = new THREE.Box3().setFromObject(model);
        radius = bounds.getBoundingSphere(new THREE.Sphere()).radius;
        if (embedded) {
          // Use the actual silhouette rather than the empty corners of the box.
          const center = bounds.getCenter(new THREE.Vector3());
          const point = new THREE.Vector3();
          let maxSquared = 0;
          model.traverse((part) => {
            if (!(part instanceof THREE.Mesh)) return;
            const vertices = part.geometry.getAttribute("position");
            for (let i = 0; i < vertices.count; i++) {
              point.fromBufferAttribute(vertices, i).applyMatrix4(part.matrixWorld);
              maxSquared = Math.max(maxSquared, point.distanceToSquared(center));
            }
          });
          radius = Math.sqrt(maxSquared);
        }
        if (!Number.isFinite(radius) || radius <= 0) throw new Error("Invalid model bounds");
        model.position.sub(bounds.getCenter(new THREE.Vector3()));
        scene.add(model);
        controls.enabled = true;
        resize();
        setState("ready");
      })
      .catch(() => {
        if (!request.signal.aborted) setState("error");
      })
      .finally(() => draco.dispose());

    return () => {
      request.abort();
      act.current = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("webglcontextlost", onContextLost);
      controls.dispose();
      if (model) disposeModel(model);
      environment.dispose();
      renderer.dispose();
    };
  }, [angle, attempt, slug, collection, embedded]);

  return (
    <div className="relative">
      <div ref={viewport} className={embedded ? "relative mx-auto size-[var(--stage)]" : "relative mx-auto h-[clamp(290px,53svh,660px)] max-w-7xl"} data-model-state={state}>
        <canvas
          key={attempt}
          ref={canvas}
          aria-label={`Modelo 3D de ${name}`}
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0"
          tabIndex={state === "ready" ? 0 : -1}
          onKeyDown={(event) => {
            const action = keyActions[event.key];
            if (!action) return;
            event.preventDefault();
            act.current?.(action);
          }}
          className={`block h-full w-full cursor-grab touch-none active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#ffac7c] ${state === "ready" ? "visible" : "invisible"}`}
        />
        {state !== "ready" && (
          <Image
            src={collection === "mascaras" ? maskPoster(slug) : `/images/${collection}/${slug}.webp`}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, 650px"
            className="object-contain"
          />
        )}
        {state === "loading" && (
          <span role="status" className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#171a1a] px-3 py-1 text-sm text-zinc-200">Cargando modelo 3D…</span>
        )}
      </div>
      <div className={embedded ? "mx-auto flex flex-wrap items-center justify-center gap-2 pt-3" : "mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-2 px-5 pb-4 sm:px-8"}>
        {state === "error" && (
          <div role="status" className="mr-auto flex flex-wrap items-center gap-2 text-sm text-zinc-200">
            No se pudo abrir el modelo 3D.
            <button type="button" onClick={() => { setState("loading"); setAttempt(attempt + 1); }} className="min-h-11 cursor-pointer underline underline-offset-2">Reintentar</button>
          </div>
        )}
        {buttons.map(({ action, label, Icon }) => (
          <button key={action} type="button" disabled={state !== "ready"} aria-label={label} title={label} onClick={() => act.current?.(action)} className="grid size-11 place-items-center rounded-md border border-white/20 text-bone enabled:cursor-pointer enabled:hover:bg-white/10 disabled:opacity-35">
            <Icon size={18} aria-hidden="true" />
          </button>
        ))}
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(new URL(sharePath ?? window.location.pathname, siteUrl).href);
              setShare("copied");
            } catch {
              setShare("error");
            }
          }}
          className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-white/20 px-3 text-sm font-medium hover:bg-white/10"
        >
          <Link2 size={17} aria-hidden="true" />
          Copiar enlace
        </button>
        <span role="status" className={embedded ? "absolute top-full mt-1 text-xs empty:hidden" : "w-full text-right text-xs text-zinc-300 empty:hidden"}>
          {share === "copied" ? "Enlace copiado" : share === "error" && sharePath
            ? <a href={sharePath} className="underline">Abrir enlace del modelo</a>
            : share === "error" ? "No se pudo copiar. Usa la dirección de la página." : ""}
        </span>
      </div>
    </div>
  );
}
