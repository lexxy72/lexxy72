# Alexey Boyko
**AI product prototyping · multilingual agent evaluations · systems design**

I studied business economics and worked in stage management. I build practical prototypes, test failure cases, and shape the next iteration from evidence. My current focus is **reliable multilingual AI workflows with clear evaluation, conservative fallback, and cost controls**.

## Featured technical experiment · Care Desk v2

**[Benchmark dashboard](https://lexxy72.github.io/lexxy72/care/benchmark-v2.html)** · [Reproduce the evaluation](care/NEBIUS-EXPERIMENT.md) · [Code and synthetic dataset](care/) · [Try the original demo](https://lexxy72.github.io/lexxy72/care/)

On a new 60-message synthetic English/Ukrainian/Russian challenge, the conservative v2 routing candidate improved from **36/60 to 46/60 correct**. Required reviews missed: **10/36 → 0/36**. It still unnecessarily escalates 14/24 simple guidance cases; this is the next experiment, not a production-ready result.

The public repository contains the unchanged baseline, candidate, frozen synthetic test data, reproducible metrics and a controlled opt-in Nebius Token Factory adapter. **Zero remote calls are made by default.** Live open-model inference and independent human evaluation remain planned, not claimed.

```sh
git clone https://github.com/lexxy72/lexxy72.git
cd lexxy72/care
node benchmark-v2.cjs
node --test test.cjs triage-v2.test.cjs compare-nebius.test.cjs
node compare-nebius.cjs
```

**[Open the interactive portfolio](https://lexxy72.github.io/lexxy72/)** · [Download the portfolio](https://github.com/lexxy72/lexxy72/archive/refs/heads/main.zip) 

For offline use, extract the archive and open **index.html**. All three demos work offline.

## 01 / Care Desk
**When should a customer reach a person?** I compared a rules-based handoff with a local classifier in English, Ukrainian and Russian. The original model missed four handoffs on the 15-case challenge; the v2 policy corrected those model failures. Replay the original mistakes and inspect the optional Nebius model comparison.

[Read the routing study](care-desk.md) · [See the interface](desk.png)

## 02 / AI Studio
**Which model fits a monthly budget?** A cheaper model can fail a quality threshold. Set the budget to $7.99 to see why the right choice can be neither.

[Explore the cost model](ai-studio.md) · [See the interface](studio.png)

## 03 / KindShadow
**Can players predict the value of a block?** This browser prototype isolates a directional shield mechanic from my Unity game design. Turn the shield around to compare the same attack from behind.

[Read the combat study](kindshadow.md) · [See the interface](shield.png)

## My contribution

I define product behavior, specify interactions and review iterations. I use AI tools to generate implementation code and tests. These public examples use fictional data and simplified mechanics. The original applications, client materials and game assets are private.

[Source](index.html) · [Portfolio checks](test.cjs) with `node test.cjs` · [AI evaluation and limitations](care/NEBIUS-EXPERIMENT.md). No client data, private application source, or credentials are included.
