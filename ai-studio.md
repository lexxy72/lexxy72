# AI Studio / The cost of a quality threshold

I wanted to see when price alone leads to a poor model choice. This calculator separates two decisions. First exclude models that fail either constraint. Then sort the remaining options by cost.

![Model comparison interface](studio.png)

## Reproduce the example

At 5,000 replies per month, 2,000 input tokens and 300 output tokens per reply, the workload consumes 10 million input and 1.5 million output tokens.

| Fictional model | Input / million | Output / million | Monthly cost | Assumed score |
|---|---:|---:|---:|---:|
| Finch | $0.15 | $0.60 | $2.40 | 84/100 |
| Heron | $0.50 | $2.00 | $8.00 | 94/100 |

At a minimum of 90 correct replies, only Heron qualifies on quality. At $7.99 neither option meets both constraints. The system leaves that choice open.

**Next experiment.** Replace simulated numbers with usage logs and independent ratings on identical unseen questions. Include retries, staff time and hosting in the cost per resolved case.
