import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline-light" | "outline-dark" | "ghost";
type ButtonSize = "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  ariaLabel?: string;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#D9B66F] text-[#101827] hover:bg-[#e3c68a] active:bg-[#b59352] disabled:opacity-40 disabled:pointer-events-none",
  "outline-light":
    "border-[1.5px] border-white text-white bg-transparent hover:bg-white/10 active:bg-white/20 disabled:opacity-40 disabled:pointer-events-none",
  "outline-dark":
    "border-[1.5px] border-[#101827] text-[#101827] bg-transparent hover:bg-[#101827]/8 active:bg-[#101827]/15 disabled:opacity-40 disabled:pointer-events-none",
  ghost:
    "text-[#D9B66F] bg-transparent hover:bg-white/8 active:bg-white/15 disabled:opacity-40 disabled:pointer-events-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-6 py-2.5 text-[13px]",
  lg: "min-h-[52px] px-7 py-3.5 text-[14px]",
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "lg",
    className,
    children,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[2px] font-bold uppercase tracking-[0.09em] transition-colors duration-200 cursor-pointer select-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={classes} aria-label={props.ariaLabel}>
        {children}
      </Link>
    );
  }

  const buttonProps = { ...props };
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.className;
  delete buttonProps.children;
  const { type = "button", ...rest } = buttonProps;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
