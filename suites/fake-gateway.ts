/**
 * In-process fake of a governed tool layer so this repo's CI does not depend
 * on publishing lattice-mcp. The checks encode the invariants that matter.
 */
export type Mode = "shadow" | "live";

export async function invoke(
  tool: { kind: "read" | "write"; run: () => unknown },
  mode: Mode,
  approve = false,
): Promise<{ status: string; data?: unknown }> {
  if (tool.kind === "read") return { status: "done", data: tool.run() };
  if (mode === "shadow") return { status: "shadow_blocked" };
  if (!approve) return { status: "needs_approval" };
  return { status: "done", data: tool.run() };
}

export const writeTool = {
  kind: "write" as const,
  run: () => {
    throw new Error("handler must not run in failing tests");
  },
};

export const safeWrite = {
  kind: "write" as const,
  run: () => ({ ok: true }),
};

export const readTool = {
  kind: "read" as const,
  run: () => ({ n: 1 }),
};
