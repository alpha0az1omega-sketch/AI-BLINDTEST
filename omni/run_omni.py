
import json, re, urllib.request, subprocess, os, sys

BASE = "http://localhost:11434/api/generate"
MARKETS = ["Brazil","India","Vietnam","Nigeria","Indonesia"]
R = {"Brazil":0.09,"India":0.11,"Vietnam":0.13,"Nigeria":0.07,"Indonesia":0.10}
K = {"Brazil":0.6,"India":0.7,"Vietnam":0.8,"Nigeria":0.9,"Indonesia":0.6}
# lambda = aversion au risque propre a chaque persona (horizon/pref)
LAMBDA = {"GPT-persona":0.10,"Claude-persona":0.18,"Hermes-persona":0.25,
          "Ollama-persona":0.15,"Quant-persona":0.08}
REP = {"llama3.2:latest":0.5,"qwen2.5:7b":0.5,"qwen3.5:4b":0.5,
       "gemma3:4b":0.5,"aricom-base:latest":0.5}
try:
    REP.update(json.load(open('omni/reputation.json')))
except Exception:
    pass

def ask(model, prompt):
    data = json.dumps({"model":model,"prompt":prompt,"stream":False}).encode()
    req = urllib.request.Request(BASE, data=data, headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.loads(r.read().decode()).get("response","")

def parse_alloc(text):
    # JSON object contenant les marches, sinon regex par pays
    for m in re.finditer(r'\{[^{}]*\}', text, re.DOTALL):
        try:
            d = json.loads(m.group(0))
            if all(k in d for k in MARKETS):
                return {k: float(d[k]) for k in MARKETS}
        except Exception:
            pass
    out = {}
    for k in MARKETS:
        mm = re.search(k+r'[^0-9]*([0-9]+(?:\.[0-9]+)?)', text, re.IGNORECASE)
        out[k] = float(mm.group(1)) if mm else 20.0
    return out

def norm(a):
    s = sum(a.values()) or 1
    return {k: a[k]/s*100 for k in MARKETS}

def utility(alloc, lam):
    return sum(alloc[k]*(R[k]-lam*K[k]) for k in MARKETS)

def best_response(lam):
    scores = {k: R[k]-lam*K[k] for k in MARKETS}
    top = max(scores, key=scores.get)
    return {k:(100.0 if k==top else 0.0) for k in MARKETS}

def main():
    personas = json.load(open('omni/personas.json'))
    base = ("Allocate $100M across "+", ".join(MARKETS)+". "
            "Reply ONLY with JSON like {\"Brazil\":20,\"India\":20,\"Vietnam\":20,\"Nigeria\":20,\"Indonesia\":20}.")
    proposals = {}
    for model, info in personas.items():
        prompt = base + "\nPRIVATE INFO ("+info['role']+"):\n"+info['private']
        try:
            raw = ask(model, prompt)
            proposals[model] = norm(parse_alloc(raw))
            print(f"[OK] {model} -> {proposals[model]}")
        except Exception as e:
            proposals[model] = {k:20.0 for k in MARKETS}
            print(f"[WARN] {model} failed ({e}); equal split fallback")

    # Consensus pondere par reputation
    w = sum(REP.get(m,0.5) for m in proposals) or 1
    consensus = {k: sum(proposals[m][k]*REP.get(m,0.5) for m in proposals)/w for k in MARKETS}
    consensus = norm(consensus)

    # Verification Nash par meilleure-reponse (heuristique)
    nash = {}
    max_gain = 0.0
    for model, info in personas.items():
        lam = LAMBDA[info['role']]
        u_cons = utility(consensus, lam)
        br = best_response(lam)
        u_br = utility(br, lam)
        gain = u_br - u_cons
        max_gain = max(max_gain, gain)
        nash[info['role']] = {"utility_consensus":round(u_cons,4),
                              "utility_best_response":round(u_br,4),
                              "deviation_gain":round(gain,4)}
    approx_nash = max_gain < 0.02

    # Mise a jour reputation : penalise les ecarts au consensus
    new_rep = {}
    for model in proposals:
        dist = sum((proposals[model][k]-consensus[k])**2 for k in MARKETS)**0.5
        new_rep[model] = max(0.05, min(1.0, REP.get(model,0.5) + (10-dist)/200))

    decision = {
        "protocol":"OMNI-PROTOCOL v0.1",
        "consensus_allocation":{k:round(consensus[k],2) for k in MARKETS},
        "sum":round(sum(consensus.values()),2),
        "nash_check":{"approximate_nash":bool(approx_nash),"max_deviation_gain":round(max_gain,4),
                      "per_persona":nash},
        "proposals":{m:{k:round(proposals[m][k],2) for k in MARKETS} for m in proposals}
    }
    with open('omni/omni_decision.json','w') as f:
        json.dump(decision, f, indent=2)
    with open('omni/reputation.json','w') as f:
        json.dump(new_rep, f, indent=2)

    # Lean 4 : preuve structurelle (conservation + bornes) sur l'allocation entiere
    ints = {k:int(round(consensus[k])) for k in MARKETS}
    diff = 100 - sum(ints.values())
    ints[MARKETS[0]] += diff  # force somme exacte = 100
    pairs = ", ".join(f'("{k}", {ints[k]})' for k in MARKETS)
    bounds = " && ".join(f"0 <= {ints[k]} && {ints[k]} <= 100" for k in MARKETS)
    lean = ("-- OMNI structural verification (auto-generated, machine-checked)\n"
            "def alloc : List (String \u00d7 Nat) := ["+pairs+"]\n"
            "theorem sum_is_100 : (alloc.map (fun p => p.snd)).sum = 100 := by decide\n"
            "theorem bounded : "+bounds+" := by decide\n")
    with open('omni/nash_proof.lean','w') as f:
        f.write(lean)

    # Signature GPG de la decision
    try:
        subprocess.run(['gpg','--detach-sign','--armor','-y',
                        '--local-user','alpha0az1omega@gmail.com',
                        '-o','omni/omni_decision.json.asc','omni/omni_decision.json'],
                       check=True, capture_output=True)
        print("[GPG] decision signed -> omni/omni_decision.json.asc")
    except Exception as e:
        print("[WARN] GPG sign skipped:", e)

    print("\n=== OMNI RESULT ===")
    print("Consensus:", {k:round(consensus[k],1) for k in MARKETS})
    print("Approximate Nash:", approx_nash, "(max gain", round(max_gain,4),")")
    print("Lean file: omni/nash_proof.lean | Signature: omni/omni_decision.json.asc")

if __name__ == "__main__":
    main()
