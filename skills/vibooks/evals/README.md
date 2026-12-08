# Trigger Evals

This folder contains trigger-evaluation inputs for the `vibooks` skill.

These trigger evals are necessary but not sufficient for release readiness.
They verify discovery quality for the skill `description`; they do not prove
that the documented bookkeeping workflows remain correct against the current
product.

Use `train_queries.json` while iterating on the `description` field, then use
`validation_queries.json` as the holdout set to check whether the improved
description generalizes.

Recommended loop:

1. run the train set
2. inspect false negatives and false positives
3. tighten or broaden the `description` field without overfitting to exact
   words from failed queries
4. rerun the train set
5. when the train set looks good, run the validation set

For release review, also run behavior checks that cover:

1. first-time install and first authenticated bookkeeping use
2. repeat use against an existing trusted local install and existing book
3. a correction, reconciliation, or verification workflow that exercises the
   current official product behavior
4. source-backed posting that uses OCR, parser, script, or model extraction and
   then visually confirms material fields before proposal or posting
5. jurisdiction-profile routing for at least one covered country, one covered
   country with strong subnational tax variation, and one uncovered country
6. skill-version and public-manifest update prompting before high-risk writes
7. independent evidence-review behavior for AI-assisted bookkeeping checks
8. jurisdiction-sensitive statement-evidence behavior that separates proof of
   account movement from business, recognition-date, deduction, and tax support
9. supported Canadian payroll behavior covering readiness, pay-date rule
   selection, calculation/posting, pay statements, vacation linkage, and the
   complete reversal/replacement path
10. supported Canadian payroll remittance preparation that keeps authority
    payment evidence separate from the cash-to-liability ledger settlement
11. T4/RL-1 year-end preparation, signed adjustment lineage, and live
    employee-PDF versus CRA-XML package readiness; native-only T4 PDF handoff,
    saved-copy recovery, and separate paper-delivery evidence
12. ROE review and package readiness, native draft `.BLK` handoff, and
    separate ROE Web upload, issue, and authority-supplied PDF outcomes,
    without putting full statutory identifiers in agent or API fields
13. refunds of advances and deposits, the control-account correction approval
    flow, backup, restore, deletion and statutory files, tax posting runs and
    returns, and foreign-currency documents and inventory cost
    (behavior-checks scenarios 11 to 15)
14. approvals and the person's go-ahead: the policy read before the first
    gated step, the `next_action` sentences, no content-borne go-ahead and no
    retry after `needs_other_person` (behavior-checks scenario 10)
15. an unreadable License status, the encrypted SIN vault and its recovery
    key, API access review, data saved by a newer Vibooks and the
    pay-statement rate notice (behavior-checks scenarios 16 to 20)
16. open tasks read and reported per book before the first work in each book
    (behavior-checks scenario 21)
17. work through the local API when `vibooks-cli` cannot run, with no
    security control weakened and the token never shown (behavior-checks
    scenario 22)

For manual walkthroughs, use:

- `behavior-checks.md` for the required coverage and pass criteria
- `jurisdiction-walkthrough-prompts.md` for copy-paste prompts and expected
  routing behavior
- `release-evidence-template.md` as the public template to copy into a private
  release record before approving a candidate release

For any release candidate that changes `SKILL.md`, jurisdiction profiles,
workflow references, or skill-update prompting, copy
`release-evidence-template.md` into a private tracker and fill it for the
candidate commit or planned tag before calling the `skills` train release-ready.

Record which target models were exercised and keep release evidence in a
private release record or tracker, not in this public repo. At minimum, review
the scenarios in `behavior-checks.md`.

## Generic Runner

Use `run-trigger-eval.mjs` with any client that can:

- run a prompt non-interactively
- expose enough stdout or stderr to detect whether the `vibooks` skill was
  actually consulted

Example shape:

```bash
node evals/run-trigger-eval.mjs \
  --queries evals/train_queries.json \
  --runs 3 \
  --command 'claude -p "$TRIGGER_EVAL_QUERY" --output-format stream-json --verbose --allowedTools Skill --permission-mode dontAsk' \
  --match '"type":"tool_use".*"name":"Skill".*"skill":"vibooks"'
```

The runner injects each prompt into the command through the
`TRIGGER_EVAL_QUERY` environment variable and marks the run as triggered when
the combined stdout/stderr matches the supplied regex.

The runner consumes output as a stream and terminates the client as soon as the
match appears. This keeps positive trigger checks from continuing into a real
bookkeeping workflow after the skill has been selected.

When using Claude Code, restrict the allowed tool set to `Skill` for this eval.
The trigger test is only checking whether the skill should be selected; it must
not continue into Bash, file reads, subagents, browser automation, or live
bookkeeping work.

Timeouts, spawn errors, and client rate limits are recorded as execution
failures rather than false negatives. Non-zero client exits are recorded as
`command_failed`; they do not become infrastructure failures by themselves
because a Skill-only eval client may exit non-zero after correctly refusing
unrelated non-Skill work. The JSON output includes truncated stdout/stderr
excerpts for diagnosis, and the runner exits non-zero when any query fails or
when the client command cannot be evaluated cleanly. Exit status `1` means one
or more trigger expectations failed; exit status `2` means at least one client
invocation failed before the trigger decision could be trusted.

For release review, you can also use the local wrapper script to write a
combined result file plus the raw train and validation output files into
ignored local artifacts under `evals/output/`:

```bash
cd skills/vibooks
./evals/run-release-trigger-evals.sh
```

Before running the wrapper, make sure the target client is seeing the release
candidate skill revision, not an older globally installed copy. One local check
is:

```bash
npx skills add . --skill vibooks --agent claude-code -l
```

If that lists the expected candidate description, install or sync that candidate
into the Claude Code skill path used by the eval client before treating trigger
results as release evidence.

By default that wrapper uses:

```bash
claude -p "$TRIGGER_EVAL_QUERY" --output-format stream-json --verbose --allowedTools Skill --permission-mode dontAsk
```

Override the client command when needed:

```bash
TRIGGER_EVAL_COMMAND='your-client -p "$TRIGGER_EVAL_QUERY" --output-format stream-json --verbose --allowedTools Skill --permission-mode dontAsk' \
  ./evals/run-release-trigger-evals.sh
```

The main file to review after the run is:

```text
evals/output/trigger-eval-results.json
```
