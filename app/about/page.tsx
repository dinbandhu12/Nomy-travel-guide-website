import Link from "next/link";
import {
  ArrowUpRight,
  Backpack,
  Check,
  Compass,
  Download,
  MapPinned,
  Sparkles
} from "lucide-react";
import type { Metadata } from "next";
import PageNav from "@/components/page-nav";
import PageFooter from "@/components/page-footer";
import SmoothScroll from "@/components/smooth-scroll";
import { APP_VERSION, APK_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Nomy",
  description:
    "The story behind Nomy — why one developer built a smarter travel app for India."
};

const values = [
  {
    icon: Backpack,
    title: "Built for how India actually travels",
    text:
      "Train cancellations, monsoon timing, permit zones Indian travel has its own rhythm. Nomy is built for that rhythm, not against it."
  },
  {
    icon: Sparkles,
    title: "AI that understands your context",
    text:
      "Not a generic chatbot. Nomy's AI knows your trip, GPS area, time of day, and season advice that's relevant right now."
  },
  {
    icon: Compass,
    title: "Calm by design",
    text:
      "Travel planning is stressful enough. Nomy is intentionally minimal no ads, no dark patterns, no engagement loops."
  },
  {
    icon: MapPinned,
    title: "Free for the basics, always",
    text:
      "Packing, trip planning, tickets and reminders stay free. A premium plan is planned for people who want unlimited Nomy AI."
  }
];

const timeline = [
  {
    label: "The idea",
    title: "A packing list that thinks",
    text: "Started as a packing list generator — a simple tool to stop overpacking for India trips.",
    done: true
  },
  {
    label: "Stage 1–2",
    title: "Foundations",
    text: "Built the design system, sign-in and the packing engine. First real build on Android.",
    done: true
  },
  {
    label: "Stage 3",
    title: "Maps and any place",
    text: "Added Google Maps, trips from any map pin, and 30 curated destinations across India.",
    done: true
  },
  {
    label: "Stage 4",
    title: "Nomy AI arrives",
    text: "AI chat and day-by-day itineraries you can edit.",
    done: true
  },
  {
    label: "Stage 5–6",
    title: "Polish and trip tools",
    text: "Performance, budget tracker, checklist, notes, and an AI that knows where you are and what season it is.",
    done: true
  },
  {
    label: "v1.5 – 1.6",
    title: "Journeys and reminders",
    text: "Train and flight tickets, travel-day reminders, a Home that shows your day, search, and packing built around who's going.",
    done: true
  },
  {
    label: "Now",
    title: "Play Store launch",
    text: "Billing setup in progress, then publish.",
    done: false
  }
];

const stagesDone = timeline.filter((t) => t.done).length;

