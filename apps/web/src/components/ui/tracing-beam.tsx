"use client";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  motion,
  motionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type MotionValue,
} from "framer-motion";

type BeamContext = {
  progress: MotionValue<number>;
  container: React.RefObject<HTMLDivElement | null> | null;
  reduceMotion: boolean;
};

const Beam = createContext<BeamContext>({
  progress: motionValue(0),
  container: null,
  reduceMotion: false,
});

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });

  return (
    <Beam.Provider
      value={{ progress: scrollYProgress, container: ref, reduceMotion }}
    >
      <div className={`relative ${className ?? ""}`} ref={ref}>
        {/* Rail: a 1px trace that fills with the accent as the section scrolls */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-px bg-line"
        >
          <motion.div
            className="absolute inset-0 bg-primary origin-top"
            style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
          />
        </div>
        {children}
      </div>
    </Beam.Provider>
  );
};

/**
 * A node on the rail. It lights up once the beam's fill has reached it,
 * and goes dark again when scrolling back above it.
 */
export const BeamNode = ({ className }: { className?: string }) => {
  const { progress, container, reduceMotion } = useContext(Beam);
  const ref = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState(reduceMotion);

  const check = (p: number) => {
    const node = ref.current;
    const box = container?.current;
    if (!node || !box) return;
    const nodeY =
      node.getBoundingClientRect().top +
      node.offsetHeight / 2 -
      box.getBoundingClientRect().top;
    setLit(reduceMotion || p * box.offsetHeight >= nodeY);
  };

  useEffect(() => {
    check(progress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, reduceMotion]);

  useMotionValueEvent(
    progress,
    "change",
    check,
  );

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`rounded-full border transition-colors duration-200 ease-standard ${
        lit ? "border-primary bg-primary" : "border-line bg-surface"
      } ${className ?? ""}`}
    />
  );
};
