# Nitration PFD of Toluene – DCS graphics, simulator, tuning workbench, Aspen import, MATLAB link

Prepared by **Vraj H. Kalani** · Guide: **Dr. Jalesh L. Purohit**

Operator-style DCS graphics of a toluene mixed-acid nitration plant with a live process simulation and a PID-tuning workbench, built from an Aspen Plus flowsheet. Light and dark theme (button at top right). No install, no build step.

**Live demo:** https://kalanivraj8.github.io/Toluene-Nitration-Live-P-ID-Simulator/home.html

## Pages
| Page | Content |
|---|---|
| `home.html` | Cover page, authors, how to use |
| `index.html` | DCS overview: three section blocks with key values (controller settings hidden). Click a block |
| `nitration.html` | Mixer, nitrators R-101/R-102 with jackets (cascade control), acid separator, acid flash |
| `washing.html` | Water wash, Na2CO3 neutralisation, final wash, separators |
| `distillation.html` | Toluene recovery K-201, o-nitrotoluene column K-601, product cooler HE-101 (Aspen exchanger data) |
| `tuning.html` | Loop workbench: bump test → identification → six tuning methods → graphs → apply (AUT/MAN/CAS); process sweeps; all loops; parameter register; **glossary** (`tuning.html#glossary`) |
| `aspen-import.html` | **Load any Aspen `.bkp` / `.apwz`**: flowsheet drawn automatically, blocks and feeds listed, a full control structure proposed with a description of every controller; export CSV, Markdown for the report, and a MATLAB config |
| `matlab/` | Step-by-step MATLAB scripts that connect to Aspen Plus (COM), read results, run step tests, identify models and tune loops (see `matlab/README_MATLAB.md`) |

Every section has its own drawing (layouts in `layouts.js`), so no instrument is cut off. The plant keeps its state when you move between pages in the same browser tab.

## Data from the Aspen file
Feeds, reactor conditions, separator splits, flash and column specifications, and the HE-101 cooler (018-K6B 168.9 → 30.1 °C, duty 82.1 kW, cooling water 30 → 44.2 °C ≈ 5.0 t/h). Kinetics, heat transfer, vessel holdups, valve sizes, alarm limits and the control structure are **estimates** (see the Parameter register in the Tuning page).

## Limitations
Simplified training model, not Aspen Dynamics. A 0.8 m³ jacket gives about 0.6 kW/K, far below the ≈ 480 kW nitration duty, so a real plant needs an internal coil or external cooling loop; the model uses an effective UA of 50 kW/K. Live controllers are PI. The Aspen Import page proposes controllers by rules and reads only the text `.bkp` format; the live simulator itself is specific to this plant. The MATLAB tuning code was tested in GNU Octave; the Aspen COM calls need testing on a machine with Aspen Plus. Not for real plant design or safety decisions. Some pages load Chart.js / JSZip from cdnjs (internet needed).

## Deploy
Settings → Pages → Source: **GitHub Actions**, then push to `main`.

## License
MIT
