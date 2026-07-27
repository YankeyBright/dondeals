import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { X, Menu } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Browse Deals", to: "/deals" },
    { label: "Sell Device", to: "/sell" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-slate-950/95 backdrop-blur-md border-b border-white/5 shadow-lg"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group no-underline">
          <img
            src={logo}
            alt="DonDealsGH Logo"
            className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
          />
          <span className="font-serif text-xl font-black text-white tracking-tight">
            DonDeals<span className="text-blue-400 font-sans">GH</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`text-sm font-medium transition-colors no-underline ${location.pathname === link.to
                ? "text-white"
                : "text-slate-400 hover:text-white"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex gap-2.5 items-center">
          <Button
            asChild
            className="hidden sm:inline-flex rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 font-semibold shadow-lg shadow-blue-500/20"
          >
            <Link to="/sell">+ List Device</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-950 border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`text-sm py-1.5 transition-colors no-underline ${location.pathname === link.to
                ? "text-white font-semibold"
                : "text-slate-300 hover:text-white"
                }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="w-full mt-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 font-semibold"
          >
            <Link to="/sell">+ List Device</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}
export default Navbar;
