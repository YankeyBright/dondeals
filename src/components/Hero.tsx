import { ArrowRight, PlusCircle, TrendingUp } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero image.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Dark overlay — heavier on left for text readability */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.02)_1px,transparent_1px)] bg-size-[40px_40px] pointer-events-none" />

      {/* Content — left-aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 lg:py-36 w-full">
        <div className="max-w-xl text-left">
          {/* Badge pill */}
          <div className="animate-fade-up inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-8">
            <TrendingUp className="size-3.5 text-blue-400" />
            <span className="text-blue-400 text-xs font-bold tracking-wider uppercase">
              Ghana's Premium Marketplace
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
            Buy &amp; Sell<br />
            <span className="bg-linear-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              iPhones
            </span>{" "}
            &amp;{" "}
            <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Laptops
            </span>
          </h1>

          <p className="animate-fade-up text-slate-300 text-base sm:text-lg leading-relaxed mb-10 max-w-md">
            Browse verified listings of new and used devices.
            Connect with trusted sellers in Accra, Kumasi, Tema — no middleman fees.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-up flex flex-wrap gap-3 mb-14">
            <Button
              asChild
              className="rounded-2xl py-6 px-8 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold border-0 shadow-lg shadow-blue-500/25 flex items-center gap-2"
            >
              <Link to="/deals">
                Browse Deals <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-2xl py-6 px-8 border-white/15 hover:border-white/30 bg-white/5 backdrop-blur-sm text-white font-bold flex items-center gap-2"
            >
              <Link to="/sell">
                <PlusCircle className="size-4" /> Sell Your Device
              </Link>
            </Button>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            {[
              ["500+", "Active Listings"],
              ["120+", "Verified Sellers"],
              ["800+", "Happy Buyers"],
            ].map(([val, label]) => (
              <div key={label} className="border-r border-white/10 last:border-0 pr-4">
                <p className="font-serif text-2xl sm:text-3xl font-black text-white mb-1">{val}</p>
                <p className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-slate-900 to-transparent pointer-events-none" />
    </section>
  );
}
export default Hero;
