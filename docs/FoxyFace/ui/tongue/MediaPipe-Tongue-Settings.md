---
title: MediaPipe Tongue Settings
---

# MediaPipe Tongue Settings

This neural network answers only one question: is your tongue out? The movements of the tongue (up, down, left, right, roll) come from [Babble](/FoxyFace/ui/babble/Babble-Settings.md).

In the main window it is called **MPTongue**.

## How do I open the settings?

Press **Settings** under the word **MPTongue**.

![The button Settings of MPTongue](/images/v2/main/OpenTongueSettings@2x.png)

### How do I open the preview?

Press **Preview** under the word **MPTongue**.

![The button Preview of MPTongue](/images/v2/main/OpenTonguePreview@2x.png)

The preview shows what the neural network sees. FoxyFace cuts out your face and turns it, so that the eyes are always on one line:

![The window MediaPipe Tongue Preview](/images/v2/tongue/TonguePreview@2x.png)

## Description of the options

![The options of MediaPipe Tongue](/images/v2/tongue/TongueOptions@2x.png)

### Use MediaPipe Tongue neural network

Turns the neural network on or off (1). If it is off, `TongueOut` comes from Babble. Turn it off if your computer is slow.

### Image Padding

How much space is left around the face, in pixels of the camera (2). The tongue must fit into the picture, also when it is completely out.

![The same face with padding 0, 64 and 220](/images/v2/tongue/Padding@2x.png)

- The tongue does not fit into the picture? Increase **Bottom padding**.
- The face is too small in the picture? Decrease all three numbers.
- You sit very near to the camera or use a large [Width and Height](/FoxyFace/ui/camera/Camera-Settings.md#width-and-height)? Then the face has more pixels, so increase the numbers too.

### Neural Network Settings

They change only the speed (3). They are the same as [the settings of Babble](/FoxyFace/ui/babble/Babble-Settings.md#neural-network-settings).

### Smoothing

Removes trembling of `TongueOut` (4), the default is **Light**. If this neural network is off, `TongueOut` comes from Babble and has [the smoothing of Babble](/FoxyFace/ui/babble/Babble-Settings.md#smoothing). [More about smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing).

### Full Reset / Apply and Save

**Full Reset** (5) returns the default settings of this window. **Apply and Save** (6) applies your changes, nothing changes until you press it.

## Error messages

FoxyFace shows them in red in this window:

| Message                                  | What to do                                                                                                                                                  |
|------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------|
| The model is loading                     | Wait some seconds                                                                                                                                           |
| Fail to load model, check the console    | Choose the provider `CPUExecutionProvider`. If it helps, the problem is in the video card or its driver                                                      |
| Model crashed, check the console         | The same. If it does not help, [report the problem](/Troubleshooting.md#report-a-problem)                                                                    |

While the model does not work, FoxyFace takes the tongue from Babble.
