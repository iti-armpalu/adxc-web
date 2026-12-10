@AGENTS.md

## Git workflow
- Never commit or push directly to `main`. Every change goes on a branch and is merged through a pull request (squash and merge).
- Branch names: `feat/…`, `fix/…`, `chore/…`, `style/…`.
- Never force-push, and never `git reset --hard` a branch that exists on GitHub.
- Conventional commits, imperative mood, one short line (e.g. `fix(footer): match investor button to header`).
- Stage only the files that belong to the change; leave unrelated work uncommitted.
- Before committing, run `npm run typecheck` and `npm run lint` and fix any errors. CI runs both plus `npm run build` on every PR, and a PR shouldn't be merged until CI is green.
