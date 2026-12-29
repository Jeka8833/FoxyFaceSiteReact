---
title: Output
---

# Output

This window shows which apps get your face. You usually only read it: FoxyFace finds apps and connects to them by itself.

## How do I open the Output window?

Press **Settings** under the word **Output**.

![The button Settings of the output](/images/v2/main/OpenOutput@2x.png)

### What is Status in the main window?

| Status         | Meaning                                                                            |
|----------------|------------------------------------------------------------------------------------|
| **Sending: 1** | Your face goes to one app. The number shows how many protocols are connected       |
| **Searching**  | FoxyFace waits until you start an app                                              |
| **Error**      | Something does not work, the window Output tells what                              |
| **Off**        | All protocols are turned off                                                       |

### What is PPS?

How many messages per second FoxyFace sends to all apps together. FoxyFace sends only what has changed, so the number is different all the time.

## What is in the window

![The parts of the window Output](/images/v2/output/Parts@2x.png)

1. **The most important thing in one line**: which app is connected.
2. **A protocol**: the language that an app understands. Turn off the ones that you do not want to use. If you are not sure, leave everything on.
3. **What happens now**, see the colors below.
4. **[Check Avatar](/FoxyFace/ui/output/Check-Avatar.md)**: moves the parts of the face one by one. The button appears when an app is connected.
5. **Settings**: the address of the app. You need it only if FoxyFace does not find the app by itself.
6. **Details for a Bug Report**: text for the developer, see [Report a problem](/Troubleshooting.md#report-a-problem).

### The color of the dot

| Dot       | Meaning                                                                                                   |
|-----------|-----------------------------------------------------------------------------------------------------------|
| ⚪ Empty  | FoxyFace waits for the app, or the protocol is off                                                        |
| 🟢 Green  | The app gets your face                                                                                    |
| 🟡 Yellow | Paused: you have chosen that [another app moves the avatar](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md) |
| 🔴 Red    | An error, the text next to the dot tells what is wrong                                                    |

## Which protocol for which app

| Protocol                  | Apps                                                                                          |
|---------------------------|-----------------------------------------------------------------------------------------------|
| **VRChat OSC protocol**   | [VRChat](/Programs/VRChat.md), [ChilloutVR](/Programs/ChilloutVR.md)                          |
| **FoxyFace protocol**     | [VRCFaceTracking](/Programs/VRCFaceTracking.md) with the module FoxyFaceVRCFTInterface        |
| **MeowFace protocol**     | VRCFaceTracking with the module MeowFace                                                      |
| **Babble protocol**       | [Resonite](/Programs/Resonite.md), VRCFaceTracking with a module of Project Babble            |
| **iFacialMocap protocol** | [Warudo](/Programs/Warudo.md) and many other apps for VTubers                                 |
| **LiveLink protocol**     | [Unreal Engine](/Programs/Unreal-Engine.md)                                                   |

:::note

The **Babble protocol** sends your face to other apps. It has nothing to do with the [neural network Babble](/FoxyFace/ui/babble/Babble-Settings.md) that finds your cheeks and tongue.

:::

## An app on another computer wants to get your face

FoxyFace does not send your face to other computers without your permission. If an app on another computer asks for it, you see this:

![The question about another computer](/images/v2/output/Allow@2x.png)

Press **Allow** only if you know this computer. FoxyFace remembers your answer.
