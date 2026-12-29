---
title: Install FoxyFace macOS
---

# Install FoxyFace macOS

:::info

The author does not have a Mac, so nobody has checked this page on a real one. If something does not work, please [tell us](/Troubleshooting.md#report-a-problem).

:::

You need Python 3.12, 3.13 or 3.14. Check it in the terminal:

```bash
python3 --version
```

1. Create a separate folder for FoxyFace and open it in the terminal. Always start FoxyFace from this folder, it keeps its settings there.
2. Create a virtual environment:

   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install FoxyFace:

   ```bash
   pip install "foxyface[default]"
   ```

4. Start it:

   ```bash
   venv/bin/foxyface
   ```

5. macOS asks for the permission to use the camera. Allow it.

Then [choose the camera](/FirstSetup/FirstSetup.md#step-2-choose-the-camera).
