# RoofCostByZIP

Calculate 2026 US roof replacement costs by 5-digit ZIP code with RSMeans labor indexes, pitch geometry, and itemized tear-off pricing.

**Live Web App:** [https://roofcostbyzip.com/](https://roofcostbyzip.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://roofcostbyzip.com/mcp` (server card: `https://roofcostbyzip.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://roofcostbyzip.com/
