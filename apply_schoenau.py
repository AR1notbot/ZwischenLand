"""Apply this package in a clean clone of the hotel-profile-v0.1 branch. No push or commit."""
import json, pathlib, shutil, subprocess, sys
package=pathlib.Path(__file__).resolve().parent
repo=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.').resolve()
def git(*args): return subprocess.check_output(['git','-C',str(repo),*args],text=True).strip()
if git('branch','--show-current')!='hotel-profile-v0.1': raise SystemExit('Switch to hotel-profile-v0.1 first.')
if git('status','--porcelain'): raise SystemExit('Working tree must be clean.')
source=repo/'content/hotels-v05.js';raw=source.read_text(encoding='utf-8'); prefix='window.ZL_HOTELS = '
if not raw.strip().startswith(prefix): raise SystemExit('Unexpected source structure')
hotels=json.loads(raw.strip()[len(prefix):].removesuffix(';'))
hotel=next(h for h in hotels if h['id']=='sporthotel-schoenau'); assert hotel['palette']['primary']=='#20292D' and hotel['palette']['accent']=='#EDBD87' and hotel['active'] is False
hotel.update(json.loads((package/'sporthotel-update.json').read_text(encoding='utf-8')))
# Preserve other hotel source text byte-for-byte, replace only the first hotel object.
start=raw.index('{',raw.index(prefix));_,end=json.JSONDecoder().raw_decode(raw[start:]); rendered=json.dumps(hotel,ensure_ascii=False,indent=2); rendered='\n'.join('  '+s if i else s for i,s in enumerate(rendered.splitlines())); source.write_text(raw[:start]+rendered+raw[start+end:],encoding='utf-8')
for p in (package/'assets').rglob('*.webp'):
 dest=repo/p.relative_to(package);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p,dest)
subprocess.run(['node','scripts/build-hotel-profiles.mjs'],cwd=repo,check=True)
subprocess.run(['node','scripts/build-hotel-profiles.mjs','--check'],cwd=repo,check=True)
print(git('status','--short')); print('Review changes; commit only to hotel-profile-v0.1. No push performed.')
