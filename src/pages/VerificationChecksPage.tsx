import { useEffect } from "react";
import { Link } from "react-router";
import { ArrowLeft, ShieldCheck, Check } from "lucide-react";

export default function VerificationChecksPage() {
  // Scroll to the top of the page when this component loads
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
            <ShieldCheck className="size-5 text-blue-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-white">
            Verification Checks
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-slate-400 text-base leading-relaxed mb-10">
          How we make sure every device listed on DonDealsGH is authentic, safe, and working. We want you to buy and sell with confidence.
        </p>

        {/* Verification Items */}
        <div className="space-y-8">
          
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-blue-400">1.</span> IMEI &amp; Serial Number Audit
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              We verify Apple IMEI and serial numbers to check the lock status, model details, and ensure that the device is not blacklisted or reported lost.
            </p>
            <ul className="space-y-1.5">
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Check iCloud Activation Lock status
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Confirm correct storage size and color matches
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Ensure device is factory unlocked for all SIM networks
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-blue-400">2.</span> Battery Health Check
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Battery health is crucial for used iPhones and laptops. We check the battery status to give you a clear picture of how long the device will last on a charge.
            </p>
            <ul className="space-y-1.5">
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Report maximum capacity percentage for iPhones
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Check battery cycle count and health status for MacBooks
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Flag batteries that require service or replacement
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-blue-400">3.</span> Hardware &amp; Screen Authenticity
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              We look closely at the device hardware. Non-genuine replacement parts can cause problems down the line, so we inspect parts like screens and cameras.
            </p>
            <ul className="space-y-1.5">
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Verify True Tone functionality and display quality
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Confirm Face ID / Touch ID features work correctly
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Inspect for physical cracks, dents, and signs of liquid damage
              </li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <span className="text-blue-400">4.</span> Full Functionality Testing
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Every basic function is tested. We make sure the day-to-day features of the phone or laptop are fully functional.
            </p>
            <ul className="space-y-1.5">
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Test all cameras (front, back, portrait mode)
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Test speakers, microphones, and charging ports
              </li>
              <li className="text-slate-500 text-xs flex items-center gap-2">
                <Check className="size-3 text-blue-400 shrink-0" /> Test wireless connectivity (Wi-Fi, Bluetooth, cellular signal)
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-12 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl text-center">
          <p className="text-slate-400 text-xs leading-relaxed">
            Have questions about how we verify devices? Reach out directly via our WhatsApp support!
          </p>
        </div>

      </div>
    </main>
  );
}
