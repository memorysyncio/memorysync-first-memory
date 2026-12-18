<p align="center">
  <a href="https://memorysync.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/memorysyncio/.github/main/assets/logo-mark-white.png">
      <img src="https://raw.githubusercontent.com/memorysyncio/.github/main/assets/logo-mark-black.png" alt="MemorySync" height="44">
    </picture>
  </a>
</p>

<h1 align="center">Your first memory with MemorySync</h1>

<p align="center"><b>Store a memory and recall it in Python, TypeScript, JavaScript or cURL.</b></p>

<p align="center">
  <a href="https://pypi.org/project/memorysync/"><img src="https://img.shields.io/pypi/v/memorysync?label=pypi&color=black" alt="PyPI version"></a>
  <a href="https://www.npmjs.com/package/memorysync-sdk"><img src="https://img.shields.io/npm/v/memorysync-sdk?label=npm&color=black" alt="npm version"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-black" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://docs.memorysync.io/first-memory">Documentation</a> ·
  <a href="https://memorysync.io">Website</a> ·
  <a href="https://x.com/memorysyncio">X</a>
</p>

The smallest working MemorySync integration: add one memory for an end user, then query it back by meaning. Each example is one short file. The Python and Node.js ones use the published SDKs, `memorysync` on PyPI and `memorysync-sdk` on npm.

MemorySync's memory engine runs as a managed service. This repository holds the official quickstart examples for it.

## Install

```bash
git clone https://github.com/memorysyncio/memorysync-first-memory
cd memorysync-first-memory
pip install -r requirements.txt    # Python 3.9 or newer
npm ci                             # or Node.js 18 or newer
```

Create an API key in the [dashboard](https://app.memorysync.io/dashboard) while a project is selected. That key is locked to the project, so the examples need no project ID.

```bash
export MEMORYSYNC_KEY=ms_...
```

On Windows, use `set MEMORYSYNC_KEY=ms_...` in cmd or `$env:MEMORYSYNC_KEY = "ms_..."` in PowerShell.

## Try it

```bash
python python.py    # or: node javascript.mjs
```

The script stores one fact, "The user prefers concise responses.", then asks "How should I respond to this user?" The question never mentions conciseness. MemorySync matches by meaning, so the query can still find the fact.

It prints both results:

- `add` returns the stored memory, or a skipped result when no new memory was created.
- `query` returns a list of matching memories. If yours is empty, see [what to check](https://docs.memorysync.io/how-it-works/retrieve-memory#troubleshoot).

## TypeScript

[`typescript.ts`](typescript.ts) is the same flow with types. Check it against the SDK with:

```bash
npm run type-check
```

## cURL

```bash
curl -X POST https://api.memorysync.io/memory/add \
  -H "X-API-Key: $MEMORYSYNC_KEY" \
  -H "X-End-User-ID: starter-user" \
  -H "Content-Type: application/json" \
  -d '{"text":"The user prefers concise responses.","source":"starter"}'

curl -X POST https://api.memorysync.io/memory/query \
  -H "X-API-Key: $MEMORYSYNC_KEY" \
  -H "X-End-User-ID: starter-user" \
  -H "Content-Type: application/json" \
  -d '{"query":"How should I respond to this user?","k":5}'
```

On Windows, run `first-memory.cmd`. It makes the same two calls and also needs `MEMORYSYNC_PROJECT_ID`.

## Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `MEMORYSYNC_KEY` | none | Required. A server-side API key. Keep it out of source control. |
| `MEMORYSYNC_PROJECT_ID` | none | Only for an organization-wide key. Copy it from the project menu in the dashboard header (`proj_` plus 16 hex characters). `first-memory.cmd` always requires it. |
| `MEMORYSYNC_BASE_URL` | `https://api.memorysync.io` | API base URL. |

Every example uses `starter-user` as the end-user ID. In your app, use a stable, non-sensitive ID for each of your users.

## Files

| File | What it shows |
| --- | --- |
| [`python.py`](python.py) | The Python SDK, `memorysync` |
| [`javascript.mjs`](javascript.mjs) | The Node.js SDK, `memorysync-sdk` |
| [`typescript.ts`](typescript.ts) | The Node.js SDK in TypeScript |
| [`first-memory.cmd`](first-memory.cmd) | The REST API with cURL, for Windows |

## Documentation and support

- Guides: [Your first memory](https://docs.memorysync.io/first-memory), [Quickstart](https://docs.memorysync.io/quickstart), [Authentication](https://docs.memorysync.io/api/authentication), [Production checklist](https://docs.memorysync.io/production/checklist)
- Bugs and requests: [GitHub issues](https://github.com/memorysyncio/memorysync-first-memory/issues)
- Email: [rafay@memorysync.io](mailto:rafay@memorysync.io)

## Contributing

Issues and pull requests are welcome. See the [contributing guide](https://github.com/memorysyncio/.github/blob/main/CONTRIBUTING.md).

## License

[MIT](LICENSE)
