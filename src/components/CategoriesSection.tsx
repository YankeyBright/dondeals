import { Smartphone, Monitor } from "lucide-react";
import { Link } from "react-router";
import { deals } from "@/data/deals";

export function CategoriesSection() {
  const iphoneCount = deals.filter((d) => d.category === "iphone").length;
  const laptopCount = deals.filter((d) => d.category === "laptop").length;

  const categories = [
    {
      filter: "iphone",
      title: "iPhones",
      desc: "New & used — all storage & color variants",
      icon: <Smartphone className="size-7 text-blue-400" />,
      count: iphoneCount,
      bgColor: "hover:shadow-blue-500/10",
      accent: "text-blue-400",
    },
    {
      filter: "laptop",
      title: "Laptops",
      desc: "MacBooks, HP, Dell, Lenovo & more",
      icon: <Monitor className="size-7 text-indigo-400" />,
      count: laptopCount,
      bgColor: "hover:shadow-indigo-500/10",
      accent: "text-indigo-400",
    },
  ];

  return (
    <section className="bg-slate-900 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-white mb-2">Shop by Category</h2>
          <p className="text-slate-500 text-sm">Select a category to browse all verified listings</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <Link
              key={cat.filter}
              to={`/deals?category=${cat.filter}`}
              className={`flex items-center gap-5 p-6 bg-slate-950/40 border border-white/5 hover:border-white/10 rounded-3xl transition-all duration-300 group hover:-translate-y-1 shadow-2xl ${cat.bgColor} no-underline`}
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {cat.icon}
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-serif text-xl font-bold text-white mb-1">{cat.title}</h3>
                <p className="text-slate-400 text-xs mb-3">{cat.desc}</p>
                <span className={`text-xs font-bold inline-flex items-center gap-1.5 ${cat.accent}`}>
                  {cat.count} Listings &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export default CategoriesSection;
