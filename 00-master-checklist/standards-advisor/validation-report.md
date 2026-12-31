# Enterprise Engineering Architect Agent upgrade report

The installed name remains **standards-advisor**. The [profile library](profiles.md) contains the original 22 workflows and 42 additions across 17 categories. The [playbook](modes.md) assigns all 47 proposed advisor capabilities to 12 operating modes. The 125 engineering controls remain the common baseline.

## What changes in use

| Request | Result |
| --- | --- |
| New project | Discover requirements and classify overlapping workflows. Compare architecture, stack, data ownership, risks, costs and delivery options. |
| Project files | Prepare a reviewed manifest, then generate project instructions, selected Markdown documents, diagrams, traceability and a scoped Excel copy. |
| Existing project | Compare evidence with approved decisions, identify potential drift, assess gaps and explain missing verification. |
| Release | Reconcile controls against evidence and recommend a decision under S13. The accountable approver retains release authority. |

## Validation performed

- Matched the 125 unique control IDs, titles, phases and priorities to the directory, owning Markdown files and agent fallback. Checked all 66 subsection destinations.
- Checked all profile rows for valid file codes and proposed tests. Confirmed that ERP and SaaS default to off in generated manifests when absent and can be selected together.
- Generated a booking fixture with 17 Markdown documents and an Excel copy. Five checks were due now, five excluded, one deferred and 114 explicitly unresolved. This deliberately incomplete example tests conservative defaults.
- Reopened the workbook and checked the three sheets, the 125 rows, formula results, validation, frozen panes and chart. A temporary status change updated the dashboard. The master was left unchanged.
- Verified rejection of duplicate and unknown controls, missing deferral triggers, existing output directories and a path outside the drift target. Checked MATCH, REVIEW and UNKNOWN on a file that was present, changed and missing.
- Reviewed the ERP README and SaaS architecture index for entry points. The [reference policy](references.md) keeps the product and delivery-model decisions independent.

## Limits

The agent performs analysis from available evidence. The generator packages its reviewed inputs. It cannot determine project intent or certify a release by itself. The drift command checks supplied text assertions, while semantic review requires inspecting the project. Cross-session context requires accessible records. The Excel option needs the Codex artifact runtime. Automated tests validate the tooling and catalog, not every possible model response or a separate live agent conversation.

Run the [validation commands](README.md) after changing profiles, controls, the workbook or the generation tools.
