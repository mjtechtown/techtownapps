#!/usr/bin/env python3
"""Record a new app release in public/releases.json.

Used by an app's GitHub Actions after it uploads files to this repo's Releases:

  python3 tools/set-release.py multidesk 1.0.28 multidesk-v1.0.28 \
      android=out/MultiDesk-1.0.28.apk windows=out/MultiDesk-Setup-1.0.28.exe

Each key=path pair becomes a download at /download/<app>/<key>. The file name
in the release must equal the file's name on disk.
"""
import datetime, json, os, sys

def main():
    if len(sys.argv) < 5:
        sys.exit(__doc__)
    app, version, tag = sys.argv[1:4]
    files = {}
    for pair in sys.argv[4:]:
        key, _, path = pair.partition('=')
        if not key or not path:
            sys.exit(f'bad argument: {pair}')
        files[key] = {'name': os.path.basename(path), 'size': os.path.getsize(path)}

    here = os.path.dirname(os.path.abspath(__file__))
    target = os.path.join(here, '..', 'public', 'releases.json')
    with open(target, encoding='utf-8') as f:
        data = json.load(f)
    data.setdefault('repo', 'mjtechtown/techtownapps')
    data.setdefault('apps', {})[app] = {
        'version': version,
        'tag': tag,
        'date': datetime.date.today().isoformat(),
        'files': files,
    }
    with open(target, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print(f'{app} {version}: ' + ', '.join(files))

if __name__ == '__main__':
    main()
