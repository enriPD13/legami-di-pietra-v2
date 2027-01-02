"""Cornici per periodo della pagina Missione -> docs/img/mp_<tema>.webp (300x300, bordo 48: border-image). Texture calcolate con i filtri SVG di Chromium."""
import asyncio,base64,io,os
from PIL import Image
from playwright.async_api import async_playwright
# tema: (colore, frequenza x y, ottave, rilievo, lucentezza, sposta bordi, angoli)
def rot(s):return ''.join(f'<g transform="rotate({a} 150 150)">{s}</g>' for a in(0,90,180,270))
studs=lambda c,p:rot(''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>' for x,y,r in p))
gear='<path d="'+' '.join(f'M24 24 L{24+21*__import__("math").cos(a*3.14159/6-.13):.1f} {24+21*__import__("math").sin(a*3.14159/6-.13):.1f} L{24+21*__import__("math").cos(a*3.14159/6+.13):.1f} {24+21*__import__("math").sin(a*3.14159/6+.13):.1f}Z' for a in range(12))+'"/><circle cx="24" cy="24" r="17"/>'
leaf=lambda x,y,a,s=1:f'<path transform="translate({x} {y}) rotate({a}) scale({s})" d="M0 0Q7 -9 20 0Q7 9 0 0Z"/>'
T={
'pietra':('#a08d74','.035 .05',5,5,.25,9,f'<g fill="#8a7760">{rot("<path d=\'M2 6L26 1L46 10L49 30L38 47L12 49L1 34Z\'/>")}</g>'),
'bronzo':('#b87a35','.02 .03',4,2.2,1.1,0,f'<g fill="#d99a4a">{rot("<rect x=\'3\' y=\'3\' width=\'44\' height=\'44\' rx=\'4\'/>")}</g>{studs("#6fb09a",[(25,25,13)])}{studs("#f0c070",[(25,25,7)])}'),
'marmo':('#eee6d6','.012 .03',5,1.1,.6,0,f'<g fill="#fffaf0">{rot("<rect x=\'2\' y=\'2\' width=\'46\' height=\'46\' rx=\'3\'/>")}</g>{studs("#d9a93a",[(25,25,15)])}{studs("#fff4cf",[(25,25,8)])}'),
'quercia':('#6b4322','.006 .11',4,3,.25,0,f'<g fill="#54585f">{rot("<path d=\'M1 1H66V16L50 20V50H20L16 66H1Z\'/>")}</g>{studs("#a9b0ba",[(12,12,5),(54,10,4),(10,54,4),(38,38,5)])}'),
'oro':('#d6a038','.03 .03',3,1.6,1.5,0,f'<g fill="#f2c65a">{rot("<path d=\'M2 2H40Q52 12 40 24Q36 38 24 40Q12 52 2 40Z\'/>"+leaf(40,13,0,1.2)+leaf(13,40,90,1.2))}</g>{studs("#b3202c",[(21,21,9)])}'),
'rame':('#a35a30','.05 .008',3,1.8,1.2,0,f'<g fill="#e0b050">{rot(gear)}</g>{studs("#6a3a1a",[(24,24,7)])}'),
'acciaio':('#6d7a80','.09 .006',3,1.1,1.1,0,f'<g fill="#56636a">{rot("<path d=\'M1 1H74L62 24H50V50H24V62L1 74Z\'/>")}</g>{studs("#c3ced3",[(12,12,5),(58,11,4),(11,58,4),(37,37,4)])}'),
'neon':('#141a3a','.05 .05',2,.5,1.2,0,f'<g fill="#1f2a5c">{rot("<path d=\'M1 18L18 1H60L50 14V40L40 50H14L1 60Z\'/>")}</g>'),
'vespero':('#3a2470','.02 .02',5,1.6,1,0,f'<g fill="#7a5ad0">{rot("<path d=\'M24 2L30 18L46 24L30 30L24 46L18 30L2 24L18 18Z\'/>")}</g>{studs("#ffe9a8",[(24,24,6)])}'),
'fiaba':('#5b7a3a','.05 .05',5,4,.3,7,f'<g fill="#79a84a">{rot(leaf(8,24,-35,1.5)+leaf(24,8,55,1.5)+leaf(20,20,10,1.6)+leaf(20,20,80,1.6))}</g>{studs("#ffb0d8",[(17,17,10)])}{studs("#ffe27a",[(17,17,5)])}'),
'gelo':('#a9d8f0','.03 .04',4,2.6,1.6,5,f'<g fill="#e4f7ff">{rot("<path d=\'M2 2L34 6L24 20L44 16L40 40L16 44L20 24L6 34Z\'/>")}</g>'),
}
LINE={'bronzo':'#ffd27a','marmo':'#d0a040','oro':'#fff0b0','neon':'#38e8ff','vespero':'#ffdf8a','gelo':'#ffffff'}
def svg(k):
    col,f,o,rel,sp,dis,cor=T[k];ring='<path fill-rule="evenodd" d="M4 4H296V296H4Z M42 42V258H258V42Z" fill="%s"/>'%col
    ln=LINE.get(k);l=''
    if ln:
        g=' filter="url(#g)"' if k in('neon','vespero') else ''
        l=f'<g fill="none" stroke="{ln}"{g}><rect x="38" y="38" width="224" height="224" stroke-width="3"/><rect x="11" y="11" width="278" height="278" stroke-width="2"/></g>'
        if k=='neon':l+=f'<g fill="none" stroke="#ff4fd8" stroke-width="2.5"{g}><rect x="25" y="25" width="250" height="250" stroke-dasharray="26 15"/></g>'
        if k in('marmo','bronzo'):l+=f'<g fill="none" stroke="{ln}" stroke-width="2.4">'+rot(''.join(f'<path d="M{x} 31V17H{x+14}V27H{x+7}V23"/>' for x in range(56,236,20)))+'</g>'
    dm=f'<feDisplacementMap in="SourceGraphic" in2="n" scale="{dis}" xChannelSelector="R" yChannelSelector="G" result="s"/>' if dis else '<feOffset in="SourceGraphic" result="s"/>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><defs>
<filter id="t" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="{f}" numOctaves="{o}" seed="7" result="n"/>{dm}
<feGaussianBlur in="s" stdDeviation="3.2" result="b0"/><feColorMatrix in="b0" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="b"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 {rel*.3} 0 0 0 0" result="na"/><feComposite in="b" in2="na" operator="arithmetic" k2=".55" k3="1" result="h"/>
<feDiffuseLighting in="h" surfaceScale="5" diffuseConstant=".95" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting><feSpecularLighting in="h" surfaceScale="5" specularConstant="{sp*.32}" specularExponent="26" lighting-color="#fff6dc" result="sp"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="s" in2="d" operator="arithmetic" k1=".95" k2=".02" result="c"/><feColorMatrix in="n" type="matrix" values=".9 0 0 0 .5  .9 0 0 0 .5  .9 0 0 0 .5  0 0 0 0 1" result="v"/><feComposite in="c" in2="v" operator="arithmetic" k1="1.05" result="c2"/><feComposite in="c2" in2="sp" operator="arithmetic" k2="1" k3="1" result="e"/><feComposite in="e" in2="s" operator="in"/></filter>
<filter id="g"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="o" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="0" stdDeviation="1.6" flood-color="#000" flood-opacity=".9"/></filter></defs>
<g filter="url(#o)"><g filter="url(#t)">{ring}</g></g>{l}<g filter="url(#o)"><g filter="url(#t)">{cor}</g></g></svg>'''
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch();g=await b.new_page(viewport={'width':300,'height':300})
        for k in T:
            await g.set_content('<body style="margin:0;background:transparent">'+svg(k));im=Image.open(io.BytesIO(await g.screenshot(omit_background=True)));im.save(f'docs/img/mp_{k}.webp',quality=86,method=6);print(k,os.path.getsize(f'docs/img/mp_{k}.webp'),end=' ')
        await b.close()
asyncio.run(m())
