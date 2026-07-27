import { useEffect } from "react";
import { Link } from "react-router";
import { ArrowLeft, ShieldAlert, MapPin, Eye, Coins, Users } from "lucide-react";

export default function SafeMeetupPage() {
  // Scroll to the top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="bg-slate-950 min-h-screen pt-28 pb-16 px-6 text-left">
      <div className="max-w-3xl mx-auto">

        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-xs font-medium mb-8 transition-colors no-underline"
        >
          <ArrowLeft className="size-3.5" /> Back to Home
        </Link>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
            <ShieldAlert className="size-5 text-blue-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-white">
            Safe Meetup Tips
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-slate-400 text-base leading-relaxed mb-10">
          Your safety is our top priority. Since we connect buyers and sellers directly, please follow these safety rules when arranging an in-person exchange.
        </p>

        {/* Tips list */}
        <div className="space-y-6">

          <div className="flex gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/10 shrink-0">
              <MapPin className="size-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">1. Choose Public, Well-Lit Places</h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                Always meet in busy public locations like shopping malls, bank lobbies, popular cafes, or university campuses. Never meet in private homes, hotels, or quiet, isolated street corners.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/10 shrink-0">
              <Eye className="size-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">2. Inspect Before You Pay</h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                Always test the laptop or phone thoroughly before handing over money. Verify that everything works exactly as advertised. Do not let the seller pressure you to finish quickly.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/10 shrink-0">
              <Coins className="size-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">3. Avoid Upfront Payments</h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                Never pay a commitment fee, holding fee, or shipping charge before seeing the product. If a seller insists on receiving money before meeting, it is very likely a scam.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/10 shrink-0">
              <Users className="size-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">4. Bring a Friend</h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                If possible, take a friend or relative with you. It is safer, more comfortable, and gives you a second set of eyes to inspect the device.
              </p>
            </div>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-12 p-5 bg-red-500/5 border border-red-500/10 rounded-2xl text-left">
          <h3 className="text-sm font-bold text-red-400 mb-1">⚠️ Red Flags to Watch Out For:</h3>
          <ul className="list-disc pl-4 space-y-1.5 text-slate-400 text-xs">
            <li>Sellers refusing to meet in public places or proposing quiet, dark corners.</li>
            <li>Sellers claiming they are out of town and asking for MoMo shipping fees.</li>
            <li>Deals that seem too good to be true (e.g., iPhone 15 Pro for 2,000 GHS).</li>
          </ul>
        </div>

      </div>
    </main>
  );
}
