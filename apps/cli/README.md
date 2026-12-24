# BF2B CLI

Command-line interface for the BF2B-DEV-AI platform.

## Setup

From the repository root, install dependencies and build the SDK.

```bash
bun install
bun run build:sdk
```

## Usage

Run the CLI from the repository root.

```bash
bun run cli --help
bun run cli
```

## Common commands

- `bun run cli auth` — Authenticate a provider and configure a model.
- `bun run cli config` — Show the current configuration.
- `bun run cli doctor` — Diagnose and fix configuration issues.
- `bun run cli schedule` — Manage scheduled tasks.
- `bun run cli version` — Show the CLI version.
