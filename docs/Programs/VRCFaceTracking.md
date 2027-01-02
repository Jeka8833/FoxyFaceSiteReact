---
title: VRCFaceTracking
---

# VRCFaceTracking

:::tip

For VRChat you do not need VRCFaceTracking, [FoxyFace talks to the game itself](/Programs/VRChat.md).

:::

You need this page if VRChat works on [another computer](/FoxyFace/connection/Remoute-FoxyFace.md), or if VRCFaceTracking gets a part of your face from another device.

## Installation

1. Install VRCFaceTracking:
   - **Windows:** [Steam](https://store.steampowered.com/app/3329480/VRCFaceTracking/)
   - **Linux and macOS:** [Install VRCFaceTracking Avalonia](/FirstSetup/Install-VRCFaceTracking-Avalonia.md)
2. [Install the module FoxyFaceVRCFTInterface](/FoxyFaceVRCFTInterface/install-update-uninstall/install/Install-Module-from-Module-Registry.md).
3. Start FoxyFace, then VRCFaceTracking.
4. If VRChat works on the same computer, FoxyFace asks [who moves your avatar](/FoxyFace/ui/output/Who-Moves-Your-Avatar.md). Choose **Only the VRCFaceTracking app moves the avatar**.

## Check the connection

In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The card **FoxyFace protocol** must have a green dot:

![VRCFaceTracking is connected](/images/v2/programs/CardVRCFT@2x.png)

VRCFaceTracking tells it too. Open its tab "Output":

![The tab Output of VRCFaceTracking](/images/OpenOutputTab.png)

You should see the message "`FoxyFace app is connected successfully!`".

![The message about the connection](/images/connect/FoxyFaceConnected.png)

:::info

The module waits for FoxyFace only 60 seconds. If FoxyFace was started later, start VRCFaceTracking again. You can [change this time](/FoxyFaceVRCFTInterface/config/settings/Description-of-the-configuration-parameters.md#searchfoxyfacetimeoutseconds).

:::

## Manual connection

You need it only if FoxyFace does not find VRCFaceTracking by itself.

1. Turn off all VPNs. If you do not know what a VPN is, skip this step.
2. Make your network private, so the Windows firewall does not block FoxyFace. Instructions for [Windows 10](https://www.lifewire.com/change-networks-to-private-on-windows-10-5185933) and [Windows 11](https://winaero.com/how-to-make-network-private-or-public-in-windows-11/).
3. Start VRCFaceTracking and open its tab "Output". From now on you have 60 seconds. If you are late, start VRCFaceTracking again.
4. Find the **IP addresses** (red) and the **port** (blue).

   ![The IP addresses and the port of VRCFaceTracking](/images/connect/manual/IpAndPortVRCFT.png)

5. In FoxyFace open Output > **FoxyFace protocol** > **Settings**. Choose **Use this address** (1), write one of the IP addresses (2) and the port (3).

   ![The address in the settings of the FoxyFace protocol](/images/v2/programs/ManualFoxyFace@2x.png)

6. Look at the tab "Output" of VRCFaceTracking. If it does not say "`FoxyFace app is connected successfully!`", try the next IP address.

:::note

For another computer FoxyFace writes "the app does not confirm it". This is normal: it sends the face, but cannot know whether somebody gets it.

:::

### I tried all IP addresses

Write `255.255.255.255`. This is **not recommended**, because FoxyFace then sends your face to every device in your local network. If this does not work either, a firewall blocks the connection.

### Read timeout

After this silence VRCFaceTracking thinks that FoxyFace is closed. You do not need to change it. A smaller number lets VRCFaceTracking close faster.

## Other modules

FoxyFace can also give your face to the modules **MeowFace** and **Project Babble**. Turn on the protocol with the same name in the window [Output](/FoxyFace/ui/output/Output.md). The FoxyFace module is better: it takes all movements of the face.
