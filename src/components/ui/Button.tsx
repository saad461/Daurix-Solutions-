"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, type = "button", ...props }, ref) => {
    const variants = {
      primary:
        "bg-[#0F172A] text-white hover:bg-[#334155] border border-transparent",
      secondary:
        "bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0] border border-[#CBD5E1]",
      outline:
        "bg-transparent border border-[#94A3B8] text-[#0F172A] hover:border-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#0F172A]",
      ghost:
        "bg-transparent border border-transparent text-[#0F172A] hover:bg-[#F1F5F9]",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs font-semibold min-h-[38px]",
      md: "px-6 py-3 text-sm font-semibold min-h-[44px]",
      lg: "px-7 py-3.5 text-sm font-semibold min-h-[48px]",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "rounded-lg transition-colors duration-150 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
