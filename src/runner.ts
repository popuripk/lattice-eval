export interface Check {
  name: string;
  tags?: string[];
  run: () => Promise<{ pass: boolean; detail?: string }> | { pass: boolean; detail?: string };
}

export interface CheckResult {
  name: string;
  pass: boolean;
  detail?: string;
  ms: number;
}

export interface Report {
  passed: number;
  failed: number;
  results: CheckResult[];
  ok: boolean;
}

export async function runSuite(checks: Check[]): Promise<Report> {
  const results: CheckResult[] = [];
  for (const check of checks) {
    const t0 = Date.now();
    try {
      const out = await check.run();
      results.push({ name: check.name, pass: out.pass, detail: out.detail, ms: Date.now() - t0 });
    } catch (err) {
      results.push({
        name: check.name,
        pass: false,
        detail: err instanceof Error ? err.message : String(err),
        ms: Date.now() - t0,
      });
    }
  }
  const passed = results.filter((r) => r.pass).length;
  const failed = results.length - passed;
  return { passed, failed, results, ok: failed === 0 };
}

export function printReport(report: Report): void {
  for (const r of report.results) {
    const mark = r.pass ? "PASS" : "FAIL";
    console.log(`${mark.padEnd(4)}  ${r.name}  (${r.ms}ms)${r.detail ? "  — " + r.detail : ""}`);
  }
  console.log(`\n${report.passed} passed, ${report.failed} failed`);
}
