---
title: Connect an App
---

# Connect an App

FoxyFace finds apps by itself. Just start the app that you need, in any order. Several apps can get your face at the same time.

![The camera, three neural networks, processing, and the output to apps](/images/v2/diagrams/HowItWorks.svg)

| App                                                                                               | What you have to do                                       | Protocol in the window [Output](/FoxyFace/ui/output/Output.md) |
|---------------------------------------------------------------------------------------------------|-----------------------------------------------------------|----------------------------------------------------------------|
| [VRChat](/Programs/VRChat.md)                                                                     | Turn on OSC in the game                                   | VRChat OSC protocol                                            |
| [ChilloutVR](/Programs/ChilloutVR.md)                                                             | Turn on OSC in the game                                   | VRChat OSC protocol                                            |
| [Resonite](/Programs/Resonite.md) *                                                               | Add one launch option in Steam                            | Babble protocol                                                |
| [Warudo](/Programs/Warudo.md)                                                                     | Choose iFacialMocap as the face tracking                  | iFacialMocap protocol                                          |
| [VSeeFace](https://www.vseeface.icu/) *                                                           | Turn on the iFacialMocap receiver in the general settings | iFacialMocap protocol                                          |
| [VNyan](https://suvidriel.itch.io/vnyan) *                                                        | Choose iFacialMocap as the face tracking                  | iFacialMocap protocol                                          |
| [VMagicMirror](https://malaybaku.github.io/VMagicMirror/en/docs/external_tracker_ifacialmocap/) * | Turn on External Tracker, choose iFacialMocap             | iFacialMocap protocol                                          |
| [Unreal Engine](/Programs/Unreal-Engine.md)                                                       | Turn on a plugin, choose the subject `FoxyFace`           | LiveLink protocol                                              |
| [Blender](https://github.com/shun126/livelinkface_arkit_receiver) *                               | Install the add-on LiveLinkFace ARKit Receiver            | LiveLink protocol                                              |
| [Godot](https://digitalproduction.com/2025/12/01/godot-arkit-facial-mocap-without-the-detour/) *  | Install the plugin GodotARKit                             | LiveLink protocol                                              |
| [VRCFaceTracking](/Programs/VRCFaceTracking.md)                                                   | Install the module FoxyFaceVRCFTInterface                 | FoxyFace protocol                                              |

\* The app understands this protocol, so it should work, but we have not tried it with FoxyFace yet.

## My app is not in the list

Look into the settings of your app. FoxyFace can talk to it if it understands one of these. The apps with * are set up the same way:

- **iFacialMocap**: many apps for VTubers. Do the same as for [Warudo](/Programs/Warudo.md). If the app asks for the IP address of the iPhone, write `127.0.0.1`.
- **Live Link Face**: do the same as for [Unreal Engine](/Programs/Unreal-Engine.md). The app must listen on the port `11111`, or change the [address in FoxyFace](/Programs/Unreal-Engine.md#settings).
- **Project Babble**: do the same as for [Resonite](/Programs/Resonite.md).
- **MeowFace**: turn on the protocol with this name in the window [Output](/FoxyFace/ui/output/Output.md).

For iFacialMocap and Live Link Face the character needs the 52 ARKit blend shapes, otherwise only the head moves.

:::info

A VRChat avatar must be moved by only one app. If FoxyFace sees a second one, it asks [who moves your avatar](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md).

:::
