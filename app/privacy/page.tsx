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
      "We collect only what is necessary to operate Nomy — basic profile information from Google Sign-in, the trip data you create, your device location when you use map, weather or nearby features, the messages you send to the AI assistant, and crash reports. You can also use Nomy as a guest, in which case no account is created and your data stays on your device until you choose to sign in.",
    list: [
      "Google profile basics (name, email, avatar) when you sign in",
      "Trip data — destinations, packing lists, itineraries, budgets, checklists and notes",
      "Precise device location when you use maps, weather or nearby features",
      "Messages you send to the Nomy AI assistant, and how many you send each day",
      "Crash reports and diagnostic data when the app fails"
    ]
  },
  {
    title: "How we use your information",
    body:
      "All data is used solely to operate and improve Nomy — syncing trips across devices, providing context-aware AI answers, showing nearby recommendations, and keeping the app stable. We do not profile you or build an advertising identity.",
    list: [
      "Sync trips and packing lists across your devices",
      "Provide AI travel assistance relevant to your destination",
      "Show nearby places, weather and recommendations based on your location",
      "Keep the app stable and fix issues as they arise"
    ]
  },
  {
    title: "Location, specifically",
    body:
      "Nomy requests precise location because the Explore map, live weather and nearby-place features need it to be useful. You are asked for permission first, and the app works without it — you can still plan trips, pack and chat, you just lose the location-aware parts. Your coordinates are sent to our mapping, weather and geocoding providers at the moment you use those features so they can return a result. We never write your coordinates or a location history to our database; only the place name they resolve to is used in the moment and then discarded.",
    list: [
      "Permission is requested in context, never on first launch",
      "Coordinates are used live, not logged or retained by us",
      "You can revoke location access at any time in Android settings",
      "Places you explicitly save are stored with their own coordinates — those are the place's, not yours"
    ]
  },
  {
    title: "What we don't do",
    body:
      "We avoid what most travel apps do not — no advertising, no data sales, no dark patterns, no opaque tracking.",
    list: [
      "We do not sell your personal data to any third party",
      "We do not use your data for advertising or tracking",
      "We do not store your raw GPS location or location history",
      "We do not share your trip content with other users",
      "We do not collect payment information — core features are free"
    ]
  },
  {
    title: "Third-party services",
    body:
      "Nomy relies on a small set of third-party services to deliver core features. Each receives only what that feature needs, operates under its own privacy policy, and is never granted access beyond it. Some are outside India, so your data may be processed abroad.",
    list: [
      "Google (Firebase Auth, Cloud Firestore, Crashlytics, Maps and Places) — sign-in, cloud sync, crash reporting, maps and place search",
      "Groq — powers the AI assistant; receives your message plus relevant trip, weather and location-name context",
      "OpenWeatherMap — receives coordinates to return local weather",
      "OpenStreetMap (Nominatim, Overpass) and Wikipedia — receive coordinates or place names to resolve place details",
      "Unsplash — receives destination keywords to return background imagery"
    ]
  },
  {
    title: "Data retention & deletion",
    body:
      "Your data is kept only while your account is active. You can delete your account and all associated data at any time from Profile → Settings inside the app. Deletion removes your trips, itineraries, saved places, checklists, notes, budgets, AI usage records and feedback from our servers, clears the local copy on your device, and deletes your sign-in account itself. It is permanent and cannot be undone."
  },
  {
    title: "Children",
    body:
      "Nomy is not intended for users under 18. Under India's Digital Personal Data Protection Act, 2023, processing a child's personal data requires verifiable consent from a parent or legal guardian, and we are not currently set up to obtain it. We therefore do not knowingly collect data from anyone under 18. If you believe a minor has provided personal information, contact us and we will remove it promptly."
  },
  {
    title: "Your rights",
    body:
      "You can access and correct your profile and trip data directly in the app, export nothing you did not create, and erase everything through in-app account deletion. If you would like a copy of your data, or have a grievance about how it has been handled, write to us at the address below and we will respond within 30 days."
  },
  {
    title: "Updates & contact",
    body:
      "We may update this policy as the app evolves. The effective date at the top always reflects the latest version. For questions, data requests or deletion help, reach out through the contact page or email hello@nomy.app."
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
            <div className="reveal-element text-[11px] font-medium uppercase tracking-[0.2em] text-forest/58">
              // Legal
            </div>
            <div className="mt-5 grid gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
              <h1 className="reveal-element font-semibold text-[44px] leading-[1.02] tracking-[-0.03em] text-forest md:text-[76px]">
                Privacy
                <br />
                <span className="font-serif italic font-normal">policy</span>
              </h1>
              <div className="reveal-element">
                <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-forest/55">
                  Effective date · August 1, 2026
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
                  <span className="text-xs font-medium tracking-[0.15em] text-forest/45 md:pt-1">
                    0{idx + 1}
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
