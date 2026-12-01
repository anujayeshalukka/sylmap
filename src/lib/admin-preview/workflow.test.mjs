// Admin Panel Preview — workflow rule tests.
// Run: node --test src/lib/admin-preview/workflow.test.mjs   (Node >= 22.18 strips TypeScript types natively)
import { test } from "node:test";
import assert from "node:assert/strict";
import { allowedActions, canSubmit, reducePreview, REASON_REQUIRED } from "./workflow.ts";
import { createInitialState } from "./sampleData.ts";

const NOW = "2026-12-05T10:00:00.000Z";
const now = () => NOW;
const input = {
  title: "Sample Syllabus Document 99",
  university: "Sample University A",
  programme: "Sample UG Engineering Programme 1",
  regulation: "REG-SAMPLE-2025",
  coverage: "Semester 3 (sample)",
  sourceType: "Official university website (sample)",
  sourceReference: "https://example.org/sample-source",
  applicability: "Sample statement.",
  documentName: "sample-syllabus-placeholder-A.pdf",
};

function asRole(role) {
  return { ...createInitialState(), role };
}
function byStatus(state, status) {
  return state.submissions.find((s) => s.status === status);
}
function act(state, kind, id, reason) {
  return reducePreview(state, { type: "workflow", kind, id, reason }, now);
}

test("sample data is generic and consistent", () => {
  const s = createInitialState();
  assert.equal(s.submissions.length, 8);
  for (const sub of s.submissions) {
    assert.match(sub.id, /^SAMPLE-\d{4}$/);
    assert.match(sub.title, /^Sample /);
    assert.match(sub.university, /^Sample University/);
    assert.match(sub.regulation, /^REG-SAMPLE-/);
    assert.ok(sub.sourceReference.startsWith("https://example.org/"));
    assert.ok(s.audit.some((a) => a.submissionId === sub.id && a.action === "submitted"));
  }
});

test("only the Contributor can submit", () => {
  assert.equal(canSubmit("contributor"), true);
  assert.equal(canSubmit("super_admin"), false);
  const admin = asRole("super_admin");
  assert.equal(reducePreview(admin, { type: "submit", input }, now), admin);

  const next = reducePreview(asRole("contributor"), { type: "submit", input }, now);
  assert.equal(next.submissions[0].id, "SAMPLE-0009");
  assert.equal(next.submissions[0].status, "submitted");
  assert.equal(next.audit[0].action, "submitted");
  assert.equal(next.audit[0].role, "contributor");
});

test("submission requires the core metadata", () => {
  const c = asRole("contributor");
  assert.equal(reducePreview(c, { type: "submit", input: { ...input, title: "  " } }, now), c);
});

test("Contributor cannot verify, approve, return, reject or publish", () => {
  for (const status of ["submitted", "verified", "approved", "published", "returned", "rejected", "cancelled"]) {
    const actions = allowedActions("contributor", status);
    for (const forbidden of ["verify", "approve", "return", "reject", "publish"]) {
      assert.ok(!actions.includes(forbidden), `${forbidden} allowed for contributor on ${status}`);
    }
  }
});

test("Super Admin cannot cancel or resubmit on the Contributor's behalf", () => {
  for (const status of ["submitted", "verified", "approved", "returned"]) {
    const actions = allowedActions("super_admin", status);
    assert.ok(!actions.includes("cancel") && !actions.includes("resubmit"));
  }
});

test("verify -> approve -> publish, each recorded separately", () => {
  let s = asRole("super_admin");
  const id = byStatus(s, "submitted").id;
  const before = s.audit.length;
  assert.equal(act(s, "approve", id).submissions.find((x) => x.id === id).status, "submitted", "approve before verify");
  assert.equal(act(s, "publish", id).submissions.find((x) => x.id === id).status, "submitted", "publish before approval");
  s = act(s, "verify", id);
  s = act(s, "approve", id);
  s = act(s, "publish", id);
  assert.equal(s.submissions.find((x) => x.id === id).status, "published");
  assert.deepEqual(
    s.audit.slice(0, 3).map((a) => a.action),
    ["published", "approved", "verified"],
  );
  assert.equal(s.audit.length, before + 3);
});

test("there is no unpublish: published records allow no actions", () => {
  assert.deepEqual(allowedActions("super_admin", "published"), []);
  assert.deepEqual(allowedActions("contributor", "published"), []);
});

test("return, reject and cancel require a reason", () => {
  assert.deepEqual([...REASON_REQUIRED].sort(), ["cancel", "reject", "return"]);
  const admin = asRole("super_admin");
  const id = byStatus(admin, "submitted").id;
  assert.equal(act(admin, "reject", id, " "), admin);
  assert.equal(act(admin, "return", id), admin);
  const returned = act(admin, "return", id, "Sample reason");
  assert.equal(returned.submissions.find((x) => x.id === id).status, "returned");
  assert.equal(returned.audit[0].reason, "Sample reason");

  const contributor = asRole("contributor");
  assert.equal(act(contributor, "cancel", id), contributor);
});

test("Contributor can cancel only before verification", () => {
  const c = asRole("contributor");
  assert.deepEqual(allowedActions("contributor", "submitted"), ["cancel"]);
  assert.ok(!allowedActions("contributor", "verified").includes("cancel"));
  const id = byStatus(c, "verified").id;
  assert.equal(act(c, "cancel", id, "Sample reason"), c);
});

test("returned submissions can be resubmitted by the Contributor and restart verification", () => {
  const c = asRole("contributor");
  const id = byStatus(c, "returned").id;
  const s = act(c, "resubmit", id);
  assert.equal(s.submissions.find((x) => x.id === id).status, "submitted");
  assert.equal(s.audit[0].action, "resubmitted");
});

test("rejected and cancelled are final", () => {
  for (const role of ["super_admin", "contributor"]) {
    assert.deepEqual(allowedActions(role, "rejected"), []);
    assert.deepEqual(allowedActions(role, "cancelled"), []);
  }
});

test("role switch changes only the role", () => {
  const s = asRole("super_admin");
  const next = reducePreview(s, { type: "set-role", role: "contributor" }, now);
  assert.equal(next.role, "contributor");
  assert.equal(next.submissions, s.submissions);
  assert.equal(next.audit, s.audit);
});
