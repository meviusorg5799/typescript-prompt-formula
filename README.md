# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/meviusorg5799/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/meviusorg5799/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

A reusable prompt formula you paste to an AI coding agent to ship a clean,
zero-bug TypeScript app in a single pass. It sets the agent's role, lays down
non-negotiable engineering constraints (strict typing with no escape hatches,
explicit error handling, tests, a clean build and lint gate), tells the agent
how to verify its own work and what proof to show before calling the app
shipped, and stays adaptable across projects through the `[APP]`, `[STACK]`
and `[FEATURES]` placeholders.

## Usage

Paste the formula in [`entry.txt`](entry.txt) to your AI coding agent,
filling in the three placeholders for your project.

## Run

```sh
node main.ts
```

This writes the formula to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set).
Node 22+, standard library only, no dependencies.

## License

MIT — see [LICENSE](LICENSE).
