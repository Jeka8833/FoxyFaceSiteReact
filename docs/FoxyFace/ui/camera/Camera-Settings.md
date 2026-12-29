---
title: Camera Settings
---

# Camera Settings

## How do I open the Camera Settings?

Press **Settings** under the word **Camera**.

![The button Settings of the camera](/images/v2/main/OpenCameraSettings@2x.png)

### Open Camera Preview when you set up the camera

The preview shows the picture of the camera, so you see at once if something is wrong. Press **Preview** under the word **Camera**.

![The button Preview of the camera](/images/v2/main/OpenCameraPreview@2x.png)

![The window Camera Preview](/images/v2/camera/CameraPreview@2x.png)

The title of the window shows the real size of the picture.

### What is FPS in the Camera category?

How many pictures per second your camera gives. About 30 is good. Some cameras give fewer pictures if you increase the size of the picture or if the room is dark.

## Description of the options

![The options of the camera](/images/v2/camera/CameraOptions@2x.png)

1. [Manual Camera Selection](#manual-camera-selection)
2. [The list of cameras](#camera-selection)
3. [Width and Height](#width-and-height)
4. [Turn the picture](#vertical-flip-horizontal-flip-and-rotate-90-degree)
5. **Camera Restart**: starts the camera again. Use it if the picture froze or you connected the camera again. It also reads the list of cameras again.
6. **Apply and Save**: nothing changes until you press it.

### Camera Selection

Open the list, choose the camera and press **Apply and Save**.

![The list of cameras](/images/v2/camera/CameraSelection@2x.png)

The word in the brackets, for example `[DSHOW]`, is the way in which FoxyFace talks to the camera. The same camera can be in the list several times. If one of them does not work, try another one.

### Vertical Flip, Horizontal Flip and Rotate 90 Degree

They turn the picture. Your face in the preview must not be upside down.

![What every check box does with the picture](/images/v2/camera/FlipAndRotate@2x.png)

If you close the left eye and the avatar closes the right one, turn on or off **Horizontal Flip**.

### Width and Height

The size of the picture that FoxyFace asks from the camera. `640` x `480` is enough for most people.

**Keep the proportions of your camera.** Otherwise the picture is squeezed, and the neural network finds your face badly or does not find it at all.

![The right picture and two squeezed ones](/images/v2/camera/Proportions@2x.png)

You do not know what your camera can do? [This website](https://webcamtests.com/resolution) shows it.

### Manual Camera Selection

:::tip

Leave it off. It is only for people who want to use a video file or a camera in the network.

:::

![A network camera](/images/v2/camera/ManualCamera@2x.png)

1. Turn on **Manual Camera Selection**.
2. Choose how to open the video. `FFMPEG` opens files and addresses in the network: MP4, AVI, MKV, MOV, FLV, WMV, WebM, RTSP, HTTP, HTTPS, HLS, RTMP, RTMPS, UDP, RTP, SRT and more.
3. Write the path to the file, the address or the number of the camera.

## Improving the quality of facial tracking

![One good picture and three bad ones](/images/v2/camera/GoodAndBad@2x.png)

1. **Light.** Put a lamp in front of you, not behind you. The light from the monitor is not enough.
2. **The whole face.** The camera must see your face all the time, from the forehead to the chin.
3. **Position.** The best place is in the middle above or below the monitor. If you cannot move the camera, leave it where it is, FoxyFace also works from the side.
4. **Distance.** If you sit far away and your face is smaller than 256 pixels, increase [Width and Height](#width-and-height).

Then open the preview of [MediaPipe](/FoxyFace/ui/mediapipe/MediaPipe-Settings.md). The green points must follow your eyes and your mouth exactly:

![Green points lie on the face](/images/v2/mediapipe/MediaPipePreview@2x.png)

### Is a larger picture better?

Not always. Sometimes the points are more exact with a small picture. Try several sizes and look at the points and at FPS of MediaPipe. If you must choose, exact points are more important than a high FPS.
