import Link from "next/link";
import { cacheLife } from "next/cache";
import BrandMark from "@/components/shared/BrandMark";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Explore Products", href: "/products" },
      { label: "Trending Products", href: "/products?sort=trending" },
      { label: "Featured Creators", href: "/creators" },
    ],
  },
  {
    title: "Sell on PixelMart",
    links: [
      { label: "Become a Seller", href: "/become-seller" },
      { label: "Seller Guidelines", href: "/seller-guidelines" },
      { label: "Seller Dashboard", href: "/seller/dashboard" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Help Center", href: "/help" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
];

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-[#25211e] text-white">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-11 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.15fr_0.8fr] lg:gap-10">
          <div className="max-w-[300px]">
            <BrandMark footer />
            <p className="mt-5 text-sm leading-6 text-[#b8afa6]">
              Your destination for discovering and selling premium digital
              creative assets.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#c8beb5] transition hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com"
                aria-label="X"
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#c8beb5] transition hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[15px]" fill="currentColor">
                  <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.45L5.53 22H2.4l7.25-8.29L1.8 2h6.4l4.43 6.95L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
                </svg>
              </a>
              <a
                href="https://dribbble.com"
                aria-label="Dribbble"
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#c8beb5] transition hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M7 4.5c4.5 4 7.5 9.5 9 15M4 9c5.5.5 10.5-1.5 14-5M4 15c4.5-3 10.5-3 16 0" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube"
                target="_blank"
                rel="noreferrer"
                className="grid size-10 place-items-center rounded-full border border-white/10 text-[#c8beb5] transition hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z" />
                </svg>
              </a>
            </div>
          </div>

          {footerGroups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-sm font-semibold tracking-wide text-white">{title}</h2>
              <ul className="mt-5 space-y-3.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-[#b8afa6] transition-colors hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#a89f96] sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} PixelMart. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
