import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Box, Play } from "lucide-react";
import { MaskViewer } from "@/components/MaskViewer";
import { pageMetadata } from "@/lib/seo";
import { contact } from "@/lib/site";
import styles from "./story.module.css";

const media = "/images/mascaras/juggernaut";

export const metadata = pageMetadata({
  title: "Juggernaut · Monger Squad",
  description: "La historia de tu máscara Juggernaut, desde el ajuste en 3D hasta la entrega a Monger Squad.",
  path: "/mascaras/juggernaut/",
  image: media + "/taller.webp",
  noIndex: true,
});

const extras = [
  ["caja", "La caja", "El emblema de Monger Squad en la tapa y tu máscara en el frontal."],
  ["tarjeta", "Tu tarjeta NFC", "La tarjeta personalizada que te ha traído hasta aquí guarda el enlace a esta historia."],
  ["llavero", "Juggernaut en miniatura", "Un llavero con la forma y los colores de tu máscara para colgarlo de tu réplica."],
];

export default function JuggernautPage() {
  return (
    <article className={styles.story}>
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.team}>
            <Image src={media + "/equipo.webp"} alt="" width={38} height={38} priority />
            Monger Squad <span>/</span> Airsoft Team
          </div>
          <h1>Juggernaut</h1>
          <Image className={styles.mask} src={media + "/concepto.webp"} priority width={606} height={710}
            alt="Diseño de Juggernaut en tres cuartos, con marcas rojas y paneles negros" />
          <p>Esta es la historia de tu máscara. Desde el primer modelo en 3D hasta el último retoque en el taller de La Fragua.</p>
          <div className={styles.actions}>
            <a href="#video"><Play size={16} fill="currentColor" /> Ver el vídeo</a>
            <a href="#modelo"><Box size={19} /> Modelo 3D</a>
          </div>
        </div>
      </header>

      <section id="proceso" className={styles.paper}>
        <div className={styles.wrap + " " + styles.process}>
          <div>
            <span className={styles.label}>Diario de taller</span>
            <h2>Así nació Juggernaut</h2>
            <ol>
              <li><h3>La idea</h3>
                <p>Partimos de la silueta de una máscara de hockey. Conservamos las tres marcas rojas y le dimos un perfil mecánico con paneles negros en la frente, los laterales y la barbilla.</p>
              </li>
              <li><h3>El ajuste a tu cara</h3>
                <p>Sobre el modelo 3D de tu rostro ajustamos el contorno de la máscara y reservamos espacio para tus gafas.</p>
              </li>
              <li><h3>La impresión</h3>
                <p>La pieza creció desde la barbilla. Al salir de la impresora ya se distinguían las marcas rojas sobre el blanco y los soportes que sostenían los laterales.</p>
              </li>
              <li><h3>Las huellas de uso</h3>
                <p>En el taller oscurecimos los bordes y marcamos los roces sobre el blanco. Así conseguimos que tu máscara pareciera venir de muchas partidas antes de estrenar la primera.</p>
              </li>
            </ol>
          </div>
          <video id="video" controls playsInline preload="none" poster={media + "/taller.webp"}
            width={720} height={1080} aria-label="Proceso sin audio: ajuste digital, impresión y acabado de Juggernaut">
            <source src={media + "/proceso.mp4"} type="video/mp4" />
          </video>
        </div>
      </section>

      <section id="modelo" className={styles.model}>
        <span className={styles.label}>Diseño original</span>
        <h2>Juggernaut en 3D</h2>
        <MaskViewer name="Juggernaut" slug="juggernaut" angle={0} embedded />
      </section>

      <section className={styles.wrap + " " + styles.details}>
        <div>
          <span className={styles.label}>Montaje final</span>
          <h2>Por dentro</h2>
          <p>En la boca montamos <strong>rejillas metálicas</strong>. Las rejillas de los laterales son de plástico.</p>
          <p>Añadimos acolchado en los puntos de apoyo y adaptamos los enganches a las referencias de tu equipo que nos enviaste.</p>
        </div>
        <Image src={media + "/impresion.webp"} width={900} height={1124} alt="Frontal de la máscara en la impresora 3D" />
        <Image src={media + "/interior.webp"} width={900} height={1124} alt="Acolchado negro y rejillas de la boca vistas desde dentro" />
      </section>

      <section className={styles.paper}>
        <div className={styles.wrap}>
          <span className={styles.label}>La entrega</span>
          <h2>El equipo completo</h2>
          <div className={styles.extras}>
            {extras.map(([image, title, caption]) => (
              <figure key={image}>
                <Image src={media + "/" + image + ".webp"} alt={title} width={900} height={900} />
                <figcaption><h3>{title}</h3><p>{caption}</p></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.wrap + " " + styles.social}>
        <div>
          <span className={styles.label}>Juggernaut en Instagram</span>
          <h2>Tu máscara triunfó</h2>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">{contact.instagramLabel} <ArrowUpRight size={18} /></a>
        </div>
        <dl>
          <div><dt>Visitas y sumando</dt><dd>42.500</dd></div>
          <div><dt>Me gusta</dt><dd>1.272</dd></div>
        </dl>
      </section>
      <Link href="/mascaras/" className={styles.end}>Ver otras máscaras de La Fragua <ArrowUpRight size={18} /></Link>
    </article>
  );
}
