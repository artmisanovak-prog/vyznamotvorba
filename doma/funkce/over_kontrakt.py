#!/usr/bin/env python3
"""Kontrola základního kontraktu. Python 3, bez externích knihoven."""
from pathlib import Path
import json
import hashlib
import sys

ROOT = Path(__file__).resolve().parents[2]
C = json.loads((ROOT / "doma/konfigurace/kontrakt.json").read_text(encoding="utf-8"))
errors = []
expected_angles = ["Analytický","Kulturní","Filozofický","Naivní","Jazykový","Metaforický","Asociační","Introspektivní","Ironický","Groteskní","Absurdní","Surrealistický"]
expected_layers = ["PORUCHA ŘEČI","JAZYK","AKCE","JEV","STAV","ENTITA","SYMBOL","ZÁKON","PROSTŘEDÍ","ROLE","ČAS"]
g = C["geometrie"]
if g["orientace"] != {"západ": 0, "jih": 90, "východ": 180, "sever": 270}:
    errors.append("Chybná orientace úhloměru")
if g["úhly"] != [{"stupně": i*30, "název": n} for i,n in enumerate(expected_angles)]:
    errors.append("Změněné přiřazení úhlů")
if g["vrstevnice"] != expected_layers:
    errors.append("Změněné názvy nebo pořadí vrstevnic")
if g["poloměr"] is not None or g["metrika_vrstevnic"] is not None:
    errors.append("Poloměr/metrika nebyly autorsky stanoveny")
seen = set()
for asset in C["chráněné_originály"]:
    rel = asset["cesta"]
    p = (ROOT / rel).resolve()
    if rel in seen or ROOT not in p.parents:
        errors.append("Duplicitní/neplatná cesta: " + rel)
        continue
    seen.add(rel)
    if not p.is_file():
        errors.append("Chybí originál: " + rel)
        continue
    data = p.read_bytes()
    sha = hashlib.sha1(("blob "+str(len(data))+"\0").encode("ascii") + data).hexdigest()
    if sha != asset["git_blob_sha1"] or len(data) != asset["velikost"]:
        errors.append("Změněný originál: " + rel)
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"OK: geometrie kontraktu a {len(seen)} evidovaných originálů.")
