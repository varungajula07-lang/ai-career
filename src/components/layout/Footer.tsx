import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#080D1B]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-xs font-bold text-cyan-300">AI</span>
            <span className="font-semibold text-white">AI Career Navigator</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">Discover your potential, build relevant skills, and navigate your future.</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Explore</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/careers" className="hover:text-cyan-300">Careers</Link>
            <Link href="/features" className="hover:text-cyan-300">Features</Link>
            <Link href="/how-it-works" className="hover:text-cyan-300">How it works</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Legal</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link href="/privacy" className="hover:text-cyan-300">Privacy</Link>
            <Link href="/terms" className="hover:text-cyan-300">Terms</Link>
            <Link href="/contact" className="hover:text-cyan-300">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/8 px-5 py-5 text-center text-xs text-slate-500">AI Career Navigator</div>
    </footer>
  );
}
