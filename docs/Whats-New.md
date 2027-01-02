---
title: What's New in v2
---

# What's New in v2

FoxyFace v2 moves your avatar in VRChat **by itself**. You do not need VRCFaceTracking and the module anymore.

![In v1 the face went through VRCFaceTracking, in v2 it goes directly to VRChat and other apps](/images/v2/diagrams/V1AndV2.svg)

## New functions

| What                                                                          | Why you need it                                                                                 |
|-------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------|
| [Direct connection to VRChat](/Programs/VRChat.md)                            | Turn on OSC, and the face moves. Nothing else to install                                        |
| [More apps](/Programs/Programs.md)                                            | ChilloutVR, Resonite, Warudo, Unreal Engine and VRCFaceTracking, several of them at once        |
| [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md)                           | Find the parts of the face that look bad on your avatar, and turn them off for this avatar only |
| [Replacing of missing movements](/FoxyFace/ui/output/Check-Avatar.md#when-a-parameter-is-off) | Your avatar cannot smile? FoxyFace builds the closest face from the movements that it has       |
| [Smoothing](/FoxyFace/ui/calibration/Filter-and-Curve.md#smoothing)           | Every neural network has its own level against trembling: Off, Light, Strong or your own numbers |
| [Filter and Curve](/FoxyFace/ui/calibration/Filter-and-Curve.md)              | Change the filter and the sensitivity of one part of the face, with a live plot                 |
| [Who moves your avatar?](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md)        | FoxyFace notices that two apps move one avatar, and asks what to do                             |
| [Start Apps Automatically](/FoxyFace/ui/main/Start-Apps-Automatically.md)     | Start VRChat, OBS or any other app together with FoxyFace                                       |
| [Help in every window](/FoxyFace/ui/main/Main-Window.md#help-in-every-window) | Press `F1` or the button **?**, and the page about this window opens                            |

## I used v1. Where is everything now?

:::warning[The settings of v1 are not supported]

v2 does not support the file `config.json` of v1, so set up FoxyFace again. Even if you move the old file to the right place, the result is not guaranteed. See [Update FoxyFace](/FoxyFace/install-update-uninstall/Update-FoxyFace.md#from-v1-to-v2).

:::

| In v1                                                         | In v2                                                                                                                       |
|---------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------|
| Category **VRCFT**                                            | Category [**Output**](/FoxyFace/ui/output/Output.md)                                                                         |
| VRCFT > Settings > **Connection**                             | Output > Settings > **FoxyFace protocol** > Settings, see [Manual connection](/Programs/VRCFaceTracking.md#manual-connection) |
| VRCFT > Settings > **Auto Run**                               | Menu Tools > [**Start Apps Automatically**](/FoxyFace/ui/main/Start-Apps-Automatically.md)                                    |
| Babble > Settings > **Mincutoff / Beta**                      | Babble > Settings > [**Smoothing**](/FoxyFace/ui/babble/Babble-Settings.md#smoothing) > Custom > One Euro                   |
| VRCFT > Settings > **Allow initialization of other modules**  | Removed, the module did not use it                                                                                          |
| File `config.json` next to `FoxyFace.exe`                     | File `configs/config.json`. The file of v1 is not supported                                                                 |

## Do I still need VRCFaceTracking?

Most people do not. You need it only if:

- VRChat works on [another computer](/FoxyFace/connection/Remoute-FoxyFace.md). This is temporary.
- VRCFaceTracking gets a part of your face from another device, for example the eyes from a VR headset.

If you leave VRCFaceTracking on, FoxyFace asks [who moves your avatar](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md). How to connect it: [VRCFaceTracking](/Programs/VRCFaceTracking.md).

:::tip

The documentation of the old version is still here: choose **v1** in the list of versions at the top of the page.

:::
