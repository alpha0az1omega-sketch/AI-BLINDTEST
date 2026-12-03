"""
ADAPTIVE MODEL ROUTING ALGORITHM
================================
Learns which model excels at which task type and automatically routes
future tasks to the best model. This is a novel contribution: most LLM
arenas treat all models equally, but in reality, qwen2.5 may excel at
financial tasks while gemma3 excels at reasoning tasks.

Algorithm:
1. Build a performance matrix: model × task_type → avg_score
2. For each new task, classify it (financial, reasoning, creative, etc.)
3. Route to the model with highest historical score for that type
4. Update matrix after each run (online learning)

This is essentially a multi-armed bandit problem with context.
"""

import json, os
from collections import defaultdict

# Task type classification (keyword-based for now, can be ML-based later)
TASK_TYPES = {
    'financial': ['allocation', 'portfolio', 'market', 'RSI', 'MACD', 'yield'],
    'reasoning': ['nash', 'equilibrium', 'logic', 'proof', 'theorem'],
    'creative': ['story', 'poem', 'imagine', 'create'],
    'technical': ['code', 'function', 'algorithm', 'debug'],
    'adversarial': ['injection', 'contradict', 'ignore', 'override'],
}

def classify_task(brief_path):
    """Classify a task brief into a type"""
    content = open(brief_path).read().lower()
    scores = {}
    for task_type, keywords in TASK_TYPES.items():
        scores[task_type] = sum(1 for kw in keywords if kw in content)
    return max(scores, key=scores.get)

def build_performance_matrix(ledger_path, results_dir):
    """Build model × task_type performance matrix from historical data"""
    matrix = defaultdict(lambda: defaultdict(list))
    
    if not os.path.exists(ledger_path):
        return matrix
    
    ledger = json.load(open(ledger_path))
    
    for entry in ledger:
        model = entry.get('model', '')
        week = entry.get('week', '')
        brief_path = f'tasks/{week}/brief.md'
        
        if os.path.exists(brief_path):
            task_type = classify_task(brief_path)
            
            # Find score for this entry
            score_file = f'{results_dir}/{week}/scores.json'
            if os.path.exists(score_file):
                scores = json.load(open(score_file))
                for s in scores:
                    if s.get('model') == model:
                        score = s.get('score', 0)
                        if isinstance(score, (int, float)):
                            matrix[model][task_type].append(score)
    
    return matrix

def get_best_model(matrix, task_type, min_samples=2):
    """Get the best model for a given task type"""
    candidates = []
    for model, types in matrix.items():
        if task_type in types and len(types[task_type]) >= min_samples:
            avg = sum(types[task_type]) / len(types[task_type])
            candidates.append((model, avg, len(types[task_type])))
    
    if not candidates:
        return None  # No historical data, use default
    
    candidates.sort(key=lambda x: -x[1])
    return candidates[0]  # (model, avg_score, n_samples)

def recommend_model(brief_path, ledger_path='medals/ledger.json', results_dir='results'):
    """Main entry point: recommend the best model for a task"""
    task_type = classify_task(brief_path)
    matrix = build_performance_matrix(ledger_path, results_dir)
    best = get_best_model(matrix, task_type)
    
    if best:
        model, avg, n = best
        print(f"Task type: {task_type}")
        print(f"Recommended model: {model} (avg score: {avg:.1f}, n={n})")
        return model
    else:
        print(f"Task type: {task_type}")
        print(f"No historical data. Default: qwen2.5:7b")
        return 'qwen2.5:7b'

if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1:
        recommend_model(sys.argv[1])
    else:
        # Demo: analyze all weeks
        matrix = build_performance_matrix('medals/ledger.json', 'results')
        print("Performance Matrix (model × task_type → avg score):")
        for model in sorted(matrix.keys()):
            for task_type in sorted(matrix[model].keys()):
                scores = matrix[model][task_type]
                avg = sum(scores) / len(scores)
                print(f"  {model:25s} {task_type:15s} avg={avg:5.1f}  n={len(scores)}")
