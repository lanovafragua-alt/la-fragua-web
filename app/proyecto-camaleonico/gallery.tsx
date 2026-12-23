import Image from "next/image";
import Link from "next/link";
import { MaskViewer } from "@/components/MaskViewer";

export const models = [
  { slug: "v1", name: "Camaleón 01", angle: 0 },
  { slug: "v2", name: "Camaleón 02", angle: 0 },
  { slug: "v3", name: "Camaleón 03", angle: 0 },
];

export function ChameleonGallery({ model = models[0] }) {
  return (
    <section className="bg-[#171a1a] py-6 text-bone">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h1 className="text-3xl font-semibold sm:text-4xl">Proyecto <span className="text-ember-300">Camaleónico</span></h1>
        <p className="mt-2 text-zinc-300">{model.name}</p>
      </div>
      <MaskViewer key={model.slug} collection="camaleon" {...model} />
      <nav aria-label="Modelos del proyecto" className="mx-auto grid max-w-lg grid-cols-3 gap-2 px-4">
        {models.map((item, index) => (
          <Link key={item.slug} href={index ? `/proyecto-camaleonico/${item.slug}/` : "/proyecto-camaleonico/"}
            scroll={false} aria-current={model.slug === item.slug ? "page" : undefined}
            className="rounded-lg border border-white/20 pb-2 text-center text-xs hover:border-ember-200 aria-[current=page]:border-ember-300 aria-[current=page]:text-ember-300 sm:text-sm">
            <Image src={`/images/camaleon/${item.slug}.webp`} alt="" width={100} height={100} className="mx-auto w-20 rounded-lg" />
            {item.name}
          </Link>
        ))}
      </nav>
    </section>
  );
}
