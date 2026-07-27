import { useState } from "react";
import { useNavigate } from "react-router";
import { MapPin, Heart } from "lucide-react";
import { type Deal } from "@/data/deals";
import { ProductSVGImage } from "./ProductSVGImage";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  deal: Deal;
}

export function ProductCard({ deal }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();


  return (
    <Card
      onClick={() => navigate(`/deals/${deal.id}`)}
      className="group/item relative overflow-hidden bg-linear-to-br from-slate-900 to-slate-950/80 border border-white/5 hover:border-blue-500/30 rounded-3xl transition-all duration-300 cursor-pointer shadow-xl hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-blue-500/5 select-none py-0 gap-0"
    >
      {/* Product Image Panel */}
      <div className="relative h-44 bg-linear-to-br from-slate-950 to-slate-900/60 flex items-center justify-center overflow-hidden">
        {deal.image ? (
          <img
            src={deal.image}
            alt={deal.name}
            className="w-full h-full object-contain p-4"
          />
        ) : (
          <ProductSVGImage productId={deal.id} productName={deal.name} category={deal.category} height={120} />
        )}



        {/* Favorite Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-xl bg-slate-950/50 border border-white/5 flex items-center justify-center text-slate-400 hover:text-rose-500 active:scale-95 transition-all cursor-pointer ${liked ? "text-rose-500! bg-slate-950" : ""
            }`}
        >
          <Heart className="size-4" fill={liked ? "currentColor" : "none"} />
        </button>

        {/* Condition tag */}
        <div className="absolute bottom-3 right-3">
          <span
            className={`rounded-lg px-2 py-0.5 text-[9px] font-extrabold uppercase border tracking-wider ${deal.condition === "New"
              ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
              : "bg-slate-800/80 text-slate-400 border-slate-700/50"
              }`}
          >
            {deal.condition}
          </span>
        </div>
      </div>

      {/* Details Area */}
      <CardContent className="p-5 flex flex-col flex-1 text-left">
        <h3 className="text-slate-100 font-bold text-sm tracking-tight mb-1 group-hover/item:text-blue-400 transition-colors line-clamp-1">
          {deal.name}
        </h3>
        <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2 min-h-[32px]">
          {deal.description}
        </p>

        {/* Product attributes */}
        <div className="flex gap-1.5 mb-4 flex-wrap">
          <span className="bg-white/5 border border-white/5 text-slate-400 text-[10px] font-semibold px-2 py-0.5 rounded-md">
            {deal.storage}
          </span>
          <span className="bg-white/5 border border-white/5 text-slate-400 text-[10px] font-semibold px-2 py-0.5 rounded-md">
            {deal.color}
          </span>
        </div>



        {/* Location Row */}
        <div className="flex items-center gap-1.5 text-slate-500 mb-5">
          <MapPin className="size-3 shrink-0" />
          <span className="text-[11px] font-medium">{deal.location}</span>
        </div>

        {/* Footer Area */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Price</span>
            <span className="text-emerald-400 text-base font-black">
              GHS {deal.price.toLocaleString()}
            </span>
          </div>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/deals/${deal.id}`);
            }}
            className="rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white font-bold text-xs"
          >
            View Deal
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
export default ProductCard;
