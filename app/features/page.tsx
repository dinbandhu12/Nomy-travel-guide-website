import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Backpack,
  CheckSquare,
  Clock,
  Compass,
  Download,
  MapPin,
  MapPinned,
  MessageSquare,
  Plus,
  Settings2,
  Search,
  ShoppingBag,
  Sparkles,
  StickyNote,
  Wallet,
  WifiOff
} from "lucide-react";
import type { Metadata } from "next";
import PageNav from "@/components/page-nav";
import PageFooter from "@/components/page-footer";
import SmoothScroll from "@/components/smooth-scroll";
import { APP_VERSION, APK_URL, WHATS_NEW_VERSION, whatsNew } from "@/lib/data";

export const metadata: Metadata = {
  title: "Features — Nomy",
  description:
    "Smart packing, day-by-day plans, journeys and tickets, trip reminders, Nomy AI and trip tools — everything Nomy does for your India trips."
};

const coreFeatures = [
  {
    label: "SMART PACKING",
    title: "A weather-aware packing list in seconds.",
    description:
      "Enter destination, dates and who's going. Nomy reasons over season, trip type and length to build a list that's actually yours.",
    stat: "5",
    statLabel: "kinds of group, solo to work",
    icon: Backpack,
    image:
      "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "AI TRAVEL CHAT",
    title: "Ask any trip question. Get real answers.",
    description:
      "Nomy AI reads your trips, your tickets, the weather and the area you're in. Not a generic chatbot.",
    stat: "Your trip",
    statLabel: "is the context",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "JOURNEYS & TICKETS",
    title: "Your train and flight, one tap away.",
    description:
      "Add each leg once — PNR, coach, seat, times — and attach the ticket. Nomy reminds you the night before, before you leave and before you arrive.",
    stat: "3",
    statLabel: "travel-day reminders per leg",
    icon: Compass,
    image:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "AI ITINERARIES",
    title: "Full day-by-day plans in one tap.",
    description:
      "Complete schedules for any Indian destination. Drag to reorder, check off stops, edit anytime.",
    stat: "1 tap",
    statLabel: "full trip plan",
    icon: MapPinned,
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80"
  }
];

const howItWorks = [
  {
    step: "01",
    icon: MapPin,
    title: "Tell Nomy where you're headed",
    text:
      "Pick a destination and dates. Nomy instantly reads climate, season, and region context — no lengthy forms, no manual setup."
  },
  {
    step: "02",
    icon: Backpack,
    title: "Generate a smart packing list",
    text:
      "In seconds you get a weather-aware list tuned to trip length, destination and who's going. Tick items as you pack, add your own anytime."
  },
  {
    step: "03",
    icon: MessageSquare,
    title: "Chat with your AI travel guide",
    text:
      "Ask about your own trip — when to leave for the station, what is left to pack, a vegetarian café near your stay. Context-aware answers grounded in your trip."
  },
  {
    step: "04",
    icon: Compass,
    title: "Travel with it, not just plan",
    text:
      "Your ticket one tap from Home, reminders on travel days, and packing that works offline — Nomy stays useful at the station, on the train and out in the field."
  }
];

const toolFeatures = [
  {
    icon: ShoppingBag,
    title: "Shopping Lists",
    text: "Create market lists alongside your packing list. Add items, tick them off as you shop, keep multiple lists per trip."
  },
  {
    icon: Wallet,
    title: "Budget Tracker",
    text: "Log spend by category — food, transport, stay, shopping. Per-category breakdowns, no spreadsheet."
  },
  {
    icon: CheckSquare,
    title: "Pre-Trip Checklist",
    text: "An AI-made checklist for before you go — book stays, tell your bank, print ID copies. Add your own items anytime."
  },
  {
    icon: StickyNote,
    title: "Trip Notes",
    text: "A quick scratchpad per trip. Check-in codes, taxi numbers, local tips — synced to your account."
  },
  {
    icon: Clock,
    title: "Time & Location Aware",
    text: "The AI knows season, time, and your area. Ask 'what should I do tonight?' and get an actual answer."
  },
  {
    icon: WifiOff,
    title: "Offline Ready",
    text: "Packing lists and saved trips work without network. Built for real India travel — trains, hills, remote zones."
  },
  {
    icon: Search,
    title: "Search Everything",
    text: "One search bar on Home finds your trips, packing items, places and even settings — type \"dark mode\" or \"budget\" and go."
  },
  {
    icon: Settings2,
    title: "Trip Reminders",
    text: "Three days before if you still have packing left, the evening before, and the morning of day one. Scheduled on your phone — no signal needed."
  }
];

