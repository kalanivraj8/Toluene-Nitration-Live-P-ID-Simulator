# Toluene-Nitration-Live-P-ID-Simulator
# Toluene Nitration – Live P&ID Simulator

An interactive, browser-based P&ID and dynamic process simulator for a **toluene mixed-acid nitration plant** (toluene → o/m/p-nitrotoluene + dinitrotoluene), built from an Aspen Plus flowsheet (`deepak NITRO (NT) 1.apwz`).

**Live demo:** `https://<your-username>.github.io/<repo-name>/`

No install, no build step, no dependencies. It is a single `index.html` file.

## Features

- Full P&ID with 14 Aspen blocks (renamed to plant tags, e.g. `R-1D` → `R-101`):
  mixer M-101, nitrators R-101/R-102, separators D-101…D-104, vacuum flash V-101,
  wash/neutralisation reactors R-103/R-104/R-105, column K-201, pump P-101, column K-601
  with condensers, reboilers and reflux drum
- All Aspen stream names shown on the lines (01-HNO3 … 018-K6B, 014-K2T recycle)
- About 40 instruments: FIC, TIC, LIC, PIC, AIC loops plus FT/PT/TT/AIT indicators
- Click any instrument to change setpoint, AUTO/MAN mode, output %, and PID tuning (Kc, Ti)
- Alarms (LO / HI / HH), trend plot, instrument index table
- Safety: R-101 high-high temperature trip (TAHH-101 at 70 °C) and relief valve PSV-101
- Disturbance buttons: cooling-water failure, +25 % toluene supply, +15 °C feed temperature
- Adjustable simulation speed (1×–30×), light and dark mode

## Process summary (from the Aspen file)

| Item | Value |
|---|---|
| Property method | NRTL |
| Feeds | Toluene 1300 kg/h; HNO₃ 98 % 1100 kg/h; H₂SO₄ 98 % 1900 kg/h; spent acid 80 % 1350 kg/h |
| R-101 / R-102 | CSTR, 0.8 m³ each, 54 °C / 52 °C, 1 bar |
| V-101 flash | 125 °C, 0.1 bar (acid recovery) |
| K-201 | DSTWU shortcut column, 0.1 bar (toluene recycle) |
| K-601 | RadFrac, 51 stages, feed stage 26, 0.16 bar, RR = 8 |
| Reactions | Toluene + HNO₃ → o-/m-/p-nitrotoluene; o-nitrotoluene + HNO₃ → DNT |

## Run locally

Open `index.html` in any modern browser. Or serve it:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy on GitHub Pages (share a link)

1. Create a new GitHub repository and upload all files from this folder (keep the `.github` folder).
2. Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/pages.yml` deploys the site.
4. Your link will be `https://<your-username>.github.io/<repo-name>/`.

(Alternative without Actions: Settings → Pages → Source "Deploy from a branch" → `main` / `/ (root)`.)

## Important limitations

- This is a **simplified training and demonstration model**, not Aspen Dynamics and not a rigorous design tool.
- Feeds, temperatures, volumes, separator splits and column specs come from the Aspen file.
  The kinetic constants, heat transfer, controller tuning and downstream dynamics are **estimates** and are not calibrated to Aspen's solved results.
- Assumed values (not in the Aspen file): 09-WATER flow (600 kg/h), K-201 and K-601 temperature setpoints, alarm limits, control scheme.
- Nitration is hazardous in reality. Do not use this simulator for real plant design or safety decisions.

## Repository layout

```
index.html                    the whole simulator
README.md                     this file
.github/workflows/pages.yml   GitHub Pages deployment
```

## License

MIT – see `LICENSE`.
