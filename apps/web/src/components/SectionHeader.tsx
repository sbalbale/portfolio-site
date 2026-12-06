import type { ReactNode } from "react";

/** Editable section copy from Sanity siteSettings.sections. */
export type SectionCopy = { title?: string; intro?: string };

export default function SectionHeader({
  designator,
  title,
  children,
}: {
  designator: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs text-primary">{designator}</span>
        <span aria-hidden="true" className="flex-1 h-px bg-line" />
      </div>
      <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.02em] text-foreground">
        {title}
      </h2>
      {children ? (
        <div className="text-subtle text-lg max-w-2xl mt-4">{children}</div>
      ) : null}
    </div>
  );
}
