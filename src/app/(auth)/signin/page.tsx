"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Layers3,
  LockKeyhole,
  LoaderCircle,
  Mail,
  Palette,
  Sparkles,
} from "lucide-react";
import BrandMark from "@/components/shared/BrandMark";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

export default function SignInPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);

    try {
      const { error } = await authClient.signIn.email({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      });

      if (error) {
        throw new Error(error.message);
      }

      toast.add({
        title: "Signed in",
        description: "Welcome back to PixelMart.",
        type: "success",
      });
      router.push("/");
    } catch (error) {
      toast.add({
        title: "Couldn't sign in",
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
      <div className="grid w-full max-w-[1080px] overflow-hidden rounded-[2rem] border border-[#eae7e2] bg-white shadow-[0_30px_90px_-42px_rgba(27,34,52,0.28)] lg:min-h-[650px] lg:grid-cols-[0.92fr_1.08fr]">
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
                A little inspiration goes a long way
              </span>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.12] tracking-tight xl:text-[2.8rem]">
                Make room for
                <span className="block text-[#ff956c]">your next big idea.</span>
              </h1>
              <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
                Pick up where you left off and find the creative resources
                that make your next project feel effortless.
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
              Your creative toolkit
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#f3d9bd] p-3 text-[#513f34]">
                <Palette aria-hidden="true" size={19} />
                <p className="mt-7 text-xs font-semibold">Color</p>
              </div>
              <div className="rounded-xl bg-[#d6d7f1] p-3 text-[#38385c]">
                <Layers3 aria-hidden="true" size={19} />
                <p className="mt-7 text-xs font-semibold">Layers</p>
              </div>
              <div className="rounded-xl bg-[#cce4dc] p-3 text-[#315448]">
                <Sparkles aria-hidden="true" size={19} />
                <p className="mt-7 text-xs font-semibold">Ideas</p>
              </div>
            </div>
          </div>
        </aside>

        <section className="flex items-center px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="mx-auto w-full max-w-[400px]">
            <div className="lg:hidden">
              <BrandMark />
            </div>
            <div className="mt-8 lg:mt-0">
              <p className="text-sm font-semibold text-[#ed6839]">Welcome back</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#20243a] sm:text-[2.1rem]">
                Sign in to PixelMart
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#777a84]">
                Enter your details below to access your account.
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="signin-email"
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
                    id="signin-email"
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
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="signin-password"
                    className="text-sm font-medium text-[#343746]"
                  >
                    Password
                  </label>
                  <span className="text-xs text-[#9698a1]">Keep it secure</span>
                </div>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9698a1]"
                  />
                  <input
                    id="signin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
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
              </div>

              <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-[#656875]">
                <input
                  name="remember"
                  type="checkbox"
                  className="size-4 rounded border-[#d6d5d1] accent-[#ed6839] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839]"
                />
                Keep me signed in
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#ed6839] px-5 text-sm font-semibold text-white shadow-lg shadow-[#ed6839]/20 transition hover:bg-[#d9572b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed6839] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" size={17} className="animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight
                      aria-hidden="true"
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-[#777a84]">
              New to PixelMart?{" "}
              <Link
                href="/signup"
                className="font-semibold text-[#d9572b] hover:text-[#ad4525]"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
