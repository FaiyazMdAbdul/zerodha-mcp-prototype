# zerodha-mcp

A simple MCP (Model Context Protocol) prototype that exposes Zerodha trading functionality using the [Zerodha KiteConnect JS SDK](https://github.com/zerodha/kiteconnectjs).

## Setup

1. Install dependencies:

```bash
bun install
```

2. Copy `.env.example` to `.env` and fill in your Zerodha credentials:

```bash
cp .env.example .env
```

## Run

```bash
bun run index.ts
```
