# Andie Grande — Art Catalog

A gallery-style digital catalog for the work of Andie Grande (1953–2024).

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later

## Run locally (development)

```bash
cd catalog
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.
Changes to source files will hot-reload automatically.

## Host locally (production)

### Build and start

```bash
cd catalog
npm install
npm run build
npm start
```

The production server starts at **http://localhost:3000**.
To use a different port:

```bash
npm start -- -p 8080
```

### Keep it running

On **Windows**, use Task Scheduler or run as a service with [node-windows](https://github.com/coreybutler/node-windows), or simply leave the terminal open.

On **Linux / macOS**, use `systemd`, `pm2`, or `screen`:

```bash
# With pm2
npm install -g pm2
cd catalog
npm run build
pm2 start npm --name "andie-grande" -- start
pm2 save
pm2 startup   # auto-start on reboot
```

### Expose on your local network

By default Next.js listens on `0.0.0.0`, so other devices on the same network can reach it at `http://<your-ip>:3000`.
Find your IP with `ipconfig` (Windows) or `ifconfig` / `ip addr` (Linux/macOS).
