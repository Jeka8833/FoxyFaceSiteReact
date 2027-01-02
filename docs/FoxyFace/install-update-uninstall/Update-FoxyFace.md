---
title: Update FoxyFace
---

# Update FoxyFace

:::danger

If you keep other files in the folder of FoxyFace, do not delete them.

:::

## From v1 to v2

:::warning[The settings of v1 are not supported]

v2 does not support the file `config.json` of v1. Set up FoxyFace again after the update. Even if you move the old file to the right place, **the result is not guaranteed**.

:::

1. Close FoxyFace and open its folder.

   ![The folder of FoxyFace v1](/images/FoxyFace/install-update-uninstall/AllFoxyFaceFiles.png)

2. Copy `config.json` to another place if you may want to return to v1.
3. Delete all files of FoxyFace v1.
4. [Install FoxyFace v2](/FoxyFace/install-update-uninstall/install/Install-FoxyFace.md).
5. Start FoxyFace, [choose the camera](/FirstSetup/FirstSetup.md#step-2-choose-the-camera) again and repeat [the steps that improve the tracking](/FirstSetup/FirstSetup.md#make-it-better).

:::note[Can I still try my old settings?]

You can, at your own risk: close FoxyFace and put the old `config.json` into the folder `configs` next to `FoxyFace.exe`. Some settings can be lost or work incorrectly. If something is wrong, close FoxyFace, delete `configs/config.json` and set up FoxyFace again.

:::

After the update:

- **Close VRCFaceTracking**, for VRChat you do not need it anymore. You can also [delete the module](/FoxyFaceVRCFTInterface/install-update-uninstall/uninstall/Uninstall-Module.md).
- If you had changed Mincutoff and Beta of Babble, [here is their new place](/FoxyFace/ui/babble/Babble-Settings.md#where-are-mincutoff-and-beta).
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

FoxyFace looks for the folder `configs` in the folder **from which you start it**. The file `config.json` of v1 [is not supported](#from-v1-to-v2).
