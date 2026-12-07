import Link from "next/link";
import { ArrowRight, Compass, Sparkles, Target } from "lucide-react";
import { NaviMascot } from "@/components/NaviMascot";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <section className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-10 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-28">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[0.07] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
            <Sparkles size={13} />
            AI-powered career guidance
          </div>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Your future starts with the{" "}
            <span className="text-gradient">right career.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            Discover your strengths, explore career paths, and build a
            personalized learning journey with Navi by your side.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-6 text-sm font-bold text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.18)] transition hover:bg-cyan-200"
            >
              Start your journey
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-6 text-sm font-semibold text-white transition hover:border-cyan-300/20 hover:bg-white/[0.06]"
            >
              Explore careers
            </Link>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/8 pt-6">
            <div>
              <strong className="block text-xl text-white">500+</strong>
              <span className="mt-1 block text-xs text-slate-500">Career paths</span>
            </div>
            <div>
              <strong className="block text-xl text-white">24/7</strong>
              <span className="mt-1 block text-xs text-slate-500">AI guidance</span>
            </div>
            <div>
              <strong className="block text-xl text-white">1:1</strong>
              <span className="mt-1 block text-xs text-slate-500">Personal plan</span>
            </div>
          </div>
        </div>

        <NaviMascot />
      </section>

      <section className="border-y border-white/[0.06] bg-white/[0.018]">
        <div className="mx-auto grid max-w-7xl gap-px px-5 sm:px-8 md:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Discover",
              copy: "Find strengths and opportunities that fit the way you learn.",
            },
            {
              icon: Target,
              title: "Personalize",
              copy: "Turn career goals into a clear, practical action plan.",
            },
            {
              icon: Sparkles,
              title: "Grow",
              copy: "Build relevant skills with focused learning recommendations.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="border-b border-white/[0.06] px-2 py-8 md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
            >
              <item.icon size={20} className="text-cyan-300" />
              <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
