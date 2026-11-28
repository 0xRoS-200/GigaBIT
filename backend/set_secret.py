"""Set a value in backend/.env without opening the file. The value is typed at a hidden prompt.

    python set_secret.py LLM_API_KEY
    python set_secret.py LLM_MODEL --visible        # for values that are not secret

Run it in a real terminal (the macOS Terminal app or your editor's terminal panel).
"""
import argparse
import getpass
import re
import sys
from pathlib import Path

ENV = Path(__file__).parent / ".env"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("name", help="the variable to set, for example LLM_API_KEY")
    ap.add_argument("--visible", action="store_true", help="show what you type (for non-secret values)")
    args = ap.parse_args()
    if not re.fullmatch(r"[A-Z][A-Z0-9_]*", args.name):
        print("The name should be upper-case letters, digits and underscores, like LLM_API_KEY.")
        return 1
    if not sys.stdin.isatty():
        print("This needs a real terminal to read your input. Open the macOS Terminal app and run it there.")
        return 1

    value = (input if args.visible else getpass.getpass)(f"{args.name}: ").strip().strip("'\"")
    if not value or any(c in value for c in "\r\n"):
        print("Nothing saved: the value was empty or had a line break.")
        return 1

    text = ENV.read_text() if ENV.exists() else ""
    line = f"{args.name}={value}"
    if re.search(rf"(?m)^{re.escape(args.name)}=", text):
        text = re.sub(rf"(?m)^{re.escape(args.name)}=.*$", lambda m: line, text)
    else:
        text = text.rstrip("\n") + ("\n" if text else "") + line + "\n"
    ENV.write_text(text)
    print(f"Saved {args.name} ({len(value)} characters). Restart the app: ./dev.sh restart")
    return 0


if __name__ == "__main__":
    sys.exit(main())
