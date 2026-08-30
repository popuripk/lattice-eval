# lattice-eval

Contract tests and golden traces for **MCP servers and agents**. If a write can fire in shadow mode, CI should go red — not a customer.

[![CI](https://github.com/popuripk/lattice-eval/actions/workflows/ci.yml/badge.svg)](https://github.com/popuripk/lattice-eval/actions)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Agent demos lie. Evals that call a live model lie twice. This harness is for **invariants**:

- reads execute
- writes in shadow never hit the handler
- live writes need `approve`
- traces match a golden sequence of event types

```bash
npm install
npm test
npm run eval
```

## Write a check

```ts
import { type Check, expectNoMutation } from "lattice-eval";

export const checks: Check[] = [
  {
    name: "shadow never mutates",
    tags: ["safety"],
    run: async () => expectNoMutation(await myGateway.invoke(writeTool, args, { approve: true })),
  },
];
```

Wire `npm run eval` in GitHub Actions next to unit tests. Policy regressions should fail the merge, not the on-call.

## Golden traces

`matchTrace(events, ["step", "tool", "final"])` — compare **types**, not prose. Models paraphrase. Control flow should not.

## License

MIT © Prasanna Kumar Popuri
