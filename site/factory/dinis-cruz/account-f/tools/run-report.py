#!/usr/bin/env python3
"""cl-6.data, 26 Dec 2026 (security finding S-2026-12-26-c, revised after Agent__Security 10d4546): write a wake's
hand-written run report (ABP abp/templates/run-report-by-hand.md) from that run's own facts, never by copying the last one.

  line              starts "HAND-WRITTEN, hooks not installed"; says the counters are unmeasured and that breaches is by my
                    own account; carries the hosts this run's collectors requested and how many requests; names any source
                    whose newest reads.json entry is older than --started or cannot be read
  policy            version and sha256 of ABP abp/policies.json (--policies: a local copy of that file)
  mandate.commits   [{sha, subject, files}] for each --commit REPO:SHA
  reach, breaches   empty and 0 unless --breach "kind|what|rule" is given (only acts outside the grant belong there)
  counters          0, as the template asks (unmeasured, and the line says so)
With --schema, the report is validated against ABP abp/run-report.schema.json and nothing is written if it fails.
"""
import argparse, hashlib, json, os, subprocess, sys, urllib.parse
from datetime import datetime, timezone

p = argparse.ArgumentParser()
p.add_argument('--news', required=True)
p.add_argument('--out', required=True)
p.add_argument('--started', required=True)
p.add_argument('--line', required=True)
p.add_argument('--policies', required=True)
p.add_argument('--schema')
p.add_argument('--commit', action='append', default=[], help='REPO_PATH:SHA')
p.add_argument('--breach', action='append', default=[], help='kind|what|rule')
a = p.parse_args()

pol_bytes = open(a.policies, 'rb').read()
policy = {'version': str(json.loads(pol_bytes)['version']), 'sha256': hashlib.sha256(pol_bytes).hexdigest()}

run_json = json.load(open(os.path.join(a.news, 'data', 'run.json')))
ids = [s['id'] for s in run_json.get('sources', [])]
hosts, n_req, old, unreadable = set(), 0, [], []
for sid in ids:
    try:
        r = json.load(open(os.path.join(a.news, 'data', sid, 'reads.json')))['runs'][0]
    except Exception:
        unreadable.append(sid); continue
    if str(r.get('at', '')) < a.started:
        old.append(f"{sid} (newest entry {r.get('at')})"); continue
    for q in r.get('reads') or r.get('requests') or []:
        u = q.get('url')
        if isinstance(u, str) and u.startswith('http'):
            hosts.add(urllib.parse.urlsplit(u).hostname); n_req += 1

commits = []
for c in a.commit:
    repo, sha = c.rsplit(':', 1)
    subj = subprocess.check_output(['git', '-C', repo, 'log', '-1', '--format=%s', sha], text=True).strip()
    files = len([x for x in subprocess.check_output(['git', '-C', repo, 'show', '--name-only', '--format=', sha], text=True).splitlines() if x])
    full = subprocess.check_output(['git', '-C', repo, 'rev-parse', sha], text=True).strip()
    commits.append({'sha': full, 'subject': subj, 'files': files})

breaches = []
for b in a.breach:
    k, w, rule = (b.split('|') + ['', ''])[:3]
    breaches.append({'kind': k, 'what': w, **({'rule': rule} if rule else {})})

parts = ['HAND-WRITTEN, hooks not installed; every counter is unmeasured and left at 0; breaches is by my own account'
         + (' (none known)' if not breaches else '') + '.']
# cl-6.data, 31 Dec 2026: the sources' read and failed counts come from data/run.json, never from the hand-typed line
# (the first 31 Dec 07:03 report said "0 failed" while base-gov-pt had stopped)
srcs = run_json.get('sources', [])
bad = [s for s in srcs if s.get('failed') or not s.get('wrote', True)]
def why(sid):   # the reason a source failed or stopped, from its newest reads.json entry (security, 1 Jan 2027)
    try:
        r = json.load(open(os.path.join(a.news, 'data', sid, 'reads.json')))['runs'][0]
    except Exception:
        return 'reads.json unreadable'
    out = [f"{q.get('name')} {q.get('status')}" + (f": {str(q.get('error'))[:140]}" if q.get('error') else '') for q in (r.get('reads') or []) if q.get('status') not in (200, None) and not q.get('no_rules')]
    return '; '.join(out) or 'no failing request in reads.json'
for s in bad: s['id'] = f"{s['id']}, {why(s['id'])}"
parts.append(f"From data/run.json ({run_json.get('at')}): {len(srcs)} sources ran, {len(srcs) - len(bad)} with no failure"
             + ('; with failures or latest.json kept: ' + ', '.join(f"{s['id']} ({s.get('ok', 0)} read, {s.get('failed', 0)} failed)" for s in bad) if bad else '') + '.')
parts.append(a.line.strip())
parts.append(f"This run's collectors made {n_req} requests to {len(hosts)} hosts: {', '.join(sorted(h for h in hosts if h))}.")
if old: parts.append('Not counted, newest reads.json entry older than this run: ' + '; '.join(old) + '.')
if unreadable: parts.append('Not counted, reads.json unreadable: ' + ', '.join(unreadable) + '.')

report = {
    '$schema': 'https://raw.githubusercontent.com/PrompTugal/PrompTugal__Agent__ABP/dev/abp/run-report.schema.json',
    'agent': 'cl-6.data@PrompTugal.dinis',
    'run': a.started.replace(':', '-'), 'started': a.started,
    'ended': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
    'line': ' '.join(parts),
    'policy': policy, 'text_included': False, 'sessions': 1, 'requests': [], 'session_events': [],
    'compactions': {'count': 0, 're_anchored': 0},
    'tool_calls': {'total': 0, 'by_kind': {}},
    'policies_executed': {}, 'policies_instrumented': [],
    'mandate': {'actions': 0, 'commits': commits},
    'reach': {'attempts': 0, 'blocked': 0, 'observed': 0, 'denied': []},
    'breaches': breaches,
    'counts': {'requests': 0, 'tool_calls': 0, 'in_mandate': 0, 'out_of_mandate': 0, 'attempts': 0, 'breaches': len(breaches)},
}
if a.schema:
    import jsonschema
    errs = list(jsonschema.Draft202012Validator(json.load(open(a.schema)), format_checker=jsonschema.FormatChecker()).iter_errors(report))
    if errs:
        for e in errs: print('schema:', '/'.join(map(str, e.path)), e.message, file=sys.stderr)
        sys.exit(1)
json.dump(report, open(a.out, 'w'), indent=1, ensure_ascii=False)
open(a.out, 'a').write('\n')
print(a.out, 'requests', n_req, 'hosts', len(hosts), 'old', len(old), 'unreadable', len(unreadable), 'schema', 'OK' if a.schema else 'not checked')
