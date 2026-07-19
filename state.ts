// Modular state management for the GrowthAI Agents multi-tenant platform.
// This implements client-side isolation, users, organizations, AI agents,
// conversations, leads, CRM records, analytics, affiliate accounts, notifications, and security audit logs.
// Powered by LocalStorage to ensure state is persistent across reloads.

export type UserRole =
  | "Super Admin"
  | "Admin"
  | "Support"
  | "Sales"
  | "Customer Account Owner"
  | "Team Member"
  | "Read-only Viewer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  orgId: string;
  avatar?: string;
  twoFactorEnabled?: boolean;
  twoFactorSecret?: string;
  createdAt: string;
}

export interface Organization {
  id: string;
  name: string;
  planId: "launch" | "command" | "sovereign" | "free";
  status: "active" | "suspended" | "grace_period";
  aiAgentLimit: number;
  aiCreditsTotal: number;
  aiCreditsUsed: number;
  voiceUsageMinutes: number;
  teamMembersLimit: number;
  storageLimitGb: number;
  apiEnabled: boolean;
  supportLevel: "Standard" | "Priority 24/7" | "White-Glove 1-on-1";
  createdAt: string;
  updatedAt: string;
}

export interface AIAgent {
  id: string;
  orgId: string;
  name: string;
  businessType: string;
  logo?: string;
  brandColors: { primary: string; secondary: string };
  toneOfVoice: string;
  language: string;
  welcomeMessage: string;
  knowledgeBaseFiles: { name: string; size: string; uploadedAt: string }[];
  businessHours: { start: string; end: string; timezone: string };
  leadFields: { name: string; label: string; type: string; required: boolean }[];
  appointmentRules: { durationMinutes: number; availableDays: string[]; slots: string[] };
  faqs: { question: string; answer: string }[];
  escalationEmail: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: string;
  orgId: string;
  agentId: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  status: "new" | "contacted" | "qualified" | "unqualified" | "deal_won" | "deal_lost";
  notes: { id: string; content: string; createdAt: string; author: string }[];
  reminders: { id: string; task: string; date: string; completed: boolean }[];
  source: string;
  country: string;
  aiScore: number; // 0-100 match against ICP
  aiRecommendation: string;
  pipelineStage: "discovery" | "demo" | "proposal" | "negotiation" | "won" | "lost";
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  orgId: string;
  agentId: string;
  leadId?: string;
  visitorId: string;
  messages: {
    id: string;
    sender: "visitor" | "agent" | "human";
    text: string;
    timestamp: string;
  }[];
  channel: "chat" | "voice";
  durationSeconds?: number;
  sentiment: "positive" | "neutral" | "negative";
  rating?: number; // Customer Satisfaction rating (CSAT)
  status: "active" | "resolved";
  createdAt: string;
  updatedAt: string;
}

export interface AffiliateAccount {
  id: string;
  userId: string;
  referralCode: string;
  clicks: number;
  signups: number;
  conversions: number;
  commissionsEarned: number;
  payoutsHistory: { id: string; amount: number; date: string; status: "pending" | "paid" }[];
  rewardsType: "credits" | "cash";
  balance: number;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  orgId: string;
  action: string;
  details: string;
  ipAddress: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  orgId: string;
  userId: string;
  userName: string;
  subject: string;
  category: "billing" | "agent" | "api" | "general";
  priority: "low" | "medium" | "high";
  status: "open" | "in_progress" | "resolved";
  messages: { id: string; sender: "customer" | "support"; text: string; timestamp: string }[];
  createdAt: string;
}

export interface LandingPageTemplate {
  id: string;
  orgId: string;
  title: string;
  slug: string;
  status: "draft" | "published";
  htmlContent: string;
  visits: number;
  createdAt: string;
}

export interface WebsiteScanResult {
  id: string;
  orgId: string;
  targetUrl: string;
  status: "running" | "completed" | "failed";
  score: number; // 0-100 security/speed score
  vulnerabilities: string[];
  recommendations: string[];
  scannedAt: string;
}

