
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import BrandMark from "@/components/shared/BrandMark";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Explore Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Become a Seller", href: "/become-seller" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111a32]/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">

      {/* Main Navbar */}
      <div className="mx-auto grid h-[76px] max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <div className="justify-self-start">
          <BrandMark />
        </div>

        {/* Center Navigation */}
        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors duration-300 ${
                  active
                    ? "text-[#ff8152]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#ff8152] transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Auth Buttons */}
        <div className="hidden items-center justify-self-end gap-3 md:flex">
          <Link
            href="/signin"
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff8152] to-[#f45e32] px-6 py-2.5 text-[13px] font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-orange-500/30"
          >
           Register
            <ChevronRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="col-start-3 justify-self-end rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10 md:hidden"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`grid overflow-hidden transition-all duration-300 md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-white/10 bg-[#111a32] px-5 pb-6 pt-4">

            <nav className="flex flex-col gap-1">
              {navigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition ${
                      active
                        ? "bg-orange-500/10 text-[#ff8152]"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item.label}
                    <ChevronRight size={16} />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Auth Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <Link
                href="/signin"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-center rounded-full border border-white/15 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Log in
              </Link>

              <Link
                href="/signup"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-[#ff8152] to-[#f45e32] text-sm font-bold text-white transition hover:brightness-110"
              >
          Register
              </Link>
            </div>

          </div>
        </div>
      </div>

    </header>
  );
}
