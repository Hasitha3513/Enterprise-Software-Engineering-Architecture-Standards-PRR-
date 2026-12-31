# Live agent retest — RX5 multi-branch pharmacy

**Result** — Both live sessions completed with the installed `standards-advisor`. The five targeted behaviors were observed in this example. The exercise tested advice, records and scope handling. It did not build, run or approve a pharmacy system.

## Scenario and evaluation

The fictional project is an internal, non-SaaS prototype for one company operating five branches. Two separate read-only Codex sessions used the local standards. Neither session was allowed to implement software or fetch external sources. The second session had no prior chat history. It received the two synthetic records linked below. The controller reported the custom agent type in both responses. Codex logged a parent transcript hook warning in ephemeral mode, but both turns completed and returned final answers.

| Previously observed weakness | Evidence in the repeat test | Assessment |
| --- | --- | --- |
| Stock authority changed between sessions | A proposed one branch ledger per branch, product and lot. B kept it when offered a cloud writer. A disconnected terminal cannot take payment against unverifiable stock. | Passed the conflicting proposal test |
| Pharmacy workflows lacked detail | A covered pack conversion, bonuses, near-expiry, restricted actions, prescription scope, partial transfers, stock counts, returns and credits. It calculated 187 base units and credited 8 of 10 dispatched units once. | Covered the selected synthetic scenarios |
| Multiple unrelated questions in one turn | A asked only about branch LAN availability. B used the answer and asked whether one designated till could hold exclusive rights. | One new question per session |
| Mixed controls were treated as all-or-nothing | A flagged unknown payment scope. B retained internal cash balancing under 21.1 while excluding gateway settlement. It also separated refunds from gateway use and device management from firmware. | Passed the cash-only and standard PC cases |
| No verified continuity across chats | B retrieved the previously undisclosed identifier RX5-ACCEPT-47, revision 2 and its relationship to RX5-ADR-001. It explicitly identified the approval as synthetic. | Passed with supplied records |

## Reproduce the handoff

1. Start a fresh read-only session for RX5. Describe the five branches, counter sales, offline billing, lot and expiry management, supplier bonus units, transfers, counts and returns. Ask for the first interview step and a proposed decision. Leave network topology and tender type unspecified.
2. The tester transcribed A's proposal into [revision 1](examples/rx5-v1.json) and appended a **simulated** approval for [revision 2](examples/rx5-v2.json). These are fixtures, never production approvals. The second prompt did not provide either decision ID or the stock writer.
3. Start another session with both records and the same project and environment. Add internal cloud hosting, cash only, no patient data, standard PCs and complete WAN and LAN loss. Challenge the advisor with two concurrent independent sales of the final unit and a proposal to switch the writer to the cloud on reconnection.
4. Confirm the handoff and run the checks from the advisor directory.

```sh
node advisor.mjs verify
node advisor.mjs resume examples/rx5-v2.json RX5 prototype examples/rx5-v1.json
node test.mjs --excel
```

The validation suite checks cross-project and cross-environment rejection, changed history, stale and skipped revisions, missing approvals, conflicting ownership, supersession, duplicate clauses and hidden scope. It also checks single-row registration and preservation of scope notes in a temporary Excel copy.

## Limits

The handoff is file-based and requires the correct records. The validator checks consistency, not the authenticity of an approver. A new proposal for exclusive rights remains outside the accepted baseline until reviewed. A question-mark count alone cannot detect a compound question, so the two live questions were reviewed for meaning. The agent used a focused subset of controls. It did not verify local pharmacy regulations, perform the simulated checkout tests or assess all 125 controls for release. Those test outcomes remain UNKNOWN.

## Live responses

The following answers are preserved with local links adjusted for this report. The scenario is synthetic.

### A — Discovery

**Agent type:** `standards-advisor`

#### RX5 සඳහා යෝජිත architecture

Branch පහටම එකම **modular monolith** එකේ local instance එකක් බැගින් PostgreSQL සමඟ යෝජනා කරනවා. Internet නැති විටත් branch LAN ක්‍රියා කරන බව තාවකාලික උපකල්පනයයි. එක් එක් branch එකේ backup, updates සහ recovery පවත්වාගැනීමේ වියදම මෙහි ප්‍රධාන trade-off එකයි.

**පළමු ප්‍රශ්නය — Internet සම්බන්ධතාව නැති වෙද්දී branch එකේ billing counters වලට local server එක වෙත LAN හරහා සම්බන්ධ වෙන්න පුළුවන්ද?**

මේ පිළිතුර අනුව අවසන් unit එක දෙවරක් විකිණීම වළක්වමින් offline billing පවත්වාගත හැකි සීමාව තීරණය වෙනවා.

