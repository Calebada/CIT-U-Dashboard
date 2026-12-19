# CIT-U Waste Management Dashboard

A React and TypeScript frontend for campus waste education and bin browsing. The root `npm run dev` command starts the dashboard in `citu-waste-dashboard`.

## Features

- Overview dashboard, segregation information, waste categories, and disposal guide.
- Campus Bins directory with building map, floor selection, bin galleries, and bin details.
- Building-specific gallery photos loaded from `src/image/<building>/`, assigned in filename order to the existing floor/bin cards.
- Separate Last Week and This Week photo uploads for each bin. Uploaded photos persist in this browser using IndexedDB.
- Monitoring, reports, and announcements pages.

## Data and limitations

- Dashboard metrics and waste trends are illustrative demo data, not live campus measurements. RTL Floor 1 Bin 1 has a configured Last Week value of 90%; other bin trends are generated demo values.
- There is no backend, shared database, authentication, or sensor integration.
- Uploaded photos are stored only in the current browser profile; they are not shared across browsers or devices.
- Building photo folders currently exist for ALLIED, GLE, ME, NGE, RTL, and SAL. Buildings without matching photos use the fallback image.
- ELEM and ACAD remain in the campus map data, but their building filter buttons and map labels are hidden.

## Requirements

- Node.js and npm.

## Run locally

From the repository root:

```sh
npm install --prefix citu-waste-dashboard
npm run dev
```

Open the URL Vite reports, normally [http://127.0.0.1:5173](http://127.0.0.1:5173).

## Build

From the repository root:

```sh
npm run build --prefix citu-waste-dashboard
```

The production build is written to `citu-waste-dashboard/dist`.

## Deploy to Vercel

Configure the Vercel project to deploy the integrated dashboard:

- **Root Directory:** `citu-waste-dashboard`
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- Keep dependency installation set to npm (Vercel's default).
- Enable **Include source files outside of the Root Directory** because the embedded directory imports code and images from the repository-level `src/` folder.

Do not commit `node_modules`; Vercel must install dependencies for its Linux build environment. The repository `.gitignore` excludes the root and dashboard dependency folders.
