import { Check } from "lucide-react";

const pricingPlans = [
  {
    title: "Basic",
    price: "0",
    features: ["AI Chatbot", "Personalized recommendations", "Basic Support"],
    recommended: false,
  },
  {
    title: "Premium",
    price: "9.99",
    features: [
      "Everything in Basic",
      "Advanced AI features",
      "Priority Support",
      "Analytics Dashboard",
    ],
    recommended: true, // This one gets the special styling
  },
  {
    title: "Enterprise",
    price: "Custom",
    features: [
      "Everything in Premium",
      "Custom AI Model Training",
      "Dedicated Account Manager",
      "SLA Support",
    ],
    recommended: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Simple Pricing
          </h2>
          <p className="text-slate-400">
            Pay for what you use. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                plan.recommended
                  ? "border-purple-500 bg-slate-900"
                  : "border-slate-800 bg-slate-900/20"
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-medium text-purple-400 mb-2">{plan.title}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    {plan.price === "Custom" ? "Contact" : `$${plan.price}`}
                  </span>
                  {plan.price !== "Custom" && <span className="text-slate-500">/mo</span>}
                </div>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <Check className="w-5 h-5 text-purple-500 shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  plan.recommended
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;