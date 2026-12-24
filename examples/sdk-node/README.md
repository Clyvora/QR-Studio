<h1 align="center">Dynamic codes with the SDK</h1>

<p align="center">
  <strong>Create a code, change its destination and read analytics.</strong>
</p>

<p align="center">
  <a href="../README.md">All examples</a>
  ·
  <a href="../../README.md">QR Studio</a>
  ·
  <a href="../../packages/sdk/README.md">SDK package</a>
</p>

Uses [`@qrcode/sdk`](../../packages/sdk) to create a dynamic QR code on your own QRCODE server,
render it locally with `@qrcode/core`, change its destination, read analytics and list all codes.

1. Start a QRCODE server (for example `docker compose up -d` in the repository root).
2. Sign in and create an API key under **Dashboard → API keys**.
3. Run this from the repository root:

```bash
npm ci
QRCODE_URL=http://localhost QRCODE_API_KEY=qrf_your_key node examples/sdk-node/index.js
```

On Windows PowerShell:

```powershell
$env:QRCODE_URL="http://localhost"; $env:QRCODE_API_KEY="qrf_your_key"; node examples/sdk-node/index.js
```
