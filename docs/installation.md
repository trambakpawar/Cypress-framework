# Installation

## Prerequisites

Install Node.js 20 LTS, npm, Git, VS Code, and at least one browser.

## Install

From the repository root:

```bash
npm ci
cp .env.example .env
```

Replace the QA or target environment host in `config/environments/*.json`. Add matching credentials to `.env`.

## Verify

```bash
npm run typecheck
npm run lint
npm run cy:qa
```

The test run depends on real application hosts and credentials. Placeholder hosts in the repository are not a working application.
