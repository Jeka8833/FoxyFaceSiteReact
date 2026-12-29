---
title: ChilloutVR
---

# ChilloutVR

ChilloutVR speaks the same language as VRChat, so in FoxyFace it has the same card.

1. In ChilloutVR open **Settings** > **OSC** and turn it on. It is off by default.
2. Wear an avatar with face tracking. If the avatar has a switch for face tracking, turn it on.
3. In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The first card must show ChilloutVR:

   ![ChilloutVR is connected](/images/v2/programs/CardChilloutVR@2x.png)

## VRChat and ChilloutVR at the same time

Both games want the network port 9000, and the second one starts without OSC. Start ChilloutVR with another port, in Steam: **Properties** > **Launch Options**:

```
--osc-listener-port=9010
```

FoxyFace learns the new port from the game. We have tried both games at once, and everything works.
