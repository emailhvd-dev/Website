"use client";

import Link from "next/link";
import { useRef } from "react";
import { isTouchDevice, prefersReducedMotion, TIMING } from "@/lib/motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

const MAX_TRAVEL = 10; // exact brief spec: up to 10 px toward pointer

export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== "mouse") return;
    if (prefersReducedMotion() || isTouchDevice()) return;
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const normX = Math.max(-1, Math.min(1, relX / (rect.width / 2 || 1)));
    const normY = Math.max(-1, Math.min(1, relY / (rect.height / 2 || 1)));
    node.style.transition = "transform 120ms cubic-bezier(0.16, 1, 0.3, 1)";
    node.style.transform = `translate3d(${(normX * MAX_TRAVEL).toFixed(2)}px, ${(
      normY * MAX_TRAVEL
    ).toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    const node = elRef.current;
    if (!node) return;
    node.style.transition = `transform ${TIMING.magneticSpringMs}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;
    node.style.transform = "translate3d(0px, 0px, 0)";
  };

  const sharedClass = `inline-flex items-center justify-center rounded-full active:scale-[0.97] transition-[background-color,color,border-color] duration-200 ${className}`;

  if (href) {
    return (
      <Link
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        onClick={onClick}
        aria-label={ariaLabel}
        className={sharedClass}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClass}
    >
      {children}
    </button>
  );
}
