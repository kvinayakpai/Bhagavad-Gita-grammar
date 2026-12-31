# Repository Agent Guidelines

## Git Workflow
- **Automatic commit and push:** After completing and verifying changes in this repository, automatically stage, commit (with a clear descriptive message), and `git push` to the current remote branch (`main`) without asking for confirmation first.
- Never force-push or commit temporary/untracked scratch files.

## Build & Verify Before Pushing
- Never hand-edit generated files (`viewer.html`, `Bhagavad_Gita_Grammar_Offline.html`, `grammar/ch*.js`, `grammar/manifest.js`, `gita_glossary.js`).
- After editing sources (`grammar/ch*.json`, `viewer-src.html`, `grammar_terms.js`, `word_charts.js`, `gita_reference.js`, `bannanje_*.js`, etc.), rebuild and verify before committing and pushing:
  ```bash
  python3 build_grammar.py && python3 build-bundle.py
  python3 verify_grammar.py && python3 verify.py && node verify.js
  ```
- For commentary-text alignment rules, see `FUTURE_AGENT_GUIDELINES.md`.
