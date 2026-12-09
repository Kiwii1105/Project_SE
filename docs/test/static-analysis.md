# Static Analysis Report

- **Date:** 09/12/2026
- **Project:** EduMate
- **Scope:** Python source in `src/` and inline JavaScript in `src/static/index.html`

## Python - Ruff

Ruff was installed and run with:

```bash
python -m pip install ruff
ruff check src
ruff format --check src
```

### Final lint result

`ruff check src --output-format=concise` returned:

```text
All checks passed!
```

The initial check found four issues:

1. Unnecessary `noqa: E402` directives.
2. Environment variable `PORT` used an integer default instead of a string.
3. Import block in `test_app.py` was not sorted.

The project was corrected so the final Ruff lint check passes.

### Format check

`ruff format --check src` found:

```text
5 files would be reformatted, 1 file already formatted
```

The files reported by the format check are:

- `src/app.py`
- `src/load_sample.py`
- `src/seed.py`
- `src/store.py`
- `src/test_app.py`

This is a formatting result, not a syntax or runtime failure. The team may apply `ruff format src` later when a formatting-only commit is acceptable.

## JavaScript - ESLint

ESLint was run with:

```bash
npx --yes eslint@9.39.1 --config eslint.config.mjs edumate-inline.js
```

Because the JavaScript is currently embedded inside `src/static/index.html`, the `<script>...</script>` block was extracted to a temporary file before analysis.

Final result: **0 errors and 0 warnings** for the configured `no-undef`, `no-unreachable`, `no-dupe-keys`, `no-constant-condition` and `no-unused-vars` checks.

## Unit/API verification

After static-analysis fixes:

```text
Ran 12 tests in 0.363s
OK
Total coverage: 88%
app.py: 90%
store.py: 58%
test_app.py: 98%
```

## Conclusion

- Python lint: passed.
- JavaScript lint: passed.
- Unit/API test suite: 12/12 passed.
- Python formatting: 5 files need formatting; no Ruff lint errors remain.
