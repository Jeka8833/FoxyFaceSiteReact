---
title: Remote FoxyFace
---

# Remote FoxyFace

The camera is on one computer, and VRChat works on another one. For now FoxyFace cannot connect directly to VRChat on another computer, so here you **do need VRCFaceTracking**.

:::info[This is a temporary solution]

FoxyFace connects to VRChat with the library [vrchat_osc](https://github.com/minetake01/vrchat_osc). The code that we need is already in its main branch, but it is not released yet. After the release FoxyFace will get an update, and you will not need VRCFaceTracking here.

:::

![FoxyFace on the computer with the camera sends the face to VRCFaceTracking on the computer with VRChat](/images/v2/diagrams/AnotherComputer.svg)

:::danger[IMPORTANT]

Both computers must be in the same local network (connected to the same router). Public Wi-Fi in a cafe or hostel **probably will not work**, because it does not let devices see each other.

:::

1. **Turn off all [VPNs](https://en.wikipedia.org/wiki/Virtual_private_network)** on both computers. When everything works, you can try to turn them on again.
2. Make the network private on both computers, so the Windows firewall does not block the connection. Instructions for [Windows 10](https://www.lifewire.com/change-networks-to-private-on-windows-10-5185933) and [Windows 11](https://winaero.com/how-to-make-network-private-or-public-in-windows-11/). Sometimes you have to restart the computer after that.
3. On the computer **with the camera** [install](/FoxyFace/install-update-uninstall/install/Install-FoxyFace.md) and start FoxyFace.
4. On the computer **with VRChat** [install VRCFaceTracking and the module](/Programs/VRCFaceTracking.md#installation), then start VRCFaceTracking.
5. On the computer **with the camera** open [Output](/FoxyFace/ui/output/Output.md) and press **Allow**. You need it only once.

   ![The question about another computer](/images/v2/output/Allow@2x.png)

6. The module waits only 60 seconds. If you were late, start VRCFaceTracking again.
7. [Check the connection](/Programs/VRCFaceTracking.md#check-the-connection).

The question does not appear? Do the [manual connection](/Programs/VRCFaceTracking.md#manual-connection).
