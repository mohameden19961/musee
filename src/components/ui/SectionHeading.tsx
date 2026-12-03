import React from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "dark" | "ivory";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "dark",
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "text-center mx-auto max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-3 text-[12px] font-bold uppercase tracking-[0.2em]",
            tone === "dark" ? "text-[#D9B66F]" : "text-[#7A5C17]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-[32px] font-semibold leading-[1.12] tracking-[-0.02em] md:text-[40px] xl:text-[44px]",
          tone === "dark" ? "text-white" : "text-[#101827]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-[16px] leading-[1.6] md:text-[18px]",
            tone === "dark" ? "text-[#DDE3EA]" : "text-[#44505F]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
