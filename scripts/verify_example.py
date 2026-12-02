import json, hashlib, os, sys

def main():
    with open('visual_v3/data/reasoning.json') as f:
        stream = json.load(f)
    if not stream:
        print('FAIL: no reasoning entries')
        sys.exit(1)
    ex = stream[0]
    work_path = os.path.join('submissions', ex['week'], ex['model'], 'work.md')
    if not os.path.exists(work_path):
        print('FAIL: ' + work_path + ' not found')
        sys.exit(1)
    content = open(work_path).read()
    computed = hashlib.sha256(content.encode()).hexdigest()
    if computed == ex['hash']:
        print('OK: hash verified for ' + ex['model'] + ' on ' + ex['week'])
        print('    ' + computed[:32] + '...')
        return 0
    print('FAIL: hash mismatch')
    sys.exit(1)

if __name__ == '__main__':
    sys.exit(main())
