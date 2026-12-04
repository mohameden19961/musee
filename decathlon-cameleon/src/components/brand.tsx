"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/** Logo : caméléon géométrique dont la queue s'enroule en « C ». */
export function Logo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M8 30c0-10 8-18 18-18 7 0 13 4 15 10l-6 2c-1-3-5-6-9-6-6 0-12 5-12 12 0 4 3 7 7 7 3 0 5-2 5-5 0-2-1-3-3-3" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="33" cy="18" r="3.2" fill="currentColor" />
      <path d="M41 22l5 1-4 3" fill="currentColor" />
    </svg>
  );
}

/**
 * Lien "caméléon" : la page se recouvre d'un disque à la couleur du produit cible,
 * qui s'étend depuis le point de clic, puis la nouvelle peau apparaît.
 */
export function MorphLink({ color, href, onClick, ...rest }: ComponentProps<typeof Link> & { color: string; href: string }) {
  const router = useRouter();

  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "reduce" ||
      document.documentElement.dataset.calm === "on";
    if (reduce) return;
    e.preventDefault();

    const x = e.clientX || window.innerWidth / 2;
    const y = e.clientY || window.innerHeight / 2;
    const veil = document.createElement("div");
    veil.setAttribute("aria-hidden", "true");
    Object.assign(veil.style, {
      position: "fixed",
      inset: "0",
      zIndex: "9999",
      background: color,
      clipPath: `circle(0px at ${x}px ${y}px)`,
      transition: "clip-path 520ms cubic-bezier(.7,0,.2,1), opacity 380ms ease",
      pointerEvents: "none",
    });
    document.body.appendChild(veil);
    requestAnimationFrame(() => {
      veil.style.clipPath = `circle(${Math.hypot(window.innerWidth, window.innerHeight)}px at ${x}px ${y}px)`;
    });
    router.prefetch(href);
    setTimeout(() => {
      router.push(href);
      window.scrollTo(0, 0);
      setTimeout(() => {
        veil.style.opacity = "0";
        setTimeout(() => veil.remove(), 400);
      }, 260);
    }, 520);
  };

  return <Link href={href} onClick={go} {...rest} />;
}
