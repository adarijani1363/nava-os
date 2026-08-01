"use client";

import type { ReactNode } from "react";

interface AuroraBackgroundProps {
  children?: ReactNode;
}

export function AuroraBackground({
  children,
}: AuroraBackgroundProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">

      {/* Aurora Blob 1 */}
      <div
        className="
          absolute
          top-[-10rem]
          left-[-8rem]
          w-[34rem]
          h-[34rem]
          rounded-full
          bg-cyan-400/20
          blur-[120px]
          animate-float
        "
      />

      {/* Aurora Blob 2 */}
      <div
        className="
          absolute
          bottom-[-12rem]
          right-[-10rem]
          w-[38rem]
          h-[38rem]
          rounded-full
          bg-blue-500/20
          blur-[140px]
          animate-float-delayed
        "
      />

      {/* Aurora Blob 3 */}
      <div
        className="
          absolute
          top-[35%]
          left-[45%]
          w-[28rem]
          h-[28rem]
          rounded-full
          bg-purple-500/10
          blur-[120px]
          animate-float-slow
        "
      />

      {/* Noise Overlay */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.03]
          bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)]
          bg-[length:24px_24px]
        "
      />

      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}