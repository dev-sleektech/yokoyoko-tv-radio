import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/admin-session";
import LogoutButton from "@/components/admin/LogoutButton";
import { ADMIN_SECTIONS } from "@/components/admin/nav-config";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  // Defense-in-depth alongside middleware.ts, which only guards page navigation.
  const session = await verifySession((await cookies()).get(SESSION_COOKIE_NAME)?.value);
  if (!session) redirect("/admin/login");

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-56 shrink-0 border-r border-border bg-surface md:block">
        <div className="flex h-full flex-col p-4">
          <Link href="/admin" className="mb-6 block px-2 text-sm font-semibold tracking-tight">
            YokoYoko Admin
          </Link>
          <nav className="flex-1 space-y-1">
            {ADMIN_SECTIONS.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground/70 transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${section.dotClass}`} />
                {section.label}
              </Link>
            ))}
          </nav>
          <div className="border-t border-border px-2 pt-4">
            <LogoutButton />
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-3 md:hidden">
          <span className="text-sm font-semibold">YokoYoko Admin</span>
          <LogoutButton />
        </header>
        <main className="mx-auto max-w-5xl px-5 py-8">{children}</main>
      </div>
    </div>
  );
}
