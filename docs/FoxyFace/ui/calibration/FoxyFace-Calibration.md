---
title: Calibration
---

# Calibration

Every face is different. For one person a closed mouth is `0.0`, for another one `0.12`. Calibration tells FoxyFace where **your** calm face is and where your strongest movement is.

![From 0.12 to 0.65 becomes from 0 to 1](/images/v2/diagrams/Calibration.svg)

## Which one do I need?

- **[Auto Calibration](/FoxyFace/ui/calibration/Auto-Calibration.md)**. Start with it. You sit still for some seconds, then move your face. This is enough for most people.
- **[Manual Calibration](/FoxyFace/ui/calibration/Manual-Calibration.md)**. Write the numbers yourself, choose another neural network for a parameter or turn the parameter off.
- **[Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md)**. Remove trembling of one part of the face, make a movement stronger or weaker. If the whole face trembles, change the [Smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing) of the neural networks.

## What happens with a number

![A neural network, Neutral and Max, a filter, a curve, apps](/images/v2/diagrams/ValueChain.svg)

Everything on this way works for all apps. If one movement looks bad only on one avatar, use [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md) instead.
