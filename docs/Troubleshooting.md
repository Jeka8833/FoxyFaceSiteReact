---
title: Something Does Not Work
---

# Something Does Not Work

## The avatar does not move at all

Go through these steps from the top. Look at the main window:

![The six parts of the main window](/images/v2/main/Sections@2x.png)

1. **Camera has FPS 0.0.** FoxyFace does not get a picture. Close other apps that use the camera, then [choose the camera again](/FoxyFace/ui/camera/Camera-Settings.md#camera-selection).
2. **MediaPipe has FPS 0.0.** The camera works, but FoxyFace does not find your face. Open the preview and look at [the light and the picture](/FoxyFace/ui/camera/Camera-Settings.md#improving-the-quality-of-facial-tracking).
3. **Output has the status Searching.** FoxyFace does not find the app. In VRChat [turn on OSC](/Programs/VRChat.md), for other apps see [Connect an App](/Programs/Programs.md).
4. **Output has the status Sending.** FoxyFace works, so look at the avatar. Open [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md) and press **Start**: it moves the face without the camera.
   - It moves now? Then the [calibration](/FoxyFace/ui/calibration/FoxyFace-Calibration.md) is the problem.
   - It does not move? Then face tracking of the avatar is off in its own menu.

## The avatar moves, but wrong

| What you see                                    | What to do                                                                                                                                       |
|-------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------|
| The face shakes or jumps between two faces      | Two apps move the avatar, see [Who moves your avatar?](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md)                                             |
| The face trembles a little all the time         | Set [Smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing) of MediaPipe to Strong. For the cheeks and the tongue, change it in [Babble](/FoxyFace/ui/babble/Babble-Settings.md#smoothing) and [MediaPipe Tongue](/FoxyFace/ui/tongue/MediaPipe-Tongue-Settings.md#smoothing) |
| The mouth never closes, the eyes are half open  | [Calibrate the neutral pose](/FoxyFace/ui/calibration/Auto-Calibration.md#calibrate-neutral-pose)                                                |
| The movements are too weak                      | [Calibrate the max pose](/FoxyFace/ui/calibration/Auto-Calibration.md#calibrate-max-pose)                                                        |
| The wrong eye closes                            | Turn on or off [Horizontal Flip](/FoxyFace/ui/camera/Camera-Settings.md#vertical-flip-horizontal-flip-and-rotate-90-degree)                      |
| The cheeks or the tongue work badly             | [Update the Babble model](/FoxyFace/ui/babble/Update-Babble-Model.md)                                                                            |
| The tongue comes out by itself                  | Increase [Neutral](/FoxyFace/ui/calibration/Manual-Calibration.md#one-parameter) of `TongueOut`                                                  |
| One movement looks ugly                         | Turn it off in [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md)                                                                               |
| The head does not turn                          | See [Head Rotation](/FoxyFace/ui/vrcft/headrotation/Head-Rotation.md)                                                                            |
| The avatar is late                              | Set [Smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing) of the neural networks to Off, look at Latency in the main window        |

## The computer is slow

- Turn on [the FPS limit of MediaPipe](/FoxyFace/ui/mediapipe/MediaPipe-Settings.md#enable-fps-limit--max-fps-limit).
- Turn off [MediaPipe Tongue](/FoxyFace/ui/tongue/MediaPipe-Tongue-Settings.md) or [Babble](/FoxyFace/ui/babble/Babble-Settings.md) if you do not need the tongue and the cheeks.

## My settings are gone after the update

- **From v1 to v2:** v2 does not support the settings of v1, set up FoxyFace again. Even if you move the old `config.json` to the right place, the result is not guaranteed. See [Update FoxyFace](/FoxyFace/install-update-uninstall/Update-FoxyFace.md#from-v1-to-v2).
- **From v2 to a newer version:** the settings are in the folder `configs`, keep it when you update. See [Update FoxyFace](/FoxyFace/install-update-uninstall/Update-FoxyFace.md#from-v2-to-a-newer-version).

## FoxyFace does not start

On Windows see [the errors of the installation](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-Windows.md#error-0xc06d007e-or-similar), on Linux see [this part](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-Linux.md#an-error-occurred-during-installation).

## Report a problem

Write in [GitHub Issues](https://github.com/Jeka8833/FoxyFace/issues) or in Discord to Jeka8833. Tell what you did and what happened, and add two things:

1. **The log file.** Open it in the menu **Help** > **Open Log File**. It is the file `latest.log` next to FoxyFace. FoxyFace writes a new one at every start, so copy it before you start FoxyFace again.

   ![The menu item Open Log File](/images/v2/main/OpenLogFile@2x.png)

2. **The details of the output**, if the problem is in the connection with an app. Open [Output](/FoxyFace/ui/output/Output.md) > **Details for a Bug Report** and press **Copy Everything**.

   ![The window Output Details](/images/v2/output/Details@2x.png)

:::note

Both texts can have the names of folders on your computer, IP addresses and the ID of your avatar. Look through them before you publish them.

:::
