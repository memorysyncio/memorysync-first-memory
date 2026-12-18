# Changelog

Notable changes to these reference examples are listed here. Dates use ISO 8601.

## 1.0.5 — 2026-12-17

- Updated the SDK pins to `memorysync==1.12.0` and `memorysync-sdk` 1.12.0, the
  current releases on PyPI and npm. Neither release changes `add()` or `query()`,
  which are the only calls these examples make.
- Added the MIT license.

## 1.0.4 — 2026-11-24

- Updated the SDK pins to `memorysync==1.11.0` and `memorysync-sdk` 1.11.0, the
  current releases on PyPI and npm. The pins had already moved to 1.10.1 without an
  entry here. Neither release changes `add()` or `query()`, which are the only calls
  these examples make.
- `package-lock.json` named `memorysync-sdk` 1.9.1 while `package.json` named a
  later version, so `npm ci` refused to install. The lock file follows the pin again.

## 1.0.3 — 2026-09-02

- Updated the SDK pins to `memorysync==1.9.2` and `memorysync-sdk` 1.9.1, the
  current releases on PyPI and npm. Neither release changes `add()` or `query()`,
  which are the only calls these examples make; the pins move so that following
  the starter installs the same version the documentation names.

## 1.0.2 — 2026-08-20

- Updated the SDK pins to `memorysync==1.9.0` and `memorysync-sdk` 1.9.0. Both were
  nine minor versions behind, and the older releases mishandled the over-quota
  response: an organization at its plan limit made `add()` raise `KeyError: 'id'`
  in Python and return a record with an undefined `id` in Node. Anyone following
  this starter on a free plan would have hit that. The example's own API usage is
  unchanged — `add()` and `query()` take the same arguments they always have.

## 1.0.1 — 2026-07-22

- Updated the Python SDK pin to `memorysync==1.0.1`.
- Added Python package installation and import verification to CI.
- Clarified that MemorySync is closed source and this repository contains public integration examples only.
- Removed open-source contribution and licensing files.
- Improved cURL environment-variable errors.

## 1.0.0 — 2026-07-22

- Added cURL, Python, and TypeScript first-memory examples.
- Pinned `memorysync-sdk` 1.0.2 and validation dependencies.
- Added security and support guidance.
- Added the `validate` workflow.
