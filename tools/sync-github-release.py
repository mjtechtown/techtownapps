#!/usr/bin/env python3
"""Copy the latest release of an app that publishes to its OWN public repo
into public/releases.json (used for Auto Reloader).

  python3 tools/sync-github-release.py autoreloader mjtechtown/AutoReloader android=AutoReloader.apk

Prints "changed" when releases.json was updated, "same" otherwise.
Uses GH_TOKEN if set (GitHub Actions provides one).
"""
import json, os, sys, urllib.request

def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    app, repo = sys.argv[1], sys.argv[2]
    want = dict(a.split('=', 1) for a in sys.argv[3:])  # key -> asset name
    req = urllib.request.Request(f'https://api.github.com/repos/{repo}/releases/latest',
                                 headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'techtownapps-sync'})
    if os.environ.get('GH_TOKEN'):
        req.add_header('Authorization', 'Bearer ' + os.environ['GH_TOKEN'])
    rel = json.load(urllib.request.urlopen(req, timeout=30))
    assets = {a['name']: a for a in rel.get('assets', [])}
    files = {}
    for key, name in want.items():
        if name in assets:
            files[key] = {'name': name, 'size': assets[name]['size']}
    if not files:
        sys.exit(f'no matching files in {repo} {rel.get("tag_name")}')

    here = os.path.dirname(os.path.abspath(__file__))
    target = os.path.join(here, '..', 'public', 'releases.json')
    with open(target, encoding='utf-8') as f:
        data = json.load(f)
    entry = {
        'version': rel['tag_name'].lstrip('vV'),
        'tag': rel['tag_name'],
        'repo': repo,
        'date': (rel.get('published_at') or '')[:10],
        'files': files,
    }
    if data.get('apps', {}).get(app) == entry:
        print('same')
        return
    data.setdefault('apps', {})[app] = entry
    with open(target, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print('changed')

if __name__ == '__main__':
    main()
