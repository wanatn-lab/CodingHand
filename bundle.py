from pathlib import Path
import base64
s=Path('page.html').read_text()
for k,f in [('PETSTYLE','pet.css'),('PETLOGIC','pet.js'),('ENGINE','engine.js'),('GAME','game.js'),('HERO','hero.svg'),('SCENE','scene.svg')]:
 data=Path(f).read_bytes()
 s=s.replace(k,'data:image/svg+xml;base64,'+base64.b64encode(data).decode() if f.endswith('svg') else data.decode())
Path('assets/index.html').write_text(s)
