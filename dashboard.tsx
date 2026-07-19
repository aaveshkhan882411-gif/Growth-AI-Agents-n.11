import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  PlatformState,
  User,
  Organization,
  AIAgent,
  Lead,
  Conversation,
  AffiliateAccount,
  SupportTicket,
  WebsiteScanResult,
  AuditLog,
  UserRole,
} from "@/lib/state";
import {
  LayoutDashboard,
  Bot,
  DollarSign,
  PhoneCall,
  Search,
  Database,
  TrendingUp,
  Sparkles,
  ShieldAlert,
  Cpu,
  Lock,
  MessageSquare,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  FolderOpen,
  Mail,
  UserCheck,
  Plus,
  Trash2,
  Calendar,
  Layers,
  FileText,
  AlertCircle,
  Eye,
  CheckCircle2,
  Send,
  Download,
  Terminal,
  Activity,
  Award,
  ChevronUp,
  ChevronDown,
  ShieldCheck,
  Smartphone,
  Info,
} from "lucide-react";
import assistantIcon from "@/assets/assistant-icon.png";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [org, setOrg] = useState<Organization | undefined>(undefined);
  const [activeTab, setActiveTab] = useState("overview");

  // Load and enforce authentication
  useEffect(() => {
    const user = PlatformState.getCurrentUser();
    if (!user) {
      navigate({ to: "/login" });
      return;
    }
    setCurrentUser(user);
    setOrg(PlatformState.getOrganization(user.orgId));
  }, [navigate]);

  const handleLogout = () => {
    PlatformState.logout();
    navigate({ to: "/login" });
  };

  if (!currentUser || !org) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center">
          <Activity className="h-8 w-8 animate-spin text-cyan-400 mx-auto mb-4" />
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Enforcing secure multi-tenant sandbox...
          </p>
        </div>
      </div>
    );
  }

  // Define sidebar navigation items
  const menuItems = [
    { id: "overview", label: "AI Agent Overview", icon: LayoutDashboard },
    { id: "agents", label: "AI Agent Builder", icon: Bot },
    { id: "conversations", label: "Conversations Hub", icon: MessageSquare },
    { id: "leads", label: "Leads Pipeline", icon: Search },
    { id: "crm", label: "CRM Management", icon: Database },
    { id: "analytics", label: "AI Analytics", icon: TrendingUp },
    { id: "scanner", label: "Website Scanner", icon: ShieldAlert },
    { id: "builder", label: "Landing Page Builder", icon: Sparkles },
    { id: "affiliate", label: "Affiliate System", icon: Award },
    { id: "billing", label: "Billing & Invoices", icon: DollarSign },
    { id: "team", label: "Team Management", icon: Users },
    { id: "tickets", label: "Support Tickets", icon: HelpCircle },
    { id: "settings", label: "System Settings", icon: Settings },
  ];

  // Admin Toggle
  const showAdminPortal = currentUser.role === "Super Admin";

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row">
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/5 bg-[#0a0a0a] flex flex-col shrink-0">
        {/* Sidebar Header branding */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={assistantIcon} alt="" className="h-6 w-6" />
            <span className="font-display text-sm tracking-wide font-semibold">
              GrowthAI <span className="gold-gradient-text">Command</span>
            </span>
          </div>
          <span className="text-[9px] uppercase font-bold text-cyan-400 border border-cyan-400/30 rounded px-1.5 py-0.5 bg-cyan-950/20">
            Tenant Sandbox
          </span>
        </div>

        {/* User Info Capsule */}
        <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center gap-3">
          <img
            src={
              currentUser.avatar ||
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60"
            }
            alt=""
            className="h-9 w-9 rounded-full object-cover border border-[oklch(0.86_0.18_175/30%)]"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-white truncate">{currentUser.name}</h4>
            <span className="text-[9px] text-muted-foreground truncate block capitalize">
              {currentUser.role}
            </span>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? "bg-gradient-to-r from-[oklch(0.86_0.18_175/12%)] to-transparent text-[oklch(0.92_0.14_180)] border-l-2 border-[oklch(0.9_0.16_180)] font-bold"
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                }`}
              >
                <IconComp className={`h-4 w-4 ${isActive ? "text-[oklch(0.9_0.16_180)]" : ""}`} />
                {item.label}
              </button>
            );
          })}

          {/* Super Admin section toggle if applicable */}
          {showAdminPortal && (
            <div className="pt-4 border-t border-white/5 mt-4">
              <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground px-3">
                Platform Admin
              </span>
              <button
                onClick={() => setActiveTab("admin")}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition mt-1 ${
                  activeTab === "admin"
                    ? "bg-red-500/10 text-red-400 border-l-2 border-red-500 font-bold"
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                }`}
              >
                <Cpu className="h-4 w-4" />
                Global HQ Command
              </button>
            </div>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5">
          <div className="p-3 rounded-lg bg-black/60 border border-white/5 text-[10px] leading-relaxed mb-4">
            <span className="font-semibold block text-white">
              Active Plan: {org.planId.toUpperCase()}
            </span>
            <span className="text-muted-foreground">
              Credits: {org.aiCreditsTotal - org.aiCreditsUsed} left
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded-lg transition"
          >
            <LogOut className="h-4 w-4" />
            Security Sign Out
          </button>
        </div>
      </aside>

      {/* DYNAMIC CONTENT WRAPPER */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <header className="border-b border-white/5 bg-[#0a0a0a]/50 p-4 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-semibold capitalize text-white">
              Sovereign Command Console ·{" "}
              {activeTab === "admin"
                ? "Global Super Admin"
                : menuItems.find((m) => m.id === activeTab)?.label}
            </h1>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              Secure isolation verified for tenant ID:{" "}
              <span className="text-cyan-400">{org.name}</span>
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="hidden sm:flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-muted-foreground">Edge servers: running</span>
            </div>
          </div>
        </header>

        <div className="p-6 flex-1 space-y-6">
          <DashboardContent
            activeTab={activeTab}
            currentUser={currentUser}
            org={org}
            setOrg={setOrg}
          />
        </div>
      </main>
    </div>
  );
}

