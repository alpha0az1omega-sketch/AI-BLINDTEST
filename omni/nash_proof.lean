-- OMNI structural verification (auto-generated, machine-checked)
def alloc : List (String × Nat) := [("Brazil", 18), ("India", 21), ("Vietnam", 19), ("Nigeria", 18), ("Indonesia", 24)]
theorem sum_is_100 : (alloc.map (fun p => p.snd)).sum = 100 := by decide
theorem bounded : 0 <= 18 && 18 <= 100 && 0 <= 21 && 21 <= 100 && 0 <= 19 && 19 <= 100 && 0 <= 18 && 18 <= 100 && 0 <= 24 && 24 <= 100 := by decide
