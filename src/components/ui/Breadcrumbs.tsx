import React from "react";
import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  tone = "dark",
}: {
  items: BreadcrumbItem[];
  tone?: "dark" | "light";
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={tone === "dark" ? "text-[#8791A0]" : "text-[#44505F]"}
                >
                  /
                </span>
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={
                    tone === "dark"
                      ? "text-[#DDE3EA] hover:text-[#D9B66F] transition-colors"
                      : "text-[#44505F] hover:text-[#101827] transition-colors"
                  }
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    tone === "dark"
                      ? "font-medium text-white"
                      : "font-medium text-[#101827]"
                  }
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
