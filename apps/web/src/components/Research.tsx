import React from "react";
import { FileText, ExternalLink } from "lucide-react";

export interface Research {
  _id: string;
  title: string;
  subtitle: string;
  abstract: string;
  publication_status: string;
  paper_url: string;
}

export default function ResearchSection({ data }: { data?: Research[] }) {
  if (!data || data.length === 0 || !data[0]) {
    return (
      <section
        id="research"
        className="min-h-screen w-full flex flex-col bg-background pt-24 pb-40 md:pt-32 md:pb-48 px-4 md:px-16 lg:px-32 items-center relative overflow-hidden"
      >
        <div className="w-full max-w-6xl my-auto relative z-10 text-center shrink-0 py-12">
          <h2 className="font-headline text-4xl font-bold uppercase tracking-tighter text-foreground mb-4">
            RESEARCH & PUBLICATIONS
          </h2>
          <p className="text-muted font-body">
            Research data currently compiling. No literature deployed to this
            environment yet.
          </p>
        </div>
      </section>
    );
  }

  const featured = data[0];

  return (
    <section
      id="research"
      className="min-h-screen w-full flex flex-col bg-background pt-24 pb-40 md:pt-32 md:pb-48 px-4 md:px-16 lg:px-32 items-center relative overflow-hidden"
    >
      <div className="w-full max-w-6xl my-auto relative z-10 shrink-0 py-12">
        <div className="bg-foreground/10 p-8 sm:p-12 md:p-24 shadow-2xl relative overflow-hidden rounded-none border border-muted/20">
          <div className="relative z-10 max-w-4xl">
            <span className="font-headline text-primary tracking-widest md:tracking-[0.4em] uppercase text-[10px] md:text-xs mb-6 md:mb-8 block font-bold">
              FEATURED PUBLICATION
            </span>

            <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-foreground mb-6 md:mb-8 leading-tight">
              {featured.title}
              {featured.subtitle && (
                <>
                  <br />
                  <span className="text-muted">{featured.subtitle}</span>
                </>
              )}
            </h2>

            {featured.paper_url && featured.publication_status && (
              <p className="font-headline text-xs md:text-sm uppercase tracking-[0.15em] text-muted mb-6 md:mb-8">
                {featured.publication_status}
              </p>
            )}

            <p className="font-body text-sm sm:text-base md:text-lg lg:text-xl text-muted max-w-3xl mb-10 md:mb-12 leading-relaxed whitespace-pre-line">
              {featured.abstract}
            </p>

            {featured.paper_url ? (
              <a
                href={featured.paper_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 rounded-none border border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 font-headline text-xs md:text-sm font-semibold px-6 py-4 md:px-8 md:py-4 uppercase tracking-[0.15em] transition-all duration-300 hover:brightness-110 shadow-[0_0_15px_rgba(130,170,255,0.05)] hover:shadow-[0_0_20px_rgba(130,170,255,0.15)]"
              >
                <FileText className="w-4 h-4 md:w-5 md:h-5" />
                Read Full Paper
                <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
              </a>
            ) : (
              <div className="flex items-center gap-2 px-4 py-3 md:px-5 md:py-3 bg-foreground/5 border border-muted/20">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="font-headline text-xs uppercase tracking-[0.15em] text-muted">
                  {featured.publication_status || "Awaiting Publication"}
                </span>
              </div>
            )}
          </div>

          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none hidden md:block" />
        </div>
      </div>
    </section>
  );
}
