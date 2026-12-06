"use client";

import React, { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

/** Long text clamped to a few lines, with a toggle to read all of it. */
export default function ExpandableText({
  text,
  className,
  moreLabel = "Show full abstract",
  lessLabel = "Show less",
}: {
  text: string;
  className?: string;
  moreLabel?: string;
  lessLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className={className}>
      <p
        id={id}
        className={`text-subtle leading-relaxed whitespace-pre-line ${
          open ? "" : "line-clamp-6"
        }`}
      >
        {text}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors duration-150 ease-standard"
      >
        {open ? lessLabel : moreLabel}
        <ChevronDown
          size={16}
          strokeWidth={1.5}
          aria-hidden="true"
          className={`transition-transform duration-200 ease-standard ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>
  );
}
