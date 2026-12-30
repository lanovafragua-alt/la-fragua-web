"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HeaderMenus } from "@/components/HeaderMenus";

export function Header() {
  const pathname = usePathname();

  if (pathname === "/experimento-ascuas" || pathname === "/experimento-ascuas/") {
    return null;
  }

  const normalizedPathname =
    pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (normalizedPathname === "/curso") {
    return (
      <header className="course-header">
        <div>
          <Link href="/" className="course-header-brand" aria-label="La Fragua, inicio">
            <Image src="/brand/la-fragua-logo-red.png" alt="" width={42} height={42} priority />
            <span><strong>LA FRAGUA</strong><small>Diseño · creación · formación</small></span>
          </Link>
          <nav aria-label="Principal del curso">
            <a href="#recorrido">El recorrido</a>
            <a href="#ayuntamientos">Para ayuntamientos</a>
          </nav>
          <a href="#informacion" className="course-header-contact">Hablamos <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </header>
    );
  }
  const isStorefront = ["/", "/tienda", "/productos"].includes(normalizedPathname);
  const isLightPage =
    isStorefront ||
    normalizedPathname === "/ascuas" ||
    normalizedPathname.startsWith("/productos/");
  const buyHref = normalizedPathname === "/ascuas" ? "#pedido" : "/tienda";
  const buyLabel = normalizedPathname === "/ascuas" ? "Comprar" : "Tienda";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        isStorefront
          ? "border-zinc-200 bg-white/95 text-zinc-950"
          : isLightPage
          ? "border-zinc-950/10 bg-[#fffaf1]/88 text-zinc-950"
          : "border-white/10 bg-forge-950/86 text-bone"
      }`}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-1 px-2 py-2 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-1.5 transition sm:gap-3"
          aria-label="La Fragua, inicio"
        >
          <span className="grid size-9 shrink-0 place-items-center sm:size-11">
            <Image
              src={
                isLightPage
                  ? "/brand/la-fragua-logo-black.png"
                  : "/brand/la-fragua-logo-orange.png"
              }
              alt=""
              width={88}
              height={88}
              priority
              className="size-full object-contain"
            />
          </span>
          <span className="hidden min-w-0 leading-none min-[420px]:block">
            <span className="block truncate text-xs font-semibold uppercase sm:text-sm sm:tracking-[0.24em]">
              La Fragua
            </span>
            <span
              className={`mt-1 hidden text-xs sm:block ${
                isLightPage ? "text-zinc-600" : "text-bone/56"
              }`}
            >
              diseño · fabricación · tienda
            </span>
          </span>
        </Link>

        <HeaderMenus key={normalizedPathname} pathname={normalizedPathname} />
        <Link
          href={buyHref}
          className={`hidden shrink-0 rounded-full px-3 py-2 text-sm font-semibold transition sm:block sm:px-4 ${
            isLightPage
              ? "bg-zinc-950 text-white hover:bg-ember-500"
              : "bg-ember-500 text-white hover:bg-ember-300"
          }`}
        >
          {buyLabel}
        </Link>
      </div>
    </header>
  );
}
