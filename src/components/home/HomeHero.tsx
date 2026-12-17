"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Check,
  Search,
  Shapes,
  Sparkles,
  Star,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const riseIn = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function HomeHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#fcfaf6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-52 top-10 -z-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(244,178,132,0.16)_0%,rgba(252,250,246,0)_68%)]"
      />
      <div className="mx-auto grid min-h-[680px] max-w-[1240px] items-center gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[710px] lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 lg:px-10 lg:py-20">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          transition={{ staggerChildren: reduceMotion ? 0 : 0.12 }}
          className="relative z-10 mx-auto w-full max-w-[620px] lg:mx-0"
        >
          <motion.div
            variants={riseIn}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f0d7c8] bg-white/80 px-3.5 py-2 text-xs font-semibold tracking-[0.01em] text-[#a64c2b] shadow-[0_3px_12px_-9px_rgba(105,54,30,0.35)]"
          >
            <Sparkles aria-hidden="true" size={14} className="text-[#ed6839]" />
            Your Creative Marketplace
          </motion.div>

          <motion.h1
            variants={riseIn}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="max-w-[660px] text-[clamp(2.8rem,6.1vw,5.25rem)] font-semibold leading-[1.04] tracking-[-0.065em] text-[#25211e]"
          >
            Find the Digital Assets.{" "}
            <span className="text-[#e76a3d]">Build Something Amazing.</span>
          </motion.h1>

          <motion.p
            variants={riseIn}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-6 max-w-[540px] text-base leading-7 text-[#746d65] sm:text-lg sm:leading-8"
          >
            Discover premium website templates, UI kits, graphics, illustrations,
            and creative resources to bring your ideas to life.
          </motion.p>

          <motion.form
            variants={riseIn}
            transition={{ duration: 0.55, ease: "easeOut" }}
            action="/products"
            method="get"
            role="search"
            className="mt-8 flex min-h-[64px] w-full max-w-[590px] items-center gap-3 rounded-2xl border border-[#e9e2d9] bg-white p-2 pl-4 shadow-[0_12px_36px_-24px_rgba(53,38,26,0.35)] transition focus-within:border-[#e6a184] focus-within:ring-4 focus-within:ring-[#ed6839]/10"
          >
            <Search aria-hidden="true" size={20} className="shrink-0 text-[#9a9188]" />
            <input
              type="search"
              name="search"
              required
              aria-label="Search digital products"
              placeholder="Search templates, UI kits, graphics..."
              className="min-w-0 flex-1 bg-transparent text-sm text-[#302c28] outline-none placeholder:text-[#a39a91] sm:text-[15px]"
            />
            <button
              type="submit"
              aria-label="Search products"
              className={buttonVariants({
                className:
                  "h-11 min-h-11 shrink-0 gap-2 rounded-xl bg-[#ed6839] px-4 text-sm font-semibold text-white transition hover:bg-[#d9572b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839] sm:px-5",
              })}
            >
              <span className="hidden sm:inline">Search</span>
              <ArrowRight aria-hidden="true" size={17} className="sm:hidden" />
              <ArrowRight aria-hidden="true" size={16} className="hidden sm:block" />
            </button>
          </motion.form>

          <motion.div
            variants={riseIn}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/products"
                className={buttonVariants({
                  className:
                    "h-12 min-h-12 gap-2 rounded-full bg-[#25211e] px-6 text-sm font-semibold text-white shadow-[0_6px_18px_-10px_rgba(37,33,30,0.7)] transition-colors hover:bg-[#403a35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25211e]",
                })}
              >
                Explore products
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </motion.div>
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href="/become-seller"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "h-12 min-h-12 gap-2 rounded-full border-[#e7dfd5] bg-white/70 px-6 text-sm font-semibold text-[#514a43] transition-colors hover:border-[#d6c9bc] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839]",
                })}
              >
                Become a seller
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={riseIn}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-9 flex items-center gap-3 text-xs text-[#847b72]"
          >
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid size-7 place-items-center rounded-full border-2 border-[#fcfaf6] bg-[#e6bda8] text-[9px] font-bold text-[#754a36]">A</span>
              <span className="grid size-7 place-items-center rounded-full border-2 border-[#fcfaf6] bg-[#d7d1bc] text-[9px] font-bold text-[#5b5946]">M</span>
              <span className="grid size-7 place-items-center rounded-full border-2 border-[#fcfaf6] bg-[#c4d2cb] text-[9px] font-bold text-[#426051]">J</span>
            </div>
            <span>
              <strong className="font-semibold text-[#443e38]">10,000+</strong>{" "}
              creators finding their spark
            </span>
          </motion.div>
        </motion.div>

        <div
          role="img"
          aria-label="A preview of website templates, UI kits, illustrations, and 3D assets"
          className="relative mx-auto mt-3 aspect-[1.04/1] w-full max-w-[590px] sm:mt-0 lg:ml-auto"
        >
          <div aria-hidden="true" className="absolute inset-[8%] rounded-[36%] bg-[#f4eee4]" />
          <div aria-hidden="true" className="absolute left-[13%] top-[15%] size-3 rounded-full bg-[#ed6839]/70" />
          <div aria-hidden="true" className="absolute right-[13%] top-[21%] size-2 rounded-full bg-[#d2aa84]" />
          <div aria-hidden="true" className="absolute bottom-[13%] right-[17%] size-4 rounded-full border border-[#d6b7a0]" />

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[18%] top-[13%] w-[62%] overflow-hidden rounded-[22px] border border-white/80 bg-white p-2.5 shadow-[0_24px_70px_-35px_rgba(56,42,30,0.45)] sm:left-[21%] sm:top-[12%] sm:w-[59%]"
          >
            <div className="overflow-hidden rounded-[15px] bg-[#f1e8dc]">
              <div className="flex h-7 items-center gap-1.5 border-b border-[#e7ddd0] bg-white px-3">
                <i className="size-1.5 rounded-full bg-[#ed9b7c]" />
                <i className="size-1.5 rounded-full bg-[#e8c67d]" />
                <i className="size-1.5 rounded-full bg-[#9cc1a4]" />
                <span className="ml-auto h-1.5 w-12 rounded-full bg-[#eee8df]" />
              </div>
              <div className="relative min-h-[230px] overflow-hidden bg-[linear-gradient(145deg,#d9e2d3_0%,#e8d8c8_52%,#bdc9b8_100%)] p-4 sm:min-h-[270px] sm:p-5">
                <div className="absolute -right-7 top-8 size-36 rounded-full bg-[#d49d76]/30 blur-[1px]" />
                <div className="relative z-10 max-w-[75%]">
                  <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-[#6c735f]">Studio / No. 04</span>
                  <div className="mt-4 h-3 w-24 rounded-full bg-[#384337]/85 sm:w-32" />
                  <div className="mt-2 h-2 w-20 rounded-full bg-[#596451]/50 sm:w-24" />
                  <div className="mt-5 inline-flex h-6 items-center rounded-full bg-[#384337] px-3 text-[7px] font-semibold text-white">Discover the edit</div>
                </div>
                <div className="absolute bottom-0 right-[11%] h-[52%] w-[34%] rounded-t-[45%] bg-[linear-gradient(160deg,#e9c7a6,#a97759)]">
                  <div className="absolute -left-5 top-6 h-[72%] w-[95%] rounded-t-[48%] bg-[linear-gradient(155deg,#ede4d3,#b3b99e)]" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-[17%] bg-[#b3b99e]/45" />
              </div>
              <div className="flex items-center justify-between px-2.5 py-2">
                <span className="text-[10px] font-semibold text-[#39342f] sm:text-xs">Solace — Webflow template</span>
                <span className="text-[9px] font-semibold text-[#d65d33] sm:text-[10px]">$38</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute right-[2%] top-[17%] z-10 w-[37%] rounded-2xl border border-white bg-white p-3 shadow-[0_16px_40px_-24px_rgba(56,42,30,0.5)] sm:right-[1%] sm:w-[34%]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold text-[#49423c] sm:text-[10px]">UI Starter Kit</span>
              <span className="grid size-5 place-items-center rounded-full bg-[#fff1e9] text-[#df693e]"><Shapes aria-hidden="true" size={11} /></span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              <span className="h-8 rounded-md bg-[#ed6839]" />
              <span className="h-8 rounded-md bg-[#d9e4dc]" />
              <span className="h-8 rounded-md bg-[#e8d7c2]" />
              <span className="col-span-2 h-5 rounded-md bg-[#f3f0eb]" />
              <span className="h-5 rounded-md bg-[#ece7e0]" />
            </div>
            <div className="mt-2.5 flex items-center gap-1 text-[8px] text-[#7d756d]">
              <Star aria-hidden="true" size={10} className="fill-[#edaa45] text-[#edaa45]" />
              4.9 <span className="text-[#b2aaa1]">· 2.4k uses</span>
            </div>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5.7, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
            className="absolute bottom-[15%] left-[3%] z-20 w-[39%] rounded-2xl border border-white bg-white p-2.5 shadow-[0_18px_42px_-25px_rgba(56,42,30,0.48)] sm:left-[3%] sm:w-[35%] sm:p-3"
          >
            <div className="relative grid h-24 place-items-center overflow-hidden rounded-xl bg-[#f7e6dc] sm:h-28">
              <span aria-hidden="true" className="absolute -left-2 top-5 size-10 rounded-full bg-[#e9b395]/70" />
              <span aria-hidden="true" className="absolute bottom-0 right-2 size-14 rounded-t-full bg-[#a7b6a4]" />
              <svg aria-hidden="true" viewBox="0 0 88 88" className="relative z-10 size-[4.5rem] sm:size-20">
                <path d="M43 69c0-22 4-36 19-51" fill="none" stroke="#66775f" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M49 51c-15 0-22-8-22-19 13 0 21 6 22 19Zm8-18c0-12 6-20 17-22 0 13-6 20-17 22Zm-7 27c10-11 20-11 28-5-8 9-17 11-28 5Z" fill="#8fa083" />
                <circle cx="30" cy="27" r="7" fill="#e99a75" />
                <circle cx="23" cy="37" r="6" fill="#e7bd77" />
                <circle cx="37" cy="38" r="6" fill="#d77b62" />
                <circle cx="30" cy="39" r="4" fill="#735141" />
              </svg>
              <span className="absolute right-2 top-2 rounded-full bg-white/80 px-2 py-1 text-[8px] font-medium text-[#765447]">Botanical set</span>
            </div>
            <div className="flex items-center justify-between px-0.5 pt-2">
              <span className="text-[9px] font-semibold text-[#49423c] sm:text-[10px]">Illustration pack</span>
              <ArrowUpRight aria-hidden="true" size={13} className="text-[#9b8c7e]" />
            </div>
          </motion.div>

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 7, 0], rotate: [3, 5, 3] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut", delay: 0.25 }}
            className="absolute bottom-[9%] right-[5%] z-20 w-[34%] rounded-2xl border border-white bg-white p-2.5 shadow-[0_16px_42px_-24px_rgba(56,42,30,0.48)] sm:right-[7%] sm:w-[31%] sm:p-3"
          >
            <div className="relative grid h-20 place-items-center overflow-hidden rounded-xl bg-[#dbe4e6] sm:h-24">
              <span className="absolute left-2 top-2 size-12 rounded-full bg-white/30 blur-md" />
              <div className="relative size-12 rounded-[35%] bg-[linear-gradient(140deg,#c3d6d5,#7d9d9a_52%,#536d71)] shadow-[inset_-6px_-8px_14px_rgba(40,58,65,0.35),inset_5px_4px_12px_rgba(255,255,255,0.65),0_8px_15px_rgba(67,89,93,0.25)] sm:size-14">
                <span className="absolute left-2 top-2 size-3 rounded-full bg-white/70 blur-[2px]" />
              </div>
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/80 px-1.5 py-1 text-[7px] font-semibold text-[#597074]">
                <Box aria-hidden="true" size={9} /> 3D objects
              </span>
            </div>
            <div className="flex items-center justify-between px-0.5 pt-2">
              <span className="text-[9px] font-semibold text-[#49423c] sm:text-[10px]">Soft Forms Vol. 1</span>
              <span className="grid size-4 place-items-center rounded-full bg-[#eaf2eb] text-[#64806c]"><Check aria-hidden="true" size={10} /></span>
            </div>
          </motion.div>

          <div className="absolute left-[47%] top-[7%] z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#eee5d9] bg-white/90 px-3 py-2 text-[10px] font-medium text-[#6e655c] shadow-sm sm:flex">
            <span className="grid size-5 place-items-center rounded-full bg-[#fff0e8] text-[#e56a3e]"><Sparkles aria-hidden="true" size={11} /></span>
            Made for your next big idea
          </div>
        </div>
      </div>
    </section>
  );
}
