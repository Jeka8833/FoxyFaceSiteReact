---
title: MediaPipe Settings
---

# MediaPipe Settings

MediaPipe is the main neural network. It finds your face and sees the eyes, the brows, the mouth, the jaw and the head. MediaPipe Tongue and Babble work only if MediaPipe sees your face.

![Which neural network sees which part of the face](/images/v2/diagrams/Trackers.svg)

## How do I open the MediaPipe Settings?

Press **Settings** under the word **MediaPipe**.

![The button Settings of MediaPipe](/images/v2/main/OpenMediaPipeSettings@2x.png)

### How do I open the MediaPipe Preview?

Press **Preview** under the word **MediaPipe**.

![The button Preview of MediaPipe](/images/v2/main/OpenMediaPipePreview@2x.png)

Green points must lie on your face and move together with it:

![Green points on the face](/images/v2/mediapipe/MediaPipePreview@2x.png)

If you see "No image", MediaPipe does not find your face:

![The picture "No image"](/images/v2/mediapipe/NoImage@2x.png)

Look at [the light and the position of the camera](/FoxyFace/ui/camera/Camera-Settings.md#improving-the-quality-of-facial-tracking) and at [Width and Height](/FoxyFace/ui/camera/Camera-Settings.md#width-and-height).

### What are FPS and Latency?

**FPS** is how many pictures per second MediaPipe processes. **Latency** is how much time it needs from the camera to the result, in milliseconds. A smaller latency is better.

## Description of the options

![The options of MediaPipe](/images/v2/mediapipe/MediaPipeOptions@2x.png)

### Enable FPS Limit / Max FPS Limit

Limits the number of pictures per second (1). Use it if your computer is slow, for example if [Selfie Expression](/FoxyFace/ui/vrcft/headrotation/Setup-Selfie-Expression.md) lags. The smaller the number, the less smoothly the avatar moves.

### Min face detection / face presence / tracking confidence

How sure MediaPipe must be that it sees a face (2). Decrease the numbers only if the preview shows "No image", although the camera sees your face well. Google describes [every number](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker).

:::warning

These numbers work only after you press **Apply and Save** (4) and **start FoxyFace again**.

:::

### Smoothing

Removes trembling of everything that MediaPipe sees: the eyes, the brows, the mouth, the jaw and the head (3). The default is **Light**. Try **Strong** if the face still trembles. It works right after **Apply and Save** (4), you do not need to start FoxyFace again. [More about smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing).

### Try using GPU acceleration

This option is only on Linux and macOS. MediaPipe uses the video card if it can. If MediaPipe does not work, turn it off and start FoxyFace again.
