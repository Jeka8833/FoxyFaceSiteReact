---
title: Warudo and Other Apps for VTubers
---

# Warudo and Other Apps for VTubers

Many of these apps understand the iPhone app iFacialMocap. For them FoxyFace looks like such an iPhone, so **you do not need an iPhone**.

## On the same computer

1. In Warudo choose **iFacialMocap** as the face tracking of your character. [The page of Warudo](https://docs.warudo.app/docs/mocap/ifacialmocap) tells more, skip everything about the phone.
2. In FoxyFace open [Output](/FoxyFace/ui/output/Output.md). The card **iFacialMocap protocol** must have a green dot:

   ![Warudo is connected](/images/v2/programs/CardWarudo@2x.png)

3. Look straight ahead and calibrate the face in Warudo: **Character** > **Motion Capture** > **Quick Calibration**.

## On another computer

1. In FoxyFace open the settings of the card and choose **On another device** (1).

   ![The address "On another device"](/images/v2/programs/OtherDeviceWarudo@2x.png)

2. FoxyFace shows the IP address of this computer (2). Write it in the other app, where it asks for the IP address of the iPhone.
3. Press **Allow** in the window Output.

   ![The button Allow](/images/v2/output/Allow@2x.png)

If this does not work, choose **Use this address** and write the IP address and the port of the other computer. The port is usually `49983`.

## Good to know

- Warudo turns the character back to the middle some seconds after your head went to the side. This is not an error, Warudo does it by itself.
- The character needs the 52 ARKit blend shapes. Without them only the head moves.