export default function FeaturesPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#F4EFE6] text-forest">
        <PageNav />

        {/* HERO */}
        <section className="reveal-section px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // Features
          </div>
          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h1 className="reveal-element font-semibold text-[44px] leading-[1.02] tracking-[-0.03em] text-forest md:text-[76px]">
              Everything you need
              <br />
              <span className="font-serif italic font-normal">
                to travel smarter
              </span>
            </h1>
            <div className="reveal-element">
              <p className="max-w-lg text-[15px] leading-7 text-forest/74">
                From the packing list to the train ticket to answers about your
                own trip — Nomy is a full toolkit for Indian travellers, in one
                calm flow.
              </p>
              {/* <div className="mt-6 flex flex-wrap gap-3"> */}
              <div className="mt-6">
                {/* <a
                  href={APK_URL}
                  className="button-pill inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Free — {APP_VERSION}
                </a> */}
                <Link
                  href="/about"
                  className="button-pill inline-flex items-center gap-2 rounded-full border border-forest/18 bg-white px-5 py-2.5 text-sm font-medium text-forest"
                >
                  About Nomy
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="reveal-element mt-14 grid grid-cols-2 gap-10 border-t border-forest/15 pt-10 md:grid-cols-4">
            {[
              { n: "30", label: "Curated destinations" },
              { n: "150+", label: "Hand-picked places" },
              { n: "3", label: "Travel-day reminders" },
              { n: "Free", label: "Core features" }
            ].map((s) => (
              <div key={s.label}>
                <div className="font-semibold text-[36px] leading-none tracking-tight text-forest">
                  {s.n}
                </div>
                <p className="mt-3 text-[13px] text-forest/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S NEW */}
      <section id="whats-new" className="reveal-section px-6 pb-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element rounded-[24px] bg-forest px-8 pt-8 pb-6">
            {/* Header */}
            <div className="flex items-center mb-6">
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
                Coming in {WHATS_NEW_VERSION}
              </span>
            </div>
            {/* Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {whatsNew.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-[16px] border border-white/10 bg-white/8 px-5 py-5"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5C147]/20 text-[11px] font-bold text-[#F5C147]">
                    {idx + 1}
                  </span>
                  <p className="text-[15px] font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-[13px] leading-5 text-white/80">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="reveal-section px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // Core pillars of every trip
          </div>
          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
              Four pillars, one
              <br />
              <span className="font-serif italic font-normal">calm flow</span>
            </h2>
            <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
              The core of Nomy — packing, tickets, AI chat and itineraries — works together so every action feeds the next.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {coreFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className="reveal-element group relative h-[520px] overflow-hidden rounded-[24px]"
                >
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-between p-8">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/16 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white backdrop-blur">
                        <Icon className="h-3.5 w-3.5 text-mint" />
                        {f.label}
                      </span>
                      <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] text-white/80 backdrop-blur-sm">
                        {f.stat}
                      </span>
                    </div>
                    <div>
                      <h3 className="max-w-md font-semibold text-[28px] leading-[1.05] tracking-tight text-white md:text-[32px]">
                        {f.title}
                      </h3>
                      <p className="mt-4 max-w-md text-[14px] leading-7 text-white/70">
                        {f.description}
                      </p>
                      <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.15em] text-mint">
                        {f.statLabel}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOMY AI */}
      <section id="nomy-ai" className="reveal-section bg-[#F0E9D9] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // Nomy AI
          </div>

          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
              Your travel brain,
              <br />
              <span className="font-serif italic font-normal">
                always context-aware
              </span>
            </h2>
            <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
              Nomy AI isn&apos;t a generic chatbot. It knows your trips, your
              tickets, the season and the area you&apos;re in — so every answer
              is about the trip you&apos;re actually taking.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">

            {/* Left: dark feature card */}
            <div className="reveal-element relative overflow-hidden rounded-[24px] bg-forest p-8 text-white md:p-10">
              {/* subtle dot grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-mint">
                <Sparkles className="h-3 w-3" />
                Nomy AI
              </span>

              <h3 className="mt-6 font-semibold text-[26px] leading-[1.1] tracking-tight md:text-[30px]">
                Ask anything about your trip.
                <br />
                Get answers that actually help.
              </h3>
              <p className="mt-4 max-w-sm text-[14px] leading-7 text-white/68">
                When to leave for the station, what is still left to pack, a
                vegetarian dinner near your stay — Nomy AI answers from your
                own trip, in seconds.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  { label: "Location aware", desc: "Knows the area you're in, if you allow it" },
                  { label: "Season & weather smart", desc: "Answers change based on when you're travelling" },
                  { label: "Trip-length tuned", desc: "Shorter trips get tighter, focused advice" },
                  { label: "Reads your tickets", desc: "Your train, coach, seat and departure time" },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                    <div>
                      <span className="text-[13px] font-semibold text-white">
                        {item.label}
                      </span>
                      <span className="text-[13px] text-white/75"> — {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: simulated chat UI */}
            <div className="reveal-element flex flex-col gap-3">

              {/* context pill */}
              <div className="flex items-center gap-2 rounded-full border border-forest/12 bg-white px-4 py-2 text-[11px] font-medium text-forest/70 shadow-soft w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-mint inline-block" />
                Goa · 3 – 5 Dec · Friends · train tonight
              </div>

              {/* chat bubbles — the app's reply style: answer first, then
                  a short list, then the question set apart */}
              {[
                {
                  role: "user",
                  text: "When should I leave for the station?"
                },
                {
                  role: "ai",
                  text: "Your Goa train leaves at 11:05 PM tonight — coach S4, seat 32. Leave home by 9:45 PM so you're on the platform with time to spare."
                },
                {
                  role: "user",
                  text: "What's still left to pack?"
                },
                {
                  role: "ai",
                  text: "31 things, but these matter most for tonight:",
                  bullets: [
                    "Phone charger and power bank",
                    "ID proof for the ticket check",
                    "Sunscreen and a beach towel"
                  ],
                  ask: "Want me to mark any of these as packed?"
                }
              ].map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-[16px] px-4 py-3 text-[13px] leading-6 ${
                      msg.role === "user"
                        ? "rounded-br-[4px] bg-forest text-white"
                        : "rounded-bl-[4px] border border-forest/10 bg-white text-forest shadow-soft"
                    }`}
                  >
                    {msg.role === "ai" && (
                      <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-mint-deep">
                        Nomy AI
                      </p>
                    )}
                    {msg.text}
                    {msg.bullets && (
                      <ul className="mt-2 space-y-1">
                        {msg.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5">
                            <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-forest/45" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {msg.ask && (
                      <p className="mt-3 border-t border-forest/10 pt-3 font-semibold">
                        {msg.ask}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {/* typing indicator */}
              <div className="flex items-center gap-1.5 rounded-[16px] rounded-bl-[4px] border border-forest/10 bg-white px-4 py-3 shadow-soft w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-forest/35 animate-bounce [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-forest/35 animate-bounce [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-forest/35 animate-bounce [animation-delay:240ms]" />
              </div>
            </div>
          </div>

          {/* stat strip */}
          <div className="reveal-element mt-10 grid grid-cols-3 gap-4 rounded-[20px] border border-forest/10 bg-white p-6 shadow-soft">
            {[
              { n: "Trip-aware", label: "Reads your trips, tickets and weather" },
              { n: "Free", label: "Daily chats — no paywall for core use" },
              { n: "India-first", label: "Answers grounded in Indian destinations" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-semibold text-[22px] leading-none tracking-tight text-forest md:text-[26px]">
                  {s.n}
                </div>
                <p className="mt-2 text-[12px] text-forest/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="reveal-section px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // How it works
          </div>
          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
              Four steps,
              <br />
              <span className="font-serif italic font-normal">
                one calm flow
              </span>
            </h2>
            <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
              From picking a destination to walking out the door — every step
              is shaped by AI context, so planning stays calm and packing stays
              smart.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="reveal-element relative flex min-h-[320px] flex-col rounded-[24px] border border-forest/10 bg-white p-8 shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/8 text-forest">
                      <Icon className="h-[22px] w-[22px]" />
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-semibold leading-tight text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[14px] leading-7 text-forest/70">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRIP TOOLS */}
      <section className="reveal-section bg-[#F0E9D9] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // Trip tools
          </div>
          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
              More tools,
              <br />
              <span className="font-serif italic font-normal">
                less friction
              </span>
            </h2>
            <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
              On top of the core features, Nomy ships a full toolkit for the
              small things that trip you up mid-journey — budgets, notes,
              checklists, and offline safety.
            </p>
          </div>

          <div className="mt-14 grid gap-3 md:grid-cols-3">
            {toolFeatures.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.title}
                  className="reveal-element rounded-[20px] border border-forest/10 bg-[#F9F4EA] p-7"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest/8 text-forest">
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-semibold text-forest">
                    {tool.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-6 text-forest/66">
                    {tool.text}
                  </p>
                </div>
              );
            })}
            <Link
              href="#whats-new"
              className="reveal-element group flex min-h-[200px] flex-col items-center justify-center gap-4 rounded-[20px] border border-dashed border-forest/25 p-7 text-center transition hover:border-forest/45 hover:bg-[#F9F4EA]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white transition group-hover:scale-105">
                <Plus className="h-8 w-8" strokeWidth={2.25} />
              </span>
              <span>
                <span className="block text-[17px] font-semibold text-forest">
                  And more
                </span>
                <span className="mt-1 block text-[13px] leading-6 text-forest/70">
                  See what&apos;s coming in {WHATS_NEW_VERSION}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="reveal-section px-6 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
            // The difference
          </div>
          <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
            <h2 className="reveal-element font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[56px]">
              One app replaces
              <br />
              <span className="font-serif italic font-normal">five</span>
            </h2>
            <p className="reveal-element max-w-lg text-[15px] leading-7 text-forest/74">
              Every Indian traveller knows this pain — Notes, Docs, WhatsApp,
              Weather, Maps. Nomy brings all of it into a single flow.
            </p>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <div className="reveal-element rounded-[22px] border border-forest/10 bg-white p-8 shadow-soft md:p-9">
              <span className="inline-block rounded-full bg-forest/8 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-forest/72">
                Before Nomy
              </span>
              <h3 className="mt-5 font-semibold text-[24px] leading-tight text-forest">
                5 apps, 3 docs, 1 forgotten jacket
              </h3>
              <ul className="mt-6 space-y-3 text-[13px] leading-6 text-forest/72">
                {[
                  "Notes — rewriting packing list every trip",
                  "Google Docs — outdated itinerary no one updates",
                  "WhatsApp — recommendations buried in a 3-week thread",
                  "Maps — no integration with your plan",
                  "Weather — doesn't talk to your packing list"
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal-element rounded-[22px] border border-forest/15 bg-forest p-8 text-white shadow-soft md:p-9">
              <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-mint">
                With Nomy
              </span>
              <h3 className="mt-5 font-semibold text-[24px] leading-tight">
                One app. Everything in place.
              </h3>
              <ul className="mt-6 space-y-3 text-[13px] leading-6 text-white/78">
                {[
                  "AI packing list built for your destination",
                  "Day-by-day itinerary in a single tap",
                  "AI chat for any travel question, anytime",
                  "Your tickets and travel-day reminders",
                  "Season & weather aware — no surprises"
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/about"
                className="button-pill mt-7 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-sm font-medium text-forest"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="reveal-section px-6 pb-24">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal-element relative overflow-hidden rounded-[24px] bg-[#F0E9D9]">
            <div className="px-6 py-24 text-center md:py-32">
              <h2 className="mx-auto max-w-[760px] font-semibold text-[40px] leading-[1.05] tracking-[-0.03em] text-forest md:text-[60px]">
                See where these features{" "}
                <span className="font-serif italic font-normal">take you</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] leading-7 text-forest/70">
                Explore 30 curated Indian destinations — each with its best places hand-picked, and packing tuned to its climate.
              </p>
              <a
                href="/destinations"
                className="button-pill mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-white"
              >
                Explore destinations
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
