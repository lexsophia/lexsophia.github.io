"""Run the static-site gate and every test script, even after a failure."""
from pathlib import Path
import subprocess
import sys


def main():
    scripts = Path(__file__).resolve().parent
    runners = {".py": sys.executable, ".cjs": "node"}
    tests = sorted(p for p in scripts.glob("test_*") if p.suffix in runners)
    results = {}
    for test in [scripts / "build-home-data.cjs", scripts / "verify_site.py", *tests]:
        print(f"\n=== {test.name} ===", flush=True)
        try:
            args = ["--check"] if test.name == "build-home-data.cjs" else []
            result = subprocess.run([runners[test.suffix], str(test), *args], cwd=scripts.parent)
            results[test.name] = result.returncode
        except OSError as exc:
            print(exc, file=sys.stderr)
            results[test.name] = 1
    for name, code in results.items():
        print(f"{name}: exit {code}")
    return int(any(results.values()))


if __name__ == "__main__":
    sys.exit(main())
