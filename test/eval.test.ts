import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { matchTrace } from "../src/asserts.js";
import { runSuite } from "../src/runner.js";
import { policyInvariants } from "../suites/policy.js";

describe("lattice-eval", () => {
  it("policy invariant suite passes", async () => {
    const report = await runSuite(policyInvariants);
    assert.equal(report.ok, true);
    assert.equal(report.passed, policyInvariants.length);
  });

  it("matchTrace compares event types", () => {
    const r = matchTrace([{ type: "step" }, { type: "tool" }, { type: "final" }], ["step", "tool", "final"]);
    assert.equal(r.pass, true);
    assert.equal(matchTrace([{ type: "step" }], ["tool"]).pass, false);
  });
});
