import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { ChameleonGallery, models } from "../gallery";

type Props = { params: Promise<{ version: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => models.slice(1).map(({ slug }) => ({ version: slug }));

async function getModel({ params }: Props) {
  const { version } = await params;
  return models.find(({ slug }) => slug === version) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const model = await getModel(props);
  return pageMetadata({
    title: `${model.name} · Proyecto Camaleónico`,
    description: `Explora ${model.name} en 3D en La Fragua.`,
    path: `/proyecto-camaleonico/${model.slug}`,
    image: `/images/camaleon/${model.slug}.webp`,
  });
}

export default async function Page(props: Props) {
  return <ChameleonGallery model={await getModel(props)} />;
}
