import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Settings, Image as ImageIcon, LogOut, LayoutDashboard } from "lucide-react";
import "./admin.css"; // We'll create a basic css for admin

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();

  if (!session) {
    redirect("/api/auth/signin?callbackUrl=/admin");
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>Optik Admin</h2>
        </div>
        <nav className="admin-nav">
          <Link href="/admin" className="admin-nav-link">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/admin/settings" className="admin-nav-link">
            <Settings className="w-5 h-5" />
            Home Page
          </Link>
          <Link href="/admin/about" className="admin-nav-link">
            <Settings className="w-5 h-5" />
            About Page
          </Link>
          <Link href="/admin/team" className="admin-nav-link">
            <ImageIcon className="w-5 h-5" />
            Team Members
          </Link>
          <Link href="/admin/services" className="admin-nav-link">
            <Settings className="w-5 h-5" />
            Services Page
          </Link>
          <Link href="/admin/contact" className="admin-nav-link">
            <Settings className="w-5 h-5" />
            Contact Page
          </Link>
          <Link href="/admin/portfolio-page" className="admin-nav-link">
            <Settings className="w-5 h-5" />
            Portfolio Page
          </Link>
          <Link href="/admin/portfolio" className="admin-nav-link">
            <ImageIcon className="w-5 h-5" />
            Portfolio Items
          </Link>
          <Link href="/api/auth/signout" className="admin-nav-link mt-auto">
            <LogOut className="w-5 h-5" />
            Sign Out
          </Link>
        </nav>
      </aside>
      <main className="admin-content">
        <header className="admin-header">
          <h1>Welcome, {session.user?.name || "Admin"}</h1>
        </header>
        <div className="admin-body">{children}</div>
      </main>
    </div>
  );
}
