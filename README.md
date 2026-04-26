# senvang_dashboard

## Installation

Install dependencies:

```bash
bun install
```

## Environment variables

Create `.env` in the project root (or copy from `example.env`):

```bash
cp example.env .env
```

Required variables:

```env
SESSION_PASSWORD=replace-with-a-long-random-secret
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
```

Optional:

```env
# Not currently used in source code.
NEXT_PUBLIC_FRONTEND_URL=http://localhost:3001

# Set true to bypass route-protection middleware in local debugging.
# Keep this disabled in production.
DISABLE_MIDDLEWARE=false
```

If you have TLS certificate issues when calling the API in local development, you can temporarily run:

```bash
NODE_TLS_REJECT_UNAUTHORIZED=0 bun dev
```

## Run

```bash
bun dev
```
