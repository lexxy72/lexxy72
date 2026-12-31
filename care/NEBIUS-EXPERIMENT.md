# Nebius experiment: multilingual, cost-aware AI routing
**Status:** reproducible local prototype · remote inference pending · no customer data

## Objective
Build a reusable, auditable front door for multilingual support agents. Routine tracking guidance can be automated, but payment disputes, privacy issues, address changes, mixed intents, or uncertain messages must go to a person. The operator remains responsible; no automatic customer replies or account changes.

The useful problem for independent builders is not merely achieving a high classification score. It is obtaining useful model coverage without silently losing required escalations.

## Evidence already runnable
- [Original browser prototype](https://lexxy72.github.io/lexxy72/care/) and original character-trigram classifier.
- [New benchmark dashboard](https://lexxy72.github.io/lexxy72/care/benchmark-v2.html) and [raw results](benchmark-v2-results.json).
- Original 30 development cases and 15 later challenge cases are unchanged.
- [60 additional synthetic scenarios](holdout-v2.json), 20 each in English, Ukrainian and Russian; 36 review cases and 24 routine guidance cases. Dataset SHA-256: `a548c58dbf0cc6c4a8dcd2c6c4352979f07eb60b850e93155f2543655ffe7551`. Frozen before running the new candidate. Same AI-assisted author, not independently human-labeled, so this is an exploratory benchmark, not a production evaluation.
- Conservative v2 wraps the original classifier, never overrides a local review, adds explicit review gates for sensitive intents and adversarial instructions.

| Dataset | Original correct | Candidate correct | Original missed review | Candidate missed review | Candidate unnecessary review |
|---|---:|---:|---:|---:|---:|
| Development (30) | 27 | 27 | 0/18 | 0/18 | 3/12 |
| Prior challenge (15) | 11 | 15 | 4/9 | 0/9 | 0/6 |
| New synthetic challenge (60) | 36 | 46 | 10/36 | 0/36 | 14/24 |

The 60-case result is not a claim of zero real-world risk. Candidate coverage of genuinely simple guidance is only 10/24; 14 legitimate cases still require a human. That's the actual limitation the remote experiment should address.

## Proposed use of compute
Use the existing [Nebius Token Factory-compatible adapter](nebius.cjs) to compare available open-weight chat models through the same fixed prompt and output schema. No live Nebius test has been performed.

1. **Smoke**: one model, 12 balanced synthetic examples; validate schema, output length, failure behavior, and latency. Monitor credit usage, disable spending beyond credits if supported; do not enable auto top-up.
2. **Comparison**: two distinct available open-weight model sizes, 60 fixed cases each (120 requests); collect latency and routing outcomes against the same labels.
3. **New blinded evaluation**: recruit independent fluent reviewers to write and label a larger, disjoint corpus; freeze it before model experimentation. Compare local policy, remote label, strict dual-agreement policy, and the experimental gated-recovery policy. The latter is not enabled in the live browser prototype.
4. **Publish**: sanitized synthetic test cases, manifests, cost assumptions, actual metrics and negative results. Never publish real client conversations, secret keys or private game/product sources.

### Acceptance criteria for the next pilot
- Reduce unnecessary human reviews compared with current 14/24 while **not increasing observed missed required reviews** on the frozen test.
- Report each language separately, including prompt-injection cases and malformed/timeout responses.
- Track actual latency, measured token usage where available, and actual cost per correctly resolved case with the provider rates in effect.
- Do not infer generalization from a tiny synthetic sample. Do not deploy the experiment until a disjoint human-authored evaluation meets a separately agreed safety threshold.

## Run the public artifact
Node.js 22+, no dependencies. No network or keys needed for these commands.

```sh
cd care
node benchmark-v2.cjs
node benchmark-v2.cjs --json
node --test test.cjs triage-v2.test.cjs compare-nebius.test.cjs
node compare-nebius.cjs
```

The last command prints a zero-cost plan only. Live runs are opt-in, restricted to the committed synthetic dataset, require an explicit request limit (1–60), use a 20-second timeout and no automatic retries; at most 64 output tokens per request. The provider may bill for prompt tokens as well, so this is a request/output limit, **not** a guarantee of a hard dollar ceiling.

```sh
# Optional, only after verifying a funded, budget-limited account and current model.
# Set NEBIUS_API_KEY and NEBIUS_MODEL in the local environment; never put keys in files.
node compare-nebius.cjs --live --limit 12
```

No live model access, GPU reservation, independent reviewer, production data, or claimed cloud benchmark is assumed. The adapter and failure controls have been exercised with simulated responses. The code is public for inspection; original project assets and application source stay private. AI tools assisted implementation and testing, under Alexey's product direction and review.
