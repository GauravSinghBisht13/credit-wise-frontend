"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "New Queries", href: "/new-queries" },
  { name: "Applications", href: "/applications" },
  { name: "Create Query", href: "/create-query" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link className="brand" href="/dashboard" aria-label="Credit Wise dashboard">
          <span className="brand__mark" aria-hidden="true">
            CW
          </span>
          <span>Credit Wise</span>
        </Link>

        <nav className="main-nav" aria-label="Primary navigation">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " nav-link--active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