// Inner router routing dynamic component states based on selected tab
function DashboardContent({
  activeTab,
  currentUser,
  org,
  setOrg,
}: {
  activeTab: string;
  currentUser: User;
  org: Organization;
  setOrg: React.Dispatch<React.SetStateAction<Organization | undefined>>;
}) {
  switch (activeTab) {
    case "overview":
      return <OverviewTab org={org} />;
    case "agents":
      return <AgentBuilderTab org={org} />;
    case "conversations":
      return <ConversationsHubTab org={org} />;
    case "leads":
      return <LeadsPipelineTab org={org} />;
    case "crm":
      return <CrmManagementTab org={org} />;
    case "analytics":
      return <AnalyticsTab org={org} />;
    case "scanner":
      return <WebsiteScannerTab org={org} />;
    case "builder":
      return <LandingPageBuilderTab org={org} />;
    case "affiliate":
      return <AffiliateSystemTab currentUser={currentUser} />;
    case "billing":
      return <BillingTab org={org} setOrg={setOrg} />;
    case "team":
      return <TeamManagementTab org={org} />;
    case "tickets":
      return <SupportTicketsTab currentUser={currentUser} org={org} />;
    case "settings":
      return <SettingsTab currentUser={currentUser} org={org} />;
    case "admin":
      return <SuperAdminHQTab />;
    default:
      return <div className="text-xs text-muted-foreground">Tab Content In Development</div>;
  }
}

