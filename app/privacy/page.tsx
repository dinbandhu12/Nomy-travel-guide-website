import Link from "next/link";
import type { Metadata } from "next";
import PageNav from "@/components/page-nav";
import PageFooter from "@/components/page-footer";
import SmoothScroll from "@/components/smooth-scroll";

export const metadata: Metadata = {
  title: "Privacy Policy — Nomy",
  description: "How Nomy collects, uses, and protects your data."
};

const sections = [
  {
    title: "Information we collect",
    body:
      "We collect only what Nomy needs to work. Every Nomy user has an account — you sign in with Google or with your phone number — so your trips can be kept safe and synced.",
    list: [
      "Account basics — your name, and your email (Google sign-in) or phone number (phone sign-in)",
      "Trip data you create — destinations, dates, who's travelling, packing lists, itineraries, budgets, checklists, notes, saved places and shopping lists",
      "Journey details you enter — train or flight numbers, PNR, seat, times and the status you type in. Nomy does not fetch these from railways or airlines",
      "Your device location, when you allow it",
      "Messages you send to Nomy AI, and how many you send each day",
      "Crash reports and diagnostic data when the app fails"
    ]
  },
  {
    title: "What stays on your phone",
    body:
      "Some things never leave your device. We cannot see them, and uninstalling the app or deleting your account removes them.",
    list: [
      "Your Nomy AI chat history — stored on your phone in encrypted storage, not on our servers",
      "Ticket files you attach (PDFs, photos) — Nomy keeps a copy inside the app on your phone; only the ticket details you typed are synced",
      "A cached copy of your trips and packing lists, so they work offline",
      "Trip reminders and travel-day notifications — scheduled on your phone, not sent from a server"
    ]
  },
  {
    title: "How we use your information",
    body:
      "Your data is used only to run Nomy — syncing trips across your devices, answering your questions in Nomy AI, showing weather and places around you, reminding you about trips, and keeping the app stable. We do not profile you or build an advertising identity.",
    list: [
      "Sync your trips and lists across your devices",
      "Give Nomy AI the context it needs to answer about your trip",
      "Show weather and places based on where you are",
      "Remind you before a trip and on travel days",
      "Find and fix crashes"
    ]
  },
  {
    title: "Location, specifically",
    body:
      "Nomy asks for location once, on a screen that explains why, the first time you open the app. Saying no is fine — you can still plan trips, pack and chat; you just lose local weather, the map's 'you are here' and location-aware answers. When a feature needs it, your coordinates are sent to the weather and map providers below so they can return a result. We never write your coordinates or a location history to our database.",
    list: [
      "Asked once at first launch, with an explanation — and you can say no",
      "Coordinates are used live, not stored by us",
      "Nomy AI receives the name of your area (for example, a town), not your coordinates",
      "You can turn location off at any time in Android settings",
      "Places you choose to save keep their own coordinates — the place's, not yours"
    ]
  },
  {
    title: "What Nomy AI sees",
    body:
      "To answer about your trip, each message you send to Nomy AI goes to our AI provider together with relevant context from your account. It does not include your name, email or phone number.",
    list: [
      "Your message and the recent conversation",
      "Your trips — destinations, dates, who's going, packing progress and itinerary",
      "Your journey details — train or flight number, PNR, seat and times",
      "The name of your area, the local weather and nearby places, if location is on"
    ]
  },
  {
    title: "Voice input",
    body:
      "When you tap the microphone in Nomy AI, your speech is turned into text by your phone's built-in speech recognition service (on most Android phones this is Google's). The audio goes to that service, not to us; Nomy only receives the text, which you can edit before sending."
  },
  {
    title: "What we don't do",
    body:
      "No advertising, no data sales, no dark patterns, no hidden tracking.",
    list: [
      "We do not sell your personal data to anyone",
      "We do not use your data for advertising",
      "We do not store your GPS location or a location history",
      "We do not share your trips with other users",
      "We do not collect payment information"
    ]
  },
  {
    title: "Third-party services",
    body:
      "Nomy uses a small set of services to deliver its features. Each receives only what its feature needs and works under its own privacy policy. Some are outside India, so your data may be processed abroad.",
    list: [
      "Google Firebase (Authentication, Cloud Firestore, Crashlytics) — sign-in, cloud sync of your trips, crash reports",
      "Google Maps — the map you see in the app",
      "Groq — runs Nomy AI; receives what is listed under 'What Nomy AI sees'",
      "OpenWeatherMap — receives coordinates or a place name to return weather",
      "OpenStreetMap (Nominatim, Overpass) and Wikipedia — receive coordinates or place names to find place names and details",
      "Unsplash — receives destination names to return photos"
    ]
  },
  {
    title: "Data retention & deletion",
    body:
      "Your data is kept while your account is active. You can delete your account at any time in the app: Settings → tap your profile → Delete Account. This removes your trips, journeys and ticket details, itineraries, packing lists, saved places, shopping lists, budgets, checklists, notes, AI usage records and feedback from our servers, clears the app's data on your phone, and deletes your sign-in account. It is permanent and cannot be undone."
  },
  {
    title: "Children",
    body:
      "Nomy is not intended for users under 18. Under India's Digital Personal Data Protection Act, 2023, processing a child's personal data requires verifiable consent from a parent or legal guardian, and we are not currently set up to obtain it. We therefore do not knowingly collect data from anyone under 18. If you believe a minor has provided personal information, contact us and we will remove it promptly."
  },
  {
    title: "Your rights",
    body:
      "You can see and correct your profile and trip data directly in the app, and erase everything through in-app account deletion. If you would like a copy of your data, or have a grievance about how it has been handled, write to us at the address below and we will respond within 30 days."
  },
  {
    title: "Updates & contact",
    body:
      "We may update this policy as the app changes. The effective date at the top always shows the latest version. For questions, data requests or deletion help, reach out through the contact page or email hello@nomy.app."
  }
];

