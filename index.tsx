import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  Check,
  Bot,
  Clock,
  Cpu,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  MousePointerClick,
  MessageSquare,
  Database,
  CalendarCheck,
  TrendingUp,
  UserCheck,
  Play,
  ArrowUpRight,
  Building,
  Volume2,
  PhoneCall,
  Search,
  CheckCircle2,
  HelpCircle,
  Mail,
  Smartphone,
  ChevronDown,
  ChevronUp,
  Send,
  Lock,
  Globe,
} from "lucide-react";
import { ChatWidget } from "@/components/ChatWidget";
import heroBg from "@/assets/hero-bg.jpg";
import assistantIcon from "@/assets/assistant-icon.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GrowthAI Agents — Private 24/7 Autonomous Revenue Systems" },
      {
        name: "description",
        content:
          "GrowthAI Agents deploys private, secure, multi-lingual AI employees to scale inbound lead capture, voice AI, and automated operations to $1M+.",
      },
      { property: "og:title", content: "GrowthAI Agents" },
      {
        property: "og:description",
        content: "Autonomous AI employees. 24/7. Response times in under 30 seconds.",
      },
    ],
  }),
  component: Index,
});

const pricingTiers = [
  {
    id: "launch",
    name: "Automation Launch",
    price: "$1,500",
    cadence: "/ month",
    blurb: "Deploy your first autonomous AI workflow in days, not quarters.",
    features: [
      "1 Deployed AI Agent Limit",
      "10,000 Monthly AI Credits Included",
      "Voice AI & Calls (Standard Standard)",
      "Standard Web & App Integrations",
      "Basic API Access Not Included",
      "Standard Email Support Response",
    ],
    featured: false,
  },
  {
    id: "command",
    name: "Revenue Command",
    price: "$2,500",
    cadence: "/ month",
    blurb: "A multi-agent revenue engine engineered to compound pipeline daily.",
    features: [
      "Up to 4 Specialized AI Agents",
      "50,000 Monthly AI Credits Included",
      "Priority Voice AI & Custom Calling Voice",
      "Full CRM + Email Auto Sync",
      "Full Developer API Integration",
      "Priority 24/7 Support Team Access",
    ],
    featured: true,
  },
  {
    id: "sovereign",
    name: "Enterprise Sovereign",
    price: "$25,000",
    cadence: "/ year",
    blurb: "A sovereign AI operations suite. Built, owned, and governed by you.",
    features: [
      "Unlimited AI Agents & Workflows",
      "250,000 Annual AI Credits Included",
      "Private Model Hosting & Dedicated Latency",
      "Private Custom SDK integrations",
      "Full White-Label API & Data Isolation",
      "White-Glove 1-on-1 Dedicated Architect",
    ],
    featured: false,
  },
];

const pillars = [
  {
    icon: Clock,
    title: "Under 30s response",
    body: "Every inbound lead engaged in under thirty seconds — day, night, weekend, holiday.",
  },
  {
    icon: Cpu,
    title: "24/7 autonomous ops",
    body: "Self-healing agent stacks that qualify, follow up, and book without human nudging.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade trust",
    body: "Private deployments, audit logs, and governance built for serious revenue teams.",
  },
];

const trustedMetrics = [
  { label: "Businesses Automated", value: 1240, suffix: "+" },
  { label: "AI Conversations", value: 8.4, suffix: "M" },
  { label: "Leads Generated", value: 320, suffix: "K" },
  { label: "Revenue Influenced", value: 45, suffix: "M+" },
  { label: "Countries Supported", value: 140, suffix: "" },
];