// Default Seed Data
const DEFAULT_ORGS: Organization[] = [
  {
    id: "super-org",
    name: "GrowthAI Global HQ",
    planId: "sovereign",
    status: "active",
    aiAgentLimit: 999,
    aiCreditsTotal: 1000000,
    aiCreditsUsed: 4200,
    voiceUsageMinutes: 120,
    teamMembersLimit: 100,
    storageLimitGb: 1000,
    apiEnabled: true,
    supportLevel: "White-Glove 1-on-1",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "premium-corp",
    name: "Avesh Enterprise LLC",
    planId: "command",
    status: "active",
    aiAgentLimit: 4,
    aiCreditsTotal: 50000,
    aiCreditsUsed: 12450,
    voiceUsageMinutes: 340,
    teamMembersLimit: 10,
    storageLimitGb: 50,
    apiEnabled: true,
    supportLevel: "Priority 24/7",
    createdAt: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const DEFAULT_USERS: User[] = [
  {
    id: "super-admin-user",
    email: "admin@growthai.com",
    name: "Super Administrator",
    role: "Super Admin",
    orgId: "super-org",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60",
    twoFactorEnabled: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "corp-owner-user",
    email: "ceo@aveshenterprise.com",
    name: "Avesh Khan",
    role: "Customer Account Owner",
    orgId: "premium-corp",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=60",
    twoFactorEnabled: true,
    createdAt: new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString(),
  },
];

const DEFAULT_AGENTS: AIAgent[] = [
  {
    id: "sales-voice-agent",
    orgId: "premium-corp",
    name: "Sales Voice Agent",
    businessType: "SaaS Software Sales",
    brandColors: { primary: "#22d3ee", secondary: "#a855f7" },
    toneOfVoice: "Professional, energetic, consultative",
    language: "English",
    welcomeMessage:
      "Hello! Thank you for calling Avesh Enterprise. How can I accelerate your business revenue today?",
    knowledgeBaseFiles: [
      {
        name: "Product_Catalog_2024.pdf",
        size: "2.4 MB",
        uploadedAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(),
      },
      {
        name: "Pricing_Matrix.xlsx",
        size: "120 KB",
        uploadedAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(),
      },
    ],
    businessHours: { start: "08:00", end: "20:00", timezone: "America/New_York" },
    leadFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Work Email", type: "email", required: true },
      { name: "budget", label: "Monthly Budget", type: "number", required: false },
    ],
    appointmentRules: {
      durationMinutes: 30,
      availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      slots: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    },
    faqs: [
      {
        question: "What are your pricing terms?",
        answer:
          "We offer monthly recurring subscriptions with a 10% discount on annual commitments.",
      },
      {
        question: "Do you offer custom integrations?",
        answer:
          "Yes, our Enterprise Sovereign plan includes custom white-glove integrations with any CRM or API.",
      },
    ],
    escalationEmail: "escalate@aveshenterprise.com",
    status: "active",
    createdAt: new Date(Date.now() - 15 * 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "support-agent-chat",
    orgId: "premium-corp",
    name: "Official GrowthAI Assistant",
    businessType: "Global Customer Success",
    brandColors: { primary: "#10b981", secondary: "#f59e0b" },
    toneOfVoice: "Warm, supportive, solution-oriented",
    language: "Multilingual",
    welcomeMessage:
      "Hi there! I'm your GrowthAI assistant. Let me know how I can help you scale your business operations today.",
    knowledgeBaseFiles: [
      {
        name: "Operations_FAQ.docx",
        size: "850 KB",
        uploadedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
      },
    ],
    businessHours: { start: "00:00", end: "23:59", timezone: "UTC" },
    leadFields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
    ],
    appointmentRules: {
      durationMinutes: 15,
      availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      slots: ["10:00", "14:00", "18:00"],
    },
    faqs: [
      {
        question: "Are your agents online 24/7?",
        answer:
          "Yes, our agents utilize globally distributed edge engines to resolve questions in under 30 seconds, day or night.",
      },
    ],
    escalationEmail: "support@aveshenterprise.com",
    status: "active",
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const DEFAULT_LEADS: Lead[] = [
  {
    id: "lead-1",
    orgId: "premium-corp",
    agentId: "sales-voice-agent",
    name: "Sarah Jenkins",
    email: "sjenkins@techgrowth.com",
    phone: "+1 (555) 234-5678",
    company: "TechGrowth Corp",
    status: "qualified",
    notes: [
      {
        id: "note-1",
        content: "Interested in automating outbound sales emails. High budget match.",
        createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString(),
        author: "AI Agent",
      },
    ],
    reminders: [
      {
        id: "rem-1",
        task: "Send tailored enterprise brochure",
        date: new Date(Date.now() + 24 * 3600 * 1000).toISOString().split("T")[0],
        completed: false,
      },
    ],
    source: "Google Search",
    country: "United States",
    aiScore: 92,
    aiRecommendation: "Highly qualified buyer. Propose executive custom suite immediately.",
    pipelineStage: "demo",
    createdAt: new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "lead-2",
    orgId: "premium-corp",
    agentId: "support-agent-chat",
    name: "Oliver Patel",
    email: "oliver@fintechsphere.co.uk",
    phone: "+44 20 7946 0958",
    company: "FintechSphere UK",
    status: "new",
    notes: [],
    reminders: [],
    source: "LinkedIn Ad",
    country: "United Kingdom",
    aiScore: 84,
    aiRecommendation:
      "Mid-level corporate interested in multi-lingual lead capture. Follow up with a personalized calendar booking.",
    pipelineStage: "discovery",
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "lead-3",
    orgId: "premium-corp",
    agentId: "sales-voice-agent",
    name: "Mohammad Al Maktoum",
    email: "mohammad@dubaitrade.ae",
    phone: "+971 4 321 0000",
    company: "Dubai Trade Gateway",
    status: "deal_won",
    notes: [
      {
        id: "note-2",
        content: "Contract signed for Premium Enterprise suite, first payment cleared.",
        createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
        author: "Avesh Khan",
      },
    ],
    reminders: [],
    source: "Direct Reference",
    country: "United Arab Emirates",
    aiScore: 98,
    aiRecommendation:
      "Onboarding completed. Activate 24/7 deployment and transition owner permissions.",
    pipelineStage: "won",
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const DEFAULT_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    orgId: "premium-corp",
    agentId: "support-agent-chat",
    leadId: "lead-2",
    visitorId: "visitor_uk_928",
    messages: [
      {
        id: "m1",
        sender: "visitor",
        text: "Do your support agents connect to Hubspot?",
        timestamp: new Date(Date.now() - 13 * 3600 * 1000).toISOString(),
      },
      {
        id: "m2",
        sender: "agent",
        text: "Yes, absolutely! We support bidirectional real-time syncing with Hubspot CRM. Any contacts qualified by our agent are pushed automatically in under 3 seconds.",
        timestamp: new Date(Date.now() - 13 * 3600 * 1000 + 10000).toISOString(),
      },
      {
        id: "m3",
        sender: "visitor",
        text: "That sounds neat. Can I book a demo?",
        timestamp: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
      },
      {
        id: "m4",
        sender: "agent",
        text: "I'd be glad to arrange that. Please click the option below to select an available timeslot directly on our calendar.",
        timestamp: new Date(Date.now() - 12 * 3600 * 1000 + 12000).toISOString(),
      },
    ],
    channel: "chat",
    durationSeconds: 154,
    sentiment: "positive",
    rating: 5,
    status: "resolved",
    createdAt: new Date(Date.now() - 13 * 3600 * 1000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const DEFAULT_AFFILIATES: AffiliateAccount[] = [
  {
    id: "aff-1",
    userId: "corp-owner-user",
    referralCode: "AVESH_GROWTH",
    clicks: 1450,
    signups: 82,
    conversions: 18,
    commissionsEarned: 2700,
    payoutsHistory: [
      { id: "p-1", amount: 1500, date: "2024-06-01", status: "paid" },
      { id: "p-2", amount: 1200, date: "2024-07-01", status: "pending" },
    ],
    rewardsType: "cash",
    balance: 1200,
    createdAt: new Date(Date.now() - 60 * 24 * 3600 * 1000).toISOString(),
  },
];

const DEFAULT_AUDITS: AuditLog[] = [
  {
    id: "log-1",
    userId: "corp-owner-user",
    userName: "Avesh Khan",
    userEmail: "ceo@aveshenterprise.com",
    orgId: "premium-corp",
    action: "LOGIN_SUCCESS",
    details: "Logged in successfully from IP 192.168.1.10 (MFA verified)",
    ipAddress: "192.168.1.10",
    createdAt: new Date().toISOString(),
  },
];

const DEFAULT_TICKETS: SupportTicket[] = [
  {
    id: "ticket-1",
    orgId: "premium-corp",
    userId: "corp-owner-user",
    userName: "Avesh Khan",
    subject: "CRM connection retry error",
    category: "api",
    priority: "medium",
    status: "open",
    messages: [
      {
        id: "tm1",
        sender: "customer",
        text: "Getting an authentication failure when testing webhooks on standard endpoints.",
        timestamp: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
      },
    ],
    createdAt: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString(),
  },
];

// Helper functions for reading & writing to storage
const isClient = typeof window !== "undefined";

function getStored<T>(key: string, fallback: T): T {
  if (!isClient) return fallback;
  const val = localStorage.getItem(`growthai_${key}`);
  return val ? JSON.parse(val) : fallback;
}

function setStored<T>(key: string, val: T): void {
  if (!isClient) return;
  localStorage.setItem(`growthai_${key}`, JSON.stringify(val));
}

export class PlatformState {
  private static users: User[] = getStored("users", DEFAULT_USERS);
  private static orgs: Organization[] = getStored("orgs", DEFAULT_ORGS);
  private static agents: AIAgent[] = getStored("agents", DEFAULT_AGENTS);
  private static leads: Lead[] = getStored("leads", DEFAULT_LEADS);
  private static conversations: Conversation[] = getStored("conversations", DEFAULT_CONVERSATIONS);
  private static affiliates: AffiliateAccount[] = getStored("affiliates", DEFAULT_AFFILIATES);
  private static audits: AuditLog[] = getStored("audits", DEFAULT_AUDITS);
  private static tickets: SupportTicket[] = getStored("tickets", DEFAULT_TICKETS);
  private static websiteScans: WebsiteScanResult[] = getStored("scans", []);

  // Sessions managed by cookies/local storage fallback
  private static currentUser: User | null = getStored<User | null>(
    "session_user",
    DEFAULT_USERS[1],
  ); // Login default to Avesh

  static save() {
    setStored("users", this.users);
    setStored("orgs", this.orgs);
    setStored("agents", this.agents);
    setStored("leads", this.leads);
    setStored("conversations", this.conversations);
    setStored("affiliates", this.affiliates);
    setStored("audits", this.audits);
    setStored("tickets", this.tickets);
    setStored("scans", this.websiteScans);
    setStored("session_user", this.currentUser);
  }

  // Auth methods
  static getCurrentUser(): User | null {
    return this.currentUser;
  }

  static getOrganization(orgId: string): Organization | undefined {
    return this.orgs.find((o) => o.id === orgId);
  }

  static getAllOrgs(): Organization[] {
    return this.orgs;
  }

  static getAllUsers(): User[] {
    return this.users;
  }

  static login(email: string): User | null {
    const user = this.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      this.currentUser = user;
      this.addAuditLog(
        user.id,
        "USER_LOGIN",
        `Successfully authenticated session for user ${user.name}`,
      );
      this.save();
      return user;
    }
    return null;
  }

  static logout() {
    if (this.currentUser) {
      this.addAuditLog(
        this.currentUser.id,
        "USER_LOGOUT",
        `Closed session for user ${this.currentUser.name}`,
      );
    }
    this.currentUser = null;
    this.save();
  }

  static signup(
    name: string,
    email: string,
    orgName: string,
    planId: "launch" | "command" | "sovereign",
    coupon?: string,
  ): User {
    const orgId = "org_" + Math.random().toString(36).substring(2, 9);
    const userId = "usr_" + Math.random().toString(36).substring(2, 9);

    let credits = planId === "launch" ? 10000 : planId === "command" ? 50000 : 250000;
    if (coupon && coupon.toUpperCase() === "FREE_CREDITS") {
      credits += 5000;
    }

    const limitAgents = planId === "launch" ? 1 : planId === "command" ? 4 : 50;

    const newOrg: Organization = {
      id: orgId,
      name: orgName,
      planId,
      status: "active",
      aiAgentLimit: limitAgents,
      aiCreditsTotal: credits,
      aiCreditsUsed: 0,
      voiceUsageMinutes: 0,
      teamMembersLimit: planId === "launch" ? 3 : planId === "command" ? 10 : 100,
      storageLimitGb: planId === "launch" ? 5 : planId === "command" ? 50 : 500,
      apiEnabled: planId !== "launch",
      supportLevel:
        planId === "launch"
          ? "Standard"
          : planId === "command"
            ? "Priority 24/7"
            : "White-Glove 1-on-1",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const newUser: User = {
      id: userId,
      email,
      name,
      role: "Customer Account Owner",
      orgId,
      createdAt: new Date().toISOString(),
    };

    this.orgs.push(newOrg);
    this.users.push(newUser);
    this.currentUser = newUser;

    // Seed default agent for new user
    const defaultAgent: AIAgent = {
      id: "agent_" + Math.random().toString(36).substring(2, 9),
      orgId,
      name: "Smart Onboarding Assistant",
      businessType: "Global Customer Growth",
      brandColors: { primary: "#22d3ee", secondary: "#a855f7" },
      toneOfVoice: "Polite, structured, dynamic",
      language: "English",
      welcomeMessage: "Hi! Welcome. How can I guide you today?",
      knowledgeBaseFiles: [],
      businessHours: { start: "00:00", end: "23:59", timezone: "UTC" },
      leadFields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
      ],
      appointmentRules: {
        durationMinutes: 30,
        availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        slots: ["10:00", "11:00", "14:00"],
      },
      faqs: [],
      escalationEmail: email,
      status: "active",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.agents.push(defaultAgent);

    this.addAuditLog(
      newUser.id,
      "TENANT_PROVISIONED",
      `Provisioned tenant ${orgName} on plan ${planId}`,
    );
    this.save();
    return newUser;
  }

  // Audit Logs
  static addAuditLog(userId: string, action: string, details: string) {
    const user = this.users.find((u) => u.id === userId);
    const newLog: AuditLog = {
      id: "log_" + Math.random().toString(36).substring(2, 9),
      userId,
      userName: user?.name || "System",
      userEmail: user?.email || "system@growthai.com",
      orgId: user?.orgId || "system",
      action,
      details,
      ipAddress: "198.51.100." + Math.floor(Math.random() * 254 + 1),
      createdAt: new Date().toISOString(),
    };
    this.audits.unshift(newLog);
    this.save();
  }

  static getAuditLogs(orgId: string, role: UserRole): AuditLog[] {
    if (role === "Super Admin") {
      return this.audits;
    }
    return this.audits.filter((l) => l.orgId === orgId);
  }

  // AI Agent methods (Multi-tenant isolated)
  static getAgents(orgId: string): AIAgent[] {
    return this.agents.filter((a) => a.orgId === orgId);
  }

  static addAgent(
    orgId: string,
    agentData: Omit<AIAgent, "id" | "orgId" | "createdAt" | "updatedAt">,
  ): AIAgent {
    const newAgent: AIAgent = {
      ...agentData,
      id: "agent_" + Math.random().toString(36).substring(2, 9),
      orgId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.agents.push(newAgent);
    if (this.currentUser) {
      this.addAuditLog(
        this.currentUser.id,
        "AGENT_CREATED",
        `Created new AI Agent: ${newAgent.name}`,
      );
    }
    this.save();
    return newAgent;
  }

  static updateAgent(orgId: string, agentId: string, updates: Partial<AIAgent>): AIAgent {
    const agentIndex = this.agents.findIndex((a) => a.id === agentId && a.orgId === orgId);
    if (agentIndex === -1) throw new Error("Agent not found or unauthorized");

    this.agents[agentIndex] = {
      ...this.agents[agentIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    if (this.currentUser) {
      this.addAuditLog(
        this.currentUser.id,
        "AGENT_UPDATED",
        `Updated configuration of agent: ${this.agents[agentIndex].name}`,
      );
    }
    this.save();
    return this.agents[agentIndex];
  }

  // Leads & CRM Management
  static getLeads(orgId: string): Lead[] {
    return this.leads.filter((l) => l.orgId === orgId);
  }

  static updateLead(orgId: string, leadId: string, updates: Partial<Lead>): Lead {
    const leadIndex = this.leads.findIndex((l) => l.id === leadId && l.orgId === orgId);
    if (leadIndex === -1) throw new Error("Lead not found or unauthorized");

    this.leads[leadIndex] = {
      ...this.leads[leadIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.leads[leadIndex];
  }

  static addLeadNote(orgId: string, leadId: string, content: string, author: string) {
    const lead = this.leads.find((l) => l.id === leadId && l.orgId === orgId);
    if (lead) {
      lead.notes.unshift({
        id: "note_" + Math.random().toString(36).substring(2, 9),
        content,
        createdAt: new Date().toISOString(),
        author,
      });
      this.save();
    }
  }

  static addLeadReminder(orgId: string, leadId: string, task: string, date: string) {
    const lead = this.leads.find((l) => l.id === leadId && l.orgId === orgId);
    if (lead) {
      lead.reminders.unshift({
        id: "rem_" + Math.random().toString(36).substring(2, 9),
        task,
        date,
        completed: false,
      });
      this.save();
    }
  }

  // Conversations Hub
  static getConversations(orgId: string): Conversation[] {
    return this.conversations.filter((c) => c.orgId === orgId);
  }

  // Affiliates methods
  static getAffiliate(userId: string): AffiliateAccount | undefined {
    return this.affiliates.find((a) => a.userId === userId);
  }

  static createAffiliate(userId: string): AffiliateAccount {
    const exists = this.getAffiliate(userId);
    if (exists) return exists;

    const newAff: AffiliateAccount = {
      id: "aff_" + Math.random().toString(36).substring(2, 9),
      userId,
      referralCode: "GROWTH_" + Math.random().toString(36).substring(2, 7).toUpperCase(),
      clicks: 0,
      signups: 0,
      conversions: 0,
      commissionsEarned: 0,
      payoutsHistory: [],
      rewardsType: "cash",
      balance: 0,
      createdAt: new Date().toISOString(),
    };
    this.affiliates.push(newAff);
    this.save();
    return newAff;
  }

  // Website Scans
  static getScans(orgId: string): WebsiteScanResult[] {
    return this.websiteScans.filter((s) => s.orgId === orgId);
  }

  static triggerScan(orgId: string, targetUrl: string): WebsiteScanResult {
    const newScan: WebsiteScanResult = {
      id: "scan_" + Math.random().toString(36).substring(2, 9),
      orgId,
      targetUrl,
      status: "running",
      score: 0,
      vulnerabilities: [],
      recommendations: [],
      scannedAt: new Date().toISOString(),
    };
    this.websiteScans.unshift(newScan);
    this.save();

    // Mock completion in background (simulate instantly here for dashboard read)
    setTimeout(() => {
      const stored = this.websiteScans.find((s) => s.id === newScan.id);
      if (stored) {
        stored.status = "completed";
        stored.score = Math.floor(Math.random() * 30 + 65); // 65-95 score
        stored.vulnerabilities = [
          "Cross-Site Scripting (XSS) vulnerability detected on inquiry input endpoint",
          "Outdated SSL/TLS negotiation protocols active",
          "Missing Content Security Policy (CSP) headers",
        ];
        stored.recommendations = [
          "Sanitize query input parameters using direct validation schemas",
          "Upgrade load balancer configuration to enforce modern TLS 1.3 standards",
          "Embed dynamic HTTP security headers in static server responses",
        ];
        this.save();
      }
    }, 100);

    return newScan;
  }

  // Support Tickets
  static getTickets(orgId: string, role: UserRole): SupportTicket[] {
    if (role === "Super Admin") return this.tickets;
    return this.tickets.filter((t) => t.orgId === orgId);
  }

  static addTicket(
    orgId: string,
    userId: string,
    subject: string,
    category: "billing" | "agent" | "api" | "general",
    priority: "low" | "medium" | "high",
  ): SupportTicket {
    const user = this.users.find((u) => u.id === userId);
    const newTicket: SupportTicket = {
      id: "ticket_" + Math.random().toString(36).substring(2, 9),
      orgId,
      userId,
      userName: user?.name || "Customer",
      subject,
      category,
      priority,
      status: "open",
      messages: [],
      createdAt: new Date().toISOString(),
    };
    this.tickets.unshift(newTicket);
    this.save();
    return newTicket;
  }

  static replyTicket(ticketId: string, text: string, sender: "customer" | "support") {
    const ticket = this.tickets.find((t) => t.id === ticketId);
    if (ticket) {
      ticket.messages.push({
        id: "msg_" + Math.random().toString(36).substring(2, 9),
        sender,
        text,
        timestamp: new Date().toISOString(),
      });
      if (sender === "support") {
        ticket.status = "in_progress";
      }
      this.save();
    }
  }

  static resolveTicket(ticketId: string) {
    const ticket = this.tickets.find((t) => t.id === ticketId);
    if (ticket) {
      ticket.status = "resolved";
      this.save();
    }
  }
}
