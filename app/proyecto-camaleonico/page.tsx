import { ChameleonGallery } from "./gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Proyecto Camaleónico",
  description: "De la idea original a la máscara final: descubre las cuatro versiones del Proyecto Camaleónico en 3D.",
  path: "/proyecto-camaleonico",
  image: "/images/camaleon/v4.webp",
});

export default function Page() {
  return <ChameleonGallery />;
}
