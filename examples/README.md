<h1 align="center">Examples</h1>

<p align="center">
  <strong>Small working examples for the packages and API.</strong>
</p>

<p align="center">
  <a href="../README.md">QR Studio</a>
  ·
  <a href="../packages/core/README.md">Core package</a>
  ·
  <a href="../apps/api/README.md">Server</a>
</p>

Self-contained examples for the QRCODE packages and API. Each folder has its own README.

| Example | Description | Server required |
| --- | --- | --- |
| [`node-basic`](./node-basic) | Generate SVG, PNG and PDF files with `@qrcode/core` | No |
| [`react-vite`](./react-vite) | Live `<QRCode>` with presets and downloads in React | No |
| [`sdk-node`](./sdk-node) | Create dynamic codes and read analytics with `@qrcode/sdk` | Yes |
| [`api-curl`](./api-curl) | The REST API step by step with `curl` | Yes |

The examples use the packages in this repository, which are not published on npm. Run `npm ci` once in the repository root, then start an example from there. Do not run `npm install` inside an example folder.

For a server, run `docker compose up -d` in the repository root.
