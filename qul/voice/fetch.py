"""Download Jamila's generated lines and write index.json.

Usage: python3 qul/voice/fetch.py urls.json
urls.json maps each generation_id (from generations.json) to its preview_url,
as read with the ElevenLabs connector's creative_get_generations
(flow cT1eNbIamBF8FGxE4mvs). Needs elevenlabsusercontent.com to be reachable.
"""
import json, os, sys, urllib.request

here = os.path.dirname(os.path.abspath(__file__))
gens = json.load(open(os.path.join(here, 'generations.json')))
urls = json.load(open(sys.argv[1]))

index, missing = {}, []
for row in gens['lines']:
    url = urls.get(row['generation_id'])
    path = os.path.join(here, row['file'])
    if url and not os.path.exists(path):
        with urllib.request.urlopen(url) as r, open(path, 'wb') as f:
            f.write(r.read())
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        index[row['text']] = row['file']
    else:
        missing.append(row['file'])

json.dump(index, open(os.path.join(here, 'index.json'), 'w'), indent=1, ensure_ascii=False)
print(f"{len(index)} lines in index.json; missing: {missing or 'none'}")
