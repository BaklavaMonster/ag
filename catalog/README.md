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

## Deploy to k3s from a node-local checkout

This option runs the official Node.js image directly; it does not build an
application image. The pod mounts the checkout from the k3s node, runs `npm ci`
and `npm run build` at startup, then starts the production server. The source
directory must be writable by UID/GID 1000 because npm and Next.js write
`node_modules/` and `.next/` there.

### Prepare the k3s node

On the node where the app should run, put a complete checkout (including
`package.json`, `package-lock.json`, `src/`, and `data/`) at
`/opt/andie-grande/catalog`. Ensure UID/GID 1000 can read and write it. For
example, after syncing or cloning the checkout and copying its data:

The repository ignores `catalog/data/`, so a normal clone will not include the
artwork records or images. Copy/provision the production `data/` directory into
the checkout on the node before starting the deployment.

```bash
sudo chown -R 1000:1000 /opt/andie-grande/catalog
```

The host path is node-local, not a shared Kubernetes volume. Find the node name
and label that node so the pod is scheduled where the checkout exists:

```bash
kubectl get nodes
kubectl label node <node-name> andie-catalog-storage=true
```

The path is set in `k8s/deployment.yaml`; change it if your checkout lives
elsewhere. On a multi-node cluster, keep the label only on the node with the
checkout, or ensure the same path and checkout are present on every labeled
node. The pod is pinned with that label and runs one replica.

### Deploy and access

From the `catalog` directory:

```bash
kubectl apply -f k8s/deployment.yaml
kubectl rollout status deployment/andie-catalog
kubectl port-forward svc/andie-catalog 8080:80
```

Open **http://localhost:8080**. The Service is cluster-internal; ingress and
TLS are intentionally not configured.

### Update the checkout

Update the checkout on the k3s node, then restart the deployment. The pod will
reinstall dependencies and rebuild before it starts serving traffic:

```bash
kubectl rollout restart deployment/andie-catalog
kubectl rollout status deployment/andie-catalog
```

This makes restarts and releases slower than using a prebuilt application
image, and the pod needs registry access to pull the Node.js base image when it
is not already cached on the node. The writable hostPath exposes the checkout
to the application process, so use a dedicated deployment checkout rather than
a developer's working tree. Back up `data/` on the node independently.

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
