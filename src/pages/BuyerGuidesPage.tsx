import { useEffect } from "react";
import { Link } from "react-router";
import { ArrowLeft, BookOpen, Smartphone, Laptop, Check } from "lucide-react";

export default function BuyerGuidesPage() {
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
            <BookOpen className="size-5 text-blue-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-white">
            Buyer Guides
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-slate-400 text-base leading-relaxed mb-10">
          Everything you need to look out for when buying a pre-owned iPhone or laptop. Follow our checklists to ensure you get exactly what you pay for.
        </p>

        {/* Guide Content */}
        <div className="space-y-10">

          {/* iPhone Guide */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="size-5 text-blue-400" />
              <h2 className="text-xl font-bold text-white">iPhone Buying Checklist</h2>
            </div>
            
            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Check iCloud Lock
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Go to Settings. Make sure no iCloud account is currently signed in. If there is one, ask the seller to log out and perform a factory reset in front of you. Never buy an iCloud-locked device.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Verify Battery Health
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Check Settings &gt; Battery &gt; Battery Health. We recommend buying devices with 80% capacity or higher. If it states "Service", the battery may need replacement soon, so negotiate accordingly.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Verify Face ID or Touch ID
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Set up Face ID or Touch ID to confirm it works perfectly. A broken Face ID often indicates previous screen replacements or liquid damage.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Confirm Network Unlock
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Insert your SIM card and check if you can make calls and browse the web. Go to Settings &gt; General &gt; About and make sure "Carrier Lock" says "No SIM restrictions".
                </p>
              </div>
            </div>
          </div>

          {/* Laptop Guide */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Laptop className="size-5 text-blue-400" />
              <h2 className="text-xl font-bold text-white">Laptop Buying Checklist</h2>
            </div>
            
            <div className="bg-white/5 border border-white/5 p-6 rounded-2xl space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Check Specs in Settings
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Confirm the processor (CPU), RAM, and storage size match the seller's listing. On Windows, check "About your PC". On Mac, click the Apple logo &gt; "About This Mac".
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Test Keyboard and Trackpad
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Open a text document and press every single key on the keyboard. Check that the trackpad responds smoothly and clicks correctly.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Inspect Battery Lifecycle
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Laptops are meant to be portable. Unplug the charger and observe how fast the battery drains. On macOS, check the cycle count under System Information.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-200 mb-1 flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-400 shrink-0" /> Check Screen and Ports
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed pl-5.5">
                  Open a bright white screen to look for dead pixels or bright spots. Plug a flash drive or phone charger into all USB/HDMI ports to make sure they work.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-12 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-center">
          <p className="text-slate-400 text-xs leading-relaxed">
            💡 Pro-Tip: Take your time. Never let a seller rush you during inspection. A genuine seller will always wait patiently.
          </p>
        </div>

      </div>
    </main>
  );
}
