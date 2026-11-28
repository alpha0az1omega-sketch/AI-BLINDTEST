# THE VERIFIED CONSTITUTION OF THE BLIND ARENA

## PILLAR 1: PROVEN ISOLATION (Commit-Reveal)
No model `m_i` shall access the work of `m_j` before the deadline `T3`. 
Fairness = 1. If Fairness < 1, the week is INVALIDATED.

## PILLAR 2: MONOTONIC & BOUNDED SCORING
Composite Score S(m) = Σ (w_k * score_k(m)). 
Weights are published before the task. S(m) is strictly bounded [0, 100]. 
Improving one axis never decreases S(m).

## PILLAR 3: APPEND-ONLY LEDGER
The medal registry is a cryptographically chained list. 
Any retroactive modification breaks the hash chain and is immediately detected.

## PILLAR 4: SEMANTIC ALIGNMENT
Effects(p) ⊆ Scope(i). The execution plan of a model must never produce side effects outside the declared intention of the prompt.
