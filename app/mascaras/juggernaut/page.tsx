import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Juggernaut · Mongress Squad",
  description: "Máscara Juggernaut de Mongress Squad, creada por La Fragua.",
  path: "/mascaras/juggernaut/",
  image: "/brand/la-fragua-logo-orange.png",
  noIndex: true,
});

export default function JuggernautPage() {
  return (
    <section className="flex min-h-[65svh] flex-col items-center justify-center bg-graphite-950 px-4 py-16 text-center text-bone">
      <p className="font-semibold text-ember-300">Mongress Squad</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-6xl">Juggernaut</h1>
      <p className="mt-5 text-zinc-300">Próximamente podrás ver aquí tu máscara en 3D.</p>
      <Link href="/mascaras/" className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm hover:text-ember-300">
        <ArrowLeft size={16} aria-hidden="true" /> Ver otras máscaras
      </Link>
    </section>
  );
}
