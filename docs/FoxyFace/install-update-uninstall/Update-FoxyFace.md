---
title: Update FoxyFace
---

# Update FoxyFace

:::danger

If you keep other files in the folder of FoxyFace, do not delete them.

:::

## From v1 to v2

v2 keeps the settings in the folder `configs`, and **it does not find the file of v1 by itself**. So move it:

![config.json moves from the folder of FoxyFace to the folder configs](/images/v2/diagrams/SettingsFolder.svg)

1. Close FoxyFace and open its folder.

   ![The folder of FoxyFace v1](/images/FoxyFace/install-update-uninstall/AllFoxyFaceFiles.png)

2. Delete all files except `config.json`.

   ![Only config.json is left](/images/FoxyFace/install-update-uninstall/update/UpdateConfigOnlyFile.png)

3. Create a folder with the name `configs` and move `config.json` into it.
4. [Install FoxyFace v2](/FoxyFace/install-update-uninstall/install/Install-FoxyFace.md) into the same folder. The folder `configs` must be next to `FoxyFace.exe`.
5. Start FoxyFace. The camera and the calibration are the same as before.

:::tip[Already started v2 without your settings?]

Close FoxyFace, then replace the file `configs/config.json` with your old one.

:::

After the update:

- **Close VRCFaceTracking**, for VRChat you do not need it anymore. You can also [delete the module](/FoxyFaceVRCFTInterface/install-update-uninstall/uninstall/Uninstall-Module.md).
- If you had changed Mincutoff and Beta of Babble, set up [Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md) again.
- Read [what else is new](/Whats-New.md#i-used-v1-where-is-everything-now).

## From v2 to a newer version

1. Close FoxyFace and open its folder.
2. Delete everything **except the folder `configs`**. It has all your settings.
3. [Install the new version](/FoxyFace/install-update-uninstall/install/Install-FoxyFace.md) into the same folder.

## Linux and macOS

Activate the virtual environment and repeat the command of the [installation](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-Linux.md#3-install-foxyface) with `--upgrade`, for example:

```bash
source venv/bin/activate
pip install --upgrade "foxyface[cpu]"
```

FoxyFace looks for the folder `configs` in the folder **from which you start it**. If you come from v1, move `config.json` there too.
