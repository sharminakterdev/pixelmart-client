import Link from "next/link";

type BrandMarkProps = {
  footer?: boolean;
};

export default function BrandMark({ footer = false }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label="PixelMart home"
      className={`inline-flex w-fit items-center gap-2.5 ${footer ? "text-white" : "text-[#24211e]"}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="size-9 shrink-0"
        fill="none"
      >
        <rect x="1" y="1" width="38" height="38" rx="12" fill="#F36F3D" />
        <path
          d="M11 11h8v8h-8zm10 0h8v8h-8zm-10 10h8v8h-8zm10 0h8v8h-8z"
          fill="white"
        />
        <path d="M19 19h2v2h-2z" fill="#F36F3D" />
      </svg>
      <span className="text-[1.25rem] font-bold tracking-[-0.055em]">
        Pixel<span className={footer ? "text-[#ff956c]" : "text-[#ed6839]"}>Mart</span>
      </span>
    </Link>
  );
}
