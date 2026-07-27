import { useState } from "react";
import { MessageCircle, CircleCheckBig } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldContent } from "@/components/ui/field";

export function SellSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    deviceType: "iphone",
    condition: "used",
    price: "",
    description: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.price || !form.description) {
      alert("Please fill in all fields.");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        phone: "",
        deviceType: "iphone",
        condition: "used",
        price: "",
        description: "",
      });
    }, 4000);
  };

  return (
    <section id="sell" className="bg-slate-900 py-20 px-6">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-black text-white mb-2">Sell Your Device</h2>
          <p className="text-slate-500 text-sm">List in under 2 minutes. We will contact you via WhatsApp.</p>
        </div>

        {submitted ? (
          <div className="bg-linear-to-br from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/30 rounded-3xl p-12 text-center shadow-xl animate-scale-up">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CircleCheckBig className="size-8 text-emerald-400" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-emerald-400 mb-2">Listing Submitted!</h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mx-auto">
              Our team will review your submission and list your device on DonDeals within 24 hours. We'll message you on WhatsApp to verify.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-linear-to-br from-slate-950 to-slate-900 border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl text-left"
          >
            {/* Seller Name */}
            <Field className="mb-5">
              <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Your Name</FieldLabel>
              <FieldContent>
                <input
                  type="text"
                  placeholder="e.g. Kofi Mensah"
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 focus:bg-blue-500/5 rounded-2xl px-4.5 py-3 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </FieldContent>
            </Field>

            {/* WhatsApp Phone */}
            <Field className="mb-5">
              <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">WhatsApp Number</FieldLabel>
              <FieldContent>
                <input
                  type="text"
                  placeholder="e.g. 0244123456"
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 focus:bg-blue-500/5 rounded-2xl px-4.5 py-3 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </FieldContent>
            </Field>

            {/* Device Type & Condition Fields in Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <Field>
                <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Device Type</FieldLabel>
                <FieldContent>
                  <select
                    className="w-full bg-slate-950 border border-white/10 focus:border-blue-500/60 rounded-2xl px-4.5 py-3 text-white text-sm outline-none transition-all cursor-pointer"
                    value={form.deviceType}
                    onChange={(e) => setForm({ ...form, deviceType: e.target.value })}
                  >
                    <option value="iphone">📱 iPhone</option>
                    <option value="laptop">💻 Laptop</option>
                  </select>
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Condition</FieldLabel>
                <FieldContent>
                  <select
                    className="w-full bg-slate-950 border border-white/10 focus:border-blue-500/60 rounded-2xl px-4.5 py-3 text-white text-sm outline-none transition-all cursor-pointer"
                    value={form.condition}
                    onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  >
                    <option value="new">✨ Brand New</option>
                    <option value="used">🔄 Used / Handed</option>
                  </select>
                </FieldContent>
              </Field>
            </div>

            {/* Pricing */}
            <Field className="mb-5">
              <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Price (GHS)</FieldLabel>
              <FieldContent>
                <input
                  type="number"
                  placeholder="e.g. 3500"
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 focus:bg-blue-500/5 rounded-2xl px-4.5 py-3 text-white text-sm outline-none transition-all placeholder:text-slate-600"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </FieldContent>
            </Field>

            {/* Description */}
            <Field className="mb-8">
              <FieldLabel className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Listing Details</FieldLabel>
              <FieldContent>
                <textarea
                  rows={4}
                  placeholder="Specify model details, storage capacity, battery health, key specifications, accessories included..."
                  className="w-full bg-white/5 border border-white/10 focus:border-blue-500/60 focus:bg-blue-500/5 rounded-2xl px-4.5 py-3 text-white text-sm outline-none resize-none transition-all placeholder:text-slate-600"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </FieldContent>
            </Field>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full rounded-2xl py-6.5 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-sm border-0 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-500/20"
            >
              <MessageCircle className="size-4" />
              Submit Listing for Review
            </Button>
            <p className="text-slate-600 text-[10px] text-center mt-3">
              We review submissions to prevent scams. Real listing will show within 24 hours.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
export default SellSection;
