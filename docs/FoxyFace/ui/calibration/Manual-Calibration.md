---
title: Manual Calibration
---

# Manual Calibration

Here you can change every number of every part of the face. Try [Auto Calibration](/FoxyFace/ui/calibration/Auto-Calibration.md) first, usually it is enough.

## How do I open the Manual Calibration window?

Press **Settings** under the word **Processing**.

![The button Settings of Processing](/images/v2/main/OpenManualCalibration@2x.png)

## What is in the window

![The window Manual Calibration](/images/v2/calibration/ManualWindow@2x.png)

1. Three tabs: **Head Upper** has the eyes and the brows, **Head Bottom** the mouth, the jaw, the cheeks, the nose and the tongue, **Head Global** the position and the rotation of the head.
2. **Full Reset**: returns the default values of the whole window, also the result of Auto Calibration and all filters and curves.
3. **Apply and Save**: press it when you have changed something.

:::tip

Does the whole face tremble? You do not need this window, change the [Smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing) in the settings of the neural networks.

:::

## One parameter

The numbers below correspond to the numbers in the picture:

![The parts of one parameter](/images/v2/calibration/Parameter@2x.png)

1. **Name and value.** The number that the neural network gives now. Without a number the camera does not see your face. [Here is a picture for every movement](https://blendshaperouter.jeka8833.pp.ua/reference/shapes/).
2. **Source.** Which neural network gives the value:
   - **Auto**: FoxyFace chooses by itself, the brackets show what it has chosen.
   - **Disabled**: the parameter is off for all apps. If you want to turn it off only for one avatar, use [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md).
   - **MediaPipe**, **MediaPipe Tongue**, **Babble**: always this neural network. A gray one is turned off in its settings.
3. **[Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md)**: against trembling, and for the sensitivity.
4. **Neutral**: the value of your calm face. The avatar gets `0`.
5. **Max Positive**: the value of your strongest movement. The avatar gets `1`.
6. **Output**: what apps get. **Nothing** means that they get nothing: there is no face, or the neural network is off.
7. **The same as a bar.** It is the quickest way to see trembling.

Parameters with two directions, such as the eyes and the position of the head, also have **Max Negative**. There the avatar gets `-1`.

![From 0.12 to 0.65 becomes from 0 to 1](/images/v2/diagrams/Calibration.svg)

### How do I find the right numbers?

1. Make a calm face and look at the number (1). Write it into **Neutral**, or a little more.
2. Do the strongest movement and look at the number again. Write it into **Max Positive**, or a little less.
3. Press **Apply and Save**.

For example, the tongue comes out by itself, and `TongueOut` shows `0.2` while your mouth is closed. Set **Neutral** to `0.3`.

### Red text

| Text                      | What to do                                                                                      |
|---------------------------|-------------------------------------------------------------------------------------------------|
| **Collision with ...**    | Two parameters do the same, for example `CheekPuff` and `CheekPuffLeft`. Turn off one of them   |
| **Negative > Neutral**    | Make **Max Negative** smaller than **Neutral**                                                  |
| **Positive \< Neutral**   | Make **Max Positive** larger than **Neutral**                                                   |

## Head Global

![The tab Head Global](/images/v2/calibration/HeadGlobal@2x.png)

- **Center Head Rotation > Reset** forgets the center of the head from [Auto Calibration](/FoxyFace/ui/calibration/Auto-Calibration.md).
- **HeadPitch** is up and down, **HeadYaw** is left and right, **HeadRoll** is to the shoulder. They do not have Neutral and Max, you can calibrate them only automatically: choose `HeadRotation`.
- **HeadX**, **HeadY** and **HeadZ** are the position of the head. HeadX is turned off by default. Warudo and similar apps get the position only after you have calibrated its neutral pose.

:::warning

Few avatars in VRChat can turn the head this way. See [Head Rotation](/FoxyFace/ui/vrcft/headrotation/Head-Rotation.md).

:::
