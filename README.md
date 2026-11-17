# BNM Sustainable Energy

An interactive household energy-use calculator from BNM Sustainable Energy. Add appliances, enter their power rating and daily use, and estimate daily consumption, monthly consumption, and monthly electricity cost.

## Run locally

Open `index.html` in a browser. The calculator is a static site and does not require a server or build step.

## Publish with GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` publishes the site whenever changes are pushed to `main`.

1. In the repository on GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push the site files to `main` (or rerun the workflow from the **Actions** tab).
4. When the deployment workflow succeeds, open the URL shown under **Settings → Pages**. For this repository, it will normally be `https://nulador1998-star.github.io/Bnm-Sustainable-Energy/`.

The calculator uses a 30-day month. Estimates depend on the appliance values and electricity price entered; they are not utility-bill quotes.
