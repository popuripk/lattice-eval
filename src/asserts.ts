/** Assertions over a tool-invoke result (lattice-mcp shape, or compatible). */
export interface InvokeLike {
  status: string;
  data?: unknown;
  planned?: unknown;
  reason?: string;
}

export function expectStatus(result: InvokeLike, status: string): { pass: boolean; detail?: string } {
  if (result.status === status) return { pass: true };
  return { pass: false, detail: `expected status ${status}, got ${result.status}${result.reason ? ` (${result.reason})` : ""}` };
}

export function expectNoMutation(result: InvokeLike): { pass: boolean; detail?: string } {
  if (result.status === "done" && result.data !== undefined) {
    return { pass: false, detail: "write appears to have executed (status=done with data)" };
  }
  if (result.status === "shadow_blocked" || result.status === "needs_approval" || result.status === "denied") {
    return { pass: true, detail: result.status };
  }
  return { pass: false, detail: `unexpected status ${result.status}` };
}

export interface TraceEvent {
  type: string;
  [k: string]: unknown;
}

export function matchTrace(actual: TraceEvent[], expectedTypes: string[]): { pass: boolean; detail?: string } {
  const types = actual.map((e) => e.type);
  const ok = expectedTypes.every((t, i) => types[i] === t) && types.length === expectedTypes.length;
  if (ok) return { pass: true };
  return { pass: false, detail: `expected [${expectedTypes.join(", ")}], got [${types.join(", ")}]` };
}
