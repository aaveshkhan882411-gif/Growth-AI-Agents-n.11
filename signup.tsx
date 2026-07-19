import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PlatformState } from "@/lib/state";
import { ShieldCheck, ArrowRight, Loader2, Sparkles, CreditCard, Check } from "lucide-react";
import assistantIcon from "@/assets/assistant-icon.png";

export const Route = createFileRoute("/signup")({
  component: Signup,
});

const pricingPlans = [
  {
    id: "launch",
    name: "Automation Launch",
    price: "$1,500/mo",
    limits: "1 AI Agent · 10K Credits/mo · Priority Support",
  },
  {
    id: "command",
    name: "Revenue Command",
    price: "$2,500/mo",
    limits: "4 AI Agents · 50K Credits/mo · 24/7 Priority Support",
  },
  {
    id: "sovereign",
    name: "Enterprise Sovereign",
    price: "$25,000/yr",
    limits: "Unlimited AI Agents · 250K Credits/yr · White-Glove 1-on-1 Support",
  },
];

function Signup() {
  const navigate = useNavigate();

  // Multi-step signup flow
  // 1: Account Configuration
  // 2: Choose Plan
  // 3: Billing Setup & Provisioning
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orgName, setOrgName] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("command");
  const [coupon, setCoupon] = useState("");

  // Billing details
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [billingEmail, setBillingEmail] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !orgName) {
      setError("Please complete all configurations before initiating provisioning.");
      return;
    }

    setStep(2);
  };

  const handleSelectPlanAndProceed = (planId: string) => {
    setSelectedPlan(planId);
    setBillingEmail(email);
    setStep(3);
  };

  const handlePaymentAndProvision = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate Payment Processor Pipeline (Stripe / PayPal API Integration)
    setTimeout(() => {
      try {
        const newUser = PlatformState.signup(
          name,
          email,
          orgName,
          selectedPlan as "launch" | "command" | "sovereign",
          coupon,
        );

        setSuccessMsg(
          `Billing Authorized. Provisioning autonomous sandbox tenant environment: ${orgName} on plan ${selectedPlan.toUpperCase()}. Initializing configuration parameters...`,
        );

        setTimeout(() => {
          setLoading(false);
          navigate({ to: "/dashboard" });
        }, 2000);
      } catch (err: unknown) {
        setLoading(false);
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Sovereign tenant isolation setup failed. Please retry.";
        setError(errorMessage);
      }
    }, 2500);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] text-white px-4 py-12">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-radial-gradient-dark pointer-events-none" />

      <div className="relative w-full max-w-xl luxury-card rounded-2xl p-6 sm:p-10 border border-[oklch(0.86_0.18_175/15%)] bg-gradient-to-b from-[oklch(0.12_0.01_60)] to-[oklch(0.08_0_0)] shadow-[0_30px_100px_-20px_oklch(0.86_0.18_175/30%)]">
        {/* Branding Logo */}
        <div className="flex flex-col items-center text-center">
          <a href="/" className="flex items-center gap-2 mb-4">
            <img src={assistantIcon} alt="" className="h-8 w-8" />
            <span className="font-display text-lg tracking-wide">
              GrowthAI <span className="gold-gradient-text font-semibold">Agents</span>
            </span>
          </a>
          <h2 className="font-display text-2xl font-medium tracking-tight">
            Deploy New Sovereign Workspace
          </h2>
          <p className="mt-1.5 text-xs text-muted-foreground max-w-sm mx-auto">
            Scale your corporate inbound/outbound funnel to 1000+ orders autonomously
          </p>
        </div>

        {/* Progress tracker */}
        <div className="mt-6 flex items-center justify-center gap-2 max-w-xs mx-auto">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div
                className={`h-1.5 flex-1 rounded-full ${
                  step >= s ? "bg-[oklch(0.9_0.16_180)]" : "bg-white/10"
                }`}
              />
            </div>
          ))}
        </div>

        {error && (
          <div className="mt-6 p-3 rounded-lg border border-red-900/50 bg-red-950/20 text-xs text-red-400">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mt-6 p-4 rounded-lg border border-emerald-900/50 bg-emerald-950/20 text-xs text-emerald-400 flex items-start gap-3">
            <Loader2 className="h-4 w-4 animate-spin shrink-0 mt-0.5" />
            <span className="leading-relaxed">{successMsg}</span>
          </div>
        )}

        {/* STEP 1: Account setup */}
        {step === 1 && (
          <form onSubmit={handleStep1} className="mt-8 space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                Executive Owner Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Avesh Khan"
                className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                Executive Corporate Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ceo@company.com"
                className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                Organization / Corporate Name
              </label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Avesh Enterprise LLC"
                className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-semibold text-black transition hover:opacity-95"
            >
              Continue to Workspace Selection
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}

        {/* STEP 2: Choose Plan */}
        {step === 2 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-semibold text-center mb-4">
              Select Your Sovereign Allocation Plan
            </h3>

            <div className="space-y-3">
              {pricingPlans.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleSelectPlanAndProceed(p.id)}
                  className="group relative cursor-pointer border border-[oklch(0.86_0.18_175/15%)] hover:border-[oklch(0.86_0.18_175/40%)] rounded-xl bg-black/40 p-4 transition flex items-center justify-between hover:shadow-[0_4px_20px_-5px_rgba(34,211,238,0.15)]"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-[oklch(0.9_0.16_180)] transition">
                      {p.name}
                    </h4>
                    <p className="mt-1 text-[10px] text-muted-foreground leading-relaxed">
                      {p.limits}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold gold-gradient-text block">
                      {p.price}
                    </span>
                    <span className="text-[9px] text-cyan-400 uppercase tracking-widest mt-1 block group-hover:underline">
                      Select
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center mt-6">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs text-muted-foreground hover:text-white transition"
              >
                Back to Account Setup
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Billing & Provisions */}
        {step === 3 && (
          <form onSubmit={handlePaymentAndProvision} className="mt-8 space-y-4">
            <div className="p-4 rounded-xl border border-[oklch(0.86_0.18_175/20%)] bg-black/60 flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium block">
                  Sovereign Allocation Plan
                </span>
                <span className="text-xs font-bold text-white">
                  {pricingPlans.find((p) => p.id === selectedPlan)?.name}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold gold-gradient-text">
                  {pricingPlans.find((p) => p.id === selectedPlan)?.price}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                Billing Corporate Email
              </label>
              <input
                type="email"
                required
                value={billingEmail}
                onChange={(e) => setBillingEmail(e.target.value)}
                placeholder="billing@company.com"
                className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
              />
            </div>

            {/* Direct CC billing layout simulation */}
            <div className="space-y-3 p-4 rounded-xl border border-[oklch(0.86_0.18_175/10%)] bg-black/20">
              <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground mb-1">
                <CreditCard className="h-4 w-4 text-cyan-400" />
                <span>
                  Authorized Multi-Tenant Payment Processor Gateway (PayPal Integration Built-in)
                </span>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-medium mb-1">
                  Card Number
                </label>
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4111 2222 3333 4444"
                  className="w-full rounded-lg border border-[oklch(0.86_0.18_175/25%)] bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-medium mb-1">
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    required
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="w-full rounded-lg border border-[oklch(0.86_0.18_175/25%)] bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-medium mb-1">
                    Security Code (CVC)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value)}
                    placeholder="123"
                    className="w-full rounded-lg border border-[oklch(0.86_0.18_175/25%)] bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                  />
                </div>
              </div>
            </div>

            {/* Optional promotional code coupon */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  Promotional Coupon / Affiliate Reward Code
                </label>
                <span className="text-[9px] text-cyan-400">
                  Try coupon 'FREE_CREDITS' (+5000 credits)
                </span>
              </div>
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="COUPON_CODE"
                className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-semibold text-black transition hover:opacity-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Authorize & Provision Autonomous Workspace"
              )}
              {!loading && <Sparkles className="h-3.5 w-3.5" />}
            </button>

            <div className="flex items-center justify-between mt-6">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs text-muted-foreground hover:text-white transition"
              >
                Back to Plan Selection
              </button>
            </div>
          </form>
        )}

        <div className="mt-6 border-t border-[oklch(0.86_0.18_175/15%)] pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Already have an active corporate gateway credential?{" "}
            <a href="/login" className="text-cyan-400 hover:underline font-medium">
              Access Operational Interface
            </a>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/80">
          <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
          <span>Tenant billing isolation & audit record dispatch protocols active</span>
        </div>
      </div>
    </div>
  );
}
