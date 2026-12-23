import { ArrowDown, ArrowUp, Leaf } from "lucide-react";
import { ChameleonStage } from "./stage";
import styles from "./project.module.css";

export const models = [
  { slug: "v1", name: "Camaleón 01", angle: -0.32 },
  { slug: "v2", name: "Camaleón 02", angle: 0.28 },
  { slug: "v3", name: "Camaleón 03", angle: -0.72 },
  { slug: "v4", name: "Camaleón 04 · Final", angle: 0 },
];

export function ChameleonGallery({ model = models[0] }) {
  const [original, second, third, final] = models;
  return (
    <article id="inicio" className={styles.project}>
      <div className={styles.jungle} aria-hidden="true" />
      <section className={styles.chapter}>
        <h1 className={styles.title}>
          <span><Leaf size={18} aria-hidden="true" /> Proyecto</span>{" "}
          <em>Camaleónico</em>
        </h1>
        <h2 className={styles.caption}><span>01</span> La idea original</h2>
        <ChameleonStage {...original} deferred={model !== original} />
        <nav className={styles.links} aria-label="Etapas del proyecto">
          <a href="#versiones">Primeras versiones <ArrowDown size={16} /></a>
          <a href="#final">Ir al final <ArrowDown size={16} /></a>
        </nav>
      </section>

      <section id="versiones" className={styles.versions}>
        <h2>Las primeras <em>versiones</em></h2>
        <div className={styles.pair}>
          {[second, third].map((item) => (
            <div key={item.slug}>
              <h3 className={styles.caption} aria-current={model === item ? "true" : undefined}>{item.name}</h3>
              <ChameleonStage {...item} deferred focusOnLoad={model === item} />
            </div>
          ))}
        </div>
        <a className={styles.jump} href="#final">La propuesta final <ArrowDown size={16} /></a>
      </section>

      <section id="final" className={styles.chapter}>
        <p className={styles.caption}>Camaleón 04</p>
        <h2>La propuesta <em>final</em></h2>
        <ChameleonStage {...final} focusOnLoad={model === final} />
        <a className={styles.jump} href="#inicio">Volver al inicio <ArrowUp size={16} /></a>
      </section>
    </article>
  );
}
