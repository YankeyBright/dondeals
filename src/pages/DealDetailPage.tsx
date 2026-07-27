import { useParams, Link } from "react-router";
import { ArrowLeft, MapPin, Clock, MessageCircle, Share2 } from "lucide-react";
import { deals } from "@/data/deals";
import { ProductSVGImage } from "@/components/ProductSVGImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DealDetailPage() {
  const { id } = useParams();
  const deal = deals.find((d) => String(d.id) === id);

  if (!deal) {
    return (
      <main className="bg-slate-950 min-h-screen pt-24 pb-16 px-6 flex flex-col items-center justify-center">
        <h1 className="text-white text-2xl font-bold mb-4">Deal not found</h1>
        <p className="text-slate-500 text-sm mb-6">
          This listing may have been removed or the link is incorrect.
        </p>
        <Button asChild variant="outline" className="rounded-xl border-white/10">
          <Link to="/deals">Back to Deals</Link>
        </Button>
      </main>
    );
  }

  const whatsappMsg = `Hi! I'm interested in your ${deal.name} (${deal.storage}, ${deal.condition}) listed for GHS ${deal.price.toLocaleString()} on DonDeals. Is it still available?`;
  const whatsappLink = `https://wa.me/233${deal.whatsapp.replace(/^0/, "")}?text=${encodeURIComponent(whatsappMsg)}`;


  return (
    <main className="bg-slate-950 min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Back link */}
        <Link
          to="/deals"
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-xs font-medium mb-8 transition-colors no-underline"
        >
          <ArrowLeft className="size-3.5" /> Back to Deals
        </Link>

        {/* Main content card */}
        <div className="bg-linear-to-br from-slate-900 via-slate-950 to-slate-900 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl">

          {/* Image section */}
          <div className="relative bg-linear-to-br from-slate-950 to-slate-900/60 flex items-center justify-center p-10 sm:p-16 border-b border-white/5">
            {deal.image ? (
              <img
                src={deal.image}
                alt={deal.name}
                className="max-h-60 object-contain"
              />
            ) : (
              <ProductSVGImage
                productId={deal.id}
                productName={deal.name}
                category={deal.category}
                height={240}
              />
            )}

            {/* Condition badge */}
            <span
              className={`absolute top-6 left-6 rounded-lg px-3 py-1 text-[10px] font-extrabold uppercase border tracking-wider ${deal.condition === "New"
                ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                : "bg-slate-800/80 text-slate-400 border-slate-700/50"
                }`}
            >
              {deal.condition}
            </span>

          </div>

          {/* Info section */}
          <div className="p-6 sm:p-10">
            {/* Title & price row */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
              <div className="text-left">
                <h1 className="font-serif text-2xl sm:text-3xl font-black text-white mb-3">
                  {deal.name}
                </h1>
                <div className="flex gap-1.5 flex-wrap">
                  <Badge
                    variant="outline"
                    className="border-white/10 text-slate-400 font-semibold text-[10px] px-2.5 py-0.5 rounded-lg h-auto"
                  >
                    {deal.storage}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-white/10 text-slate-400 font-semibold text-[10px] px-2.5 py-0.5 rounded-lg h-auto"
                  >
                    {deal.color}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className={`rounded-lg px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider h-auto ${deal.condition === "New"
                      ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                      : "bg-slate-800 text-slate-400 border-slate-700/50"
                      }`}
                  >
                    {deal.condition}
                  </Badge>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider mb-1">Price</p>
                <p className="text-emerald-400 text-3xl font-black">
                  GHS {deal.price.toLocaleString()}
                </p>
              </div>
            </div>



            {/* Description */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 mb-8 text-left">
              <h4 className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-3">
                Description
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">{deal.description}</p>
            </div>

            {/* Location & timestamp */}
            <div className="flex items-center justify-between text-slate-500 text-xs mb-10 border-b border-white/5 pb-6">
              <div className="flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                <span>{deal.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="size-3.5" />
                <span>Listed today</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 no-underline"
              >
                <Button className="w-full rounded-2xl py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/10">
                  <MessageCircle className="size-4" />
                  Chat on WhatsApp
                </Button>
              </a>
              <Button
                variant="outline"
                className="rounded-2xl py-6 border-white/10 hover:border-white/20 text-slate-400 hover:text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
