import Link from "next/link";
import { Download, ArrowLeft, FileWarning } from "lucide-react";
import { client } from "../../../lib/sanity";
import { getSiteSettingsQuery } from "../../../lib/queries";

export const revalidate = 10;

export const metadata = {
  title: "Resume | Sean Balbale",
  description: "Resume of Sean Balbale",
};

export default async function ResumePage() {
  const settings = await client.fetch(getSiteSettingsQuery).catch(() => null);
  const data = { resumeUrl: settings?.resumeUrl };

  return (
    <main className="w-full px-6 md:px-8 pt-28 md:pt-32 pb-24">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 text-sm text-subtle hover:text-foreground transition-colors duration-150 ease-standard"
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          Back to home
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-foreground">
            Resume
          </h1>

          {data.resumeUrl && (
            <a
              href={`${data.resumeUrl}?dl=`}
              download
              className="self-start md:self-auto inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-line text-sm font-medium text-foreground hover:bg-raised transition-colors duration-150 ease-standard"
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              Download PDF
            </a>
          )}
        </div>

        {data.resumeUrl ? (
          <div className="rounded-2xl border border-line overflow-hidden bg-surface">
            <iframe
              src={data.resumeUrl}
              title="Resume PDF"
              className="block w-full h-[75vh] md:h-[85vh]"
            />
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-surface px-6 py-16 md:py-24 flex flex-col items-center text-center">
            <FileWarning
              size={24}
              strokeWidth={1.5}
              className="text-muted mb-4"
              aria-hidden="true"
            />
            <h2 className="text-xl font-medium text-foreground mb-2">
              Resume not available
            </h2>
            <p className="text-base text-subtle leading-relaxed max-w-md mb-8">
              The resume PDF isn&apos;t uploaded right now. Email me and I&apos;ll
              send a copy.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-subtle hover:text-foreground transition-colors duration-150 ease-standard"
            >
              <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
              Back to home
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
