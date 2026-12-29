---
title: Main Window
---

# Main Window

![The six parts of the main window](/images/v2/main/Sections@2x.png)

Your face goes from left to right: [Camera](/FoxyFace/ui/camera/Camera-Settings.md) (1), three neural networks ([MediaPipe](/FoxyFace/ui/mediapipe/MediaPipe-Settings.md) (2), [MPTongue](/FoxyFace/ui/tongue/MediaPipe-Tongue-Settings.md) (3), [Babble](/FoxyFace/ui/babble/Babble-Settings.md) (4)), [Processing](/FoxyFace/ui/calibration/FoxyFace-Calibration.md) (5) and [Output](/FoxyFace/ui/output/Output.md) (6).

- **FPS**: how many pictures per second this part processes. About 30 is good. `0.0` means that this part does nothing: it is off, or does not see your face.
- **Latency**: how long one picture takes, in milliseconds. A smaller number is better.
- **Preview**: shows what this part sees.
- **PPS** and **Status**: see [Output](/FoxyFace/ui/output/Output.md#what-is-status-in-the-main-window).

## Help in every window

Press `F1` or the button **?** in the corner of a window, and the page about this window opens in your browser.

## Menu Tools

![The menu Tools](/images/v2/main/MenuTools@2x.png)

- **[Start Apps Automatically](/FoxyFace/ui/main/Start-Apps-Automatically.md)**: starts other apps together with FoxyFace.
- **Open Settings Folder**: opens the folder `configs`. Copy it if you want to keep your settings.

### Reset All Settings

![The question before the reset](/images/v2/main/ResetQuestion@2x.png)

Returns everything to the state after the installation: the camera, the calibration, the output. Two things are not lost:

- the parameters that you turned off for [avatars](/FoxyFace/ui/output/Check-Avatar.md);
- the old settings. They stay in the settings folder in the file `config.json.old`. To return them, close FoxyFace, delete `config.json` and rename `config.json.old` to `config.json`.

## Menu Help

![The menu Help](/images/v2/main/MenuHelp@2x.png)

- **Open Log File**: the journal of FoxyFace. You need it for a [report about a problem](/Troubleshooting.md#report-a-problem).
- **Check for Updates**: tells whether there is a new version. FoxyFace also checks it at every start.

### A new version is found

![The window about an update](/images/v2/main/HasUpdate@2x.png)

**Open Browser** opens the page of FoxyFace on GitHub, then follow [Update FoxyFace](/FoxyFace/install-update-uninstall/Update-FoxyFace.md). **Ignore Update** turns off the check at the start until you install another version.
