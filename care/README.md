# Care Desk · Three-language routing lab

[Try the classifier](https://lexxy72.github.io/lexxy72/care/) · [Development cases](cases.json) · [Challenge cases](challenge.json)

Should a support operator send tracking instructions or investigate a request? This prototype recommends a route. The operator retains control. The browser does not contact an API, persist messages or send replies.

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
