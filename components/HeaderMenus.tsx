"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { maskHref, maskPoster, masks, masksPath } from "@/lib/masks";
import { routes } from "@/lib/site";

const orders = { href: `${masksPath}#encargos`, label: "Encargos a medida" };
type Menu = {
  id: string;
  title: string;
  links: { href: string; label: string; image?: string }[];
};

const menus: Menu[] = [
  {
    id: "sections", title: "Secciones",
    links: [
      ...routes,
      { href: masksPath, label: "Todas las máscaras" },
      orders,
      { href: "/#configurador", label: "O’Clock Airsoft" },
      { href: "/#contacto", label: "Contacto" },
    ],
  },
  {
    id: "mask", title: "Máscaras",
    links: [
      { href: masksPath, label: "Ver todas las máscaras" },
      orders,
      { href: "/proyecto-camaleonico/", label: "Camaleón", image: "/images/camaleon/v4.webp" },
      { href: maskHref("juggernaut"), label: "Juggernaut", image: "/images/mascaras/juggernaut/concepto.webp" },
      ...masks.map(({ slug, name }) => ({ href: maskHref(slug), label: name, image: maskPoster(slug) })),
    ],
  },
  {
    id: "orders", title: "Encargos a medida",
    links: [
      { href: orders.href, label: "Diseñar mi máscara" },
      { href: "/#personalizado", label: "Pedir otra pieza en 3D" },
    ],
  },
];

export function HeaderMenus({ pathname }: { pathname: string }) {
  return (
    <nav className="ml-auto flex items-center gap-0.5 sm:gap-2" aria-label="Principal">
      {menus.map((item) => <Dropdown key={item.id} {...item} pathname={pathname} />)}
    </nav>
  );
}

function Dropdown({ pathname, id, title, links }: Menu & { pathname: string }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  return (
    <div
      ref={menu}
      className="shrink-0 sm:relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={id + "-nav"}
        aria-label={title}
        onClick={() => setOpen(!open)}
        className={`flex min-h-11 cursor-pointer items-center gap-0.5 rounded-md px-1 text-[13px] font-semibold transition max-[360px]:text-xs sm:gap-1 sm:px-3 sm:text-sm ${
          id === "orders" ? "bg-[#ff701e] text-zinc-950 hover:bg-[#ff8c43]" :
          open ? "bg-zinc-500/15" : "hover:bg-zinc-500/10"
        }`}
      >
        {id === "orders" ? <span>Encargos<span className="hidden md:inline"> a medida</span></span> : title}
        <ChevronDown size={14} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      <div
        id={id + "-nav"}
        hidden={!open}
        className={`absolute inset-x-3 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-lg border border-zinc-200 bg-white p-1 text-zinc-950 shadow-lg sm:inset-x-auto sm:mt-2 ${id === "mask" ? "sm:w-96" : "sm:w-72"} ${id === "sections" ? "sm:left-0" : "sm:right-0"}`}
      >
        {links.map(({ href, label, image }) => {
          const active = pathname === (href.replace(/\/$/, "") || "/");
          return (
            <Link
              key={href}
              href={href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                setOpen(false);
                trigger.current?.focus({ preventScroll: true });
              }}
              className={`flex min-h-11 items-center justify-between gap-2 rounded px-3 py-2 text-sm ${
                href === orders.href ? "bg-[#ff701e] font-semibold hover:bg-[#ff8c43]" :
                active ? "bg-zinc-100 font-semibold" : "hover:bg-zinc-100"
              }`}
            >
              {image && (
                <Image src={image} alt="" width={52} height={52} loading="lazy"
                  className={`mr-1 size-[52px] shrink-0 rounded-md bg-[#171a1a] object-contain ${href === maskHref("juggernaut") ? "p-1" : ""}`} />
              )}
              <span className="flex-1">{label}</span>
              <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
