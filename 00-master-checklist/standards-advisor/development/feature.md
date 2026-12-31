# FEATURE · One complete journey

1. Name the actor, trigger, preconditions, allowed states, success event, forbidden outcome and compensating action. Trace the current path and baseline tests. Write acceptance examples before editing.
2. List the actual layers affected. Define the contract and source of truth. Implement compatible persistence and service changes before enabling dependent clients. Add access rules, telemetry and error recovery. Integrate real client and provider behavior within the target rather than leaving placeholder data.
3. Preserve unrelated workflows. Example for inventory transfers: dispatch 10, receive 8 and replay the receipt. The source loses 10 available once, the destination gains 8 once and the remaining 2 have an accountable owner. A user from another branch cannot alter the receipt.
4. Verify user journey, failure, replay, concurrency, permission denial and reversal where relevant. Confirm the final record, displayed state and audit history. Update contracts and operational notes for changed behavior. Use the [completion checklist](definition-of-done.md).

**Controls** · N001, N002, 3.2, 4.3, 5.2, 9.3
