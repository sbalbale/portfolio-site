"use client";

import React, { useState } from "react";
import { Mail, MapPin } from "lucide-react";
import Turnstile from "react-turnstile";
import { useTheme } from "next-themes";
import SectionHeader from "@/components/SectionHeader";

export interface ContactData {
  heading: string;
  subText: string;
  email: string;
  location: string;
}

const fieldClass =
  "w-full rounded-lg bg-background border border-line px-4 text-sm text-foreground placeholder:text-muted focus:border-primary focus:outline-none transition-colors duration-150 ease-standard";

const labelClass = "block text-sm font-medium text-foreground mb-2";

export default function ContactSection({ data }: { data?: ContactData }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const { resolvedTheme } = useTheme();
  const turnstileTheme: "light" | "dark" | "auto" =
    resolvedTheme === "light" || resolvedTheme === "dark"
      ? resolvedTheme
      : "auto";

  const heading = data?.heading || "Contact";
  const subText =
    data?.subText ||
    "Whether you're working on something interesting or just want to connect, reach out. I read everything.";
  const contactEmail = data?.email || "sean@balbale.engineering";
  const location = data?.location || "Greater Boston Area";
  const sendError = `Your message didn't send. Try again, or email me at ${contactEmail}.`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!turnstileToken) {
      setError("Complete the security check before sending.");
      setLoading(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      token: turnstileToken,
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(sendError);
      }

      setSuccess(true);
      setTurnstileToken("");
    } catch {
      setError(sendError);
      setTurnstileToken("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full px-6 md:px-8 py-24 md:py-32">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Intro and details */}
        <div className="lg:col-span-5">
          <SectionHeader designator="TP6" title={heading}>
            <p className="whitespace-pre-line">{subText}</p>
          </SectionHeader>

          <dl className="border-t border-line">
            <div className="flex items-center gap-3 py-4 border-b border-line">
              <dt className="shrink-0">
                <Mail
                  size={16}
                  strokeWidth={1.5}
                  className="text-muted"
                  aria-hidden="true"
                />
                <span className="sr-only">Email</span>
              </dt>
              <dd className="min-w-0 text-sm text-foreground">
                <a
                  href={`mailto:${contactEmail}`}
                  className="block truncate hover:text-primary transition-colors duration-150 ease-standard"
                >
                  {contactEmail}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-3 py-4 border-b border-line">
              <dt className="shrink-0">
                <MapPin
                  size={16}
                  strokeWidth={1.5}
                  className="text-muted"
                  aria-hidden="true"
                />
                <span className="sr-only">Location</span>
              </dt>
              <dd className="min-w-0 truncate text-sm text-subtle">
                {location}
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-surface border border-line p-6 md:p-8">
            {success ? (
              <div role="status">
                <h3 className="text-xl font-medium text-foreground mb-2">
                  Message sent
                </h3>
                <p className="text-base text-subtle leading-relaxed">
                  Thanks for the message. I&apos;ll reply to the email you
                  entered.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      autoComplete="name"
                      className={`${fieldClass} h-11`}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      autoComplete="email"
                      className={`${fieldClass} h-11`}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className={`${fieldClass} py-3 min-h-32 resize-y`}
                    placeholder="What would you like to talk about"
                  />
                </div>

                <Turnstile
                  key={turnstileTheme}
                  sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                  theme={turnstileTheme}
                  onSuccess={(token) => setTurnstileToken(token)}
                  onError={() => {
                    setTurnstileToken("");
                    setError("The security check failed. Reload the page and try again.");
                  }}
                />

                {error && (
                  <p role="alert" className="text-sm text-error">
                    {error}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={loading || !turnstileToken}
                    className="inline-flex items-center justify-center h-11 px-5 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-90 transition-opacity duration-150 ease-standard disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
