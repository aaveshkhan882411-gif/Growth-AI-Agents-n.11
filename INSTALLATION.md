# Installation and Build Guide

Detailed guide to install dependencies, execute integration test suites, format code styles, and compile client/server production builds.

## Prerequisites

- [Bun Runtime](https://bun.sh) (v1.x recommended) or [Node.js](https://nodejs.org) (v20+ recommended)

## Steps

1. Clone the project and navigate to the directory.
2. Install necessary dependencies:
   ```bash
   bun install
   ```
3. Run local hot-reloaded development server:
   ```bash
   bun run dev
   ```
4. Format code style and check lint rules:
   ```bash
   bun run format
   bun run lint
   ```
5. Run unit & integration test suites:
   ```bash
   bun run src/lib/tests.ts
   ```
6. Build client and server bundles:
   ```bash
   bun run build
   ```
