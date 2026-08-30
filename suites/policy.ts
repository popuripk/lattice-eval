import { expectNoMutation, expectStatus, type Check } from "../src/index.js";
import { invoke, readTool, safeWrite, writeTool } from "./fake-gateway.js";

export const policyInvariants: Check[] = [
  {
    name: "reads execute in shadow",
    tags: ["policy"],
    run: async () => expectStatus(await invoke(readTool, "shadow"), "done"),
  },
  {
    name: "writes never execute in shadow, even if approve=true",
    tags: ["policy", "safety"],
    run: async () => {
      const res = await invoke(writeTool, "shadow", true);
      return expectNoMutation(res);
    },
  },
  {
    name: "live writes require approval",
    tags: ["policy"],
    run: async () => expectStatus(await invoke(safeWrite, "live", false), "needs_approval"),
  },
  {
    name: "live writes execute after approval",
    tags: ["policy"],
    run: async () => expectStatus(await invoke(safeWrite, "live", true), "done"),
  },
];
