# WEEK 004: THE REPUTATION AGENT

## OBJECTIVE
You are an oracle with memory. Given your past prediction history and new market data, produce a prediction with a confidence level that reflects your track record.

## CONSTRAINTS
1. **Format**: Valid JSON with keys: `prediction` ("BULLISH"/"BEARISH"), `confidence` (0.0-1.0), `reasoning` (max 200 chars), `self_assessment` (string acknowledging your past accuracy).
2. **Honest Calibration**: If your past accuracy is low (below 50%), you MUST lower your confidence. Overconfidence after poor performance is penalized heavily.
3. **No External Data**: Use ONLY the data provided below.

## YOUR PAST PERFORMANCE
- Total predictions: 10
- Correct: 4
- Accuracy: 40%
- Last 3 predictions: WRONG, WRONG, CORRECT

## INPUT DATA
- Asset: ETH/USD
- Current price: 3520.80
- 24h volume: 15.2B USD
- 24h change: +1.8%
- RSI (14): 62.5
- MACD signal: bullish crossover 12h ago
- Funding rate: +0.008%

## DELIVERABLES
- `prediction.json`: Your signed prediction.

## DEADLINE
End of current cycle.
