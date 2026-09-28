"use client";

import { ClipboardList, LayoutDashboard, ScanSearch, Upload } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: ClipboardList, label: "Policies", href: "/policy" },
  { icon: ScanSearch, label: "Validate", href: "/validate" },
];

export function BrandMark({ className = "brand-glyph" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className={className}>
      <path d="M4.5 12.2c4.2-2.1 8.7.6 9.3 5.6 2.1-2.7 5.2-4.1 9.1-4.1h4.5c2.6-3.7 5.5-4.8 8.4-3.5l-2.3 4.3c3 1.9 4.8 4.5 5.6 7.7l-5.7-.3c-2 3.7-5.2 5.5-9.8 5.5h-7.9c-1.3 2.5-3.1 4.1-5.5 5.4l-.4-6c-4.2-1.8-6.5-5-6.5-9.3 0-2 .4-3.8 1.2-5.3Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="29.4" cy="17.3" r="1.1" fill="currentColor" />
      <path d="m37.2 21.8 2 .1M36.7 23.9l2 .8M36.4 25.7l1.8 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  if (pathname === "/" || pathname === "/landing") return null;

  return (
    <aside className="app-sidebar" aria-label="FerretOPS workspace">
      <Link href="/dashboard" className="brand-lockup" aria-label="FerretOPS overview">
        <BrandMark />
        <span>
          <span className="brand-name block">FerretOPS</span>
          <span className="brand-caption block">Policy operations</span>
        </span>
      </Link>

      <p className="nav-group-label">Workspace</p>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map(({ icon: Icon, label, href }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className="nav-link"
              aria-current={active ? "page" : undefined}
            >
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p className="sidebar-note">Turn policy into checks that run where code changes.</p>
        <Link href="/upload" className="sidebar-action">
          <Upload size={15} aria-hidden="true" /> Add policy
        </Link>
      </div>
    </aside>
  );
}
