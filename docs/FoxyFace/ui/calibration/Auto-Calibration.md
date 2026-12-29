---
title: Auto Calibration
---

# Auto Calibration

FoxyFace looks at your face and finds the right numbers by itself.

## How do I open the Auto Calibration window?

Press **Auto Calibration** under the word **Processing**.

![The button Auto Calibration](/images/v2/main/OpenAutoCalibration@2x.png)

## When should I do it?

- After the installation, and after you have [updated the Babble model](/FoxyFace/ui/babble/Update-Babble-Model.md).
- When you have moved the camera.
- When a part of the face does not work correctly, for example the mouth does not close.

Do the neutral pose first, then the max pose.

:::tip

The names in the list are not always clear. [Here is a picture for every movement](https://blendshaperouter.jeka8833.pp.ua/reference/shapes/). `Left` and `Right` are your own left and right.

:::

## Calibrate Neutral Pose

FoxyFace learns how your **calm** face looks.

![The tab Calibrate Neutral Pose](/images/v2/calibration/AutoNeutral@2x.png)

1. Choose the parameters (1). The most important ones are already chosen, for the first time leave them as they are. A click on a line chooses it or removes the choice.
2. Set the delay (2). In this time you can go to the VRChat window. If you do not calibrate the eyes and the head, set `0`.
3. Press **Start Calibration** (3).
4. Go to VRChat and look exactly at the center of the window.
5. After the first sound do not move and do not smile for 3 seconds. The second sound means that it is done.

:::tip

Calibrate the movements of the tongue separately. While your mouth is closed, the camera cannot see the tongue. So open your mouth, put the tongue out, choose only `TongueUp`, `TongueDown`, `TongueLeft`, `TongueRight` and similar parameters, and start.

:::

## Calibrate Max Pose

FoxyFace learns your **strongest** movements.

![The tab Calibrate Max Pose](/images/v2/calibration/AutoMax@2x.png)

1. Choose the parameters (1).
2. Press **Start Calibration** (2). The button is now called **Stop Calibration**.
3. Do all the chosen movements in any order: puff the cheeks, suck them, put the tongue out and move it. Do not use all your strength, a comfortable movement is enough.
4. Press **Stop Calibration**. The sound means that it is done.

:::warning

Do every movement that you have chosen. If you choose `CheekPuffLeft`, but do not puff the cheek, FoxyFace thinks that a calm cheek is your strongest movement. Then the cheek of the avatar puffs all the time.

:::

## Calibration Fail

This message appears if FoxyFace did not get any numbers:

- The camera does not see your face. Open the [preview of MediaPipe](/FoxyFace/ui/mediapipe/MediaPipe-Settings.md#how-do-i-open-the-mediapipe-preview).
- You have turned off the parameter in [Manual Calibration](/FoxyFace/ui/calibration/Manual-Calibration.md).
- You have chosen the cheeks or the tongue, but [Babble is off](/FoxyFace/ui/babble/Babble-Settings.md#use-babble-neural-network).

## It did not help

If, for example, the tongue still comes out by itself, change the number `Neutral` by hand: [Manual Calibration](/FoxyFace/ui/calibration/Manual-Calibration.md#one-parameter).