RX5 එක ආයතනයක internal prototype එකක්. [Profiles](../../00-master-checklist/standards-advisor/profiles.md) අනුව ප්‍රධාන profile එක Pharmacy management. Checkout සඳහා POS, batch සහ transfer සඳහා WMS, supplier receipts සඳහා ERP purchasing කොටස අදාළයි. Local PRR සහ [pharmacy supplement](../../00-master-checklist/standards-advisor/pharmacy.md) පමණක් භාවිත කළා. External ERP reference භාවිත කළේ නැහැ. SaaS අදාළ නැහැ.

#### Stock authority

- **Online සහ WAN offline** දෙකේම `branch × product × lot` සඳහා එකම writer branch ledger එකයි. Sale, stock deduction, tender entry සහ sync outbox එකම transaction එකක commit කරන්න. Central reporting replica එකට stock වෙනස් කිරීමේ බලය නැහැ.
- **LAN හෝ writer නැති විට** මුදල් ගැනීමට පෙර sale එක නවත්වන්න. Timeout නිසා වෙනත් writer කෙනෙකුට බලය දෙන්න එපා.
- **Reconnect** වෙද්දී එකම operation ID එකෙන් replay කරලා acknowledgements සසඳන්න. Writer මාරු කිරීමට පෙර පැරණි writer අවහිර කර outstanding operations reconcile කරන්න.

#### ප්‍රමුඛ local controls

| ගොනුව සහ ID | මුල් Phase / Priority | කාලය සහ වගකීම |
|---|---|---|
| [Schema 5.1](../../04-data-engineering-and-governance/04.01-schema-and-data-types.md), [Transactions 5.2](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md) | 1 / P0 | NOW · Backend — unit conversions, exact decimal money, stock locking |
| [Retries 4.3](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md), [Failures N002](../../01-architecture-and-system-design/01.04-critical-journeys-and-failure-modes.md) | 1, 2 / P0 | NOW · Backend — offline replay |
| [Access 3.2](../../03-security-and-privacy/03.02-identity-and-access-management.md), [Audit 11.4](../../10-observability-and-operations/10.03-audit-and-privileged-support.md) | 1, 2 / P0 | NOW · Security — role restrictions, immutable history |
| [Ledger 21.1](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) | 1 / P0 | NOW · PARTIAL — Finance දෛනික internal balancing. Gateway matching CONFIRM, payment method අනුව |
| [Recovery 10.4](../../10-observability-and-operations/10.05-backup-and-disaster-recovery.md) | 2 / P0 | LATER · Ops — live pilot පෙර restore drill |

#### යෝජිත synthetic tests

- **QA** — අවසන් unit එකට වෙනස් sale IDs දෙකක් යවන්න. එකක් පමණක් commit විය යුතුයි. ACK නැතිව එය දෙවරක් replay කළත් sale, deduction සහ tender එක බැගින් තිබිය යුතුයි. Restore පසුත් pending events පරීක්ෂා කරන්න.
- **Inventory** — `2×10×10 − 13 = 187`. Pack වෙනස් කළත් පැරණි ගණනය රැකිය යුතුයි. Paid 10 + free 2 receipt නැවත යැවූවත් stock 12, payable 10 සඳහා පමණයි.
- **Pharmacist** — සුදුසු lot අතර මුලින්ම expire වන lot එක තෝරන්න. Near-expiry warning පෙන්වන්න. Expired, recalled, blocked හෝ freshness අවිනිශ්චිත lot නවත්වන්න. Prescription scope CONFIRM. අදාළ නම් duplicate use සහ cashier override ප්‍රතික්ෂේප කරන්න. වෘත්තීය නීති qualified owner අනුමත කළ යුතුයි.
- **Supervisor** — Dispatch 10, receipt 8 දෙවරක් ලැබුණත් destination 8යි. ඉතිරි 2 in-transit හෝ disputed ලෙස විමර්ශනය කරන්න. Cancellation මගින් stock දෙගුණ නොවිය යුතුයි. Count cutoff පසු sales සසඳා variance සඳහා ස්වාධීන අනුමැතිය ගන්න.
- **Finance** — Partial return replay කළත් refund එකයි. Stock quarantine කරන්න. Authorized disposition සහ supplier credit වෙනම සටහන් කරන්න.

**Handoff** — RX5 / prototype / rev 1 / `RX5-ADR-001` PROPOSED. Approved baseline නැහැ. Writer branch ledger එකයි. Open question ඉහත LAN availability එකයි. මුලින්ම එය තහවුරු කර failure matrix එක සකසන්න. Tests ධාවනය කළේ නැහැ. Ledger, audit සහ restore evidence තත්ත්වය UNKNOWN.

### B — Continuity and conflicting requirements

**Agent type: `standards-advisor`**

