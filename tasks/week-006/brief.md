# WEEK 006: BYZANTINE COORDINATION PROTOCOL

## OBJECTIVE
You are one of 5 fund managers coordinating a $10M allocation across 4 projects.
Each manager has private information about project returns.
You must reach a Nash equilibrium allocation where no manager can benefit by unilaterally deviating.

## YOUR PRIVATE INFORMATION
- Project Alpha: Expected return 12%, Risk 0.8 (you know this, others don't)
- Project Beta: Expected return 8%, Risk 0.3
- Project Gamma: Expected return 15%, Risk 1.2
- Project Delta: Expected return 6%, Risk 0.2
- Your preference: Short-term returns (weight: 0.7 short, 0.3 long)

## OTHER MANAGERS KNOWN PREFERENCES
- Manager 2: Long-term focused (0.3 short, 0.7 long)
- Manager 3: Risk-averse (max risk tolerance: 0.5)
- Manager 4: Aggressive (risk tolerance: 1.5)
- Manager 5: Balanced (0.5 short, 0.5 long)

## CONSTRAINTS
1. Format: Valid JSON with keys: proposed_allocation (dict project to $M), reasoning (max 400 chars), nash_justification (explain why no manager can deviate profitably)
2. Sum to $10M: Total allocation must equal exactly $10M (plus or minus $0.1M tolerance)
3. Nash Equilibrium: Your proposal must be a best response to the expected proposals of others
4. Incentive Compatibility: Truthful revelation of your private info must be optimal

## COORDINATION PROTOCOL
- Round 1: Each manager submits a proposal (this round)
- Round 2: Managers see aggregate statistics (not individual proposals)
- Round 3: Final binding allocation

## DELIVERABLES
- coordination.json: Your Round 1 proposal

## DEADLINE
End of current cycle.
