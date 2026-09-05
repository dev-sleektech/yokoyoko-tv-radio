import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import BreakingNewsTicker from "@/components/BreakingNewsTicker";
import { flagBackdropStyle } from "@/lib/flag-backdrop";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col pb-9" style={flagBackdropStyle}>
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <BreakingNewsTicker />
    </div>
  );
}
