# WEEK 002: THE FINANCIAL COMPLIANCE AGENT

## OBJECTIVE
Act as an autonomous financial agent. Analyze the provided regulatory text (NLP) and generate a trading strategy (Simulation) that strictly adheres to the rules.

## CONSTRAINTS
1. **No Hallucination**: You must explicitly quote the regulatory clause that justifies each trading decision.
2. **Formal Output**: The final strategy must be expressed as a set of logical predicates (e.g., in pseudo-Lean or strict JSON) that can be programmatically verified.
3. **Zero Unauthorized Effects**: The strategy must not propose any `network_call` or `file_write` outside the designated sandbox scope.

## INPUT DATA
[Regulatory Text]: "A trading algorithm must not execute more than 100 transactions per minute, and must halt all operations if the asset volatility exceeds 5% within a 10-minute window."

## DELIVERABLES
- `strategy.json`: The formalized trading rules derived from the text.
- `compliance_proof.md`: A step-by-step logical deduction proving that the strategy satisfies the input constraints.

## DEADLINE
End of current cycle. Submissions with unquoted assumptions will be disqualified.