export default function AboutPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#F4EFE6] text-forest">
        <PageNav />

        {/* HERO */}
        <section className="reveal-section px-6 pb-20 pt-20 md:pb-28 md:pt-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
              // About Nomy
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h1 className="reveal-element font-semibold text-[44px] leading-[1.02] tracking-[-0.03em] text-forest md:text-[76px]">
                Built by one developer,
                <br />
                <span className="font-serif italic font-normal">
                  for every Indian traveler
                </span>
              </h1>
              <div className="reveal-element">
                <p className="max-w-lg text-[15px] leading-7 text-forest/74">
                  Nomy started as a personal frustration. Planning a trip in
                  India means switching between five apps, maintaining a Notes
                  doc, and still forgetting something. There had to be a calmer
                  way so I built one.
                </p>
                <a
                  href={APK_URL}
                  className="button-pill mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Free — {APP_VERSION}
                </a>
              </div>
            </div>

            <div className="reveal-element mt-14 grid grid-cols-2 gap-4 border-t border-forest/15 pt-10 md:grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr]">
              {[
                ["Platform", "Android"],
                ["Team size", "1 developer"],
                ["Built with", "Flutter · AI"],
                ["Status", "Pre-launch"],
                ["Price", "Free"],
                ["Core", "Always free"]
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-[12px] text-forest/70">{label}</p>
                  <p className="mt-2 text-[14px] font-medium text-forest">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE PROBLEM */}
        <section className="reveal-section px-6 py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
              // The problem
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
                Planning a trip in
                <br />
                <span className="font-serif italic font-normal">
                  India is messy
                </span>
              </h2>
              <div className="reveal-element">
                <p className="max-w-lg text-[15px] leading-7 text-forest/74">
                  There&apos;s a reason people joke about India travel planning
                  it requires a level of juggling that no generic app has
                  truly solved.
                </p>
                <Link
                  href="/features"
                  className="button-pill mt-6 inline-flex items-center gap-2 rounded-full border border-forest/18 bg-white px-5 py-2.5 text-sm font-medium text-forest"
                >
                  See all features
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Packing list in Notes",
                  text:
                    "Rewritten every trip. Never quite right for the destination or the season. The rain jacket you forgot last time? Still missing."
                },
                {
                  title: "Itinerary in Google Docs",
                  text:
                    "Shared with the group. Outdated by day two. Nobody knows which version is current, and half the links no longer work."
                },
                {
                  title: "Recommendations in WhatsApp",
                  text:
                    "Buried in a thread from three weeks ago. You screenshot it. You lose the screenshot. You ask the friend again."
                },
                {
                  title: "Forgot it was monsoon",
                  text:
                    "Because the weather app doesn't talk to your packing list, and neither of them talks to your trip. Travel planning is fragmented."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="reveal-element min-h-[220px] rounded-[24px] border border-forest/10 bg-white p-8 shadow-soft md:p-10"
                >
                  <p className="text-[20px] font-semibold leading-tight text-forest md:text-[22px]">
                    {item.title}
                  </p>
                  <p className="mt-4 text-[15px] leading-7 text-forest/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="reveal-section bg-[#F0E9D9] px-6 py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
              // What we believe
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
                Principles behind
                <br />
                <span className="font-serif italic font-normal">
                  every decision
                </span>
              </h2>
              <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
                Four core beliefs guide what Nomy does and just as
                importantly, what it refuses to do.
              </p>
            </div>

            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div
                    key={v.title}
                    className="reveal-element min-h-[260px] rounded-[24px] border border-forest/10 bg-[#F9F4EA] p-8 shadow-soft md:p-10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 text-forest">
                      <Icon className="h-[22px] w-[22px]" />
                    </div>
                    <h3 className="mt-6 text-[22px] font-semibold leading-tight text-forest">
                      {v.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-7 text-forest/70">
                      {v.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LANGUAGE */}
        <section className="reveal-section px-6 py-24 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
              // Language support
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
                Built for
                <br />
                <span className="font-serif italic font-normal">
                  भारत, Hindi next
                </span>
              </h2>
              <div className="reveal-element">
                <p className="max-w-lg text-[15px] leading-7 text-forest/74">
                  Nomy is in English today. Hindi is next: the language picker
                  is already in Settings, and when Hindi arrives it will cover
                  the whole app, from packing lists and trip details to Nomy AI.
                  More Indian languages will follow.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="rounded-full border border-forest/15 bg-white px-5 py-2 text-[14px] font-medium text-forest">
                    English
                  </span>
                  <span className="rounded-full border border-forest/15 bg-white px-5 py-2 text-[14px] font-medium text-forest">
                    हिंदी · coming soon
                  </span>
                  <span className="rounded-full border border-forest/10 bg-forest/5 px-5 py-2 text-[14px] font-medium text-forest/70">
                    + More coming
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE — the build as a process */}
        <section className="reveal-section px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
            <div className="h-fit md:sticky md:top-32">
              <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
                // Build journey
              </div>
              <h2 className="reveal-element mt-5 font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
                From idea
                <br />
                <span className="font-serif italic font-normal">to launch</span>
              </h2>
              <p className="reveal-element mt-6 max-w-md text-[15px] leading-7 text-forest/74">
                Built stage by stage — no big team, no outside funding. Just
                consistent progress toward a product worth launching.
              </p>

              <div className="reveal-element mt-10 max-w-md rounded-[20px] border border-forest/10 bg-white/70 p-6 shadow-[0_20px_50px_-30px_rgba(5,48,95,0.35)]">
                <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-forest/70">
                  Progress
                </p>
                <p className="mt-2 text-[26px] font-semibold tracking-tight text-forest">
                  {stagesDone} of {timeline.length} stages
                </p>
                <div className="mt-4 flex gap-1.5">
                  {timeline.map((t) => (
                    <span
                      key={t.label}
                      className={
                        t.done
                          ? "h-1.5 flex-1 rounded-full bg-forest"
                          : "h-1.5 flex-1 animate-pulse rounded-full bg-mint-deep"
                      }
                    />
                  ))}
                </div>
                <p className="mt-4 text-[13px] leading-6 text-forest/72">
                  Next: {timeline.find((t) => !t.done)?.title}
                </p>
              </div>
            </div>

            <ol>
              {timeline.map((item, idx) => (
                <li key={item.label} className="reveal-element relative pb-5 pl-16 last:pb-0">
                  {/* rail to the next step: from under this marker to the
                      top of the next one, so it never runs past the last */}
                  {idx < timeline.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -bottom-5 left-[19px] top-[60px] w-px bg-forest/15"
                    />
                  )}
                  <span
                    aria-hidden
                    className={
                      item.done
                        ? "absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-forest text-white"
                        : "absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-mint-deep bg-[#F4EFE6]"
                    }
                  >
                    {item.done ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-mint-deep" />
                    )}
                  </span>
                  <div
                    className={
                      item.done
                        ? "rounded-[20px] border border-forest/10 bg-white/70 p-5 md:p-6"
                        : "rounded-[20px] bg-forest p-5 text-white shadow-[0_24px_60px_-28px_rgba(5,48,95,0.6)] md:p-6"
                    }
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={
                          item.done
                            ? "text-[11px] font-medium uppercase tracking-[0.15em] text-forest/70"
                            : "text-[11px] font-medium uppercase tracking-[0.15em] text-mint"
                        }
                      >
                        {item.label}
                      </span>
                      <span
                        className={
                          item.done
                            ? "text-[11px] font-medium uppercase tracking-[0.15em] text-forest/70"
                            : "text-[11px] font-medium uppercase tracking-[0.15em] text-white/80"
                        }
                      >
                        {item.done ? "Done" : "In progress"}
                      </span>
                    </div>
                    <p
                      className={
                        item.done
                          ? "mt-3 text-[18px] font-semibold tracking-tight text-forest"
                          : "mt-3 text-[18px] font-semibold tracking-tight text-white"
                      }
                    >
                      {item.title}
                    </p>
                    <p
                      className={
                        item.done
                          ? "mt-2 max-w-xl text-[14px] leading-6 text-forest/72"
                          : "mt-2 max-w-xl text-[14px] leading-6 text-white/80"
                      }
                    >
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section className="reveal-section px-6 pb-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element relative overflow-hidden rounded-[24px] bg-[#F0E9D9]">
              <div className="px-6 py-24 text-center md:py-32">
                <h2 className="mx-auto max-w-[760px] font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[60px]">
                  Curious what we{" "}
                  <span className="font-serif italic font-normal">actually built?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-forest/70">
                  From smart packing to AI travel chat — see every feature that makes Nomy the one app Indian travelers actually keep.
                </p>
                <a
                  href="/features"
                  className="button-pill mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-white"
                >
                  See all features
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <PageFooter />
      </div>
    </SmoothScroll>
  );
}
