---
title: Unreal Engine
---

# Unreal Engine

For Unreal Engine FoxyFace looks like the iPhone app Live Link Face.

1. In the editor turn on the plugin **Apple ARKit Face Support** and start the editor again. Projects for MetaHumans already have it.
2. In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The card **LiveLink protocol** must have a green dot:

   ![Unreal Engine is connected](/images/v2/programs/CardUnreal@2x.png)

3. In the editor open the window **Live Link**. The name `FoxyFace` appears there.
4. Choose `FoxyFace` as the subject of the face of your character. For a MetaHuman use the blueprint `ABP_MH_LiveLink`.

## Settings

![The address and the subject name](/images/v2/programs/SettingsUnreal@2x.png)

1. **Address**: where the editor works. For another computer write its IP address instead of `127.0.0.1`, and allow the port in its firewall.
2. **Subject name**: how the face is called in the editor. Two apps must not use the same name, otherwise the face jumps between them.

## Good to know

- The head moves, but the face does not? Look whether the head of the MetaHuman has its DNA asset.
- Live Link Face has the rotation of the head, but not its position.
