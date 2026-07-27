import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { deals } from "@/data/deals";
import { ProductSVGImage } from "./ProductSVGImage";
import { Button } from "@/components/ui/button";

export function FeaturedDeals() {
  // Pick the top 4 deals (since rating is removed, just take first 4)
  const featured = [...deals].slice(0, 4);

  return (
    <section className="bg-slate-950 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="text-left">
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-white mb-2">
              Featured Deals
            </h2>
            <p className="text-slate-500 text-sm">
              Hand-picked top-rated listings from verified sellers
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-white/10 hover:border-white/20 text-slate-400 hover:text-white font-semibold self-start sm:self-auto"
          >
            <Link to="/deals">
              View All Deals <ArrowRight className="size-4 ml-1.5" />
            </Link>
          </Button>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((deal) => (
            <Link
              key={deal.id}
              to={`/deals/${deal.id}`}
              className="group bg-linear-to-br from-slate-900 to-slate-950/80 border border-white/5 hover:border-blue-500/30 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-blue-500/5 no-underline"
            >
              {/* Image */}
              <div className="relative h-44 bg-linear-to-br from-slate-950 to-slate-900/60 flex items-center justify-center overflow-hidden">
                {deal.image ? (
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-full object-contain p-4"
                  />
                ) : (
                  <ProductSVGImage
                    productId={deal.id}
                    productName={deal.name}
                    category={deal.category}
                    height={120}
                  />
                )}

                {/* Condition badge */}
                <span
                  className={`absolute bottom-3 right-3 rounded-lg px-2 py-0.5 text-[9px] font-extrabold uppercase border tracking-wider ${deal.condition === "New"
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                    : "bg-slate-800/80 text-slate-400 border-slate-700/50"
                    }`}
                >
                  {deal.condition}
                </span>
              </div>

              {/* Info */}
              <div className="p-5 text-left">
                <h3 className="text-slate-100 font-bold text-sm mb-1 group-hover:text-blue-400 transition-colors line-clamp-1">
                  {deal.name}
                </h3>
                <p className="text-slate-500 text-xs mb-3 line-clamp-1">
                  {deal.storage} · {deal.color} · {deal.condition}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 text-base font-black">
                    GHS {deal.price.toLocaleString()}
                  </span>

                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export default FeaturedDeals;