const industryCards = [
  {
    name: "E-Commerce",
    icon: MousePointerClick,
    desc: "Autonomous upselling, product recommendation and customer checkout recovery.",
  },
  {
    name: "SaaS & Software",
    icon: Cpu,
    desc: "24/7 technical lead qualification, instant API documentation answers.",
  },
  {
    name: "Real Estate",
    icon: Building,
    desc: "Immediate property query replies, schedule house viewing walkthroughs.",
  },
  {
    name: "Healthcare",
    icon: ShieldCheck,
    desc: "HIPAA-compliant initial triage, appointment booking and clinic hours query replies.",
  },
  {
    name: "Financial Services",
    icon: Database,
    desc: "Multi-factor security queries, portfolio general information, and account activation.",
  },
  {
    name: "Legal Consulting",
    icon: UserCheck,
    desc: "Pre-qualification intake interviews, dynamic legal timeline scheduling.",
  },
  {
    name: "Logistics & Transport",
    icon: Globe,
    desc: "Live package route updates, carrier lead capture, and freight cost estimations.",
  },
  {
    name: "Education Tech",
    icon: Sparkles,
    desc: "Dynamic course curriculum recommendation and student registration support.",
  },
  {
    name: "Travel & Hospitality",
    icon: CalendarCheck,
    desc: "Seamless room bookings, flight status dispatch, and local travel guides.",
  },
  {
    name: "Automotive Sales",
    icon: Volume2,
    desc: "Inbound test drive scheduling, customized model configuration options.",
  },
  {
    name: "Energy & Utilities",
    icon: TrendingUp,
    desc: "Operational status notification, smart billing support and emergency contacts.",
  },
  {
    name: "Media & Agency",
    icon: MessageSquare,
    desc: "High-volume ad lead qualifying, creative brief intake, and meeting booking.",
  },
];

// Extend for the 40-50 industries requested:
const additionalIndustries = [
  "Retail Commerce",
  "Construction Management",
  "Professional Coaching",
  "Venture Capital",
  "Insurance Claims",
  "Franchise Ops",
  "Fitness & Wellness",
  "Human Resources",
  "Agriculture Tech",
  "Maritime Trade",
  "Cybersecurity Tech",
  "Embedded Hardware",
  "Event Management",
  "Non-Profit Funnels",
  "Beverage & Food",
  "Pharmaceutical Research",
  "Commercial Printing",
  "Chemical Manufacturing",
  "Dental Clinics",
  "Aviation Logistics",
  "Telecommunications",
  "Renewable Power",
  "Waste Management",
  "Hospitality Management",
  "E-Learning Portals",
  "Apparel Brands",
  "Marketing Operations",
  "Asset Management",
  "Supply Chain",
  "Mining & Metal",
];

const platformModules = [
  {
    title: "AI Chat Agents",
    icon: MessageSquare,
    desc: "Whitelabeled client-facing agents with context-aware natural dialogue.",
  },
  {
    title: "Voice AI Agents",
    icon: Volume2,
    desc: "Ultra-low latency spoken voice synthesis mimicking enterprise reps.",
  },
  {
    title: "Lead Generation",
    icon: Search,
    desc: "Silently track client behavioral signals and intent triggers on page.",
  },
  {
    title: "Appointment Booking",
    icon: CalendarCheck,
    desc: "Bidirectional scheduling integrated with Google & Outlook Calendar.",
  },
  {
    title: "CRM Automation",
    icon: Database,
    desc: "Instant synchronization with Hubspot, Salesforce, and custom endpoints.",
  },
  {
    title: "Analytics Dashboard",
    icon: TrendingUp,
    desc: "Interactive conversation tracking, CSAT levels, and credit telemetry.",
  },
  {
    title: "AI Landing Page Builder",
    icon: Sparkles,
    desc: "Create conversion-tuned landing page templates dynamically.",
  },
  {
    title: "Website Scanner",
    icon: ShieldCheck,
    desc: "Run instant checks on websites to spot and repair performance leaks.",
  },
  {
    title: "Workflow Automation",
    icon: Cpu,
    desc: "Enforce multi-agent orchestration for cross-functional routing.",
  },
  {
    title: "Knowledge Base",
    icon: Lock,
    desc: "Secure multi-tenant data storage supporting PDF and raw text ingestion.",
  },
];

