"use client";

import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  disabled?: boolean;
  className?: string;
};

export function SearchInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  disabled = false,
  className,
}: SearchInputProps) {
  return (
    <div className={cn("relative flex items-center", className)}>
      <Search
        className="pointer-events-none absolute left-4 h-4 w-4 text-[#B8C0CC]"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        disabled={disabled}
        className={cn(
          "min-h-[48px] w-full rounded-full border-[1.5px] border-[#4A5A72] bg-[#27364B] pl-11 pr-10 text-[14px] text-white placeholder:text-[#B8C0CC] transition-colors",
          "focus:border-[#8EDCE8] focus:outline-none",
          "disabled:border-[#2c394b] disabled:opacity-50"
        )}
      />
      {value && !disabled && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-full text-[#B8C0CC] hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
