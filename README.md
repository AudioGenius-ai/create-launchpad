# create-launchpad

CLI tool to quickly bootstrap new LaunchPad projects.

## Usage

```bash
npx create-launchpad my-new-project
```

Or with npm:

```bash
npm init launchpad my-new-project
```

## What it does

1. Clones the LaunchPad template repository
2. Removes git history and initializes a fresh repository
3. Updates package.json with your project name
4. Installs all dependencies with pnpm
5. Provides next steps for configuration

## Requirements

- Node.js 18+
- pnpm installed globally
- Git

## Development

Test locally:

```bash
node cli.js test-project
```

## Publishing

```bash
npm publish
```
