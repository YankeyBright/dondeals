import { useState, useMemo } from "react";
import { useSearchParams } from "react-router";
import { Search, SortAsc, ChevronDown, SearchX, ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { deals } from "@/data/deals";
import { ProductCard } from "@/components/ProductCard";

export default function DealsPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [searchValue, setSearchValue] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("default");
  const [showSort, setShowSort] = useState(false);

  const filteredDeals = useMemo(() => {
    return deals.filter((deal) => {
      const s = searchValue.toLowerCase();
      const matchSearch =
        !s ||
        deal.name.toLowerCase().includes(s) ||
        deal.description.toLowerCase().includes(s) ||
        deal.color.toLowerCase().includes(s);

      const matchFilter =
        activeFilter === "all" ||
        (activeFilter === "iphone" && deal.category === "iphone") ||
        (activeFilter === "laptop" && deal.category === "laptop") ||
        (activeFilter === "new" && deal.condition === "New") ||
        (activeFilter === "used" && deal.condition === "Used");

      return matchSearch && matchFilter;
    });
  }, [searchValue, activeFilter]);

  const sortedDeals = useMemo(() => {
    return [...filteredDeals].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });
  }, [filteredDeals, sortBy]);

  const sortLabels: Record<string, string> = {
    default: "Sort: Default",
    "price-asc": "Price: Low → High",
    "price-desc": "Price: High → Low",
  };

  const filters = [
    ["All Deals", "all"],
    ["iPhones", "iphone"],
    ["Laptops", "laptop"],
    ["New Only", "new"],
    ["Used Only", "used"],
  ];

  return (
    <main className="bg-slate-950 min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-xs font-medium mb-8 transition-colors no-underline"
        >
          <ArrowLeft className="size-3.5" /> Back to Home
        </Link>

        {/* Page header + search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="text-left">
            <h1 className="font-serif text-3xl sm:text-4xl font-black text-white mb-2">
              {searchValue ? `Results for "${searchValue}"` : "Browse All Deals"}
            </h1>
            <p className="text-slate-500 text-sm">
              {filteredDeals.length} device{filteredDeals.length !== 1 ? "s" : ""} available
            </p>
          </div>

          {/* Search input */}
          <div className="flex-1 max-w-md">
            <div className="bg-white/5 border border-white/10 focus-within:border-blue-500/60 focus-within:bg-blue-500/5 transition-all rounded-2xl px-4 py-3 flex items-center gap-3">
              <Search className="size-4 text-slate-500 shrink-0" />
              <input
                type="text"
                placeholder="Search iPhone 15, MacBook, Dell XPS..."
                className="bg-transparent border-0 outline-none text-white text-sm w-full placeholder:text-slate-600"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Filters & Sorting */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-white/5">
          <div className="flex flex-wrap gap-1.5">
            {filters.map(([label, value]) => (
              <button
                key={value}
                onClick={() => setActiveFilter(value)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${activeFilter === value
                  ? "bg-linear-to-r from-blue-600 to-indigo-600 border-transparent text-white shadow-md shadow-indigo-500/25"
                  : "bg-white/5 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Sort dropdown */}
          <div className="relative ml-auto">
            <button
              onClick={() => setShowSort(!showSort)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-white/5 border border-white/5 text-slate-400 hover:text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <SortAsc className="size-3.5" />
              <span>{sortLabels[sortBy]}</span>
              <ChevronDown className="size-3" />
            </button>

            {showSort && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowSort(false)} />
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-slate-900 border border-white/10 p-1.5 shadow-2xl z-20 animate-scale-up">
                  {Object.entries(sortLabels).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSortBy(key);
                        setShowSort(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${sortBy === key
                        ? "bg-blue-600 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                        }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Product grid */}
        {sortedDeals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
            {sortedDeals.map((deal) => (
              <ProductCard key={deal.id} deal={deal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-4">
              <SearchX className="size-6 text-slate-500" />
            </div>
            <h3 className="text-slate-300 font-bold text-base mb-1">No deals found</h3>
            <p className="text-slate-500 text-xs mb-6">Try a different search or filter.</p>
            <button
              onClick={() => {
                setSearchValue("");
                setActiveFilter("all");
              }}
              className="text-blue-400 text-xs font-bold hover:text-blue-300 transition-colors cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
