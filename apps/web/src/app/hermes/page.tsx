import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Hermes Agent | Sean Balbale",
  description:
    "Hermes Agent, a private, self-hosted personal assistant operated by Sean Balbale.",
};

const inlineLink =
  "text-foreground underline decoration-line underline-offset-4 hover:text-primary hover:decoration-primary transition-colors duration-150 ease-standard";

export default function HermesPage() {
  return (
    <main className="w-full px-6 md:px-8 pt-28 md:pt-32 pb-24">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-8 text-sm text-subtle hover:text-foreground transition-colors duration-150 ease-standard"
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          Back to home
        </Link>

        <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-foreground mb-8">
          Hermes Agent
        </h1>

        <div className="flex flex-col gap-6 text-base text-subtle leading-relaxed">
          <p>
            Hermes Agent is a private, self-hosted personal assistant run by
            Sean Balbale on his own home server. It is not a public product and
            is not offered to anyone else.
          </p>
          <p>
            With Sean&apos;s permission, Hermes reads his own Gmail and Google
            Calendar using read-only access (
            <code className="font-mono text-sm text-foreground">
              gmail.readonly
            </code>{" "}
            and{" "}
            <code className="font-mono text-sm text-foreground">
              calendar.readonly
            </code>
            ) to prepare reminders and daily briefings for him. It cannot send,
            modify, or delete email or calendar events.
          </p>
          <p>
            See the{" "}
            <Link href="/hermes/privacy" className={inlineLink}>
              privacy policy
            </Link>{" "}
            for details on how this data is handled.
          </p>
        </div>
      </div>
    </main>
  );
}
