"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  title: string;
  sizes: string;
  priority?: boolean;
  /** Bigger mockup icon for the case study hero. */
  large?: boolean;
  className?: string;
};

/**
 * Project artwork. Projects have no stored image yet (and Supabase may be
 * gone), so a missing or broken image becomes a styled mockup placeholder:
 * blueprint grid, lime glow, the project's initials and the Figma mockup icon.
 */
const ProjectCover = ({
  src,
  title,
  sizes,
  priority,
  large,
  className,
}: Props) => {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        onError={() => setFailed(true)}
        className={cn("object-cover", className)}
      />
    );
  }

  const initials = title
    .split(/\s+/)
    .filter((w) => /^[a-z0-9]/i.test(w))
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");

  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden bg-panel", className)}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-size-[2rem_2rem]" />
      <div className="absolute -top-1/4 left-1/2 size-3/4 -translate-x-1/2 rounded-full bg-brand/15 blur-3xl" />
      <span
        className={cn(
          "absolute right-4 bottom-2 font-heading font-bold tracking-tight text-white/5 select-none",
          large ? "text-9xl" : "text-8xl",
        )}
      >
        {initials}
      </span>
      <div className="absolute inset-0 grid place-items-center">
        <Image
          src="/portfolio/icon-mockup.svg"
          alt=""
          width={50}
          height={40}
          className={cn("motion-safe:animate-float", large && "scale-125")}
        />
      </div>
    </div>
  );
};

export default ProjectCover;
