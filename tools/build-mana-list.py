#!/usr/bin/env python3
"""Convert explicitly approved public Atlas L1 metadata into an offline JS asset."""
import json,re,sys
from pathlib import Path
src,out=map(Path,sys.argv[1:])
rows=json.loads(src.read_text("utf8"))
timings={"Action":"Action","Reaction":"Reaction","Work period":"Work"}
rolls={"Aim vs Guard":"Zielen gegen Verteidigung","Drive 13":"Tatkraft 13","Sense 13":"Gespür 13","Voice 13":"Stimme 13","Automatic":"Automatisch"}
ranges={"one open link":"Eine offene Verbindung","same zone":"Eigene Zone"}
assert len(rows)==len({r["id"] for r in rows})==100
assert len({r["tradition"] for r in rows})==20
result=[]
for row in rows:
    assert re.fullmatch(r"KSP-\d{3}",row["id"]) and row["minimum_level"]==1
    assert row["cost"]==("1 Mana + 1 scrap" if row["timing"]=="Work period" else "1 Mana")
    result.append(dict(id=row["id"],name=row["name"],school=row["tradition"],level=row["minimum_level"],timing=timings[row["timing"]],
                       roll=rolls[row["roll"]],cost=row["cost"].replace("scrap","Schrott"),range=ranges[row["default_range"]]))
out.write_text("/* Kanoria Spell Atlas: approved Level-1 metadata, no effect text. */\n"
    +"globalThis.KANORIA_MANA_L1=Object.freeze("+json.dumps(result,ensure_ascii=False,separators=(",",":"))+".map(Object.freeze));\n","utf8")
