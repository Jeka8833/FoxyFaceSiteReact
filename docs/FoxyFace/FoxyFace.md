---
title: FoxyFace
---

# FoxyFace

What do you want to do?

- [Install, update or uninstall FoxyFace](/FoxyFace/install-update-uninstall/Install-Update-Uninstall-FoxyFace.md)
- [Set up FoxyFace for the first time](/FirstSetup/FirstSetup.md)
- [Connect an app](/Programs/Programs.md)
- [Fix a problem](/Troubleshooting.md)

## Help for every window

![The six parts of the main window](/images/v2/main/Sections@2x.png)

1. [**Camera**](/FoxyFace/ui/camera/Camera-Settings.md): choose the camera, turn its picture.
2. [**MediaPipe**](/FoxyFace/ui/mediapipe/MediaPipe-Settings.md): finds your face, the eyes, the mouth and the head.
3. [**MPTongue**](/FoxyFace/ui/tongue/MediaPipe-Tongue-Settings.md): sees whether the tongue is out.
4. [**Babble**](/FoxyFace/ui/babble/Babble-Settings.md): sees the cheeks and the movements of the tongue. [Update it](/FoxyFace/ui/babble/Update-Babble-Model.md) if you see the sign ⚠️.
5. **Processing**: makes the numbers fit your face.
   - [Auto Calibration](/FoxyFace/ui/calibration/Auto-Calibration.md)
   - Settings: [Manual Calibration](/FoxyFace/ui/calibration/Manual-Calibration.md), [Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md)
6. [**Output**](/FoxyFace/ui/output/Output.md): sends the face to apps.
   - [Who moves your avatar?](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md)
   - [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md)
   - [Output Details](/Troubleshooting.md#report-a-problem)

And the menu at the top: [Tools and Help](/FoxyFace/ui/main/Main-Window.md), [Start Apps Automatically](/FoxyFace/ui/main/Start-Apps-Automatically.md).

## How it works

![The camera, three neural networks, processing, and the output to apps](/images/v2/diagrams/HowItWorks.svg)

Three neural networks look at the picture of your camera, and each of them knows its own part of the face. Two of them watch the tongue: MediaPipe Tongue sees whether it is out, and Babble sees where it moves:

![Which neural network sees which part of the face](/images/v2/diagrams/Trackers.svg)
