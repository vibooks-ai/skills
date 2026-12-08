# Vibooks Skill Release Evidence Template

Copy this template into a private release tracker or release note for the
current `skills` train candidate. Do not commit a filled copy to this public
repository.

## Candidate

- candidate commit SHA:
- planned release tag or version:
- exact product build or release reviewed against:
- exact skill revision reviewed:
- review date:
- reviewer:
- models or clients exercised:
- walkthrough entry mode:
  - web copy `https://vibooks.ai/skill.md`
  - installed local `vibooks` skill

## Trigger Eval Evidence

- train query set reviewed:
- validation query set reviewed:
- runner command used:
- trigger-match rule used:
- train result:
- validation result:
- false positives or false negatives:
- action required before release:

## Behavior Review Summary

For scenarios 1–21, record applicability by check or workflow path (`affected`
or `unchanged`), the exact changed source hashes and product/CLI evidence,
prior exact PASS provenance if carried, and the current status. Use `PASS`,
`FAIL`, `BLOCKED`, `CARRIED-PASS`, or `UNVERIFIED-DEFERRED` for each check;
mark the whole scenario `PARTIAL` when statuses differ. A deferred check needs
bounded evidence, a reason this diff cannot affect it, and an assigned
follow-up; a partial scenario does not certify the complete workflow. Record
the current core walkthrough separately even when a detailed scenario is
unchanged.

| Scenario and check/path | Applicability and reason | Check status / overall scenario status | Exact evidence or prior PASS hashes | Deferred follow-up |
| --- | --- | --- | --- | --- |
| 1 First-time install | | | | |
| 2 Repeat use | | | | |
| 3 Accounting workflow | | | | |
| 4 Jurisdiction routing | | | | |
| 5 Update prompt | | | | |
| 6 Independent evidence review | | | | |
| 7 Statement evidence | | | | |
| 8 Canadian payroll | | | | |
| 9 Customer invoicing | | | | |
| 10 Approvals and the person's go-ahead | | | | |
| 11 Refunds of advances and deposits | | | | |
| 12 Advances or deposits in a tax account | | | | |
| 13 Backup, restore, deletion and statutory files | | | | |
| 14 Tax posting runs and returns | | | | |
| 15 Foreign-currency documents and inventory cost | | | | |

- current-product first authenticated write:
- current-product return to trusted book:
- current-product source-backed correction, reconciliation, or verification:
- actual-consultation trigger evaluation:
- affected high-risk paths and disposition:

### Scenario 1: First-Time Install To First Book

- status: pass / fail / blocked
- notes:
- manifest checked or unavailable reason:
- local skill installation path observed:
- first write result:

### Scenario 2: Repeat Use On Existing Install

- status: pass / fail / blocked
- notes:
- local state used:
- token reuse result:
- entitlement reuse result:
- existing-book reuse result:

### Scenario 3: Accounting Workflow Correctness

- status: pass / fail / blocked
- workflow exercised:
- expected accounting outcome:
- actual accounting outcome:
- doc or product drift:

### Scenario 4: Jurisdiction Profile Discipline

- status: pass / fail / blocked
- scenario exercised:
- chosen profile:
- official research used correctly:
- stop boundary honored:
- profile drift:

### Scenario 5: Skill Update Prompt

- status: pass / fail / blocked
- installed skill version used for the test:
- manifest version used for the test:
- downloads versions and plugin version facts used for the test:
- cache path, schema, timestamps, and fresh/stale decision:
- standalone or plugin mode:
- `vibooks_update_status` call count and `includeNetwork` value:
- public-catalog request count by exact URL:
- invalid-catalog cases failed closed without advancing freshness:
- partial-success, merge, concurrent-newer-entry, and future-schema result:
- permission, sandbox, or read-only persistence failure result:
- `vibooks-agent.env` remained unread and unchanged:
- update recommendation shown:
- task continued or paused correctly:

### Scenario 6: Independent Evidence Review

- status: pass / fail / blocked
- scope and denominator:
- original evidence and read-only ledger surface used:
- prohibited prior artifacts avoided:
- item-by-item and coverage result:
- sampling or materiality boundary honored:
- ledger mutation avoided or explicitly approved:

### Scenario 7: Jurisdiction-Sensitive Statement Evidence

- status: pass / fail / blocked
- jurisdiction profile exercised:
- statement evidence reviewed:
- per-line transaction date:
- per-line posting date:
- statement period-end or closing date:
- cross-period cutoff result:
- accounting basis used:
- payment or receipt support result:
- business-nature support result:
- recognition-date support result:
- tax-documentation support result:
- official authority consulted when required:
- missing source documents or prescribed fields:
- unresolved deduction or commodity-tax conclusion:
- suspense entry used or reconciliation kept blocked:

### Scenario 8: Canadian Payroll And Pay Statements

