"use client";

import React from "react";
import { TracingBeam } from "@/components/ui/tracing-beam";
import SectionHeader, { type SectionCopy } from "@/components/SectionHeader";

export interface Experience {
  _id: string;
  company: string;
  role: string;
  timeline: string;
  description: string;
}

/** "2023 - Present" -> "2023 – present" */
function formatTimeline(timeline: string) {
  return timeline
    .replace(/\s+[-–—]+\s+/g, " – ")
    .replace(/(\d{4})[-–—](\d{4}|present)/gi, "$1 – $2")
    .replace(/\bpresent\b/gi, "present");
}

export default function ExperienceSection({
  data,
  section,
}: {
  data?: Experience[];
  section?: SectionCopy;
}) {
  const experiences = data ?? [];

  return (
    <section id="experience" className="w-full px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader designator="J2" title={section?.title || "Experience"}>
          {section?.intro && (
            <p className="whitespace-pre-line">{section.intro}</p>
          )}
        </SectionHeader>

        {experiences.length === 0 ? (
          <p className="text-muted">No experience listed yet</p>
        ) : (
          <TracingBeam className="pl-8 md:pl-12">
            <ol className="flex flex-col gap-12 md:gap-16">
              {experiences.map((exp, index) => (
                <li key={exp._id || index} className="relative max-w-3xl">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-8 md:-left-12 top-1 size-2 -translate-x-1/2 rounded-full border ${
                      index === 0
                        ? "border-primary bg-primary"
                        : "border-line bg-surface"
                    }`}
                  />
                  {exp.timeline ? (
                    <p className="font-mono text-xs text-muted tabular-nums mb-2">
                      {formatTimeline(exp.timeline)}
                    </p>
                  ) : null}
                  <h3 className="text-lg font-medium text-foreground">
                    {exp.role}
                  </h3>
                  <p className="text-sm text-subtle mt-1">{exp.company}</p>
                  {exp.description ? (
                    <p className="text-subtle leading-relaxed mt-4">
                      {exp.description}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
          </TracingBeam>
        )}
      </div>
    </section>
  );
}
