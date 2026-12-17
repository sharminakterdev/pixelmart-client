"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";
import BrandMark from "@/components/shared/BrandMark";
import { buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type MarketUser = {
  name: string;
  email: string;
  role: "buyer" | "seller" | "admin";
};

type NavbarProps =
  | { user?: null; onLogout?: never }
  | { user: MarketUser; onLogout: () => void };

const navigation = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  { label: "Become a Seller", href: "/become-seller" },
];

const dashboardByRole: Record<MarketUser["role"], string> = {
  buyer: "/dashboard",
  seller: "/seller/dashboard",
  admin: "/admin/dashboard",
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export default function Navbar(props: NavbarProps) {
  const user = props.user ?? null;
  const onLogout = props.onLogout;
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentUser = user;

  function signOut() {
    setMobileOpen(false);
    onLogout?.();
  }

  function renderNavigation(mobile = false) {
    return navigation.map(({ label, href }) => {
      const active = isActive(pathname, href);

      return (
        <Link
          key={href}
          href={href}
          aria-current={active ? "page" : undefined}
          onClick={() => setMobileOpen(false)}
          className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            active
              ? "text-[#d9572b]"
              : "text-[#625d57] hover:text-[#24211e]"
          } ${mobile ? "block w-full px-3.5 py-3" : ""}`}
        >
          {label}
          {active && !mobile ? (
            <span className="absolute inset-x-3 -bottom-4 h-0.5 rounded-full bg-[#ed6839]" />
          ) : null}
        </Link>
      );
    });
  }

  const initials = currentUser?.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-[#eae5dd] bg-[#fcfaf6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1240px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {renderNavigation()}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {currentUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e9e3da] bg-white py-1 pl-1 pr-3 text-sm font-semibold text-[#302c28] transition hover:border-[#d8cfc4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839]">
                <span className="grid size-8 place-items-center rounded-full bg-[#f7e6dc] text-xs font-bold text-[#bd4c27]">
                  {initials}
                </span>
                <span className="max-w-28 truncate">{currentUser.name}</span>
                <ChevronDown aria-hidden="true" size={15} />
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-60 rounded-2xl border-[#eee8df] bg-white p-2 shadow-[0_16px_40px_-20px_rgba(38,30,22,0.28)]"
              >
                <DropdownMenuLabel className="px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#292521]">
                      {currentUser.name}
                    </p>
                    <p className="truncate text-xs text-[#8b837a]">
                      {currentUser.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-[#f0ebe4]" />
                <DropdownMenuItem
                  render={
                    <Link
                      href={dashboardByRole[currentUser.role]}
                    />
                  }
                  className="min-h-10 cursor-pointer gap-2 rounded-xl px-3 py-2.5 text-sm text-[#514a43] focus:bg-[#faf7f2]"
                >
                  <LayoutDashboard aria-hidden="true" size={16} />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={signOut}
                  className="min-h-10 cursor-pointer gap-2 rounded-xl px-3 py-2.5 text-sm text-[#a7432a] focus:bg-[#fff3ee] focus:text-[#a7432a]"
                >
                  <LogOut aria-hidden="true" size={16} />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-[#514a43] transition hover:text-[#24211e]"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className={buttonVariants({
                  className:
                    "h-10 rounded-full bg-[#ed6839] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#d9572b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839]",
                })}
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="grid size-11 place-items-center rounded-xl border border-[#e9e3da] text-[#302c28] transition hover:bg-white md:hidden"
        >
          {mobileOpen ? (
            <X aria-hidden="true" size={20} />
          ) : (
            <Menu aria-hidden="true" size={20} />
          )}
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
        className="border-t border-[#eee8df] bg-[#fcfaf6] px-5 pb-5 pt-3 md:hidden"
      >
        <div className="flex flex-col gap-1">{renderNavigation(true)}</div>
        {currentUser ? (
          <div className="mt-3 border-t border-[#eee8df] pt-3">
            <p className="px-3.5 pb-2 text-sm font-semibold text-[#302c28]">
              {currentUser.name}
            </p>
            <Link
              href={dashboardByRole[currentUser.role]}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3.5 text-sm text-[#625d57] hover:bg-white"
            >
              <LayoutDashboard aria-hidden="true" size={17} />
              Dashboard
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="flex min-h-11 w-full items-center gap-2 rounded-lg px-3.5 text-left text-sm text-[#a7432a] hover:bg-white"
            >
              <LogOut aria-hidden="true" size={17} />
              Log out
            </button>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#eee8df] pt-4">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#e5ddd3] px-4 text-sm font-semibold text-[#514a43] transition hover:bg-white"
            >
              Log in
            </Link>
            <Link
              href="/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#ed6839] px-4 text-sm font-semibold text-white transition hover:bg-[#d9572b]"
            >
              Register
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
