"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface AliveLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

export function AliveLink({
  children,
  className,
  ...props
}: AliveLinkProps) {
  return (
    <a
      className={cn(
        "transition-transform duration-500 ease-out select-none hover:scale-[1.03] active:scale-100",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
