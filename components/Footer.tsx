import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/data";
import SocialLinks from "@/components/SocialLinks";
import StoreBadges from "@/components/StoreBadges";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <Image
            src="/mark.png"
            alt={site.name}
            width={66}
            height={50}
            className="mb-3 h-12 w-auto rounded-md"
          />
          <p className="text-sm text-foreground/60">{site.description}</p>
          <div className="mt-4">
            <SocialLinks />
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
            <li>{site.contact.address}</li>
            <li>{site.contact.email}</li>
            <li>{site.contact.phone}</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground/80">Download Our App</h4>
          <p className="mb-3 text-sm text-foreground/60">
            Stream {site.shortName} on the go — coming soon to Android and iOS.
          </p>
          <StoreBadges size="sm" align="start" />
        </div>
      </div>

      <div className="border-t border-border px-5 py-5 text-center text-xs text-foreground/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
