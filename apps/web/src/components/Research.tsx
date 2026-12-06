import React from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeader, { type SectionCopy } from "@/components/SectionHeader";

export interface Research {
  _id: string;
  title: string;
  subtitle: string;
  abstract: string;
  /* Holds either a status ("Under review") or, once published, the venue
     line (journal, volume, date). */
  publication_status: string;
  paper_url: string;
}

const PENDING = /review|submit|preprint|pending|progress|draft|await|revision/i;
const BARE_STATUS = /^\s*(published|accepted)\.?\s*$/i;

function describeStatus(status: string | undefined, hasPaper: boolean) {
  const text = (status ?? "").trim();
  const pending = PENDING.test(text) || (!hasPaper && !/publish|accept/i.test(text));
  if (pending) {
    return { pending, label: text || "In review", venue: null as string | null };
  }
  return {
    pending,
    label: /accept/i.test(text) && !/publish/i.test(text) ? "Accepted" : "Published",
    venue: text && !BARE_STATUS.test(text) ? text : null,
  };
}

export default function ResearchSection({
  data,
  section,
}: {
  data?: Research[];
  section?: SectionCopy;
}) {
  const featured = data?.[0];

  if (!featured) {
    return (
      <section id="research" className="w-full px-6 md:px-8 py-24 md:py-32">
        <div className="max-w-6xl mx-auto">
          <SectionHeader designator="R4" title={section?.title || "Research"}>
            {section?.intro && (
              <p className="whitespace-pre-line">{section.intro}</p>
            )}
          </SectionHeader>
          <p className="text-muted">No publications yet</p>
        </div>
      </section>
    );
  }

  const { pending, label, venue } = describeStatus(
    featured.publication_status,
    Boolean(featured.paper_url),
  );
  const longAbstract = (featured.abstract?.length ?? 0) > 700;

  return (
    <section id="research" className="w-full px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeader designator="R4" title={section?.title || "Research"}>
          {section?.intro && (
            <p className="whitespace-pre-line">{section.intro}</p>
          )}
        </SectionHeader>

        <article className="rounded-2xl bg-surface border border-line p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted tabular-nums">
            <span>Featured publication</span>
            {venue && (
              <>
                <span aria-hidden="true">·</span>
                <span>{venue}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`size-1.5 rounded-full ${pending ? "bg-warning" : "bg-success"}`}
              />
              {label}
            </span>
          </div>

          <h3 className="mt-4 text-2xl md:text-3xl font-medium tracking-[-0.02em] text-foreground max-w-3xl">
            {featured.title}
          </h3>
          {featured.subtitle && (
            <p className="mt-2 text-lg text-subtle max-w-3xl">
              {featured.subtitle}
            </p>
          )}

          {featured.abstract && (
            <p
              className={`mt-6 text-subtle leading-relaxed max-w-3xl whitespace-pre-line ${
                featured.paper_url && longAbstract ? "line-clamp-6" : ""
              }`}
            >
              {featured.abstract}
            </p>
          )}

          {featured.paper_url && (
            <div className="mt-8">
              <a
                href={featured.paper_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition-opacity duration-150 ease-standard"
              >
                Read the paper
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
