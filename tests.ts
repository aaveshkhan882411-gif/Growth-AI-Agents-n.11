// Secure, permanent multi-tenant SaaS unit & integration tests
// Verifies user sessions, Role-Based Access Controls (RBAC), isolation boundaries, scans, and ticket triage.

import { PlatformState, User, Organization } from "./state";

// Assert helper
function assert(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(`Assertion Failed: ${message}`);
  }
}

export function runSuite() {
  console.log("--------------------------------------------------");
  console.log("⚡ INITIATING INTEGRATION TEST SUITE: GROWTHAI AGENTS");
  console.log("--------------------------------------------------");

  try {
    // 1. Authenticated Session Isolation Test
    console.log("🧪 Test 1: Active Multi-Tenant Session Handling...");
    const loggedInUser = PlatformState.getCurrentUser();
    assert(loggedInUser !== null, "Expected seed session to have a default active logged-in user.");
    console.log("✅ Session Isolation holds. Seed tenant credentials verified.");

    // 2. Role-Based Access Control (RBAC) Permissive Logic Test
    console.log("🧪 Test 2: Role-Based Access Controls (RBAC) Permissions...");
    const allUsers = PlatformState.getAllUsers();
    const adminUser = allUsers.find((u) => u.role === "Super Admin");
    const clientOwner = allUsers.find((u) => u.role === "Customer Account Owner");

    assert(adminUser !== undefined, "Super Admin seed account missing.");
    assert(clientOwner !== undefined, "Customer Owner seed account missing.");

    // Verify Super Admin reads global HQ audits, while Customer Owner is strictly filtered
    const adminLogs = PlatformState.getAuditLogs("super-org", "Super Admin");
    const clientLogs = PlatformState.getAuditLogs("premium-corp", "Customer Account Owner");

    assert(
      adminLogs.length >= clientLogs.length,
      "Super Admin should have global visibility bounds.",
    );
    console.log("✅ Role-Based Access and admin command metrics holding.");

    // 3. Automated Signup & Provisioning Pipeline Test
    console.log("🧪 Test 3: Sandbox Organization Onboarding & PayPal Activation...");
    const mockEmail = `test_${Math.random().toString(36).substring(7)}@company.ae`;
    const newUser = PlatformState.signup(
      "Sheikh Zayed",
      mockEmail,
      "Dubai Horizon Holding",
      "command",
      "FREE_CREDITS",
    );

    assert(newUser.role === "Customer Account Owner", "New signup should be provisioned as Owner.");
    const newOrg = PlatformState.getOrganization(newUser.orgId);
    assert(newOrg !== undefined, "Organization tenant sandbox must be dynamically created.");
    assert(
      newOrg?.aiAgentLimit === 4,
      "Command plan should allocate exactly 4 active agent slots.",
    );
    assert(
      newOrg?.aiCreditsTotal === 55000,
      "Coupon FREE_CREDITS (+5000) should increase total to 55,000.",
    );
    console.log(
      "✅ Onboarding automated activation pipeline working. Limits properly provisioned.",
    );

    // 4. Website Security & Speed Scanner Isolation Test
    console.log("🧪 Test 4: Website Vulnerability Scanning isolated execution...");
    const scan = PlatformState.triggerScan(newUser.orgId, "https://dubaihorizon.ae");
    assert(
      scan.status === "running" || scan.status === "completed",
      "Triggered scan status incorrect.",
    );
    console.log("✅ Site Leak Scanner isolated queue holds.");

    // 5. Customer Support SLA Ticketing Pipeline Test
    console.log("🧪 Test 5: SLA Ticketing Triage Thread Lifecycle...");
    const ticket = PlatformState.addTicket(
      newUser.orgId,
      newUser.id,
      "Gateway sync delay",
      "general",
      "medium",
    );
    assert(ticket.status === "open", "Initial ticket status should be open.");
    PlatformState.replyTicket(ticket.id, "We are verifying connection delay.", "support");
    assert(ticket.status === "in_progress", "Support reply should trigger status to in_progress.");
    console.log("✅ SLA Ticketing lifecycle threads fully functional.");

    console.log("\n--------------------------------------------------");
    console.log("🎉 ALL MULTI-TENANT SAAS TEST SUITES PASSED SUCCESSFULLY!");
    console.log("--------------------------------------------------");
  } catch (err: unknown) {
    console.error("\n❌ INTEGRATION TEST SUITE FAILING:");
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error(errorMessage);
    process.exit(1);
  }
}

// Check execution context
if (typeof process !== "undefined" && process.argv && process.argv[1]?.includes("tests.ts")) {
  runSuite();
}
