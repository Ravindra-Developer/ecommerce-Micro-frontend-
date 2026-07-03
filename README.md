# Basic Micro Frontend Demo

This repository demonstrates a simple micro frontend architecture using four separate apps:

- `container` — the host shell that loads the micro frontends
- `cart` — the shopping cart micro frontend
- `productlist` — the product listing micro frontend
- `payment` — the payment micro frontend

Each app has its own `package.json`, webpack config, and local development server.

## Prerequisites

- Node.js installed locally (version 16+ recommended)
- npm installed
- Git Bash or another shell that can run the `run-all.sh` script on your machine

## Run Locally

This repo includes a helper script to start all micro frontend apps at once.

From the repo root:

```bash
./run-all.sh
```

That script will:

1. Start the `container` app
2. Start the `cart` app
3. Start the `productlist` app
4. Start the `payment` app

Each app runs in its own process and the shell will wait until you stop it.

## Accessing the Apps

Once `run-all.sh` is running, open the `container` host in your browser. The container app should load the other micro frontends.

If the apps use specific ports, check each app's `package.json` or `webpack.config.js` to confirm the local URLs.

## Notes

- Use `Ctrl+C` in the shell to stop all apps.
- If you need to start a single app manually, navigate into that folder and run:

```bash
cd cart
npm start
```

## Structure

```
/ecommerce
  ├─ container/
  ├─ cart/
  ├─ productlist/
  ├─ payment/
  └─ run-all.sh
```

## Troubleshooting

- If `run-all.sh` fails, ensure the shell has execute permission for the script.
- If ports are already in use, stop the conflicting service or update the port settings in the app configs.
- If npm packages are missing, run `npm install` inside each package folder before starting.