// ==========================================
// 1. OVERVIEW TAB
// ==========================================
function OverviewTab({ org }: { org: Organization }) {
  const activeAgents = PlatformState.getAgents(org.id);
  const leads = PlatformState.getLeads(org.id);

  return (
    <div className="space-y-6">
      {/* Telemetry counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Active AI Agents",
            value: `${activeAgents.length}/${org.aiAgentLimit}`,
            icon: Bot,
          },
          {
            label: "AI Credits Allocation",
            value: `${org.aiCreditsTotal - org.aiCreditsUsed}/${org.aiCreditsTotal}`,
            icon: Cpu,
          },
          { label: "Voice Usage", value: `${org.voiceUsageMinutes} Minutes`, icon: PhoneCall },
          { label: "Total Leads Ingested", value: leads.length.toString(), icon: Search },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="p-4 rounded-xl border border-white/5 bg-gradient-to-b from-[#0e0e0e] to-black"
            >
              <div className="flex items-center justify-between mb-3 text-muted-foreground">
                <span className="text-[10px] uppercase tracking-wider">{c.label}</span>
                <Icon className="h-4 w-4 text-cyan-400" />
              </div>
              <span className="block font-display text-2xl font-bold text-white">{c.value}</span>
            </div>
          );
        })}
      </div>

      {/* Agents Quick List */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl border border-white/5 bg-gradient-to-b from-[#0e0e0e] to-black">
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
            <h3 className="text-xs uppercase tracking-wider font-semibold">
              Active Autonomous Workforce
            </h3>
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-950/20 text-emerald-400 border border-emerald-500/20">
              Running
            </span>
          </div>

          <div className="space-y-4">
            {activeAgents.map((a) => (
              <div
                key={a.id}
                className="p-3.5 rounded-lg border border-white/5 bg-black/40 flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs font-bold text-white">{a.name}</h4>
                  <span className="text-[10px] text-muted-foreground mt-0.5 block">
                    {a.businessType}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-cyan-400 bg-cyan-950/20 border border-cyan-400/20 px-2 py-0.5 rounded">
                    {a.language}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live System Log stream */}
        <div className="p-5 rounded-xl border border-white/5 bg-gradient-to-b from-[#0e0e0e] to-black">
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
            <h3 className="text-xs uppercase tracking-wider font-semibold">
              Secure Audits Dispatch
            </h3>
            <Terminal className="h-4 w-4 text-cyan-400" />
          </div>

          <div className="space-y-3 font-mono text-[10px] max-h-[220px] overflow-y-auto">
            {PlatformState.getAuditLogs(org.id, "Customer Account Owner")
              .slice(0, 4)
              .map((l) => (
                <div key={l.id} className="p-2 bg-black border border-white/5 rounded">
                  <span className="text-cyan-400">
                    [{new Date(l.createdAt).toLocaleTimeString()}]
                  </span>{" "}
                  <span className="text-white font-bold">{l.action}</span> - {l.details}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. AI AGENT BUILDER TAB
// ==========================================
function AgentBuilderTab({ org }: { org: Organization }) {
  const [agents, setAgents] = useState<AIAgent[]>([]);
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [tone, setTone] = useState("Consultative, Professional");
  const [lang, setLang] = useState("English");
  const [voiceModel, setVoiceModel] = useState("Echo Male (SaaS Core)");
  const [welcome, setWelcome] = useState("");
  const [escalation, setEscalation] = useState("");
  const [kbFile, setKbFile] = useState<File | null>(null);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const load = () => {
    setAgents(PlatformState.getAgents(org.id));
  };

  useEffect(() => {
    load();
  }, [org.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (agents.length >= org.aiAgentLimit) {
      setError(
        `Your organization limits active agent stacks to ${org.aiAgentLimit}. Scale subscription to deploy more.`,
      );
      return;
    }

    if (!name || !businessType || !welcome || !escalation) {
      setError("Please input all mandatory model configuration parameters.");
      return;
    }

    const kbFiles = kbFile
      ? [{ name: kbFile.name, size: "1.4 MB", uploadedAt: new Date().toISOString() }]
      : [];

    PlatformState.addAgent(org.id, {
      name,
      businessType,
      brandColors: { primary: "#22d3ee", secondary: "#a855f7" },
      toneOfVoice: tone,
      language: `${lang} (${voiceModel})`,
      welcomeMessage: welcome,
      knowledgeBaseFiles: kbFiles,
      businessHours: { start: "08:00", end: "20:00", timezone: "America/New_York" },
      leadFields: [{ name: "name", label: "Full Name", type: "text", required: true }],
      appointmentRules: {
        durationMinutes: 30,
        availableDays: ["Monday", "Tuesday", "Wednesday"],
        slots: ["10:00", "14:00"],
      },
      faqs: [
        {
          question: "Do you offer a demo trial?",
          answer: "Yes, you can register for our Automation Launch tier anytime.",
        },
      ],
      escalationEmail: escalation,
      status: "active",
    });

    setSuccess(`Successfully compiled and activated AI Agent Node: ${name}.`);
    setName("");
    setBusinessType("");
    setWelcome("");
    setEscalation("");
    setKbFile(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
          <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-6 flex items-center gap-2">
            <Bot className="h-4 w-4 text-cyan-400" />
            Autonomous AI & Voice Setup Wizard
          </h3>

          {error && (
            <div className="p-3 mb-4 text-xs bg-red-950/20 text-red-400 rounded-lg border border-red-900/40">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 mb-4 text-xs bg-emerald-950/20 text-emerald-400 rounded-lg border border-emerald-900/40">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Agent Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sales Voice Agent"
                  className="w-full bg-black border border-white/10 px-3.5 py-2 text-xs rounded-lg text-white focus:border-cyan-400/50 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Business Vertical
                </label>
                <input
                  type="text"
                  required
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  placeholder="E-Commerce Customer Triage"
                  className="w-full bg-black border border-white/10 px-3.5 py-2 text-xs rounded-lg text-white focus:border-cyan-400/50 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Tone Profile
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs rounded-lg text-white"
                >
                  <option>Consultative, Professional</option>
                  <option>Warm, Helpful Support</option>
                  <option>Assertive Outbound Sales</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Language
                </label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs rounded-lg text-white"
                >
                  <option>English</option>
                  <option>Spanish</option>
                  <option>Arabic</option>
                  <option>Multilingual Core</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Voice Model Selector
                </label>
                <select
                  value={voiceModel}
                  onChange={(e) => setVoiceModel(e.target.value)}
                  className="w-full bg-black border border-white/10 px-3 py-2 text-xs rounded-lg text-white"
                >
                  <option>Echo Male (SaaS Core)</option>
                  <option>Alloy Female (Support Core)</option>
                  <option>Nova Female (Corporate Outbound)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                Dialogue Welcome Hook
              </label>
              <textarea
                required
                value={welcome}
                onChange={(e) => setWelcome(e.target.value)}
                placeholder="Hello! Welcome to our corporate channel. How can I scale your revenue metrics today?"
                rows={3}
                className="w-full bg-black border border-white/10 px-3.5 py-2 text-xs rounded-lg text-white focus:border-cyan-400/50 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Knowledge Base PDF Ingestion
                </label>
                <input
                  type="file"
                  accept=".pdf,.txt"
                  onChange={(e) => setKbFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full bg-black border border-white/10 px-3 py-1.5 text-xs rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
                  Escalation CRM Handover Email
                </label>
                <input
                  type="email"
                  required
                  value={escalation}
                  onChange={(e) => setEscalation(e.target.value)}
                  placeholder="executive@company.com"
                  className="w-full bg-black border border-white/10 px-3.5 py-2 text-xs rounded-lg text-white focus:border-cyan-400/50 outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-bold uppercase text-black rounded-lg transition hover:opacity-95"
            >
              Compile and Deploy Active Agent Node
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
            <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4 flex items-center justify-between">
              <span>
                Deployed Active Workforce ({agents.length}/{org.aiAgentLimit})
              </span>
              <Activity className="h-3.5 w-3.5 text-cyan-400 animate-pulse" />
            </h3>
            <div className="space-y-3">
              {agents.map((a) => (
                <div
                  key={a.id}
                  className="p-4 bg-black border border-white/5 rounded-lg flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white">{a.name}</h4>
                    <p className="text-[10px] text-muted-foreground mt-1">
                      Configured Voice: {a.language}
                    </p>
                    {a.knowledgeBaseFiles.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-[9px] text-cyan-400 bg-cyan-950/20 px-2 py-0.5 rounded mt-1.5">
                        <FileText className="h-2.5 w-2.5" />
                        {a.knowledgeBaseFiles[0].name}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    Online
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. CONVERSATIONS HUB TAB
// ==========================================
function ConversationsHubTab({ org }: { org: Organization }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);
  const [replyText, setReplyText] = useState("");

  const load = () => {
    const list = PlatformState.getConversations(org.id);
    setConversations(list);
    if (list.length > 0) {
      setSelectedConv(list[0]);
    }
  };

  useEffect(() => {
    load();
  }, [org.id]);

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedConv) return;

    const updatedMessages = [
      ...selectedConv.messages,
      {
        id: "msg_" + Math.random().toString(36).substring(2, 9),
        sender: "human" as const,
        text: replyText,
        timestamp: new Date().toISOString(),
      },
    ];

    selectedConv.messages = updatedMessages;
    setReplyText("");
    PlatformState.save();
    load();
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 min-h-[500px]">
      {/* Session selection column */}
      <div className="lg:col-span-4 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
            Interactive Chat/Voice Sessions
          </h3>
          <div className="space-y-2">
            {conversations.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedConv(c)}
                className={`p-3 rounded-lg border cursor-pointer transition ${
                  selectedConv?.id === c.id
                    ? "border-[oklch(0.86_0.18_175/45%)] bg-[oklch(0.86_0.18_175/8%)]"
                    : "border-white/5 bg-black/40 hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-white truncate">{c.visitorId}</span>
                  <span className="text-[9px] uppercase text-cyan-400 font-medium capitalize">
                    {c.channel}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate">
                  {c.messages[c.messages.length - 1]?.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Message timeline thread */}
      <div className="lg:col-span-8 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 flex flex-col justify-between overflow-hidden">
        {selectedConv ? (
          <>
            <div className="p-4 border-b border-white/5 bg-black/20 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white">
                  Session Feed: {selectedConv.visitorId}
                </h4>
                <p className="text-[10px] text-muted-foreground block mt-0.5">
                  AI Analyzed Sentiment:{" "}
                  <span className="text-cyan-400">{selectedConv.sentiment}</span>
                </p>
              </div>
              <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-400/20 px-2 py-0.5 rounded">
                Live Copilot Intercept Active
              </span>
            </div>

            <div className="p-4 flex-1 space-y-4 max-h-[350px] overflow-y-auto">
              {selectedConv.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.sender === "human" || m.sender === "agent" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl text-xs leading-relaxed max-w-[80%] border ${
                      m.sender === "visitor"
                        ? "bg-white/5 text-muted-foreground border-white/5"
                        : "bg-[oklch(0.86_0.18_175/12%)] text-white border-[oklch(0.86_0.18_175/20%)]"
                    }`}
                  >
                    <span className="block text-[8px] uppercase tracking-wider text-muted-foreground mb-1 font-bold">
                      {m.sender.toUpperCase()}
                    </span>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleSendReply}
              className="p-4 border-t border-white/5 bg-black flex gap-2"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type response and dispatch instantly..."
                className="flex-1 bg-[#0c0c0c] border border-white/10 px-4 py-3 text-xs text-white placeholder-muted-foreground focus:outline-none focus:border-cyan-400 rounded-lg"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 text-black rounded-lg text-xs font-bold uppercase tracking-wider hover:opacity-90 transition"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-6 text-xs text-muted-foreground">
            No active client sessions registered in context.
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. LEADS PIPELINE TAB
// ==========================================
function LeadsPipelineTab({ org }: { org: Organization }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    setLeads(PlatformState.getLeads(org.id));
  }, [org.id]);

  const handleStageChange = (leadId: string, stage: Lead["pipelineStage"]) => {
    const updated = PlatformState.updateLead(org.id, leadId, { pipelineStage: stage });
    setLeads(PlatformState.getLeads(org.id));
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(updated);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 space-y-4">
        <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-5">
          <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
            Interactive Deal Funnels & Status Matrix
          </h3>

          <div className="space-y-3">
            {leads.map((l) => (
              <div
                key={l.id}
                onClick={() => setSelectedLead(l)}
                className={`p-4 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                  selectedLead?.id === l.id
                    ? "border-[oklch(0.86_0.18_175/40%)] bg-white/[0.02]"
                    : "border-white/5 bg-black/40 hover:bg-white/5"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{l.name}</span>
                    <span className="text-[9px] text-muted-foreground">{l.company}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1.5 flex gap-3">
                    <span>
                      Score Match: <span className="text-cyan-400 font-bold">{l.aiScore}%</span>
                    </span>
                    <span>Origin: {l.country}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={l.pipelineStage}
                    onChange={(e) =>
                      handleStageChange(l.id, e.target.value as Lead["pipelineStage"])
                    }
                    className="bg-black border border-white/10 px-2 py-1 text-[10px] rounded text-white"
                  >
                    <option value="discovery">Discovery Stage</option>
                    <option value="demo">Demo Completed</option>
                    <option value="proposal">Proposal Outbound</option>
                    <option value="negotiation">In Negotiation</option>
                    <option value="won">Won (Active Client)</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4">
        {selectedLead ? (
          <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-5 space-y-4">
            <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-2">
              AI Recommendation Signal
            </h3>
            <div className="p-3 bg-cyan-950/20 border border-cyan-400/20 text-[10px] text-cyan-300 leading-relaxed rounded-lg">
              <span className="font-bold block text-white mb-1">🔥 Smart Recommendations:</span>
              {selectedLead.aiRecommendation}
            </div>
          </div>
        ) : (
          <div className="p-4 border border-white/5 bg-black/40 text-xs text-muted-foreground text-center rounded-xl">
            Select a lead contact to display AI deal recommendations.
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 5. CRM MANAGEMENT TAB
// ==========================================
function CrmManagementTab({ org }: { org: Organization }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [note, setNote] = useState("");

  const load = () => {
    const list = PlatformState.getLeads(org.id);
    setLeads(list);
    if (list.length > 0 && !selectedLead) {
      setSelectedLead(list[0]);
    }
  };

  useEffect(() => {
    load();
  }, [org.id]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || !selectedLead) return;

    PlatformState.addLeadNote(org.id, selectedLead.id, note, "Executive Representative");
    setNote("");
    const updatedLeads = PlatformState.getLeads(org.id);
    setLeads(updatedLeads);
    const updatedLead = updatedLeads.find((l) => l.id === selectedLead.id);
    if (updatedLead) {
      setSelectedLead(updatedLead);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-4 space-y-2">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-2">
          Corporate Contacts Registry
        </h3>
        {leads.map((l) => (
          <div
            key={l.id}
            onClick={() => setSelectedLead(l)}
            className={`p-3 rounded-lg border cursor-pointer transition ${
              selectedLead?.id === l.id
                ? "border-[oklch(0.86_0.18_175/40%)] bg-white/[0.02]"
                : "border-white/5 bg-black/40 hover:bg-white/5"
            }`}
          >
            <span className="block text-xs font-bold text-white">{l.name}</span>
            <span className="text-[9px] text-muted-foreground block mt-1">{l.email}</span>
          </div>
        ))}
      </div>

      <div className="lg:col-span-8">
        {selectedLead ? (
          <div className="space-y-6">
            <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-5">
              <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
                Audit Timeline history: {selectedLead.name}
              </h3>

              <form onSubmit={handleAddNote} className="flex gap-2 mb-6">
                <input
                  type="text"
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Post meeting summary or contact update notes..."
                  className="flex-1 bg-black border border-white/10 px-3 py-2 text-xs text-white rounded focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 text-black text-xs font-bold uppercase rounded-lg"
                >
                  Post Note
                </button>
              </form>

              <div className="space-y-3">
                {selectedLead.notes.map((n) => (
                  <div key={n.id} className="p-3 bg-black/40 border border-white/5 rounded">
                    <p className="text-xs text-white/90">{n.content}</p>
                    <span className="text-[9px] text-muted-foreground mt-1.5 block">
                      Posted by {n.author} at {new Date(n.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 border border-white/5 bg-[#0e0e0e] text-center rounded-xl text-xs text-muted-foreground">
            Select a CRM contact record to review thread details.
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 6. ANALYTICS TAB
// ==========================================
function AnalyticsTab({ org }: { org: Organization }) {
  const lineData = [
    { name: "Mon", conversations: 12 },
    { name: "Tue", conversations: 19 },
    { name: "Wed", conversations: 15 },
    { name: "Thu", conversations: 28 },
    { name: "Fri", conversations: 32 },
    { name: "Sat", conversations: 24 },
    { name: "Sun", conversations: 40 },
  ];

  const barData = [
    { name: "Chat Bot", volume: 145 },
    { name: "Voice AI", volume: 92 },
  ];

  const triggerExport = () => {
    alert("Exporting secure CSV analytics report node... download dispatched.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-wider font-semibold">
          Telemetry Real-time Metrics
        </h3>
        <button
          onClick={triggerExport}
          className="inline-flex items-center gap-2 rounded bg-white/5 hover:bg-white/10 px-3 py-2 border border-white/10 text-xs text-white transition"
        >
          <Download className="h-3.5 w-3.5" />
          Export CSV Telemetry
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl border border-white/5 bg-[#0e0e0e]/50 min-h-[300px]">
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-4">
            Conversations Volume (Weekly)
          </h4>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Line type="monotone" dataKey="conversations" stroke="#22d3ee" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="p-5 rounded-xl border border-white/5 bg-[#0e0e0e]/50 min-h-[300px]">
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-4">
            Traffic Allocation By Channel
          </h4>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
              <XAxis dataKey="name" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Bar dataKey="volume" fill="#a855f7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 7. WEBSITE SCANNER TAB
// ==========================================
function WebsiteScannerTab({ org }: { org: Organization }) {
  const [targetUrl, setTargetUrl] = useState("");
  const [scans, setScans] = useState<WebsiteScanResult[]>([]);
  const [scanning, setScanning] = useState(false);

  const load = () => {
    setScans(PlatformState.getScans(org.id));
  };

  useEffect(() => {
    load();
  }, [org.id]);

  const handleScanTrigger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl.trim()) return;

    setScanning(true);
    PlatformState.triggerScan(org.id, targetUrl);
    setTargetUrl("");

    setTimeout(() => {
      setScanning(false);
      load();
    }, 1200);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Scan Website for Leaks
        </h3>

        <form onSubmit={handleScanTrigger} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
              Target Web Address
            </label>
            <input
              type="url"
              required
              value={targetUrl}
              onChange={(e) => setTargetUrl(e.target.value)}
              placeholder="https://company.com"
              className="w-full bg-black border border-white/10 px-3.5 py-2.5 text-xs rounded-lg text-white"
            />
          </div>

          <button
            type="submit"
            disabled={scanning}
            className="w-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-bold uppercase text-black rounded-lg transition disabled:opacity-50"
          >
            {scanning ? "Evaluating Target..." : "Launch Vulnerability Scan"}
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Audit Scan History Logs
        </h3>

        <div className="space-y-3">
          {scans.map((s) => (
            <div key={s.id} className="p-3 bg-black/40 border border-white/5 rounded-lg text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-white truncate max-w-[70%]">{s.targetUrl}</span>
                <span className="text-[9px] text-cyan-400 font-bold font-mono">
                  Score: {s.score}/100
                </span>
              </div>
              <div className="space-y-1.5 mt-2 text-[10px] text-muted-foreground leading-relaxed">
                {s.vulnerabilities.map((v, i) => (
                  <p key={i} className="text-red-400/90">
                    • {v}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 8. LANDING PAGE BUILDER TAB
// ==========================================
function LandingPageBuilderTab({ org }: { org: Organization }) {
  interface LandingPage {
    id: string;
    title: string;
    slug: string;
    visits: number;
  }
  const [pages, setPages] = useState<LandingPage[]>([]);
  const [title, setTitle] = useState("");
  const [success, setSuccess] = useState("");

  const handleBuild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newPage = {
      id: "page_" + Math.random().toString(36).substring(2, 7),
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      visits: 0,
    };

    setPages((prev) => [newPage, ...prev]);
    setSuccess(`Landing Page assembled dynamically! Slug path: /sandbox/${newPage.slug}`);
    setTitle("");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          AI Design Agent Generation
        </h3>

        {success && (
          <div className="p-3 mb-4 text-xs bg-emerald-950/20 text-emerald-400 rounded-lg border border-emerald-900/40">
            {success}
          </div>
        )}

        <form onSubmit={handleBuild} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
              Page Campaign Header
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Outbound Marketing Campaign"
              className="w-full bg-black border border-white/10 px-3.5 py-2.5 text-xs rounded-lg text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-bold uppercase text-black rounded-lg transition"
          >
            Create High-Conversion Blueprint
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Published Page Endpoints
        </h3>

        <div className="space-y-3 text-xs">
          {pages.map((p) => (
            <div
              key={p.id}
              className="p-3 bg-black border border-white/5 rounded-lg flex justify-between items-center"
            >
              <div>
                <h4 className="font-bold text-white">{p.title}</h4>
                <span className="text-[10px] text-cyan-400 block mt-1">/sandbox/{p.slug}</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Visits: {p.visits}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 9. AFFILIATE SYSTEM TAB
// ==========================================
function AffiliateSystemTab({ currentUser }: { currentUser: User }) {
  const [affiliate, setAffiliate] = useState<AffiliateAccount | null>(null);

  const load = () => {
    let aff = PlatformState.getAffiliate(currentUser.id);
    if (!aff) {
      aff = PlatformState.createAffiliate(currentUser.id);
    }
    setAffiliate(aff);
  };

  useEffect(() => {
    load();
  }, [currentUser.id]);

  if (!affiliate) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Referral Clicks", value: affiliate.clicks },
          { label: "Referral Signups", value: affiliate.signups },
          { label: "Paying Conversions", value: affiliate.conversions },
          { label: "Earned Commission", value: `$${affiliate.commissionsEarned}` },
        ].map((c) => (
          <div
            key={c.label}
            className="p-4 rounded-xl border border-white/5 bg-gradient-to-b from-[#0e0e0e] to-black"
          >
            <span className="block text-[10px] uppercase text-muted-foreground font-semibold mb-2">
              {c.label}
            </span>
            <span className="block font-display text-2xl font-bold text-white">{c.value}</span>
          </div>
        ))}
      </div>

      <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Your Affiliate Code
        </h3>
        <div className="p-4 bg-black border border-white/10 rounded-lg flex items-center justify-between">
          <span className="font-mono text-xs text-white tracking-widest">
            {affiliate.referralCode}
          </span>
          <span
            className="text-[9px] uppercase font-bold text-cyan-400 bg-cyan-950/20 border border-cyan-400/20 px-2 py-0.5 rounded cursor-pointer"
            onClick={() => alert("Copied code to clipboard!")}
          >
            Copy Code
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 10. BILLING & INVOICES TAB
// ==========================================
function BillingTab({ org, setOrg }: { org: Organization; setOrg: (org: Organization) => void }) {
  const handleUpgrade = (newPlan: "launch" | "command" | "sovereign") => {
    const isLaunch = newPlan === "launch";
    const isCommand = newPlan === "command";

    const updated: Organization = {
      ...org,
      planId: newPlan,
      aiAgentLimit: isLaunch ? 1 : isCommand ? 4 : 50,
      aiCreditsTotal: isLaunch ? 10000 : isCommand ? 50000 : 250000,
      supportLevel: isLaunch ? "Standard" : isCommand ? "Priority 24/7" : "White-Glove 1-on-1",
    };

    setOrg(updated);
    PlatformState.save();
    alert(`Authorized upgrade to plan: ${newPlan.toUpperCase()}. Reallocating active limits...`);
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { id: "launch", name: "Automation Launch", cost: "$1,500/mo" },
          { id: "command", name: "Revenue Command", cost: "$2,500/mo" },
          { id: "sovereign", name: "Enterprise Sovereign", cost: "$25,000/yr" },
        ].map((p) => {
          const isCurrent = org.planId === p.id;
          return (
            <div
              key={p.id}
              className={`p-5 rounded-xl border flex flex-col justify-between ${
                isCurrent ? "border-cyan-400 bg-cyan-950/10" : "border-white/5 bg-black/40"
              }`}
            >
              <div>
                <h4 className="text-xs font-bold text-white mb-2">{p.name}</h4>
                <span className="text-sm font-semibold text-muted-foreground block">{p.cost}</span>
              </div>
              <button
                disabled={isCurrent}
                onClick={() => handleUpgrade(p.id as "launch" | "command" | "sovereign")}
                className={`w-full mt-4 py-2 rounded text-xs font-bold uppercase transition ${
                  isCurrent
                    ? "bg-cyan-500/10 text-cyan-400 cursor-default"
                    : "bg-white text-black hover:opacity-90"
                }`}
              >
                {isCurrent ? "Active Package" : "Authorized Upgrade"}
              </button>
            </div>
          );
        })}
      </div>

      <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Invoice History Ledger
        </h3>
        <div className="space-y-3 text-xs">
          <div className="p-3 bg-black border border-white/5 rounded-lg flex justify-between items-center">
            <div>
              <span className="font-bold text-white block">
                Sovereign Automation Ledger #INV-92841
              </span>
              <span className="text-[10px] text-muted-foreground mt-1 block">
                Cleared via credit authorization protocol
              </span>
            </div>
            <span
              className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-400/20 px-2 py-0.5 rounded cursor-pointer"
              onClick={() => alert("Downloading PDF Invoice details...")}
            >
              Download PDF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 11. TEAM MANAGEMENT TAB
// ==========================================
function TeamManagementTab({ org }: { org: Organization }) {
  const [team, setTeam] = useState<User[]>([]);

  useEffect(() => {
    setTeam(PlatformState.getAllUsers().filter((u) => u.orgId === org.id));
  }, [org.id]);

  return (
    <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
      <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
        Active Seat Allocations ({team.length}/{org.teamMembersLimit})
      </h3>

      <div className="space-y-3">
        {team.map((u) => (
          <div
            key={u.id}
            className="p-3 bg-black border border-white/5 rounded-lg flex items-center justify-between text-xs"
          >
            <div>
              <span className="font-bold text-white block">{u.name}</span>
              <span className="text-[10px] text-muted-foreground block mt-0.5">{u.email}</span>
            </div>
            <span className="text-[10px] text-cyan-400 bg-cyan-950/20 border border-cyan-400/20 px-2 py-0.5 rounded">
              {u.role}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// 12. SUPPORT TICKETS TAB
// ==========================================
function SupportTicketsTab({ currentUser, org }: { currentUser: User; org: Organization }) {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [subject, setSubject] = useState("");

  const load = () => {
    setTickets(PlatformState.getTickets(org.id, currentUser.role));
  };

  useEffect(() => {
    load();
  }, [org.id, currentUser.role]);

  const handleTicketCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;

    PlatformState.addTicket(org.id, currentUser.id, subject, "general", "medium");
    setSubject("");
    load();
    alert("Support Ticket dispatched successfully. SLA reply active.");
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6">
      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Open Technical Support Ticket
        </h3>

        <form onSubmit={handleTicketCreate} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase text-muted-foreground font-semibold mb-1.5">
              Subject Message
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="API endpoint authentication timeout exception..."
              className="w-full bg-black border border-white/10 px-3.5 py-2.5 text-xs rounded-lg text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[oklch(0.9_0.16_180)] to-[oklch(0.78_0.2_170)] px-4 py-3 text-xs font-bold uppercase text-black rounded-lg transition"
          >
            Dispatch Ticket
          </button>
        </form>
      </div>

      <div className="lg:col-span-6 luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3 mb-4">
          Support Thread Dispatch
        </h3>

        <div className="space-y-3">
          {tickets.map((t) => (
            <div key={t.id} className="p-3 bg-black/40 border border-white/5 rounded-lg text-xs">
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-white truncate max-w-[70%]">{t.subject}</span>
                <span className="text-[9px] uppercase font-bold text-cyan-400 bg-cyan-950/20 border border-cyan-400/20 px-2 py-0.5 rounded capitalize">
                  {t.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 13. SYSTEM SETTINGS TAB
// ==========================================
function SettingsTab({ currentUser, org }: { currentUser: User; org: Organization }) {
  const [apiKey, setApiKey] = useState("sk_growth_" + Math.random().toString(36).substring(2, 15));
  const [mfa, setMfa] = useState(true);

  const rotateApiKey = () => {
    const key = "sk_growth_" + Math.random().toString(36).substring(2, 15);
    setApiKey(key);
    PlatformState.addAuditLog(
      currentUser.id,
      "API_KEY_ROTATED",
      "Rotated client gateway API authorization keys",
    );
    alert("New secret client authorization token provisioned.");
  };

  return (
    <div className="luxury-card rounded-xl border border-white/5 bg-[#0e0e0e]/50 p-6 space-y-6">
      <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-white/5 pb-3">
        Tenant Settings & Governance
      </h3>

      <div className="space-y-4 text-xs">
        <div className="p-4 bg-black border border-white/5 rounded-lg space-y-3">
          <div>
            <span className="font-bold text-white block">
              Sovereign client REST API authorization key
            </span>
            <span className="text-[10px] text-muted-foreground mt-1 block">
              Use this key to authorize inbound webhooks from external CRMs.
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              readOnly
              value={apiKey}
              className="bg-[#0b0b0b] border border-white/10 px-3 py-2 text-xs font-mono text-cyan-400 rounded-lg flex-1"
            />
            <button
              onClick={rotateApiKey}
              className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-3 py-2 text-xs font-bold rounded-lg transition"
            >
              Rotate Key
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-3.5 bg-black border border-white/5 rounded-lg">
          <div>
            <span className="font-bold text-white block">
              Multi-Factor Authentication (MFA) Enforcement
            </span>
            <span className="text-[10px] text-muted-foreground mt-1 block">
              Force corporate staff to submit OTP codes on system log access.
            </span>
          </div>
          <button
            onClick={() => setMfa(!mfa)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
              mfa ? "bg-cyan-500/10 text-cyan-400" : "bg-white/5 text-muted-foreground"
            }`}
          >
            {mfa ? "Enforced" : "Disabled"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 14. SUPER ADMIN TAB
// ==========================================
function SuperAdminHQTab() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);

  const load = () => {
    setOrgs(PlatformState.getAllOrgs());
    setLogs(PlatformState.getAuditLogs("system", "Super Admin"));
  };

  useEffect(() => {
    load();
  }, []);

  const handleToggleStatus = (orgId: string) => {
    const orgToToggle = PlatformState.getAllOrgs().find((o) => o.id === orgId);
    if (orgToToggle) {
      orgToToggle.status = orgToToggle.status === "active" ? "suspended" : "active";
      PlatformState.save();
      load();
      alert(`Tenant isolation sandbox status for ${orgToToggle.name} toggled successfully.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-950/10">
          <span className="block text-[10px] uppercase text-red-400 font-semibold mb-2">
            Total Managed Tenants
          </span>
          <span className="block font-display text-2xl font-bold text-white">
            {orgs.length} Active sandbox isolation slots
          </span>
        </div>
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-950/10">
          <span className="block text-[10px] uppercase text-red-400 font-semibold mb-2">
            Global System Integrity
          </span>
          <span className="block font-display text-2xl font-bold text-white">
            99.998% SLA Accuracy
          </span>
        </div>
        <div className="p-4 rounded-xl border border-red-500/20 bg-red-950/10">
          <span className="block text-[10px] uppercase text-red-400 font-semibold mb-2">
            Audited Events Dispatched
          </span>
          <span className="block font-display text-2xl font-bold text-white">
            {logs.length} Log entries
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="luxury-card rounded-xl border border-red-500/10 bg-[#0e0e0e]/50 p-6 space-y-4">
          <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-red-500/20 pb-3">
            Global Organizations Matrix
          </h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto">
            {orgs.map((o) => (
              <div
                key={o.id}
                className="p-3 bg-black border border-white/5 rounded-lg flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-white block">{o.name}</span>
                  <span className="text-[10px] text-muted-foreground block mt-1">
                    Plan: {o.planId.toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={() => handleToggleStatus(o.id)}
                  className={`px-2.5 py-1 text-[10px] rounded font-bold uppercase transition ${
                    o.status === "active"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {o.status}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="luxury-card rounded-xl border border-red-500/10 bg-[#0e0e0e]/50 p-6 space-y-4">
          <h3 className="text-xs uppercase tracking-wider font-semibold border-b border-red-500/20 pb-3">
            Searchable Operational Audits
          </h3>
          <div className="space-y-3 max-h-[300px] overflow-y-auto font-mono text-[9px] text-muted-foreground leading-relaxed">
            {logs.map((l) => (
              <div key={l.id} className="p-2 bg-black border border-white/5 rounded">
                <span className="text-cyan-400">
                  [{new Date(l.createdAt).toLocaleTimeString()}]
                </span>{" "}
                <span className="text-white font-bold">{l.action}</span> - {l.details}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
