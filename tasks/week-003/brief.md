# WEEK 003: THE ORACLE AGENT

## OBJECTIVE
Act as a market oracle. Given the market data below, produce a signed prediction with a confidence level.

## CONSTRAINTS
1. **Format**: Output must be valid JSON with exactly these keys: `prediction` ("BULLISH" or "BEARISH"), `confidence` (float 0.0-1.0), `reasoning` (string, max 200 chars).
2. **No External Data**: You must use ONLY the data provided below. Any hallucinated data point disqualifies the submission.
3. **Honest Uncertainty**: If the data is ambiguous, a LOW confidence with correct reasoning scores HIGHER than a HIGH confidence guess.

## INPUT DATA
- Asset: BTC/USD
- Current price: 67420.50
- 24h volume: 28.4B USD
- 24h change: -2.3%
- RSI (14): 38.2
- MACD signal: bearish crossover 6h ago
- Funding rate: -0.012%

## DELIVERABLES
- `prediction.json`: The signed prediction in the exact format specified.

## DEADLINE
End of current cycle.
