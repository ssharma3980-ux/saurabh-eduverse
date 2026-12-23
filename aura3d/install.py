"""Connects the 3D lessons to the AURA app.

AURA's own files (public_html/aura/) are not in this repository. Download aura/index.html and aura/app.js from the
server into a folder, then:

    python install.py path/to/that/folder

It adds one call to app.js and five script tags to index.html, in place, and can be run again after AURA is rebuilt.
Upload the two files and this folder's web/ as public_html/aura3d/web/. Nothing is uploaded by this script.
"""
from __future__ import annotations

import hashlib
import re
import sys
from pathlib import Path

WEB = Path(__file__).resolve().parent / "web"
FILES = ("engine.js", "scenes-body.js", "scenes-life.js", "brain.js", "player.js", "aura.js")
MARK = "/*aura3d*/"
# in the function that takes every question, just before AURA looks for one of its own boards
SPOT = "let i=s?null:Ws(n);"
CALL = MARK + (
    'if(!s&&!Gt&&!e.free&&!e.keep&&["teacher","ten","board","lab"].includes(c.mode)&&window.AuraBrain?.aura?.(n,{lang:o,say:fe,hush:ee,save:Ve,'
    'speaking:()=>he==="speaking",'
    'open:t=>{pe.end(),R=null,Dt(),A?.show("idle"),A?.setView("talk"),A&&(A.board.root.visible=!1),p("#holo").hidden=!1,document.body.classList.add("holo-on"),p("#stageDesc").textContent=t},'
    'board:(t,q)=>It(t,q).body,ai:x=>cn(n,{f:null,id:null,lang:o,keep:!0,ctx:x})}))return;') + MARK
# every short name the call uses, with what it must look like in app.js; a rebuild can rename them, and then this stops
NAMES = {"fe (speak)": r"fe=\(t,e,n\)=>\{Qt=null", "ee (stop speaking)": r"ee=\(\)=>\{Qt=null", "Ve (history)": r"function Ve\(", "Dt (close 3D)": r"function Dt\(\)\{document\.body\.classList\.remove\(\"holo-on\"\)",
         "It (smartboard)": r"function It\(", "cn (ask the AI)": r"async function cn\(t,e\)\{let\{f:", "pe.end (leave chapter)": r"pe\.end\(\)", "the question function": r"async function Me\(t,e=\{\}\)\{let n=t\.trim\(\)"}


def version() -> str:
    h = hashlib.sha256()
    for f in sorted(WEB.rglob("*")):
        if f.is_file():
            h.update(f.read_bytes())
    return h.hexdigest()[:8]


def patch_app(code: str) -> str:
    code = re.sub(re.escape(MARK) + ".*?" + re.escape(MARK), "", code, flags=re.S)
    missing = [k for k, r in NAMES.items() if not re.search(r, code)]
    if missing or code.count(SPOT) != 1:
        raise SystemExit("app.js has changed since this was written. Not found: " + ", ".join(missing or [SPOT]) + ". Nothing was written.")
    return code.replace(SPOT, CALL + SPOT)


def patch_page(html: str, app: str) -> str:
    v = version()
    html = re.sub(r"<!--aura3d-->.*?<!--/aura3d-->\n?", "", html, flags=re.S)
    tags = f'<link rel="stylesheet" href="../aura3d/web/engine.css?v={v}">' + "".join(f'<script defer src="../aura3d/web/{f}?v={v}"></script>' for f in FILES)
    if html.count("</body>") != 1:
        raise SystemExit("index.html has no single </body>. Nothing was written.")
    # a new address for app.js, so phones do not keep the old copy
    stamp = hashlib.sha256(app.encode()).hexdigest()[:8]
    html = re.sub(r'(app\.js\?v=)[\w-]+', rf"\g<1>{stamp}", html)
    return html.replace("</body>", f"<!--aura3d-->{tags}<!--/aura3d-->\n</body>")


def main(folder: Path) -> None:
    app, page = folder / "app.js", folder / "index.html"
    code = patch_app(app.read_text(encoding="utf-8"))
    html = patch_page(page.read_text(encoding="utf-8"), code)
    app.write_text(code, encoding="utf-8")
    page.write_text(html, encoding="utf-8")
    print("AURA now opens the 3D lessons. Upload aura/app.js, aura/index.html and aura3d/web/.")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    main(Path(sys.argv[1]))
