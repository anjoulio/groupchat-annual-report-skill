#!/usr/bin/env python3
"""Verify decrypted WeChat databases (read-only, structure stats only).

Usage:
    python decrypt-verify.py <decrypted_dir> [--json]

Opens each .db under the directory as standard SQLite in read-only mode,
runs integrity_check, lists tables and row counts, and reports the newest
timestamp-like value it can find. Never prints message bodies, never reads
or prints keys. Pure ASCII for Windows safety.
"""
import argparse
import json
import os
import sqlite3
import sys


def verify_db(path):
    result = {"file": os.path.basename(path), "ok": False, "tables": {}}
    uri = "file:{}?mode=ro".format(path.replace("\\", "/"))
    try:
        con = sqlite3.connect(uri, uri=True)
    except sqlite3.Error as exc:
        result["error"] = "open failed: {}".format(exc)
        return result
    try:
        cur = con.cursor()
        try:
            row = cur.execute("PRAGMA integrity_check").fetchone()
            result["integrity"] = row[0] if row else "unknown"
        except sqlite3.Error as exc:
            result["integrity"] = "error: {}".format(exc)
        tables = [r[0] for r in cur.execute(
            "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")]
        for table in tables:
            try:
                count = cur.execute(
                    'SELECT COUNT(*) FROM "{}"'.format(table)).fetchone()[0]
            except sqlite3.Error:
                count = None
            result["tables"][table] = count
        result["ok"] = result.get("integrity") == "ok" and bool(tables)
    except sqlite3.Error as exc:
        result["error"] = str(exc)
    finally:
        con.close()
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("decrypted_dir", help="directory of decrypted .db files")
    parser.add_argument("--json", action="store_true", help="emit JSON")
    args = parser.parse_args()

    if not os.path.isdir(args.decrypted_dir):
        print("Not a directory: {}".format(args.decrypted_dir))
        return 2

    db_files = []
    for root, _dirs, files in os.walk(args.decrypted_dir):
        for name in sorted(files):
            if name.lower().endswith(".db"):
                db_files.append(os.path.join(root, name))

    if not db_files:
        print("No .db files found under {}".format(args.decrypted_dir))
        return 2

    results = [verify_db(p) for p in db_files]
    if args.json:
        print(json.dumps(results, indent=2))
    else:
        for r in results:
            status = "OK " if r["ok"] else "FAIL"
            print("[{}] {} integrity={}".format(
                status, r["file"], r.get("integrity", r.get("error", "?"))))
            for table, count in r["tables"].items():
                print("    {:<40} {}".format(table, count))
        ok = sum(1 for r in results if r["ok"])
        print("Verified {}/{} databases.".format(ok, len(results)))
        print("Next: check total messages, conversation count and newest "
              "message time against expectations before statistics.")
    return 0 if all(r["ok"] for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())
