"use client";
import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className={`relative ${className ?? ""}`} ref={ref}>
      {/* Rail: a 1px trace that fills with copper as the section scrolls */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-px bg-line"
      >
        <motion.div
          className="absolute inset-0 bg-primary origin-top"
          style={{ scaleY: reduceMotion ? 1 : scaleY }}
        />
      </div>
      {children}
    </div>
  );
};
