import math
C=512;R=296
ix,iy,ir=C+.235*R,C-.150*R,.835*R     # 內圓：決定月牙厚度與傾角
def w(y0,A,k):
    pts=[(x,y0-A*math.sin(2*math.pi*(x-352)/470+k)) for x in range(150,880,6)]
    return 'M'+' L'.join(f'{a} {b:.1f}' for a,b in pts)
rows=[(.235,13,0,.95),(.385,13,-.35,.72),(.535,13,-.7,.5)]
lines=''.join(f'<path d="{w(C+a*R,A,k)}" stroke-opacity="{o}"/>' for a,A,k,o in rows)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
<defs>
<radialGradient id="bg" cx=".5" cy=".36" r=".88"><stop offset="0" stop-color="#27234e"/><stop offset=".5" stop-color="#15132f"/><stop offset="1" stop-color="#0a091a"/></radialGradient>
<linearGradient id="au" gradientUnits="userSpaceOnUse" x1="330" y1="250" x2="600" y2="800"><stop offset="0" stop-color="#f4e2b4"/><stop offset=".5" stop-color="#d9b56c"/><stop offset="1" stop-color="#b58c48"/></linearGradient>
<linearGradient id="sea" gradientUnits="userSpaceOnUse" x1="0" y1="{C+.12*R:.0f}" x2="0" y2="{C+R}"><stop offset="0" stop-color="#4b4488" stop-opacity=".55"/><stop offset="1" stop-color="#2a2658" stop-opacity=".25"/></linearGradient>
<mask id="cr"><rect width="1024" height="1024" fill="#000"/><circle cx="{C}" cy="{C}" r="{R}" fill="#fff"/><circle cx="{ix:.1f}" cy="{iy:.1f}" r="{ir:.1f}" fill="#000"/></mask>
<mask id="dk"><rect width="1024" height="1024" fill="#000"/><circle cx="{ix:.1f}" cy="{iy:.1f}" r="{ir:.1f}" fill="#fff"/></mask>
<clipPath id="disc"><circle cx="{C}" cy="{C}" r="{R}"/></clipPath>
</defs>
<rect width="1024" height="1024" fill="url(#bg)"/>
<circle cx="{C}" cy="{C}" r="{R-3}" fill="none" stroke="#d3b67b" stroke-opacity=".5" stroke-width="6"/>
<g clip-path="url(#disc)"><g mask="url(#dk)">
<path d="{w(C+.235*R,13,0)} L880 900 L150 900Z" fill="url(#sea)"/>
<g fill="none" stroke="#e2c587" stroke-width="7">{lines}</g></g></g>
<circle cx="{C}" cy="{C}" r="{R}" fill="url(#au)" mask="url(#cr)"/>
</svg>'''
open('a.svg','w').write(svg)
