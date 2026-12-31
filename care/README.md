# Care Desk · Three-language routing lab

[Try the classifier](https://lexxy72.github.io/lexxy72/care/) · [Development cases](cases.json) · [Challenge cases](challenge.json)

Should a support operator send tracking instructions or investigate a request? This prototype recommends a route. The operator retains control. The browser does not contact an API, persist messages or send replies.

## New v2 offline evaluation

[Dashboard](https://lexxy72.github.io/lexxy72/care/benchmark-v2.html) · [Full experiment and plan](NEBIUS-EXPERIMENT.md) · [Frozen 60-case challenge](holdout-v2.json) · [Results (JSON)](benchmark-v2-results.json).

```sh
node benchmark-v2.cjs
node --test test.cjs triage-v2.test.cjs compare-nebius.test.cjs
node compare-nebius.cjs
```

Compared with the unchanged baseline, candidate correct routes on the new synthetic challenge improved 36/60 to 46/60, with missed required reviews 10/36 to 0/36. Unnecessary reviews remain 14/24; a conservative safety/coverage trade-off. New data is synthetic and author-created, frozen before candidate execution, not independent human validation. The original browser demo below remains unchanged. Remote model evaluation is deliberately opt-in and has only simulated-response tests.

## How to reproduce

Open index.html in this folder alongside model.js. For the command line, use Node.js 22 or newer. No package installation required.

```sh
cd care
node evaluate.cjs
node evaluate.cjs --challenge
node --test test.cjs
```

The classifier indexes 36 synthetic messages in English, Ukrainian and Russian. It compares sets of character trigrams using cosine similarity. A tracking match needs a score of at least 0.46 and a lead of 0.12 over the nearest different class. Sensitive keywords override the score. Scores describe text overlap, not calibrated confidence.

## What failed

| Sample | Correct routes | Missed human reviews | Unnecessary reviews |
| --- | ---: | ---: | ---: |
| Development, before payment override | 24/30 | 3 | 3 |
| Development, after payment override | 27/30 | 0 | 3 |
| Later challenge, unchanged model | 11/15 | 4 | 0 |

The first version missed double-payment complaints in all three languages. Adding payment terms fixed those specific cases. In a separate challenge, three mixed requests and one tracking-number privacy issue still slipped through. An address change within a tracking question is particularly hard for similarity alone. These small synthetic samples expose failure modes and cannot establish production accuracy.

Next test: label multiple intents separately and measure missed escalations on independently written tickets. Preserve the existing challenge as a regression suite.

## Optional Nebius Token Factory experiment

Use only synthetic tickets. Set NEBIUS_MODEL to a currently available chat model ID and NEBIUS_API_KEY in your local environment. Keep credentials out of the repository. Only the CLI reads these values. Requests may incur provider charges.

```sh
node nebius.cjs
# Optional 30 requests, one per development example
node nebius.cjs --all
```

The default run sends one synthetic example to the [Token Factory chat endpoint](https://docs.tokenfactory.nebius.com/quickstart). The model must return exactly guide or review. The combined policy recommends guidance only if both classifiers agree. The batch reports standalone and combined outcomes. A timeout, unexpected output or HTTP failure stops the run without a score. Choose a model that can return a short label within 64 output tokens.

The published scores above are local only. The API adapter was tested with simulated responses. A live Nebius run remains unverified.

![Care Desk evaluation interface](preview.png)