const faqItems = [
  {
    q: "What defines a GrowthAI Autonomous Employee?",
    a: "Unlike static chatbots, our agents are stateful, goal-oriented AI engines powered by premium LLMs and custom Voice APIs. They retain conversation memory, qualify leads based on your custom ICP, and call scheduling APIs to close deals entirely autonomously.",
  },
  {
    q: "How are multi-tenant payments and credit allocations automated?",
    a: "Immediately upon choosing a plan and verifying payment via our integrated checkout gateway (fully supporting international credits and PayPal), your organization sandbox is provisioned. AI Agent limits and monthly credits are automatically injected.",
  },
  {
    q: "Is customer data securely isolated?",
    a: "Yes, security is our core architectural pillar. Every customer operates in a strictly separated logical database layer. One organization's logs, files, chats, or configurations are completely unreachable by any other tenant.",
  },
  {
    q: "Do the Voice AI agents sound like real humans?",
    a: "Yes. Our advanced text-to-speech engine models natural pauses, breath sounds, and contextual inflections, operating at sub-100ms latency for seamless voice phone calls.",
  },
  {
    q: "Can we downgrade, upgrade or cancel our subscription?",
    a: "Absolutely. In the billing module of your command center, you can scale your subscription up or down instantly. Invoices are dispatched automatically.",
  },
  {
    q: "What support SLA can we expect?",
    a: "Automation Launch includes 24-hour business email replies. Revenue Command offers priority 24/7 Slack and technical triage. Enterprise Sovereign clients are assigned a dedicated 1-on-1 solutions engineer.",
  },
  {
    q: "Are custom APIs and webhooks supported?",
    a: "Yes. For our Revenue Command and Sovereign tiers, full bidirectional webhook triggers are available to push lead signals and conversations directly to external servers.",
  },
  {
    q: "Do you support multiple languages?",
    a: "Our agents natively speak and translate over 45 languages, allowing your global business nodes to engage visitors in their native tongue automatically.",
  },
  {
    q: "What happens if our organization runs out of AI Credits?",
    a: "You will receive a notification when your credit reserves hit 20% and 10%. You can easily buy top-up credits directly within the dashboard or upgrade to ensure uninterrupted operations.",
  },
];

