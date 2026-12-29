---
title: Installation and First Setup
---

# Installation and First Setup

![Start FoxyFace and choose the camera, turn on OSC in VRChat, wear an avatar with face tracking, done](/images/v2/diagrams/FirstSetup.svg)

## What you need

1. **A camera.** Any webcam works. No webcam? [Use a phone or another computer](/FoxyFace/connection/Using-another-device-as-a-camera.md).
2. **An avatar with face tracking.** Here is [a video about how to find one](https://youtu.be/aitYy5H9YTM). You can also take [a free test avatar](/FoxyFace/ui/vrcft/headrotation/Install-DeskyMode.md#ready-made-avatars).

:::info[You do not need VRCFaceTracking]

FoxyFace v2 sends your face directly to VRChat. If VRCFaceTracking is already installed, just do not start it.

:::

## Step 1. Install and start FoxyFace

Choose your system: [Windows](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-Windows.md), [Linux](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-Linux.md) or [macOS](/FoxyFace/install-update-uninstall/install/Install-FoxyFace-macOS.md).

You will see this window:

![The main window of FoxyFace](/images/v2/main/MainWindow@2x.png)

## Step 2. Choose the camera

1. Press **Settings** under the word **Camera**.

   ![The button Settings of the camera](/images/v2/main/OpenCameraSettings@2x.png)

2. Choose your camera and press **Apply and Save**.

   ![The list of cameras](/images/v2/camera/CameraSelection@2x.png)

3. Press **Preview** under the word **MediaPipe**. Green points must lie on your face.

   ![Green points on the face](/images/v2/mediapipe/MediaPipePreview@2x.png)

No points or a wrong picture? See [Camera Settings](/FoxyFace/ui/camera/Camera-Settings.md).

## Step 3. Turn on OSC in VRChat

In the game open the round menu, then **Options** > **OSC** > **Enabled**. It is off by default.

![OSC in the round menu of VRChat](/images/guide/OSC.png)

## Step 4. Turn on face tracking of the avatar

Most avatars have their own switches for face tracking in the round menu, and they are often off. Every avatar is different, but it looks approximately like this:

![Switches of face tracking in the menu of an avatar](/images/guide/VrcftOptions.png)

## Step 5. Check that it works

The main window must show **Status: Sending: 1**.

![The status of the output](/images/v2/main/OutputStatus@2x.png)

To see more, press **Settings** under the word **Output**. A green dot means that the app is connected.

![VRChat is connected](/images/v2/output/VRChat@2x.png)

The face does not move? Go to [Something Does Not Work](/Troubleshooting.md).

## Make it better

Do these things in this order, the most important ones are first:

1. [Update the neural network Babble](/FoxyFace/ui/babble/Update-Babble-Model.md). It tracks the cheeks and the tongue. While it is old, the button has the sign ⚠️.
2. [Set up the rotation of the head](/FoxyFace/ui/vrcft/headrotation/Head-Rotation.md).
3. [Do the auto calibration](/FoxyFace/ui/calibration/Auto-Calibration.md). FoxyFace learns how your calm face looks.
4. [Check your avatar](/FoxyFace/ui/output/Check-Avatar.md) and turn off the parts of the face that look bad. **Do not skip it**: every avatar has something to turn off.
5. [Improve the light and the position of the camera](/FoxyFace/ui/camera/Camera-Settings.md#improving-the-quality-of-facial-tracking).

## Not only VRChat

See [Connect an App](/Programs/Programs.md): ChilloutVR, Resonite, Warudo, Unreal Engine and VRCFaceTracking.
