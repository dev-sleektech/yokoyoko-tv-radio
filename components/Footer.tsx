import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";
import { SITE_NAME, SITE_SHORT_NAME, SITE_DESCRIPTION, COMPANY_LEGAL_NAME } from "@/lib/constants";
import SocialLinks from "@/components/SocialLinks";
import StoreBadges from "@/components/StoreBadges";

export default async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Image src="/mark.png" alt={SITE_NAME} width={66} height={50} className="mb-3 h-12 w-auto rounded-md" />
          <p className="text-sm leading-relaxed text-foreground/60">{SITE_DESCRIPTION}</p>
          <div className="mt-5">
            <SocialLinks
              youtube={settings.youtube}
              instagram={settings.instagram}
              x={settings.x}
              facebook={settings.facebook}
            />
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground/80">Explore</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li><Link href="/schedule" className="hover:text-foreground">Program Schedule</Link></li>
            <li><Link href="/podcasts" className="hover:text-foreground">Podcast Episodes</Link></li>
            <li><Link href="/news" className="hover:text-foreground">News & Blog</Link></li>
            <li><Link href="/advertise" className="hover:text-foreground">Advertise With Us</Link></li>
            <li><Link href="/foundation" className="hover:text-foreground">YokoYoko TV Foundation</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground/80">Contact</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li>{settings.address}</li>
            <li>{settings.contactEmail}</li>
            <li>{settings.contactPhone}</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground/80">Download Our App</h4>
          <p className="mb-3 text-sm text-foreground/60">
            Stream {SITE_SHORT_NAME} on the go, coming soon to Android and iOS.
          </p>
          <StoreBadges size="sm" align="start" />
        </div>
      </div>

      <div className="border-t border-border px-5 py-5 text-center text-xs text-foreground/45">
        © {new Date().getFullYear()} {COMPANY_LEGAL_NAME}. All rights reserved. Designed and built by{" "}
        <a href="https://www.dev-sleektech.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          Dev-Sleek Technologies
        </a>
        .
      </div>
    </footer>
  );
}
