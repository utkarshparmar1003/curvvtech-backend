# Curvvtech Smart Device Management Backend

Express + MongoDB backend implementing user auth, device management, logs, analytics, rate limiting, background jobs, tests, and Docker.

## Tech
- Node.js (Express)
- MongoDB (Mongoose)
- JWT auth
- Joi validation
- express-rate-limit (100 req/min/user default)
- node-cron background job (auto-deactivate >24h inactivity)
- Jest + Supertest
- Docker & docker-compose

## Getting Started (Local)
```bash
git clone <your-fork-url>
cd curvvtech-backend
cp .env.example .env
# edit .env if needed
npm install
npm run dev
```
API on `http://localhost:3000`.

Start Mongo locally (default URI `mongodb://localhost:27017/curvvtech`).
You can also use Docker:

```bash
docker compose up --build
```

## ENV
- `PORT` default 3000
- `MONGODB_URI` e.g. `mongodb://localhost:27017/curvvtech`
- `JWT_SECRET` your secret
- `RATE_LIMIT_WINDOW_MS` default 60000
- `RATE_LIMIT_MAX` default 100

## API
### Auth
- `POST /auth/signup`
- `POST /auth/login`

### Devices
- `POST /devices` (auth)
- `GET /devices?type=&status=&page=&limit=` (auth; admin sees all)
- `PATCH /devices/:id` (owner/admin)
- `DELETE /devices/:id` (owner/admin)
- `POST /devices/:id/heartbeat` (owner/admin)

### Logs & Analytics
- `POST /devices/:id/logs` (owner/admin)
- `GET /devices/:id/logs?limit=10` (owner/admin)
- `GET /devices/:id/usage?range=24h` (owner/admin) — sums `units_consumed` logs within range

## Sample Payloads
### Signup
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123",
  "role": "user"
}
```
### Login
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```
### Register Device
```json
{
  "name": "Living Room Light",
  "type": "light",
  "status": "active"
}
```
### Heartbeat
```json
{
  "status": "active"
}
```

## Background Job
Every 15 minutes, marks devices `inactive` if `last_active_at` is more than 24 hours ago.

## Tests
```bash
npm test
```

## Postman
Import `postman/Curvvtech.postman_collection.json`. Set `{base_url}` (default `http://localhost:3000`) and add `token` variable after login.

## Assumptions
- Only owners (or admins) can manage a device and its logs.
- `usage` endpoint aggregates logs where `event === "units_consumed"`.
- Admins can view all devices/logs; users only their own.
- Rate limit key is per-user when authenticated; otherwise per-IP.
