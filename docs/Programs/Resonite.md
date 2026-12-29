---
title: Resonite
---

# Resonite

Resonite understands Project Babble without mods. For Resonite FoxyFace looks like Project Babble, so **you do not need to install Project Babble**.

1. In Steam open **Resonite** > **Properties** > **Launch Options** and write:

   ```
   -ForceBabble
   ```

   Without it Resonite may not listen, because it does not see the app Project Babble.

2. Start Resonite. In its settings open **Devices** > **Project Babble**. The port must be `8888`. If there is no such part in the settings, Resonite did not start with `-ForceBabble`.
3. In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The card **Babble protocol** must be on and have a green dot.
4. Wear an avatar with face tracking.

:::note

We have not tried FoxyFace with Resonite ourselves yet. Does something not work? [Tell us](/Troubleshooting.md#report-a-problem).

:::

## Good to know

- **Close VRCFaceTracking with the module of Project Babble, and Baballonia.** They use the same port or send the face too.
- **Resonite works on another computer?** In FoxyFace open the **Settings** of the card **Babble protocol** and write the IP address of that computer instead of `127.0.0.1`, for example `192.168.0.10:8888`. Allow the port in the firewall of that computer.
