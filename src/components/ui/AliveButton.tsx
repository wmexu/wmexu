"use client";

import React, { useRef, useState } from "react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { cn } from "@/lib/utils";

interface AliveLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

export function AliveLink({
  children,
  className,
  onClick,
  ...props
}: AliveLinkProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  useOutsideClick(ref, () => {
    setIsExpanded(false);
  });

  return (
    <a
      ref={ref}
      onClick={(e) => {
        setIsExpanded(true);
        onClick?.(e);
      }}
      className={cn(
        "transition-transform duration-500 ease-out select-none",
        isExpanded ? "scale-[1.10]" : "scale-100",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
