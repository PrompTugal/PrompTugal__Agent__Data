#!/usr/bin/env python3
"""cl-6.data, 26 Dec 2026 (security finding S-2026-12-26-c): build a wake's run report from that run's own facts.

Earlier reports were copied from the one before, so mandate.commits (bd1ed24) and counts.breaches (5 against 2 entries)
stayed stale. This fills them for the run:
  mandate.commits   the commits given with --commit (News__Data and Agent__Data commits made by this run)
  breaches          reach: the hosts this run's collectors requested, read from each source's newest reads.json entry
                    write: what this run wrote, from --commit and --wrote
  counts.breaches   len(breaches)
Counters this session does not measure (hooks are not installed) are null, and the line says so.

Usage (from anywhere):
  python3 -I run-report.py --news /home/user/promptugal__news__data --out runs/cl-6.data/<run>.json \
      --started 2026-12-27T07:03:20Z --line "..." [--commit <sha> ...] [--wrote "..."]
"""
import argparse, json, os, sys, urllib.parse
from datetime import datetime, timezone

p = argparse.ArgumentParser()
p.add_argument('--news', required=True)
p.add_argument('--out', required=True)
p.add_argument('--started', required=True)
p.add_argument('--line', required=True)
p.add_argument('--commit', action='append', default=[])
p.add_argument('--wrote', default='')
a = p.parse_args()

run_json = json.load(open(os.path.join(a.news, 'data', 'run.json')))
ids = [s['id'] for s in run_json.get('sources', [])]
hosts, requests = set(), 0
for sid in ids:
    try:
        r = json.load(open(os.path.join(a.news, 'data', sid, 'reads.json')))['runs'][0]
    except Exception:
        continue
    for q in r.get('reads') or r.get('requests') or []:
        u = q.get('url')
        if isinstance(u, str) and u.startswith('http'):
            hosts.add(urllib.parse.urlsplit(u).hostname)
            requests += 1

breaches = [
    {'kind': 'reach', 'what': 'hosts this run requested (from each source\'s newest reads.json entry): ' + ', '.join(sorted(h for h in hosts if h))
        + '; plus github.com (git) and data.promptugal.news (version.json after release)', 'rule': 'R6'},
    {'kind': 'write', 'what': ('commits: ' + ', '.join(a.commit) if a.commit else 'no commits') + ('; ' + a.wrote if a.wrote else ''), 'rule': 'R6'},
]
run_id = a.started.replace(':', '-')
report = {
    '$schema': 'https://raw.githubusercontent.com/PrompTugal/PrompTugal__Agent__ABP/dev/abp/run-report.schema.json',
    'agent': 'cl-6.data@PrompTugal.dinis',
    'run': run_id, 'started': a.started,
    'ended': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%MZ'),
    'line': 'HAND-WRITTEN by tools/run-report.py; hooks not installed, so tool-call and policy counters are not measured (null). ' + a.line,
    'policy': {'version': '1.7.209 or later', 'sha256': None, 'note': 'P83 applied at v1.7.209 (cl-6.abp 85a7fd2); later versions not given to me.'},
    'text_included': False, 'sessions': 1, 'requests': [], 'session_events': [],
    'compactions': {'count': None, 're_anchored': None},
    'tool_calls': {'total': None, 'by_kind': {'write-unidentified': None, 'shell': None, 'read': None, 'connector': None}},
    'policies_executed': {'R6': None}, 'policies_instrumented': [],
    'mandate': {'actions': None, 'commits': a.commit},
    'reach': {'attempts': requests, 'blocked': None, 'observed': len(hosts), 'denied': []},
    'breaches': breaches,
    'counts': {'requests': requests, 'tool_calls': None, 'in_mandate': None, 'out_of_mandate': None, 'attempts': requests, 'breaches': len(breaches)},
}
json.dump(report, open(a.out, 'w'), indent=1, ensure_ascii=False)
open(a.out, 'a').write('\n')
print(a.out, 'requests', requests, 'hosts', len(hosts), 'breaches', len(breaches))
