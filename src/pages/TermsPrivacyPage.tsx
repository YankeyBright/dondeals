import { useEffect } from "react";
import { Link } from "react-router";
import { ArrowLeft, FileText, Check } from "lucide-react";

export default function TermsPrivacyPage() {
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
            <FileText className="size-5 text-blue-400" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-black text-white">
            Terms &amp; Privacy
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-slate-400 text-base leading-relaxed mb-10">
          Welcome to DonDealsGH. Please read our simple terms and privacy policy to understand how our marketplace operates.
        </p>

        {/* Sections */}
        <div className="space-y-8">

          {/* Terms Section */}
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-blue-400">1.</span> Terms of Service
            </h2>
            <div className="space-y-3.5 text-slate-400 text-xs leading-relaxed">
              <p>
                DonDealsGH is an online tech listing directory. We help sellers list their iPhones and laptops, and we help buyers find these listings.
              </p>
              <ul className="space-y-2 pl-4">
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>Platform Role:</strong> We are not a party to any transactions. We do not handle payments, delivery, escrow, or shipping. All agreements are made directly between buyer and seller.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>Listing Accuracy:</strong> Sellers are responsible for ensuring their product details, images, and description are true and accurate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>User Behavior:</strong> Users agree to interact respectfully, be honest, and avoid spamming or uploading fake listings.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Privacy Section */}
          <div className="bg-white/5 border border-white/5 p-6 rounded-2xl">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-blue-400">2.</span> Privacy Policy
            </h2>
            <div className="space-y-3.5 text-slate-400 text-xs leading-relaxed">
              <p>
                We value your privacy and aim to keep things extremely simple. We do not collect or sell your personal data.
              </p>
              <ul className="space-y-2 pl-4">
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>Public Listing Details:</strong> When you list a device, your phone number and WhatsApp link are displayed publicly on the site so buyers can contact you.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>No Tracking:</strong> We do not track your location or use complex cookies to monitor your browsing behavior outside of DonDealsGH.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="size-3.5 text-blue-400 shrink-0 mt-0.5" /> 
                  <span><strong>Data Retention:</strong> Listings can be deleted at any time upon request. Contact our WhatsApp support if you wish to remove your listing.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-12 p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl text-center">
          <p className="text-slate-400 text-xs leading-relaxed">
            By using DonDealsGH, you agree to these simple rules. Thank you for helping us keep the community safe!
          </p>
        </div>

      </div>
    </main>
  );
}
