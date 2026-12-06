import React from "react";
import SectionHeader from "@/components/SectionHeader";

export interface AboutData {
  heading: string;
  subheading: string;
  primaryStatement: string;
  body?: string;
  /** Old array field, used only if body is empty. */
  bodyParagraphs?: string[];
}

/** Turns an all-caps heading ("ABOUT ME.") into sentence case; leaves mixed case alone. */
function sentenceTitle(text: string) {
  const trimmed = text.trim().replace(/[.\s_]+$/, "");
  if (trimmed !== trimmed.toUpperCase()) return trimmed;
  return trimmed.charAt(0) + trimmed.slice(1).toLowerCase();
}

export default function AboutSection({ data }: { data?: AboutData }) {
  const heading = sentenceTitle(data?.heading || "About");
  const subheading = data?.subheading?.trim() || "Electrical & Computer Engineering and Computer Science at Trinity College, Class of 2027";
  const primaryStatement =
    data?.primaryStatement?.trim() ||
    "I'm a senior at Trinity College, drawn to the problems where software meets physical hardware.";
  // One text field in Sanity; blank lines separate paragraphs.
  const bodyParagraphs = (
    data?.body?.trim()
      ? data.body.split(/\n\s*\n/)
      : (data?.bodyParagraphs ?? [])
  )
    .map((p) => p.trim())
    .filter(Boolean);
  const hasBody = bodyParagraphs.length > 0;

  return (
    <section
      id="about"
      className="w-full px-6 md:px-8 py-24 md:py-32 bg-surface border-y border-line"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader designator="U1" title={heading}>
          {subheading && <p className="whitespace-pre-line">{subheading}</p>}
        </SectionHeader>

        {(primaryStatement || hasBody) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {primaryStatement && (
              <div className={hasBody ? "lg:col-span-5" : "lg:col-span-12"}>
                <p className="lg:sticky lg:top-28 text-xl md:text-2xl text-foreground max-w-3xl leading-snug">
                  {primaryStatement}
                </p>
              </div>
            )}
            {hasBody && (
              <div
                className={`${
                  primaryStatement ? "lg:col-span-7" : "lg:col-span-12"
                } text-lg text-subtle leading-relaxed max-w-2xl space-y-6`}
              >
                {bodyParagraphs.map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
