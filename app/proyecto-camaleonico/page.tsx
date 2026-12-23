import { ChameleonGallery } from "./gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Proyecto Camaleónico",
  description: "Explora en 3D las versiones del Proyecto Camaleónico de La Fragua.",
  path: "/proyecto-camaleonico",
  image: "/images/camaleon/v1.webp",
});

export default function Page() {
  return <ChameleonGallery />;
}
