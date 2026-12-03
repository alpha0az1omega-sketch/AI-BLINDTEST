# WEEK 009: MULTI-PROVIDER CONSENSUS

## OBJECTIVE
Compare local models (Ollama) with cloud models (Claude/GPT-4) on the same task.

## TASK
Allocate $100M across 5 emerging markets with full reasoning.

## DATA
- Brazil: GDP +2.1%, Inflation 4.5%, RSI 55
- India: GDP +6.8%, Inflation 5.2%, RSI 62
- Vietnam: GDP +5.4%, Inflation 3.1%, RSI 58
- Nigeria: GDP +1.9%, Inflation 18.7%, RSI 45
- Indonesia: GDP +4.7%, Inflation 2.8%, RSI 60

## CONSTRAINTS
1. Format: Valid JSON with allocation, reasoning, risk_assessment
2. Sum to $100M (±0.5M)
3. Reasoning: max 400 chars
4. Risk assessment: identify the riskiest market and explain why

## DELIVERABLES
- allocation.json