export default function PrivacyPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#F4EFE6] text-forest">
        <PageNav />

        {/* HERO */}
        <section className="reveal-section px-6 pb-20 pt-20 md:pb-28 md:pt-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/70">
              // Legal
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h1 className="reveal-element font-semibold text-[44px] leading-[1.02] tracking-[-0.03em] text-forest md:text-[76px]">
                Privacy
                <br />
                <span className="font-serif italic font-normal">policy</span>
              </h1>
              <div className="reveal-element">
                <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-forest/70">
                  Effective date · December 2, 2026
                </p>
                <p className="mt-5 max-w-lg text-[15px] leading-7 text-forest/74">
                  Your privacy matters to us. This page explains what data Nomy
                  collects, why we collect it, and how we keep it safe. We will
                  never sell your data or use it for advertising.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="reveal-section px-6 pb-24 md:pb-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="border-t border-forest/15">
              {sections.map((section, idx) => (
                <div
                  key={section.title}
                  className="reveal-element grid gap-6 border-b border-forest/15 py-10 md:grid-cols-[1fr_2fr] md:gap-16 md:py-12"
                >
                <div className="flex items-start gap-4">
                  <span className="text-xs font-medium tracking-[0.15em] text-forest/70 md:pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-semibold text-[22px] leading-tight tracking-tight text-forest">
                    {section.title}
                  </h2>
                </div>
                <div>
                  <p className="text-[14px] leading-7 text-forest/72">
                    {section.body}
                  </p>
                  {section.list && (
                    <ul className="mt-5 space-y-3">
                      {section.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[13px] leading-6 text-forest/72"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="reveal-element mt-10 rounded-[22px] border border-forest/10 bg-[#F9F4EA] p-8 md:p-10">
            <p className="text-[14px] leading-7 text-forest/72">
              Questions or any requests?{" "}
              <Link
                href="/contact"
                className="font-medium text-forest underline underline-offset-4"
              >
                Contact us here
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

        <PageFooter />
      </div>
    </SmoothScroll>
  );
}
