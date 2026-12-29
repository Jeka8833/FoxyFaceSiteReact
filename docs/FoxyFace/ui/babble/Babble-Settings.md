---
title: Babble Settings
---

# Babble Settings

Babble is the neural network from [Project Babble](https://github.com/Project-Babble/ProjectBabble). FoxyFace uses it for the cheeks (puff and suck) and for the movements of the tongue.

## How do I open the Babble Settings?

Press **Settings** under the word **Babble**. The sign ⚠️ means that you should [update the model](/FoxyFace/ui/babble/Update-Babble-Model.md).

![The button Settings of Babble](/images/v2/main/OpenBabbleSettings@2x.png)

### How do I open the Babble Preview?

Press **Preview** under the word **Babble**.

![The button Preview of Babble](/images/v2/main/OpenBabblePreview@2x.png)

The preview shows what the neural network sees, only the lower part of the face without colors:

![The window Babble Camera Preview](/images/v2/babble/BabblePreview@2x.png)

### What are FPS and Latency?

**FPS** is how many pictures per second Babble processes. **Latency** is how much time it needs from the camera to the result, in milliseconds.

## Description of the options

![The options of Babble](/images/v2/babble/BabbleOptions@2x.png)

:::warning

Do not forget to press **Apply and Save** (6).

:::

### Use Babble neural network

Turns Babble on or off (1). If it is off, the cheeks do not puff and the tongue goes only in and out. Turn it off if your computer is slow and you do not need them.

### Max head up-down / left-right rotation degree

Babble makes mistakes if you look far to the side. If your head is turned more than by these angles (2), Babble waits until you look at the camera again.

:::info

The preview of Babble shows "No image", but the preview of MediaPipe works? Then these angles are too small for the place of your camera. Increase them.

:::

### Custom Babble Model Path

The file with the neural network (3). See [Update Babble Model](/FoxyFace/ui/babble/Update-Babble-Model.md). The button **Reset Model Path** returns the old model that comes with FoxyFace.

### Neural Network Settings

They change only the speed (4). Leave the default values if everything works.

| Option            | Meaning                                                                                                                                                                                                                  |
|-------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **CPU Wait Spin** | The processor does not sleep between two pictures. The latency can become a little smaller, but the processor has [more work](https://onnxruntime.ai/docs/performance/tune-performance/threading.html#thread-spinning-behavior) |
| **Provider**      | What does the calculation. `Auto` is the best choice for almost everybody                                                                                                                                                |
| **GPU Device ID** | Which video card to use if you have several: `0` is the first one, `1` the second one                                                                                                                                    |
| **CPU Threads**   | How many threads of the processor to use. It is important only without a video card                                                                                                                                      |

The list of providers depends on your computer:

| Provider                  | Works on                                              |
|---------------------------|-------------------------------------------------------|
| `DmlExecutionProvider`    | A video card on Windows, NVIDIA, AMD or Intel         |
| `CUDAExecutionProvider`   | A video card from NVIDIA on Linux                     |
| `ROCMExecutionProvider`   | A video card from AMD on Linux                        |
| `CoreMLExecutionProvider` | macOS                                                 |
| `CPUExecutionProvider`    | The processor. It works everywhere, but it is slower  |

### Full Reset

Returns the default settings of this window (5), the path to the model too.

## Where are Mincutoff and Beta?

In v1 this window had a filter against trembling. Now every part of the face has its own filter, not only the cheeks and the tongue: [Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md).
