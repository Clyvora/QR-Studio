<h1 align="center">QR code files with Node.js</h1>

<p align="center">
  <strong>Create SVG, PNG and PDF files without a connection.</strong>
</p>

<p align="center">
  <a href="../README.md">All examples</a>
  ·
  <a href="../../README.md">QR Studio</a>
  ·
  <a href="../../packages/core/README.md">Core package</a>
</p>

Generates an SVG, a styled PNG, a labelled A4 PDF for a Wi-Fi network and a contact card with
[`@qrcode/core`](../../packages/core), then prints a scan reliability report. Everything runs
offline.

Run this from the repository root:

```bash
npm ci
node examples/node-basic/index.js
```

Output is written to `out/` in the folder where you run the command.

Requires Node.js 18 or newer.
