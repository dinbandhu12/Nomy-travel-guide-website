import {
  Backpack,
  Compass,
  MapPinned,
  Sparkles,
  WifiOff
} from "lucide-react";

export const navItems = ["About", "Features", "Destinations", "Contact"];

export const APP_VERSION = "v1.4.0";

export const APK_URL =
  "https://github.com/dinbandhu12/nomy-app-releases/releases/download/v1.4.0/nomy-v1.4.0.apk";

export const WHATS_NEW_VERSION = "v1.6";

export const whatsNew = [
  {
    title: "Journeys & tickets",
    text: "Add your train or flight once — PNR, coach, seat and times — and keep the ticket with it. It opens from Home in one tap."
  },
  {
    title: "Travel-day reminders",
    text: "A nudge the night before, before you leave and before you arrive. Scheduled on your phone, so they work without signal."
  },
  {
    title: "A Home that knows your day",
    text: "The weather card shows the real sky outside, and on a travel day your train sits right on Home."
  },
  {
    title: "Packing by who's going",
    text: "Solo, couple, friends, family or work — the list changes with the group and tells you what it was built for."
  },
  {
    title: "Nomy AI reads your tickets",
    text: "Ask \"when does my train leave?\" and get your train, coach and seat — not a search result."
  },
  {
    title: "Search everything",
    text: "Trips, packing items, places and settings, all from one search bar on Home."
  }
];

export const workflowFeatures = [
  {
    title: "AI packing reasoning that adapts to destination and trip length"
  },
  {
    title: "Deterministic logic for curated lists that follow real travel rules"
  },
  {
    title: "Packing, plans, tickets and an AI that knows your trip — in one flow"
  }
];

export const useCases = [
  {
    title: "Smart Packing",
    description:
      "Auto-curated lists built around destination, trip type, weather, and duration no manual entries.",
    stat: "Built for who's going",
    icon: Backpack
  },
  {
    title: "Journeys & Tickets",
    description:
      "Add your train or flight once — PNR, seat, times. Nomy reminds you the night before and on the day.",
    stat: "Train and flight, in one place",
    icon: Compass
  },
  {
    title: "AI Travel Chat",
    description:
      "Ask about food, safety, timing or your own train — Nomy AI knows your trips, tickets and the weather where you are.",
    stat: "Knows your trip, not just the place",
    icon: Sparkles
  },
  {
    title: "Trip Planner",
    description:
      "Every trip sorted by its dates — on now, coming up, later. Day-by-day plans you can edit.",
    stat: "As many trips as you like",
    icon: MapPinned
  },
  {
    title: "Offline Ready",
    description:
      "Packing lists and saved trips stay accessible when network drops built for real India travel.",
    stat: "100% offline packing",
    icon: WifiOff
  }
];

export const realWorldCards = [
  {
    label: "GOA",
    title: "Beach trips, simplified with AI-driven prep",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "RAJASTHAN",
    title: "Desert itineraries without the planning chaos",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "KERALA",
    title: "Backwaters and food trails, packed for the humidity",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80"
  },
  {
    label: "HIMALAYAS",
    title: "High altitude trips packed smart and light",
    image:
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80"
  }
];

export const impactFeatures = [
  {
    title: "Plans and packing, ready to use",
    text: "Nomy reasons over destination, season, trip length and who's going to build a packing list and a day-by-day plan."
  },
  {
    title: "Your trip, in one place",
    text: "Dates, tickets, packing, budget, checklist and notes sit together — and Nomy AI can read all of it when you ask."
  },
  {
    title: "Useful on the day",
    text: "Reminders the night before and before you leave, your ticket one tap from Home, and packing that works offline."
  }
];

export const impactStats = [
  {
    name: "Speed",
    text: "A full packing list and a day-by-day plan in seconds — no typing out lists, no friction."
  },
  {
    name: "Coverage",
    text: "Built for every Indian travel style beach, mountain, city, religious, adventure, business."
  },
  {
    name: "Free",
    text: "Core features always free on Android. Premium unlocks unlimited AI chat and advanced tools."
  }
];

export const faqs = [
  {
    q: "Is Nomy free?",
    a: "Yes. Packing, trip planning, tickets and reminders are free. Nomy AI is free with a daily limit; a premium plan with unlimited chat is planned."
  },
  {
    q: "Does it work without internet?",
    a: "Your trips and packing lists work offline. Nomy AI, weather and the map need a connection."
  },
  {
    q: "Which destinations are supported?",
    a: "Anywhere in India. 30 popular destinations come with their best places hand-picked; for anywhere else — a fort, a village, a forest — type the name or drop a pin on the map."
  },
  {
    q: "How does the AI know about my destination?",
    a: "Nomy AI reads your trips, your tickets, the weather and the area you're in, so answers are about your trip — not generic travel advice."
  },
  {
    q: "Is my data safe?",
    a: "Your trips sync through Google Firebase, your AI chat history stays encrypted on your phone, and we never sell your data. The privacy policy lists exactly what goes where."
  }
];

export const travelerCard = {
  name: "Goa · family trip",
  role: "Train from Mumbai",
  location: "Mumbai → Goa",
  trip: "3 — 5 Dec",
  summary:
    "Your dates and who's going, your train (coach S4, seat 32, leaves 23:05), the 31 things still to pack, and the weather in Goa. So \"when should I leave for the station?\" gets an answer about your trip."
};

export const footerLinks = {
  Overview: ["Features", "Destinations", "How It Works", "Download"],
  Company: ["About Us", "Contact"],
  "News & Policies": ["Privacy Policy", "Terms of Service"],
  Social: ["Instagram", "Facebook", "LinkedIn", "Twitter"]
};

