"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { maskHref, masks, masksPath } from "@/lib/masks";

export function MaskMenu({ pathname }: { pathname: string }) {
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

  const links = [
    { href: masksPath, label: "Ver todas" },
    { href: `${masksPath}#encargos`, label: "Encargos a medida" },
    ...masks.map(({ slug, name }) => ({ href: maskHref(slug), label: name })),
  ];

  return (
    <div
      ref={menu}
      className="relative shrink-0"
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
        aria-controls="mask-nav"
        onClick={() => setOpen(!open)}
        className={`flex min-h-11 cursor-pointer items-center gap-1 rounded-md px-2 text-sm font-medium transition hover:bg-zinc-500/10 lg:px-3 ${
          pathname.startsWith("/mascaras") ? "bg-zinc-500/15" : ""
        }`}
      >
        Máscaras <ChevronDown size={14} aria-hidden="true" className={open ? "rotate-180" : ""} />
      </button>
      <nav
        id="mask-nav"
        hidden={!open}
        aria-label="Máscaras"
        className="absolute right-0 top-full mt-2 max-h-[calc(100dvh-5rem)] w-[min(15rem,calc(100vw-7rem))] overflow-y-auto rounded-lg border border-zinc-200 bg-white p-1 text-zinc-950 shadow-lg"
      >
        {links.map(({ href, label }) => {
          const active = pathname === href.replace(/\/$/, "");
          return (
            <Link
              key={href}
              href={href}
              prefetch={false}
              aria-current={active ? "page" : undefined}
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
              className={`flex min-h-11 items-center justify-between gap-2 rounded px-3 py-2 text-sm hover:bg-zinc-100 ${active ? "bg-zinc-100 font-semibold" : ""}`}
            >
              {label}<ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
