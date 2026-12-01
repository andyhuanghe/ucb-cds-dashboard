import sqlite3, os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

DB = os.path.join(os.path.dirname(__file__), "cds.db")
SEED = [
  (2022,"2022-23",45307,32478,125910,14500,6395,11.5,93.0,12738,3834,15200,17278),
  (2023,"2023-24",46128,33405,119894,13950,6535,11.6,93.3,13146,3927,14293,18136),
  (2024,"2024-25",46403,33469,124245,13714,6272,11.0,92.8,13602,4119,14293,18136),
]

def init_db():
    conn = sqlite3.connect(DB)
    conn.execute("""CREATE TABLE IF NOT EXISTS cds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      year_int INTEGER, year TEXT, total INTEGER, undergrad INTEGER, applied INTEGER,
      admitted INTEGER, enrolled INTEGER, accept_rate REAL, grad6 REAL,
      tuition INTEGER, fees INTEGER, men_ug INTEGER, women_ug INTEGER)""")
    if conn.execute("SELECT COUNT(*) FROM cds").fetchone()[0] == 0:
        conn.executemany("""INSERT INTO cds (year_int,year,total,undergrad,applied,admitted,enrolled,accept_rate,grad6,tuition,fees,men_ug,women_ug)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)""", SEED)
    conn.commit()
    conn.close()

init_db()
app = FastAPI(title="UCB CDS API")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

def rows_to_dict(rows):
    cols = ["year","total","undergrad","applied","admitted","enrolled","acceptRate","grad6","tuition","fees","menUg","womenUg"]
    return [dict(zip(cols, r)) for r in rows]

@app.get("/api/cds")
def get_cds():
    conn = sqlite3.connect(DB)
    rows = conn.execute("SELECT year,total,undergrad,applied,admitted,enrolled,accept_rate,grad6,tuition,fees,men_ug,women_ug FROM cds ORDER BY year_int").fetchall()
    conn.close()
    return rows_to_dict(rows)

@app.get("/api/cds/{year}")
def get_year(year: str):
    conn = sqlite3.connect(DB)
    rows = conn.execute("SELECT year,total,undergrad,applied,admitted,enrolled,accept_rate,grad6,tuition,fees,men_ug,women_ug FROM cds WHERE year=?", (year,)).fetchall()
    conn.close()
    r = rows_to_dict(rows)
    return r[0] if r else {"error":"not found"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
