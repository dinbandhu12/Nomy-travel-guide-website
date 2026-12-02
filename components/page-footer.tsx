import Image from "next/image";
import Link from "next/link";
import { APK_URL, footerLinks } from "@/lib/data";

export default function PageFooter() {
  return (
    <footer className="bg-[#F4EFE6] px-6 pb-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 border-t border-forest/15 pt-12 md:flex md:justify-between md:gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/branding/nomy-logo.png"
                alt="Nomy"
                width={32}
                height={32}
                className="h-10 w-10 rounded-[12px] shadow-[0_2px_10px_rgba(5,48,95,0.14)]"
              />
              <span className="text-[22px] font-semibold tracking-tight text-forest">
                nomy
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-forest/70">
              Your AI travel companion for India. <br /> Travel light. Travel smart.
            </p>
          </div>
          {Object.entries(footerLinks).map(([label, links]) => (
            <div key={label}>
              <p className="text-[12px] font-medium uppercase tracking-[0.15em] text-forest/70">
                {label}
              </p>
              <div className="mt-5 space-y-3">
                {links.map((link) => {
                  const href =
                    link === "Privacy Policy"
                      ? "/privacy"
                      : link === "Terms of Service"
                      ? "/terms"
                      : link === "Contact"
                      ? "/contact"
                      : link === "Features"
                      ? "/features"
                      : link === "Destinations"
                      ? "/destinations"
                      : link === "About Us"
                      ? "/about"
                      : link === "Download"
                      ? APK_URL
                      : link === "How It Works"
                      ? "/features#how-it-works"
                      : "#";
                  const cls =
                    "block text-[13px] font-medium text-forest/72 transition hover:font-semibold hover:text-forest";
                  return href.startsWith("/") ? (
                    <Link key={link} href={href} className={cls}>
                      {link}
                    </Link>
                  ) : (
                    <a key={link} href={href} className={cls}>
                      {link}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-forest/15 pt-6 text-[12px] text-forest/70 md:flex-row md:items-center">
          <span>© 2026 Nomy — Travel Light. Travel Smart.</span>
          <span>Made with ♥ in India · Available free on Android</span>
        </div>
      </div>
    </footer>
  );
}
