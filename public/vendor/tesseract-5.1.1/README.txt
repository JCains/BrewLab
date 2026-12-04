Screenshot reader used by BrewLab's "Import from roaster app" (screenshot option).

- tesseract.min.js, worker.min.js: Tesseract.js 5.1.1, https://github.com/naptha/tesseract.js
- tesseract-core-*.wasm.js: tesseract.js-core (Tesseract OCR compiled to WebAssembly)
- lang/eng.traineddata: English model from tessdata_best (integer), via @tesseract.js-data/eng

All are licensed under the Apache License 2.0 (see LICENSE). They are loaded only
when someone imports a screenshot, run entirely in the browser, and are served
from BrewLab's own site, so no image or data is sent anywhere.