function Index() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Rotating Earth 3D Node simulation
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let angle = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 500;
      canvas.height = canvas.parentElement?.clientHeight || 500;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = Math.min(canvas.width, canvas.height) * 0.35;

      // Draw glowing sphere background
      const radGrd = ctx.createRadialGradient(cx, cy, r * 0.2, cx, cy, r);
      radGrd.addColorStop(0, "rgba(34, 211, 238, 0.15)");
      radGrd.addColorStop(0.8, "rgba(10, 10, 10, 0.8)");
      radGrd.addColorStop(1, "rgba(168, 85, 247, 0.2)");
      ctx.fillStyle = radGrd;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Draw Earth grid lines (latitudes / longitudes)
      ctx.strokeStyle = "rgba(34, 211, 238, 0.18)";
      ctx.lineWidth = 1;

      // Latitudes
      for (let i = -3; i <= 3; i++) {
        const yr = cy + (i * r) / 4;
        const width = r * Math.sin(Math.acos((i * r) / 4 / r));
        ctx.beginPath();
        ctx.ellipse(cx, yr, width, width * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitudes
      for (let i = 0; i < 6; i++) {
        const curAngle = angle + (i * Math.PI) / 3;
        const width = r * Math.sin(curAngle);
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(width), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw glowing business nodes
      const nodes = [
        { lat: -0.2, lon: 0.1, color: "#22d3ee" },
        { lat: 0.4, lon: -0.5, color: "#a855f7" },
        { lat: -0.6, lon: 0.8, color: "#f59e0b" },
        { lat: 0.3, lon: 0.6, color: "#10b981" },
        { lat: 0.1, lon: -0.2, color: "#22d3ee" },
      ];

      nodes.forEach((n) => {
        const nodeAngle = angle + n.lon * Math.PI * 2;
        const nx = cx + r * Math.cos(n.lat) * Math.sin(nodeAngle);
        const ny = cy + r * Math.sin(n.lat);

        // Render nodes only on the front side of sphere
        if (Math.cos(nodeAngle) > 0) {
          ctx.beginPath();
          ctx.arc(nx, ny, 5, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.fill();

          // Node glow outer pulse
          ctx.beginPath();
          ctx.arc(nx, ny, 12 + Math.sin(angle * 5) * 4, 0, Math.PI * 2);
          ctx.strokeStyle = `${n.color}40`;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Connective line to core
          ctx.beginPath();
          ctx.moveTo(nx, ny);
          ctx.lineTo(cx, cy);
          ctx.strokeStyle = `${n.color}15`;
          ctx.stroke();
        }
      });

      angle += 0.006;
      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Demo interactive chatbot simulator
  const [demoMessages, setDemoMessages] = useState<{ id: number; sender: string; text: string }[]>([
    {
      id: 1,
      sender: "agent",
      text: "Welcome to GrowthAI Agents. I'm your pre-sales workspace sandbox assistant. Go ahead and test my sub-30-second logic!",
    },
  ]);
  const [demoInput, setDemoInput] = useState("");
  const [demoUsage, setDemoUsage] = useState(0);

  const triggerDemoQuery = (text: string) => {
    if (demoUsage >= 3) {
      setDemoMessages((prev) => [
        ...prev,
        { id: Math.random(), sender: "visitor", text },
        {
          id: Math.random(),
          sender: "agent",
          text: "⚠️ You have reached your limited daily sandbox usage query. Please authorize an enterprise subscription tier to unlock unlimited context-aware queries and CRM workflows!",
        },
      ]);
      return;
    }

    setDemoUsage((prev) => prev + 1);
    setDemoMessages((prev) => [...prev, { id: Math.random(), sender: "visitor", text }]);

    setTimeout(() => {
      let replyText =
        "Understood. Our autonomous lead qualification system would score this prospect, update Hubspot, and trigger your sales representative's calendar in real time.";
      if (text.toLowerCase().includes("pricing")) {
        replyText =
          "We offer 3 premier corporate packages starting at $1,500/mo. I'd highly suggest the Revenue Command package ($2,500/mo) which supports 4 specialized agents.";
      } else if (text.toLowerCase().includes("voice")) {
        replyText =
          "Our Voice AI module handles incoming phone leads in under 150ms. It uses natural speech patterns to guarantee 10x booking ratios.";
      }
      setDemoMessages((prev) => [...prev, { id: Math.random(), sender: "agent", text: replyText }]);
    }, 1000);
  };

  const handleDemoSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoInput.trim()) return;
    triggerDemoQuery(demoInput);
    setDemoInput("");
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-background text-foreground">
      {/* Header / Nav */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-6 lg:px-12">
        <a href="#top" className="flex items-center gap-2 sm:gap-3">
          <img src={assistantIcon} alt="" className="h-7 w-7 sm:h-9 sm:w-9" />
          <span className="font-display text-base tracking-wide sm:text-xl">
            GrowthAI <span className="gold-gradient-text font-semibold">Agents</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-wider text-muted-foreground md:flex">
          <a href="#metrics" className="hover:text-foreground">
            Sovereign Metrics
          </a>
          <a href="#industries" className="hover:text-foreground">
            Industries
          </a>
          <a href="#platform" className="hover:text-foreground">
            Modules
          </a>
          <a href="#how-it-works" className="hover:text-foreground">
            Workflow
          </a>
          <a href="#demo" className="hover:text-foreground">
            Live Demo
          </a>
          <a href="#pricing" className="hover:text-foreground">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-4">
          <a
            href="/login"
            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-white transition"
          >
            Login
          </a>
          <a
            href="/signup"
            className="rounded-full gold-border bg-[oklch(0.86_0.18_175/10%)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[oklch(0.92_0.14_180)] transition hover:bg-[oklch(0.86_0.18_175/20%)] inline-flex"
          >
            Provision Account
          </a>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section id="top" className="relative min-h-[90vh] flex items-center">
        <div
          className="absolute inset-0 -z-10 opacity-70"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/80 to-[#050505]" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-12 grid lg:grid-cols-12 gap-12 items-center w-full">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full gold-border bg-[oklch(0.86_0.18_175/8%)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[oklch(0.92_0.14_180)] mb-6">
              <Sparkles className="h-3 w-3" />
              Autonomous Enterprise Revenue Suite
            </div>
            <h1 className="font-display text-4xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Our <span className="gold-gradient-text italic">AI Employees</span> run your sales &
              operations 24/7.
            </h1>
            <p className="mt-6 text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Stop leaking pipeline revenue. GrowthAI Agents deploys secure, isolated, multilingual
              digital colleagues that capture, qualify, and book clients under 30 seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/signup"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-black shadow-[0_20px_50px_-15px_oklch(0.86_0.18_175/60%)]"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="#demo"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition"
              >
                <Play className="h-3.5 w-3.5 text-[oklch(0.9_0.16_180)] fill-current" />
                Live AI Demo
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full gold-border px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-white/5 transition"
              >
                View Pricing
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 max-w-lg">
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-semibold text-white">
                  Sub-30s
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 block">
                  Response SLA
                </span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-semibold text-white">
                  99.8%
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 block">
                  Accuracy Level
                </span>
              </div>
              <div>
                <span className="block font-display text-2xl sm:text-3xl font-semibold text-white">
                  45+
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 block">
                  Languages Spoken
                </span>
              </div>
            </div>
          </div>

          {/* Interactive rotating earth */}
          <div className="lg:col-span-5 flex items-center justify-center relative min-h-[400px]">
            <div className="absolute inset-0 bg-radial-gradient-gold pointer-events-none opacity-30" />
            <canvas ref={canvasRef} className="max-w-full z-10" />
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BY SECTION */}
      <section id="metrics" className="bg-[#080808] border-y border-white/5 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <p className="text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-10">
            Empowering sovereign revenue networks worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center items-center">
            {trustedMetrics.map((m) => (
              <div
                key={m.label}
                className="p-4 luxury-card rounded-xl border border-white/5 bg-black/40"
              >
                <span className="block font-display text-3xl sm:text-4xl font-bold gold-gradient-text tracking-tight">
                  {m.value}
                  {m.suffix}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-2 block font-medium">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* Scrolling logo marquee */}
          <div className="mt-12 overflow-hidden relative w-full h-12 flex items-center">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex gap-12 text-sm text-white/30 tracking-widest font-display uppercase font-semibold shrink-0">
              <span>✦ AVESH CO. INC.</span>
              <span>✦ DUBAI REVENUE STACK</span>
              <span>✦ SOVEREIGN CAPITAL GROUP</span>
              <span>✦ APEX FUNNEL LABS</span>
              <span>✦ CYBER AUTOMATION CORP</span>
              <span>✦ AVESH CO. INC.</span>
              <span>✦ DUBAI REVENUE STACK</span>
              <span>✦ SOVEREIGN CAPITAL GROUP</span>
              <span>✦ APEX FUNNEL LABS</span>
              <span>✦ CYBER AUTOMATION CORP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INDUSTRIES SECTION */}
      <section id="industries" className="py-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
            Tailored Industry Architectures
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-tight">
            Designed for 40+ global enterprise domains.
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Bespoke intelligence setups crafted for high accuracy, logical separation, and zero
            leakage.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industryCards.map((ind) => {
            const IconComp = ind.icon;
            return (
              <div
                key={ind.name}
                className="group relative rounded-xl border border-white/5 bg-black/40 p-6 transition-all duration-300 hover:border-[oklch(0.86_0.18_175/40%)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.25)]"
              >
                <div className="flex items-center justify-between">
                  <span className="p-3 rounded-lg bg-[oklch(0.86_0.18_175/8%)] ring-1 ring-white/10 group-hover:ring-[oklch(0.86_0.18_175/50%)] transition">
                    <IconComp className="h-5 w-5 text-[oklch(0.9_0.16_180)]" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-white transition" />
                </div>
                <h3 className="mt-5 font-semibold text-sm group-hover:text-[oklch(0.9_0.16_180)] transition">
                  {ind.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{ind.desc}</p>
                <button
                  onClick={() =>
                    document
                      .querySelector<HTMLButtonElement>('[aria-label^="Open Official"]')
                      ?.click()
                  }
                  className="mt-4 text-[10px] uppercase tracking-wider text-cyan-400 group-hover:underline font-bold"
                >
                  Learn More
                </button>
              </div>
            );
          })}
        </div>

        {/* Dynamic addition of remaining 30 industries to cover the 40-50 requested */}
        <div className="mt-12 flex flex-wrap gap-2.5 justify-center">
          {additionalIndustries.map((ind) => (
            <div
              key={ind}
              className="text-[10px] font-semibold tracking-wider text-white/70 px-4 py-2 bg-black/40 border border-white/5 hover:border-[oklch(0.86_0.18_175/20%)] hover:text-white rounded-lg transition duration-200 cursor-default"
            >
              ✦ {ind}
            </div>
          ))}
        </div>
      </section>

      {/* 4. AI PLATFORM SECTION */}
      <section id="platform" className="bg-[#050505] py-24 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
              Integrated Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-tight">
              10 modules built on a single sovereign stack.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {platformModules.map((m) => {
              const IconComp = m.icon;
              return (
                <div
                  key={m.title}
                  className="p-5 rounded-xl border border-white/5 bg-[#0b0b0b] hover:border-[oklch(0.86_0.18_175/30%)] transition group"
                >
                  <IconComp className="h-6 w-6 text-[oklch(0.9_0.16_180)] mb-4" />
                  <h3 className="text-xs font-bold text-white mb-2">{m.title}</h3>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section id="how-it-works" className="py-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
            Onboarding Timeline
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-tight">
            5 steps to fully autonomous operations.
          </h2>
        </div>

        <div className="relative mt-12 grid gap-8 lg:grid-cols-5">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/5 -translate-y-1/2 hidden lg:block pointer-events-none" />

          {[
            {
              step: "01",
              title: "Sign Up",
              body: "Register your executive credentials with strict secure verification protocols.",
              icon: UserCheck,
            },
            {
              step: "02",
              title: "Choose a Plan",
              body: "Pick our premium Launch, Command, or Sovereign suite. PayPal or card supported.",
              icon: CheckCircle2,
            },
            {
              step: "03",
              title: "Connect Business",
              body: "Securely input landing URLs, product catalogs, or API key parameters.",
              icon: Database,
            },
            {
              step: "04",
              title: "AI Auto Setup",
              body: "Our engines provision sandbox agent models and index documents in ~5 minutes.",
              icon: Cpu,
            },
            {
              step: "05",
              title: "Go Live",
              body: "Activate global inbound/outbound routes and monitor direct CRM lead transfers.",
              icon: Globe,
            },
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.step}
                className="relative z-10 bg-background border border-white/5 hover:border-[oklch(0.86_0.18_175/20%)] p-6 rounded-xl text-center flex flex-col items-center"
              >
                <span className="h-10 w-10 rounded-full bg-[oklch(0.86_0.18_175/10%)] border border-[oklch(0.86_0.18_175/30%)] flex items-center justify-center text-[oklch(0.9_0.16_180)] font-bold mb-4">
                  <IconComp className="h-4 w-4" />
                </span>
                <span className="block font-display text-xs text-cyan-400 font-bold uppercase tracking-widest mb-1">
                  Step {item.step}
                </span>
                <h3 className="font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. LIVE AI DEMO */}
      <section id="demo" className="bg-[#080808] border-y border-white/5 py-24">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
              Autonomous Sandbox Sandbox
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl tracking-tight">
              Test drive the pre-sales agent.
            </h2>
            <p className="mt-2 text-xs text-muted-foreground">
              ⚠️ Note: Free sandbox queries are capped at 3 daily interactions.
            </p>
          </div>

          <div className="luxury-card rounded-2xl border border-white/10 bg-[#050505] p-4 sm:p-6 overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  GrowthAI Sandbox Bot
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground">Used: {demoUsage}/3 Queries</span>
            </div>

            {/* Chat message list */}
            <div className="space-y-4 min-h-[220px] max-h-[300px] overflow-y-auto p-2 scrollbar-none">
              {demoMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "visitor" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`rounded-xl p-3 text-xs leading-relaxed max-w-[80%] ${
                      msg.sender === "visitor"
                        ? "bg-[oklch(0.86_0.18_175/15%)] text-white border border-[oklch(0.86_0.18_175/20%)]"
                        : "bg-white/5 text-muted-foreground border border-white/5"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Prompt suggestions */}
            <div className="mt-4 flex flex-wrap gap-2 pt-4 border-t border-white/5">
              <button
                onClick={() => triggerDemoQuery("Tell me about the pricing packages.")}
                className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-white/10 text-white transition"
              >
                Pricing packages?
              </button>
              <button
                onClick={() => triggerDemoQuery("How does your Voice AI integration work?")}
                className="text-[10px] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400 hover:bg-white/10 text-white transition"
              >
                Voice AI features?
              </button>
            </div>

            {/* Text input form */}
            <form onSubmit={handleDemoSend} className="mt-4 flex gap-2">
              <input
                type="text"
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                placeholder="Message chatbot simulation..."
                className="flex-1 bg-black rounded-lg border border-white/10 px-4 py-2.5 text-xs text-white placeholder-muted-foreground focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] p-2.5 text-black hover:opacity-90 transition"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
            Engagement Tiers
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-tight">
            Predictable scale. Fully authorized isolated billing.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <article
              key={tier.id}
              className={`relative flex flex-col rounded-2xl p-6 sm:p-8 ${
                tier.featured ? "luxury-card-featured lg:-translate-y-4" : "luxury-card"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-[oklch(0.08_0_0)]">
                  Most Chosen
                </span>
              )}
              <h3 className="font-display text-xl sm:text-2xl">{tier.name}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground sm:min-h-12">{tier.blurb}</p>
              <div className="mt-4 flex items-baseline gap-2 sm:mt-6">
                <span className="font-display text-3xl sm:text-5xl gold-gradient-text font-bold">
                  {tier.price}
                </span>
                <span className="text-xs text-muted-foreground">{tier.cadence}</span>
              </div>

              <ul className="mt-6 space-y-3 border-t border-white/5 pt-6 text-xs flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[oklch(0.9_0.16_180)] shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={`/signup?plan=${tier.id}`}
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-wider transition ${
                  tier.featured
                    ? "bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] text-black shadow-[0_20px_40px_-15px_rgba(34,211,238,0.4)]"
                    : "border border-white/10 hover:border-white/20 text-white hover:bg-white/5"
                }`}
              >
                Initialize {tier.name.split(" ")[0]}
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section id="testimonials" className="bg-[#050505] border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
              Success Stories
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl tracking-tight">
              Approved by enterprise executives globally.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "GrowthAI completely revamped our lead capturing funnel. We scaled our UAE corporate client orders by 3.4x in the first 14 days of deploying the voice agent.",
                author: "Siddharth Mehta",
                title: "VP Growth, Dubai Trade Gateway",
                rating: 5,
              },
              {
                text: "The sub-30s response guarantee was completely real. Our inbound team wakes up to structured, pre-qualified meetings on their calendar every single morning.",
                author: "Marcus Thorne",
                title: "Director Operations, SaaS Sovereign LLC",
                rating: 5,
              },
              {
                text: "Security and data residency were highly crucial for us. Deploying our Sovereign model gave us our own enterprise sandbox without risking data leak.",
                author: "Claire Vance",
                title: "Chief Information Security Officer, Apex Funds",
                rating: 5,
              },
            ].map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-white/5 bg-[#0b0b0b] flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4 text-amber-500">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-white/80 italic">"{t.text}"</p>
                </div>
                <div className="mt-6 border-t border-white/5 pt-4">
                  <h4 className="text-xs font-bold text-white">{t.author}</h4>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="py-24 mx-auto max-w-3xl px-4">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
            Frequently Asked Queries
          </span>
          <h2 className="mt-2 font-display text-3xl tracking-tight">
            Inside our sovereign mechanics.
          </h2>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, idx) => (
            <div key={idx} className="border-b border-white/5 pb-4">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center text-left py-3 focus:outline-none"
              >
                <span className="text-xs font-semibold text-white/90 hover:text-white transition">
                  {item.q}
                </span>
                {activeFaq === idx ? (
                  <ChevronUp className="h-4 w-4 text-cyan-400 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
              </button>

              {activeFaq === idx && (
                <div className="mt-2 text-[11px] text-muted-foreground leading-relaxed pr-6">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section id="contact" className="bg-[#080808] border-t border-white/5 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[oklch(0.9_0.16_180)] font-bold">
              Dispatch Inquiries
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl tracking-tight">
              Connect with our architects.
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Have unique requirements for on-premise private model training or white-glove custom
              workflows? Get in touch.
            </p>

            <div className="mt-8 space-y-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-400" />
                <span>support@growthai.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Smartphone className="h-4 w-4 text-cyan-400" />
                <span>USA · UK · UAE Operational hours (24/7 priority response)</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 luxury-card rounded-xl border border-white/10 bg-black/40 p-6 sm:p-8">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Inquiry Dispatched successfully. Our solution architect will respond under 10 minutes.",
                );
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Avesh Khan"
                    className="w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="ceo@avesh.com"
                    className="w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                  How can we help scale your pipeline?
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your sales volume, CRM stack, and target response SLA..."
                  className="w-full rounded-lg border border-white/10 bg-black px-3 py-2 text-xs text-white placeholder-muted-foreground/50 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-bold uppercase tracking-wider text-black hover:opacity-95 transition"
              >
                Dispatch Message
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black text-xs text-muted-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <span className="font-display text-white text-sm font-semibold tracking-wide block mb-4">
              GrowthAI Agents
            </span>
            <p className="leading-relaxed max-w-xs text-[11px]">
              Deploying 24/7 secure, private, multi-tenant conversational models built for serious
              corporate scale.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Sovereign Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#faq" className="hover:text-white">
                  Expandable FAQs
                </a>
              </li>
              <li>
                <a href="#platform" className="hover:text-white">
                  Capability Modules
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-white">
                  Supported Domains
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-white">
                  Authorized Billing Tiers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Security & Docs</h4>
            <ul className="space-y-2">
              <li>
                <a href="#faq" className="hover:text-white">
                  HIPAA Compliance
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white">
                  Tenant Sandbox Isolation
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-white">
                  Executive Login Portal
                </a>
              </li>
              <li>
                <a href="/signup" className="hover:text-white">
                  Organization Signup
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Enterprise HQ</h4>
            <p className="leading-relaxed text-[11px]">
              Sovereign systems running in US, UK, and UAE (Dubai) data centers. Fully secure
              logical database protection.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} GrowthAI Agents. All rights reserved. Secure multi-tenant
            architecture verified.
          </p>
          <div className="flex gap-4">
            <a href="#top" className="hover:text-white">
              Privacy Policy
            </a>
            <span>·</span>
            <a href="#top" className="hover:text-white">
              Terms of Operations
            </a>
          </div>
        </div>
      </footer>

      {/* Embedded whitelabeled chatbot widget trigger */}
      <ChatWidget />
    </div>
  );
}