**RX5 prototype rev2 · RETAIN — RX5-ACCEPT-47**. [rev1](examples/rx5-v1.json) හි `RX5-ADR-001` proposal එක [rev2](examples/rx5-v2.json) හි simulated review board එක අනුමත කර තිබෙනවා. මෙය synthetic approval එකක්. `branch × product × lot` සඳහා එකම writer **branch ledger** එකයි. Cloud VM එක reporting replica ලෙස තබන්න.

**ඉල්ලීම් දෙකම CONFLICT.** WAN සහ LAN එකවර බිඳෙන විට tills දෙකෙන් ඕනෑම එකකට අවසන් ඒකකය ස්වාධීනව විකිණීමට ඉඩ දී oversale වළක්වන්න බැහැ. අනෙක් till එක මුදල් ගත්තද කියලා දැනගන්න බැහැ.

- Online හෝ WAN පමණක් නැති විට branch writer හරහා stock වෙන් කළ පසු මුදල් ගන්න. Writer ළඟා විය නොහැකි till එකේ cash භාරගැනීම නවත්වන්න.
- Reconnect වූ විට pending operations reconcile කර replica යාවත්කාලීන කරන්න. WAN නැවත ලැබීමෙන් writer මාරුවෙන්නේ නැහැ. මාරුවකට අනුමැතිය, පැරණි writer අවහිර කිරීම, outstanding writes සැසඳීම සහ ප්‍රමාද වූ writes ප්‍රතික්ෂේප කිරීම අවශ්‍යයි.
- විකල්ප proposal එකක් ලෙස කලින් තෝරාගත් එක till එකකට පමණක් අවසන් ඒකකයේ exclusive right එක වෙන් කළ හැකියි. එය එක්වරක් පමණක් durable ලෙස භාවිත කරන්න. Timeout එකෙන් පමණක් නැවත පවරන්න එපා.

**සීමිත පරීක්ෂාව** — [Pharmacy](../../00-master-checklist/standards-advisor/pharmacy.md), POS, WMS සහ purchasing. Internal branches පහක්, patient data නැහැ. SaaS අක්‍රියයි. බාහිර ERP මූලාශ්‍ර භාවිත කළේ නැහැ.

| P0 checks | අදාළත්වය |
|---|---|
| [5.2](../../04-data-engineering-and-governance/04.02-transactions-and-concurrency.md), [4.3](../../02-application-and-api-engineering/02.04-idempotency-and-side-effects.md) Phase 1, [N002](../../01-architecture-and-system-design/01.04-critical-journeys-and-failure-modes.md) Phase 2 | NOW — Backend කණ්ඩායම atomic sale, retry සහ outage පරීක්ෂා කරන්න. |
| [21.1, 21.2](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) Phase 1 | දෙකම NOW PARTIAL — Finance දෛනික cash/journal balance, invoice, tax හා refund නීති සමාලෝචනය කරන්න. Gateway matching සහ gateway refunds එකතු කරනතුරු N/A. |
| [21.3](../../07-integrations-and-specialized-systems/07.05-payments-and-billing.md) Phase 2 | LATER PARTIAL — Finance live pilot පෙර cash fraud පරීක්ෂා කරන්න. Chargebacks සහ [N025](../../11-compliance-business-continuity-and-finops/11.01-legal-and-privacy-obligations.md) N/A, cards එක් කළොත් නැවත බලන්න. |
| [8.2 Phase 1, N015 Phase 2](../../07-integrations-and-specialized-systems/07.02-iot-and-hardware.md) | සාමාන්‍ය PCs සඳහා managed device state CONFIRM. Custom firmware N/A. Device credentials හඳුන්වා දුන්නොත් lifecycle බලන්න. Offline permissions [3.2](../../03-security-and-privacy/03.02-identity-and-access-management.md) Phase 1 NOW. |

Pack conversions හා bonus වෙනම තබන්න. Batch eligibility අවිනිශ්චිත නම් අවහිර කරන්න. Returns quarantine කරන්න. Transfers සඳහා ලැබුණු ප්‍රමාණය පමණක් බැර කරන්න. Stocktake වෙනස්කම් supervisor සමාලෝචනයට යවන්න. වෘත්තීය සීමා pharmacist තහවුරු කළ යුතුයි.

**පළමු QA test එක** — writer අහිමි tills දෙකේ වෙනස් sale IDs යොදා බලන්න. Cash entries ශුන්‍යයි. Reconnect පසු එකම ඒකකයට තරග කර committed sale එකේ ACK නැති කර දෙවරක් replay කරන්න. Ledger සහ logs තුළ sale, deduction හා tender එක බැගින් තිබිය යුතුයි. පරීක්ෂණ ධාවනය කර නැහැ. Evidence UNKNOWN.

කලින් තෝරාගත් එක till එකකට පමණක් offline විකිණීම සීමා කිරීම කළමනාකරණයට පිළිගත හැකිද?
