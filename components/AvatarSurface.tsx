"use client";

import type { ReactNode } from "react";
import { moveSurface, resetSurface } from "./usePortfolioMotion";

export default function AvatarSurface({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      className={className}
      onPointerMove={moveSurface}
      onPointerLeave={resetSurface}
      onPointerCancel={resetSurface}
    >
      {children}
    </div>
  );
}
