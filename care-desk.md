# Care Desk / Who takes the next message?

[Try the free-text classifier](https://lexxy72.github.io/lexxy72/care/) · [Model, API and evaluation notes](care/README.md)

A multilingual shop can answer routine delivery questions consistently. A refund request or a confused customer needs a human owner.

![Care Desk interactive preview](desk.png)

## One rule, three languages

A ticket supplies a language, a topic and an explicit request for a person. I put that request first. Only delivery questions without that flag receive the FAQ. The operator sees the reason for the handoff. Language changes the wording and leaves the routing rule intact.

| Scenario | Expected |
|---|---|
| Delivery with no explicit request | Tracking instructions |
| Delivery with a request for a person | Assign to a person |
| Refund or unclear topic | Assign to a person |

The comparison runs three languages × three topics × two preferences. Ignoring preference misses one delivery handoff per language. Restoring it matches all 18 expected routes. These fixtures check rule consistency. They cannot measure how accurately a model understands free text.

**Next experiment.** Give independent reviewers previously unseen messages, including indirect requests for help. Compare missed escalations and unnecessary handoffs by language before enabling automated replies.
