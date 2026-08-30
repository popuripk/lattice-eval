import { policyInvariants } from "../suites/policy.js";
import { printReport, runSuite } from "../src/index.js";

const report = await runSuite(policyInvariants);
printReport(report);
if (!report.ok) process.exit(1);
