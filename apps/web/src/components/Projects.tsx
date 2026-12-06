"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeader, { type SectionCopy } from "@/components/SectionHeader";

export interface Project {
  _id: string;
  title: string;
  category_tag: string;
  short_description: string;
  tech_stack: string[];
  github_url: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function ProjectsSection({
  data,
  section,
}: {
  data?: Project[];
  section?: SectionCopy;
}) {
  const projects = data || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  if (projects.length === 0) {
    return (
      <section id="projects" className="w-full px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <SectionHeader designator="P3" title={section?.title || "Projects"}>
            {section?.intro && (
              <p className="whitespace-pre-line">{section.intro}</p>
            )}
          </SectionHeader>
          <p className="text-muted">No projects yet</p>
        </div>
      </section>
    );
  }

  const current = Math.min(activeIndex, projects.length - 1);
  const activeProject = projects[current];
  const stack = activeProject.tech_stack ?? [];
  const offset = reduceMotion ? 0 : 8;

  return (
    <section id="projects" className="w-full px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader designator="P3" title={section?.title || "Projects"}>
          {section?.intro && (
            <p className="whitespace-pre-line">{section.intro}</p>
          )}
        </SectionHeader>

        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-8">
          <div
            aria-label="Projects"
            className="lg:col-span-4 -mx-6 px-6 md:mx-0 md:px-0 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project, index) => {
              const isActive = index === current;
              return (
                <button
                  key={project._id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="project-panel"
                  onClick={() => setActiveIndex(index)}
                  className={`shrink-0 lg:w-full h-12 px-4 rounded-lg flex items-center gap-3 text-left text-sm cursor-pointer transition-colors duration-150 ease-standard ${
                    isActive
                      ? "bg-raised text-foreground"
                      : "text-subtle hover:bg-raised/60"
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? "text-primary" : "text-muted"
                    }`}
                  >
                    {pad(index + 1)}
                  </span>
                  <span className="whitespace-nowrap lg:whitespace-normal lg:truncate">
                    {project.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="project-panel"
            aria-live="polite"
            className="lg:col-span-8 rounded-2xl bg-surface border border-line overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject._id}
                initial={{ opacity: 0, y: offset }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -offset }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3 font-mono text-xs text-muted tabular-nums">
                  <span className="truncate">
                    P3-{pad(current + 1)}
                    {activeProject.category_tag && (
                      <> · {activeProject.category_tag}</>
                    )}
                  </span>
                  <span className="shrink-0">
                    {pad(current + 1)} / {pad(projects.length)}
                  </span>
                </div>

                <div className="p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-medium tracking-[-0.02em] text-foreground">
                    {activeProject.title}
                  </h3>
                  {activeProject.short_description && (
                    <p className="mt-4 text-lg leading-relaxed text-subtle max-w-2xl">
                      {activeProject.short_description}
                    </p>
                  )}

                  {(activeProject.category_tag || stack.length > 0) && (
                    <dl className="mt-8 border-y border-line divide-y divide-line">
                      {activeProject.category_tag && (
                        <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3">
                          <dt className="sm:w-32 shrink-0 font-mono text-xs text-muted sm:pt-0.5">
                            Category
                          </dt>
                          <dd className="text-sm text-foreground">
                            {activeProject.category_tag}
                          </dd>
                        </div>
                      )}
                      {stack.length > 0 && (
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 py-3">
                          <dt className="sm:w-32 shrink-0 font-mono text-xs text-muted sm:pt-1">
                            Stack
                          </dt>
                          <dd>
                            <ul className="flex flex-wrap gap-2">
                              {stack.map((tech) => (
                                <li
                                  key={tech}
                                  className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-foreground"
                                >
                                  {tech}
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      )}
                    </dl>
                  )}

                  {activeProject.github_url && (
                    <div className="mt-8">
                      <a
                        href={activeProject.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-line text-sm text-foreground hover:bg-raised transition-colors duration-150 ease-standard"
                      >
                        View on GitHub
                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
