---
title: VRChat
---

# VRChat

1. In the game open the round menu, then **Options** > **OSC** > **Enabled**.

   ![OSC in the round menu of VRChat](/images/guide/OSC.png)

2. Wear an avatar with face tracking and turn on its switches of face tracking.

   ![Switches of face tracking in the menu of an avatar](/images/guide/VrcftOptions.png)

3. In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The first card must have a green dot:

   ![VRChat is connected](/images/v2/programs/CardVRChat@2x.png)

It does not matter what you start first, FoxyFace or VRChat. When you change the avatar, FoxyFace notices it.

## What does the card say?

### Waiting for the game

![FoxyFace waits for VRChat](/images/v2/programs/CardVRChatWaiting@2x.png)

VRChat does not work, or OSC is off. If OSC is on, turn it off and on again.

### This avatar has no face tracking

![The avatar has no face tracking](/images/v2/programs/CardNoFace@2x.png)

FoxyFace sees VRChat, but this avatar has nothing that it could move. Take [another avatar](https://youtu.be/aitYy5H9YTM). If you are sure that the avatar has face tracking, open the round menu, **Options** > **OSC** > **Reset Config**, and put the avatar on again.

## Which avatars work

- Avatars made for VRCFaceTracking. FoxyFace knows the new parameters (`v2/JawOpen`) and the old ones (`JawOpen`).
- Avatars with the eye and face tracking of VRChat itself. For them look into the settings of the game, **Tracking & IK**: the switches "Disable Eye Look Tracking", "Disable Eye Lid Tracking" and "Disable Face Tracking" must be off.

## Good to know

- **Close other apps that send a face**, for example VRCFaceTracking. With two of them [the face shakes](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md).
- **FoxyFace and VRChat must work on the same computer.** This is temporary. For two computers see [Remote FoxyFace](/FoxyFace/connection/Remoute-FoxyFace.md).
- **Every avatar has its own settings.** What you turn off in [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md) is off only for this avatar.
- Do you want to turn the head too? See [Head Rotation](/FoxyFace/ui/vrcft/headrotation/Head-Rotation.md).
