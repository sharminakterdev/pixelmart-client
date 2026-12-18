"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";
import BrandMark from "@/components/shared/BrandMark";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const { error } = await authClient.signUp.email({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });

      if (error) {
        throw new Error(error.message);
      }

      toast.add({
        title: "Account created",
        description: "Welcome to PixelMart.",
        type: "success",
      });
      router.push("/");
    } catch (error) {
      toast.add({
        title: "Couldn't create your account",
        description:
          error instanceof Error
            ? error.message
            : "Please check your details and try again.",
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-76px)] items-center justify-center bg-[#f5f4f1] px-4 py-10 sm:px-6 lg:py-14">
      <div className="grid w-full max-w-[1080px] overflow-hidden rounded-[2rem] border border-[#eae7e2] bg-white shadow-[0_30px_90px_-42px_rgba(27,34,52,0.28)] lg:min-h-[680px] lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#111a32] p-10 text-white lg:flex xl:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-32 -top-32 size-96 rounded-full bg-[#ed6839]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 -left-28 size-96 rounded-full bg-indigo-400/10 blur-3xl"
          />

          <div className="relative">
            <BrandMark footer />
            <div className="mt-20 max-w-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-orange-100">
                <Sparkles aria-hidden="true" size={14} />
                Made for curious minds
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight xl:text-[2.8rem]">
                Good ideas
                <span className="block text-[#ff956c]">start here.</span>
              </h1>
              <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
                Discover thoughtful digital goods, meet independent creators,
                and build something you are proud of.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl bg-[#ff956c]/15 text-[#ff956c]">
                <Sparkles aria-hidden="true" size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Your next favorite find
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  A whole marketplace of creative possibility
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-300">
              <Check aria-hidden="true" size={15} className="text-[#ff956c]" />
              <span>Curated assets for work and play</span>
            </div>
          </div>
        </aside>

        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
          <div className="mx-auto w-full max-w-[400px]">
            <div className="lg:hidden">
              <BrandMark />
            </div>
            <div className="mt-8 lg:mt-0">
              <p className="text-sm font-semibold text-[#ed6839]">
                Join the community
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#20243a] sm:text-[2.1rem]">
                Create your account
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#777a84]">
                A few details and you&apos;re ready to explore.
              </p>
            </div>

            <form className="mt-7 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="signup-name"
                  className="mb-2 block text-sm font-medium text-[#343746]"
                >
                  Your name
                </label>
                <div className="relative">
                  <UserRound
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9698a1]"
                  />
                  <input
                    id="signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    required
                    className="h-12 w-full rounded-xl border border-[#e6e5e2] bg-[#fcfcfb] pl-11 pr-4 text-sm text-[#20243a] outline-none transition placeholder:text-[#a5a6ad] focus:border-[#ed6839] focus:ring-4 focus:ring-[#ed6839]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="mb-2 block text-sm font-medium text-[#343746]"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9698a1]"
                  />
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 w-full rounded-xl border border-[#e6e5e2] bg-[#fcfcfb] pl-11 pr-4 text-sm text-[#20243a] outline-none transition placeholder:text-[#a5a6ad] focus:border-[#ed6839] focus:ring-4 focus:ring-[#ed6839]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="mb-2 block text-sm font-medium text-[#343746]"
                >
                  Password
                </label>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9698a1]"
                  />
                  <input
                    id="signup-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    minLength={8}
                    placeholder="At least 8 characters"
                    required
                    className="h-12 w-full rounded-xl border border-[#e6e5e2] bg-[#fcfcfb] pl-11 pr-12 text-sm text-[#20243a] outline-none transition placeholder:text-[#a5a6ad] focus:border-[#ed6839] focus:ring-4 focus:ring-[#ed6839]/10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-[#888b95] transition hover:bg-[#f1efec] hover:text-[#343746] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839]"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" size={17} />
                    ) : (
                      <Eye aria-hidden="true" size={17} />
                    )}
                  </button>
                </div>
                <p className="mt-2 text-xs text-[#9698a1]">
                  Use at least 8 characters.
                </p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="group mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ed6839] px-5 text-sm font-semibold text-white shadow-lg shadow-[#ed6839]/20 transition hover:bg-[#d9572b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" size={17} className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight
                      aria-hidden="true"
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-xs leading-5 text-[#9698a1]">
              By creating an account, you agree to PixelMart&apos;s terms and
              privacy policy.
            </p>
            <p className="mt-6 text-center text-sm text-[#777a84]">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-semibold text-[#d9572b] hover:text-[#ad4525]"
              >
                Sign in
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