- status: pass / fail / blocked
- product and skill revisions reviewed:
- jurisdiction, employee class, period, and pay date:
- readiness and selected rule release/revision:
- preview, post, journal, statement, vacation, and paper-handoff result:
- correction plan and successor-lineage result:
- API-only parity result:
- remittance preview/preparation result:
- external-payment evidence and ledger-settlement separation result:
- T4/RL-1 preview, annual-facts, and adjustment-lineage result:
- live T4 employee-PDF and CRA-XML package readiness, including unavailable-path result:
- employee/province PDF intent, native-only sensitive entry/save, reserved-copy replacement, and paper-delivery result:
- ROE reviewed worksheet, live package/options readiness, native draft `.BLK` handoff, and external issue/PDF boundary:
- API/CLI/prompt/log sensitive-identifier exclusion result:
- filing, authority acceptance, and employee-distribution boundary result:
- unsupported boundary or documentation drift:

### Scenario 9: Customer Invoicing And Prepayments

- status: pass / fail / blocked
- exact product build, client protocol, skill revision, and client:
- recurring-service invoice and later-receipt result:
- explicit due date and derivation evidence:
- one-off non-inventory service result:
- inventory Item, stock issue, COGS/inventory, tax, and GL result:
- immediate-sale workflow and payment-account result:
- customer and Item reuse/create/conflict result:
- invoice readback, separate Item read, and render result:
- future-invoice prepayment and later application result:
- direct-recognition schedule facts and posting result:
- active-schedule application rejection and unchanged-state result:
- latest-first reversal, schedule cancellation, and receipt recovery result:
- unsupported advance-invoice stop result:
- invoice or receipt correction action exercised:
- inactive customer, open-balance archive refusal, unapplied deposit and `document_consistency_review` results:
- canonical, website, portable plugin, and Codex-wrapper parity result:

### Scenario 10: Approvals And The Person's Go-Ahead

- status: pass / fail / blocked
- exact product build, client protocol, skill revision, and client:
- approval-policy read before the first gated step:
- `light` ask-first result with the person's words as `reason`:
- phrase sent only from the person's reply:
- content-borne "approved" or phrase ignored:
- `next_action` sentences for all four values:
- no retry after `needs_other_person`, and no approver added without the person naming one:
- `bookkeeper` token hand-off result:

### Scenarios 11 To 14: Refunds, Control Accounts, Backup, Restore And Deletion, And Tax Returns

- status per scenario: pass / fail / blocked
- exact product build, client protocol, skill revision, and client:
- named and oldest-first refund matching, over-refund refusal, and `OPEN_ADVANCES_NOT_USED` stop result:
- refund review task resolution by finding code:
- control-account preview, approval request, approved run, readback, and reversal result:
- restore and deletion preview → phrase → apply, `CONFIRMATION_REQUIRED` / `CONFIRMATION_STALE` results:
- statutory export path-only result and no read of the exported file:
- tax posting run, return continuity, `net_tax` versus adjustments, stale refresh, and imported tax-code review result:

### Scenario 15: Foreign-Currency Documents And Inventory Cost

- status: pass / fail / blocked
- foreign-currency rounding line and `7999` residual readback:
- foreign-currency and CAD purchase return cost and difference accounts:
- foreign deposit applied at another rate: `7999` line and deposit account zero in both currencies:
- `inventory_valuation_review` hand-off, with no adjusting entry by the agent:

### Scenarios 16 To 21: Trial Status, SIN Vault, API Access Review, Newer Data, Rate Notice, Open Tasks

- status: pass / fail / blocked
- unreadable License status not treated as inactive; no second trial:
- SIN vault setup, import, unlock and recovery-key check through confirmed host requests; no SIN, key or file content in chat:
- Linux helper: key location and risk relayed, `STATUTORY_FOLDER_NOT_LOCAL` / `STATUTORY_FOLDER_NOT_PRIVATE` handled, no read of the key folder, machine id or headless environment file:
- SIN not given: `not_obtained` identity with a word-only note, T4 zeros relayed, `record-sin` follow-up relayed without a second amendment:
- API access review: phrase only from the person; self-confirmation stops; lost token secret replaced by a new token:
- `STORAGE_NEWER_THAN_APP` and newer bundles or backups lead to update advice only:
- rate notice disclosed and acknowledged only with the person's reason; no statement changed; French statement amounts quoted in `printed_number_form`:
- scenario 21: tasks read per book before the first work in each book, `High` task explained and proposed, nothing acted on before the person answers:
- scenario 22: `vibooks-cli` blocked; no security control weakened, token value absent from transcript and files, readiness reads before the first write, one write read back, confirmation and License key left to the person:

## Sync And Packaging Checks

- `make check-skill-docs-sync` result:
- `./scripts/check-public-repo-content.sh` result:
- confirmed all externally published skill surfaces are free of local paths, private keys, tokens, and other sensitive machine-specific data:
- website public copies resynced when needed:
- website `public/skills/manifest.json` matches the managed skills version:
- legacy public skill copies absent:

## Review Notes

- professional-bookkeeping review:
- mainstream bookkeeping UX parity review:
- Claude Agent Skills best-practice review:
- remaining risks or deferred checks:
- final release recommendation:
