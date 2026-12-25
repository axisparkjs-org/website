# AxiSpark.js website

Source of [axisparkjs.com](https://axisparkjs.com), built with Docusaurus 3. It documents the packages of the `axisparkjs-org/axispark` repository. All the content is written in English.

See `README.md` for the complete setup, the versions and the pipelines.

## What to edit

| Path | Content |
| --- | --- |
| `docs/` | Guides of the **next** release. Document new features here. |
| `versioned_docs/version-X.Y/` | Guides of a released version. Edit them only to fix an error in that version, and fix `docs/` too if it has the same error. |
| `blog/`, `src/`, `static/` | Blog, pages, components and assets. |

Never edit these, they are generated:

- `api/`: from the TSDoc of axispark. Fix the comment in the code instead.
- `src/pages/changelog.mdx`: from the changelog and the changesets of axispark.
- `src/pages/benchmarks/` and `static/benchmarks/`: from the benchmark repository.
- `versions.json`, `api_versions.json`, `versioned_sidebars/` and `api_versioned_*/`: saved by the release. Do not run `snapshot-version.mjs` or `docs:version`.

`docs/` in `main` is published with the next release of axispark, so do not document there what that release will not include.

## Commands

```bash
npm start           # development server
npm run build       # fails on broken links: run it before you finish
```

`npm run build` needs the generated `api/` and `src/pages/changelog.mdx`. If they are missing, or the API has changed, generate them with an axispark checkout, already built, in `./axispark` (ignored by git): `npm run api:ci`, `npm run api:generate` and `npm run changelog:generate`.

## Writing guides

- Check every option, default, signature and import against the code of axispark (usually in `../axispark/packages`), not from memory. The samples in `../axispark/samples` show real usage.
- Pages are `.mdx` with `sidebar_position` in the front matter and one `#` title. The sidebar is generated from the folders; each one has a `_category_.json`.
- Start with what the feature does and when to use it, then a short example, then the details. Use simple, direct sentences.
- Code blocks have a language and, for files, a title: ` ```ts title="app.ts" `. Include the imports.
- Options go in a table: Option, Type, Default, Description.
- Between guides, use relative links (`[Stores](../getting-started/stores.mdx)`), never `/docs/...`, so each version links to its own pages.
- To link the API reference, use the component, never `/api/...`:

  ```mdx
  import ApiLink from '@site/src/components/ApiLink';

  <ApiLink to="@axisparkjs/telemetry/">`@axisparkjs/telemetry`</ApiLink>
  ```

- When a feature affects several guides, update all of them: search `docs/` for the names that change.

## Design

The site is dark only. Reuse the variables and styles of `src/css/custom.css`.

## Git

- Branches: `feature/`, `fix/`, `update/` or `docs/` plus a short description.
- Commits: `type (#issue): Description`, with the number of the axispark issue when the guide documents a code change.
- Pull requests follow `.github/pull_request_template.md` and link the axispark pull request they document.
