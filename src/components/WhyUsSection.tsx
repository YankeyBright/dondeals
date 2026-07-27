import { Shield, Zap, CheckCircle, Truck } from "lucide-react";

export function WhyUsSection() {
  const features = [
    {
      icon: <Shield className="size-5 text-blue-400" />,
      title: "Verified Listings",
      desc: "Every listing is reviewed and approved before going live",
    },
    {
      icon: <Zap className="size-5 text-blue-400" />,
      title: "Best Ghana Prices",
      desc: "Compare direct prices and negotiate with no platform fees",
    },
    {
      icon: <CheckCircle className="size-5 text-blue-400" />,
      title: "No Signups Required",
      desc: "Instantly search, view details, and contact sellers directly",
    },
    {
      icon: <Truck className="size-5 text-blue-400" />,
      title: "Ghana-Wide Coverage",
      desc: "Find listings across Accra, Kumasi, Tema, and more",
    },
  ];

  return (
    <section className="bg-slate-900 border-y border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={item.title}
              className={`flex flex-col items-center text-center p-4 ${
                index < 3 ? "lg:border-r lg:border-white/5" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-slate-200 text-sm font-bold mb-1.5">{item.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed max-w-[200px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default WhyUsSection;
