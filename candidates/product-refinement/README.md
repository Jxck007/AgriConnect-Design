# Product refinement candidate

`AgriConnect-Candidate.fig` combines the six existing module sources as editable pages. `Prototype.html` is a self-contained interactive demo generated from the same build; all data and payments are simulated. `Contact-sheet.png` is the generator's overview. This candidate does not replace the Cloud master.

The four frames on `Visual staging · Benchmark refinements` are not yet incorporated. Their 390, 360 and 430 px variants were identified, but the existing live connection stopped responding before a safe editable transfer could be completed. The candidate therefore retains the earlier benchmark visuals. See `docs/SCREEN_INVENTORY.md` for the name comparison and unresolved live duplicates.

Browser QA used existing local Playwright and Chromium with Chromium sandbox enabled. The scripts in `scripts/qa-browser.mjs` and `scripts/qa-onboarding-states.mjs` cover the simulated happy-path trade, subscription, OTP, upload and selected responsive checks. Set `AGRI_PLAYWRIGHT` to the installed Playwright module, `AGRI_CHROMIUM` to a Chromium executable, and `AGRI_PROTOTYPE_URL` to the candidate HTML file URL. Candidate FIG lint reported 887 findings and no errors; the findings have not all been triaged. Review the candidate visually and with assistive technology before client delivery.
