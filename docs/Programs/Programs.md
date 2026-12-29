---
title: Connect an App
---

# Connect an App

FoxyFace finds apps by itself. Just start the app that you need, in any order. Several apps can get your face at the same time.

![The camera, three neural networks, processing, and the output to five apps](/images/v2/diagrams/HowItWorks.svg)

| App                                              | What you have to do                                             | Protocol in the window [Output](/FoxyFace/ui/output/Output.md) |
|--------------------------------------------------|-----------------------------------------------------------------|----------------------------------------------------------------|
| [VRChat](/Programs/VRChat.md)                    | Turn on OSC in the game                                         | VRChat OSC protocol                                            |
| [ChilloutVR](/Programs/ChilloutVR.md)            | Turn on OSC in the game                                         | VRChat OSC protocol                                            |
| [Warudo](/Programs/Warudo.md)                    | Choose iFacialMocap as the face tracking                        | iFacialMocap protocol                                          |
| [Unreal Engine](/Programs/Unreal-Engine.md)      | Turn on a plugin, choose the subject `FoxyFace`                 | LiveLink protocol                                              |
| [VRCFaceTracking](/Programs/VRCFaceTracking.md)  | Install the module FoxyFaceVRCFTInterface                       | FoxyFace protocol                                              |

## My app is not in the list

Look into the settings of your app. FoxyFace can talk to it if it understands one of these:

- **iFacialMocap**: many apps for VTubers. Do the same as for [Warudo](/Programs/Warudo.md).
- **Live Link Face**: do the same as for [Unreal Engine](/Programs/Unreal-Engine.md).
- **MeowFace** or **Project Babble**: turn on the protocol with this name in the window [Output](/FoxyFace/ui/output/Output.md).

:::info

A VRChat avatar must be moved by only one app. If FoxyFace sees a second one, it asks [who moves your avatar](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md).

:::
