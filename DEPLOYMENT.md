# Production Deployment Guide

Deploying the sovereign multi-tenant platform to secure enterprise cloud and edge environments.

## Environment Variables

Create a production `.env` file in the root containing:

```ini
NODE_ENV=production
VITE_BOTPRESS_CLIENT_ID=your_real_client_id
PORT=8080
```

## Built-in Server Health checks

The server implements automatic server status and liveness endpoints at `/health` returning:

```json
{
  "status": "healthy",
  "isolated_tenants": "active",
  "audit_dispatch": "enabled"
}
```

## Docker Containerization

Build a minimal alpine-based production container:

```dockerfile
FROM oven/bun:alpine
WORKDIR /app
COPY . .
RUN bun install
RUN bun run build
EXPOSE 8080
CMD ["bun", "run", "dev"]
```
