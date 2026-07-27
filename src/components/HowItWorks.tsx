import { Search, MessageCircle, Handshake } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: <Search className="size-6 text-blue-400" />,
      title: "Browse & Search",
      desc: "Find iPhones and laptops from verified sellers across Ghana. Filter by category, condition, and price.",
      accent: "from-blue-500/20 to-indigo-500/20",
      border: "border-blue-500/20",
    },
    {
      step: "02",
      icon: <MessageCircle className="size-6 text-emerald-400" />,
      title: "Contact on WhatsApp",
      desc: "Tap to chat directly with the seller. Ask questions, negotiate price, and arrange a meetup.",
      accent: "from-emerald-500/20 to-teal-500/20",
      border: "border-emerald-500/20",
    },
    {
      step: "03",
      icon: <Handshake className="size-6 text-amber-400" />,
      title: "Meet & Buy",
      desc: "Meet in a safe public location, inspect the device, and complete the deal — no platform fees.",
      accent: "from-amber-500/20 to-orange-500/20",
      border: "border-amber-500/20",
    },
  ];

  return (
    <section className="bg-slate-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-white mb-3">
            How It Works
          </h2>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Three simple steps to find your next device or sell the one you have
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((item, index) => (
            <div key={item.step} className="relative text-left">
              {/* Connector line on desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-white/5 z-0" />
              )}

              <div className={`relative z-10 bg-slate-950/60 border ${item.border} rounded-3xl p-7 h-full transition-all duration-300 hover:-translate-y-1`}>
                {/* Step number */}
                <span className="text-slate-700 text-[10px] font-black tracking-widest uppercase mb-4 block">
                  Step {item.step}
                </span>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${item.accent} flex items-center justify-center mb-5`}>
                  {item.icon}
                </div>

                <h3 className="text-white text-base font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default HowItWorks;
