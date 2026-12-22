# Rokori APK asset review — Robloffline v2.5.0

## What was inspected

The supplied archive is a compiled Android application package, not the Rokori source project. It contains no .lua or .luau source files.

## R6 comparison

The following files inside the supplied package are byte-for-byte identical to files already shipped in Robloffline v2.4.0:
- character.rbxm
- characterR6NoFace.rbxm
- defaultShirt.rbxm
- defaultPants.rbxm

The existing R6 model was not generated from scratch for this update, and these assets do not need to be duplicated.

The supplied package also contains humanoidR6AnimateChildren.rbxm. It is not copied into this public repository because the package is signed as a third-party application and does not establish redistribution rights for bundled resources. A source repository or explicit asset licence is required before importing it.

## v2.5.0 work

- Adds a local asset vault UI.
- Checks the existing R6 model, no-face model, default clothing, and R6 manifest.
- Imports user-owned .rbxm, .rbxmx, .rbxl, and .rbxlx files into browser-local IndexedDB.
- Never executes imported scripts.
- This is a file library, not yet a general RBXM renderer. Importing a file does not mean it is already attached to the 3D character.

The GitHub Actions workflow overlays asset-vault.js into the extracted Android project's index.html before Gradle builds the APK.
