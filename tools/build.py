# Joins src/*.js and assets/*.webp into one self-contained page, index.html: python tools/build.py
import base64, glob, json, os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
art = {os.path.basename(f)[:-5]: 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode() for f in sorted(glob.glob('assets/*.webp'))}
js = '\n'.join(open(f, encoding='utf8').read() for f in sorted(glob.glob('src/*.js')))
page = open('src/shell.html', encoding='utf8').read().replace('/*ART*/{}', json.dumps(art)).replace('/*JS*/', js)
for name in ('index.html', 'louage.html'): open(name, 'w', encoding='utf8').write(page)
print('index.html', len(page) // 1024, 'KB')
