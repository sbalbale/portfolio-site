"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroBoard from "./HeroBoard";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function HeroSection({
  data,
  settings,
}: {
  data?: any;
  settings?: any;
}) {
  const label = data?.label || "Engineer. Researcher. Rower.";
  const headline = data?.headline || "Sean Balbale";
  const subtitle =
    data?.subtitle ||
    "Engineer working where software meets hardware.";
  const resumeUrl = data?.resumeUrl || "/resume";
  const githubUrl =
    settings?.githubUrl || data?.githubUrl || "https://github.com/seanbalbale";

  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full bg-background lg:min-h-[100svh] flex items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto w-full max-w-[76rem] px-6 md:px-8 pt-28 md:pt-32 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          <div className="lg:col-span-5 flex flex-col items-start">
            <motion.p variants={item} className="font-mono text-xs text-muted">
              {label}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-4 text-5xl md:text-6xl font-medium tracking-[-0.03em] leading-[1.04] text-foreground"
            >
              {headline}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-lg text-subtle max-w-md leading-relaxed"
            >
              {subtitle}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
            >
              <Link
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center h-12 px-5 rounded-lg bg-primary text-on-primary font-medium text-sm hover:opacity-90 transition-opacity duration-150 ease-standard"
              >
                View resume
              </Link>
              <Link
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-lg border border-line bg-surface text-foreground font-medium text-sm hover:bg-raised transition-colors duration-150 ease-standard"
              >
                GitHub
                <ArrowUpRight
                  className="w-4 h-4 text-subtle"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>

          <motion.div variants={item} className="lg:col-span-7 lg:w-[112%]">
            <HeroBoard />
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
