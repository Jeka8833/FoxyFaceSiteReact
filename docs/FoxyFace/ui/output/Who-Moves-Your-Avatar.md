---
title: Who Moves Your Avatar?
---

# Who Moves Your Avatar?

FoxyFace opens this window when it sends your face to VRChat and to one more app, for example to VRCFaceTracking. If this app moves the avatar too, the avatar gets two different faces at once and shakes.

![Two apps at once: the face shakes. Three ways to solve it](/images/v2/diagrams/WhoMovesTheAvatar.svg)

## What should I choose?

![The three answers](/images/v2/output/ConflictParts@2x.png)

1. **Only the FoxyFace app moves the avatar.** Choose this if you are not sure. FoxyFace does not send your face to the other app anymore, and turns off its protocol in the window [Output](/FoxyFace/ui/output/Output.md).
2. **Only the other app moves the avatar.** Choose this if you have set up the other app for it, for example [VRCFaceTracking](/Programs/VRCFaceTracking.md) gets your eyes from a headset. FoxyFace does not send your face to VRChat until you close this app.
3. **Send to both apps.** Choose this if the other app does not touch VRChat, for example Warudo shows another character on your stream.

## I want to change my answer

FoxyFace remembers the answer. Open [Output](/FoxyFace/ui/output/Output.md) and press **Choose Again**.

![The button Choose Again](/images/v2/output/ChooseAgain@2x.png)

Is there no such button? Then only one app is connected. If you have chosen the first answer, turn on the protocol of the other app again, and FoxyFace asks once more.
