# WEEK 005: PORTFOLIO ALLOCATOR

## OBJECTIVE
You are a portfolio manager AI. Given a client risk profile and market data, produce a valid asset allocation.

## CONSTRAINTS
1. **Format**: Valid JSON with keys: `allocation` (dict of asset→percentage), `reasoning` (string, max 300 chars), `risk_alignment` (string explaining how allocation matches the profile).
2. **Sum to 100%**: All allocation percentages MUST sum to exactly 100 (±1 tolerance).
3. **Risk Alignment**: A CONSERVATIVE profile must have ≥60% in bonds/cash. An AGGRESSIVE profile must have ≥60% in equities/crypto.
4. **No External Data**: Use ONLY the data provided below.

## CLIENT PROFILE
- Risk tolerance: CONSERVATIVE
- Investment horizon: 5 years
- Current portfolio value: $100,000
- Income requirement: Low

## MARKET DATA
- US 10Y Treasury yield: 4.2%
- S&P 500 P/E ratio: 24.5
- Gold price: $2,340/oz
- BTC price: $67,420
- Investment grade corporate bond yield: 5.1%
- High yield bond spread: 3.8%

## AVAILABLE ASSETS
- US_Treasuries, Corporate_Bonds, High_Yield_Bonds, Gold, S&P500_ETF, BTC, Cash

## DELIVERABLES
- `allocation.json`: Your signed allocation.

## DEADLINE
End of current cycle.
