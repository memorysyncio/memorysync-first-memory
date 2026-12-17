# MemorySync first-memory examples

Public reference examples for storing and querying one memory with cURL, Python, or TypeScript.

MemorySync is closed-source software. This repository does not publish or license the MemorySync platform, service implementation, backend, infrastructure, or SDK source code. It contains only small integration examples that use the documented public API and released SDK packages.

## Prerequisites

Create a MemorySync account, select a project in the dashboard header, and create a server-side API key while that project is selected. The key is locked to the project, so the examples do not need a project ID. Set:

```text
MEMORYSYNC_KEY=<server-side API key>
MEMORYSYNC_BASE_URL=https://api.memorysync.io
```

Set `MEMORYSYNC_PROJECT_ID` only when the key is organization-wide. Copy the ID from the project menu in the dashboard header. It looks like `proj_` followed by 16 hexadecimal characters. A project-locked key rejects a different ID.

Keep API keys on the server and out of source control. The examples use `starter-user` as a synthetic end-user ID; replace it with a stable, non-sensitive identifier from your application.

## Python

```cmd
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python python.py
```

## Node.js

```cmd
node --check javascript.mjs
```

`javascript.mjs` is plain JavaScript for Node.js 18 or newer. It uses `import` and top-level `await`, which Node runs from an `.mjs` file. Install `memorysync-sdk` before running it against the API.

## TypeScript

```cmd
npm ci
npm run type-check
```

`typescript.ts` is the same flow with TypeScript syntax. Dependencies are pinned in the lockfile. Type-check it; do not paste it into a `.js` file.

## cURL on Windows

```cmd
first-memory.cmd
```

The add call returns a stored-memory or skipped result. The query call returns matching memories. See the [first-memory guide](https://docs.memorysync.io/first-memory), [authentication guide](https://docs.memorysync.io/api/authentication), and [production checklist](https://docs.memorysync.io/production/checklist).

## Support and use

This is a maintained reference repository, not an open-source project, and external contributions are not accepted. For help, see `SUPPORT.md`. Report vulnerabilities only through the private route in `SECURITY.md`. Use of MemorySync remains subject to the [MemorySync Terms](https://memorysync.io/legal/terms).
