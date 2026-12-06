import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Hermes Agent Privacy Policy | Sean Balbale",
  description: "Privacy policy for Hermes Agent, a private self-hosted assistant.",
};

const sections = [
  {
    heading: "Who uses this app",
    body: "Hermes Agent is used only by its owner, Sean Balbale. It is not offered to the public, and no other person's Google account is connected to it.",
  },
  {
    heading: "What data it accesses",
    body: "With the owner's consent, Hermes reads Gmail messages and Google Calendar events through Google's read-only scopes (gmail.readonly and calendar.readonly). It cannot send, modify, label, or delete email, and it cannot create or change calendar events.",
  },
  {
    heading: "How data is used",
    body: "Data is used solely to produce reminders, summaries, and briefings for the owner. It is not sold, used for advertising, or used to train AI models.",
  },
  {
    heading: "Where data is stored",
    body: "Data is processed and stored on hardware the owner controls (a home server). It is not shared with third parties, except where the owner directs Hermes to use a service on his behalf.",
  },
  {
    heading: "Retention and deletion",
    body: "Derived data such as reminder records and notes is kept only as long as it is useful to the owner and can be deleted at any time. Access can be revoked at any time from the Google Account permissions page (myaccount.google.com/permissions).",
  },
  {
    heading: "Google API Services User Data Policy",
    body: "Hermes Agent's use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
  },
];

const inlineLink =
  "text-foreground underline decoration-line underline-offset-4 hover:text-primary hover:decoration-primary transition-colors duration-150 ease-standard";

export default function HermesPrivacyPage() {
  return (
    <main className="w-full px-6 md:px-8 pt-28 md:pt-32 pb-24">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/hermes"
          className="inline-flex items-center gap-2 mb-8 text-sm text-subtle hover:text-foreground transition-colors duration-150 ease-standard"
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          Back to Hermes Agent
        </Link>

        <h1 className="text-4xl md:text-5xl font-medium tracking-[-0.03em] text-foreground">
          Privacy policy
        </h1>
        <p className="mt-4 font-mono text-xs text-muted">
          Last updated November 10, 2026
        </p>

        <div className="text-base text-subtle leading-relaxed">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-medium text-foreground mt-12 mb-3">
                {s.heading}
              </h2>
              <p>{s.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-xl font-medium text-foreground mt-12 mb-3">
              Contact
            </h2>
            <p>
              Questions about this policy can be sent to{" "}
              <a
                href="mailto:hermesagentcherrybrook@gmail.com"
                className={`${inlineLink} break-all`}
              >
                hermesagentcherrybrook@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
