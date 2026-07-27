import { MessageCircle, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand details */}
          <div className="md:col-span-2 text-left">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={logo}
                alt="DonDealsGH Logo"
                className="w-9 h-9 object-contain"
              />
              <span className="font-serif text-xl font-black text-white tracking-tight">
                DonDeals<span className="text-blue-400 font-sans">GH</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-6">
              Ghana's simple tech marketplace to find, buy, and sell verified new &amp; used iPhones and laptops. Connect directly with sellers on WhatsApp.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://wa.me/233244000000"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 no-underline"
              >
                <MessageCircle className="size-3.5" /> WhatsApp Support
              </a>
              <a
                href="tel:+233244000000"
                className="bg-white/5 border border-white/10 text-slate-400 hover:bg-white/10 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 no-underline"
              >
                <Phone className="size-3.5" /> Call Us
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="text-left">
            <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Browse</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "All Deals", to: "/deals" },
                { label: "iPhones", to: "/deals?category=iphone" },
                { label: "Laptops", to: "/deals?category=laptop" },
                { label: "Sell Device", to: "/sell" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-slate-500 hover:text-slate-300 text-xs transition-colors no-underline"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Safety & guidelines */}
          <div className="text-left">
            <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">Trust &amp; Safety</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Verification Checks", to: "/verification" },
                { label: "Buyer Guides", to: "/buyer-guide" },
                { label: "Safe Meetup Tips", to: "/safe-meetup" },
                { label: "Terms & Privacy", to: "/terms-privacy" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-slate-500 hover:text-slate-300 text-xs transition-colors no-underline"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row copyright & live indicator */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} DonDealsGH — Designed as a Premium Tech Listing Project.
          </p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-600 text-xs font-medium">All systems active</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
