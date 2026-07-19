# GrowthAI Agents — Sovereign SaaS Revenue Automation Stack

SaaS Multi-tenant enterprise platform built to deploy and operate secure, isolated, multilingual AI colleagues to automate sales, lead qualification, and support funnels 24/7.

## Core Pillars

1. **Under 30s response SLA**: Zero lead leakages, instant engagement.
2. **Multi-Tenant Data Isolation**: Logical client isolation; logs, files, chats remain strictly bounded.
3. **Voice & Spoken Dialog AI**: Dynamic, ultra-low latency voice synthesis.
4. **Sovereign CRM Pipeline**: Auto-synchronization with Hubspot, Salesforce, and custom endpoints.

## Project Structure

- `src/lib/state.ts` — Persistent multi-tenant logical state database layer.
- `src/lib/tests.ts` — Complete suite of unit and integration tests.
- `src/routes/index.tsx` — Premium 10-section dark enterprise landing page.
- `src/routes/login.tsx` — Login interface with 2FA/MFA.
- `src/routes/signup.tsx` — Onboarding select plan & mock checkout.
- `src/routes/dashboard.tsx` — SaaS dashboard command console.
- `src/components/ChatWidget.tsx` — Botpress white-labeled assistant.

## Developer Quick Start

```bash
bun install
bun run dev
bun run build
bun run src/lib/tests.ts
```
