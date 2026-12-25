<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
    <img alt="Clyvora QR Studio" src=".github/assets/logo.svg" width="400">
  </picture>
</p>

<p align="center">
  <strong>Create, style, read and export QR codes in your browser.</strong>
</p>

<p align="center">
  <a href="https://qr.clyvora.tech/">Website</a>
  ·
  <a href="https://qr.clyvora.tech/studio">Open the studio</a>
  ·
  <a href="apps/docs/index.md">Documentation</a>
  ·
  <a href="https://github.com/Clyvora/QR-Studio/issues">Issues</a>
</p>

<p align="center">
  <a href=".github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/Clyvora/QR-Studio/ci.yml?branch=main&style=flat-square&label=CI&labelColor=4b5563&color=94a3b8" alt="CI status"></a>
  <img src="https://img.shields.io/badge/Node.js-20.19%2B-4b5563?style=flat-square&logo=nodedotjs&logoColor=white&labelColor=4b5563" alt="Node.js 20.19+">
  <img src="https://img.shields.io/badge/React-19-4b5563?style=flat-square&logo=react&logoColor=white&labelColor=4b5563" alt="React 19">
  <img src="https://img.shields.io/badge/Go-1.26-4b5563?style=flat-square&logo=go&logoColor=white&labelColor=4b5563" alt="Go 1.26">
  <img src="https://img.shields.io/badge/License-MIT-4b5563?style=flat-square&labelColor=4b5563" alt="License MIT">
</p>

## What QR Studio does

QR Studio works without an account or server. The content of your codes stays on your device while you create and export them.

- Create codes for websites, text, Wi-Fi, contacts, email, phone, SMS, locations and events
- Change colors, patterns, corners, logos, frames and labels
- Export PNG, SVG or PDF, or copy the image or SVG source
- Undo and redo changes
- Save codes in your browser or as project files you can edit later
- Generate up to 100 codes from pasted lines or a single-column CSV
- Read codes from PNG, JPEG or WebP images
- Use a light or dark theme

QR Studio never opens a scanned link automatically. Always test a code with a phone before you print it.

## Quick start

### Requirements

- Node.js 20.19 or newer in the 20 series, or 22.12 or newer
- npm
- Go 1.26, only for the optional server

### Studio

```sh
git clone https://github.com/Clyvora/QR-Studio.git
cd QR-Studio
npm ci
npm run dev:web
```

Open http://localhost:5173.

### Studio and server

The optional server adds dynamic codes, analytics, campaigns and an API for people who host it themselves. The public website runs without it.

```sh
npm run dev
```

You can also start the server with PostgreSQL in Docker. It opens on http://localhost.

```sh
docker compose up -d
```

Change the example password in `.env` before you make a server public. See the [server settings](apps/api/README.md#configuration) and the [self-hosting guide](apps/docs/guide/self-hosting.md).

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev:web` | Start the studio |
| `npm run dev` | Start the studio and Go server |
| `npm run dev:docs` | Start the documentation site |
| `npm run build` | Build the studio |
| `npm run build:docs` | Build the documentation |
| `npm test` | Run the JavaScript tests |
| `npm run test:go` | Run the Go tests |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Format the code with Prettier |

## Architecture

```mermaid
flowchart LR
  Core[QR core] --> React[React components]
  Core --> CLI[Command line]
  React --> Web[QR Studio]
  Web -. optional .-> Server[Go server]
  SDK[JavaScript SDK] --> Server
  Server --> Database[SQLite or PostgreSQL]
```

| Folder | Contents |
| --- | --- |
| [`apps/web`](apps/web/README.md) | QR Studio and the optional dashboard |
| [`apps/api`](apps/api/README.md) | Go server and API |
| [`apps/docs`](apps/docs/index.md) | Documentation site |
| [`packages/core`](packages/core/README.md) | QR encoder and SVG, PNG and PDF export |
| [`packages/react`](packages/react/README.md) | React components |
| [`packages/cli`](packages/cli/README.md) | Command-line tool |
| [`packages/sdk`](packages/sdk/README.md) | JavaScript client for the server |
| [`examples`](examples/README.md) | Small working examples |

The packages are not published on npm. Packages named `@qrcode/core` and `@qrcode/react` on npm belong to another project. Use the packages from this repository, as each package README explains.

## Quality and CI

```sh
npm test
npm run lint
npm run build
npm run test:go
```

The [CI workflow](.github/workflows/ci.yml) runs these checks, builds the documentation and also tests the server with PostgreSQL.

## Contributing

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
2. Keep each change small and focused on one bug or feature.
3. Add tests for new behavior.
4. Run the relevant checks before you open a pull request.

Report vulnerabilities as described in [SECURITY.md](SECURITY.md).

## License

QR Studio uses the [MIT License](LICENSE).

---

<p align="center">
  <a href="https://qr.clyvora.tech/">QR Studio</a>
  ·
  <a href="https://github.com/Clyvora/QR-Studio">GitHub</a>
  ·
  <a href="apps/docs/index.md">Documentation</a>
  ·
  <a href="https://www.clyvora.tech/">Clyvora</a>
</p>
