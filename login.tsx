import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PlatformState } from "@/lib/state";
import { ShieldCheck, ArrowRight, Loader2, KeyRound } from "lucide-react";
import assistantIcon from "@/assets/assistant-icon.png";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [showMfa, setShowMfa] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = PlatformState.getAllUsers().find(
        (u) => u.email.toLowerCase() === email.toLowerCase(),
      );

      if (!user) {
        setLoading(false);
        setError("User account not found. Try 'admin@growthai.com' or 'ceo@aveshenterprise.com'.");
        return;
      }

      // Simulate 2FA MFA requirement
      if (user.twoFactorEnabled && !showMfa) {
        setLoading(false);
        setShowMfa(true);
        setMessage(
          "Two-Factor Authentication is active for your account. Please enter the 6-digit verification code sent to your authenticated device (any 6 digits will work).",
        );
        return;
      }

      // Successfully logged in
      const successUser = PlatformState.login(email);
      setLoading(false);
      if (successUser) {
        navigate({ to: "/dashboard" });
      } else {
        setError("Could not initialize session. Please try again.");
      }
    }, 1200);
  };

  const handleForgotPassword = () => {
    if (!email) {
      setError("Please enter your email address to request a reset link.");
      return;
    }
    setError("");
    setMessage(
      `A password reset link has been dispatched to ${email}. If the account exists, you will receive instructions in under 2 minutes.`,
    );
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] text-white px-4">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-radial-gradient-dark pointer-events-none" />

      <div className="relative w-full max-w-md luxury-card rounded-2xl p-6 sm:p-10 border border-[oklch(0.86_0.18_175/15%)] bg-gradient-to-b from-[oklch(0.12_0.01_60)] to-[oklch(0.08_0_0)] shadow-[0_30px_100px_-20px_oklch(0.86_0.18_175/30%)]">
        {/* Branding Logo */}
        <div className="flex flex-col items-center text-center">
          <a href="/" className="flex items-center gap-2 mb-6">
            <img src={assistantIcon} alt="" className="h-8 w-8" />
            <span className="font-display text-lg tracking-wide">
              GrowthAI <span className="gold-gradient-text font-semibold">Agents</span>
            </span>
          </a>
          <h2 className="font-display text-2xl font-medium tracking-tight">Welcome Back</h2>
          <p className="mt-1.5 text-xs text-muted-foreground">
            Sign in to access your autonomous operational commands
          </p>
        </div>

        {error && (
          <div className="mt-6 p-3 rounded-lg border border-red-900/50 bg-red-950/20 text-xs text-red-400">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-6 p-3 rounded-lg border border-cyan-900/50 bg-cyan-950/20 text-xs text-cyan-400 leading-relaxed">
            {message}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          {!showMfa ? (
            <>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                  Corporate Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Access Key / Password
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[10px] text-cyan-400 hover:underline"
                  >
                    Forgot Access Key?
                  </button>
                </div>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  defaultValue="placeholder_password"
                  className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black px-4 py-3 text-xs text-white placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                />
              </div>
            </>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                  MFA Authentication Code
                </label>
                <button
                  type="button"
                  onClick={() => setShowMfa(false)}
                  className="text-[10px] text-cyan-400 hover:underline"
                >
                  Back to Login
                </button>
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  maxLength={6}
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  placeholder="000 000"
                  className="w-full rounded-lg border border-[oklch(0.86_0.18_175/20%)] bg-black pl-10 pr-4 py-3 text-xs text-white text-center tracking-[0.5em] placeholder-muted-foreground/60 focus:border-[oklch(0.86_0.18_175/50%)] focus:outline-none transition"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-semibold text-black transition hover:opacity-95 disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : showMfa ? (
              "Verify Code & Access Dashboard"
            ) : (
              "Sign In"
            )}
            {!loading && <ArrowRight className="h-3.5 w-3.5" />}
          </button>
        </form>

        <div className="mt-6 border-t border-[oklch(0.86_0.18_175/15%)] pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Deploying a new sovereign workforce?{" "}
            <a href="/signup" className="text-cyan-400 hover:underline font-medium">
              Initialize Organization Signup
            </a>
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/80">
          <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
          <span>Sovereign client logical isolation protocol active</span>
        </div>
      </div>
    </div>
  );
}
