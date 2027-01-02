---
title: Setup Selfie Expression
---

# Setup Selfie Expression

Selfie Expression and FoxyFace need the same camera, but usually only one app can use a camera. So first share the camera between the two apps, and then choose it in both of them.

## Step 1. Share the camera

Choose your Windows. **You need only one of these ways.**

| Your system                                  | What to do                                               |
|----------------------------------------------|----------------------------------------------------------|
| **Windows 11**                               | [Turn on one setting](#windows-11), no other apps needed |
| **Windows 10**                               | [Use OBS](#windows-10)                                   |
| **Windows 11**, but there is no such setting | [Use OBS](#windows-10)                                   |

### Windows 11

You need Windows 11 24H2 (build 26100.3323) or later. To see your version, press `Win` + `R`, type `winver` and press `Enter`.

1. Close FoxyFace and VRChat.
2. Open the Windows **Settings** > **Bluetooth & devices** (1) > **Cameras** (2).

   ![Bluetooth and devices, then Cameras in the settings of Windows 11](/images/v2/windows/OpenCameras.png)

3. Choose your camera in the list **Connected cameras**.

   ![A camera in the list Connected cameras](/images/v2/windows/ChooseCamera.png)

4. Find **Advanced camera options** and press **Edit**.
5. Turn on **Allow multiple apps to use camera at the same time** and press **Apply**.

Now go to [Step 2](#step-2-choose-the-camera-in-vrchat). It is also shown in [this video](https://www.youtube.com/watch?v=n7R47ll415Q).

:::note[There is no such setting?]

Install all updates of Windows and look again. Not every camera supports it. If the setting is still not there, [use OBS](#windows-10).

:::

### Windows 10

Windows 10 does not have this setting. The free app OBS takes the picture of your camera and gives it to both apps as **OBS Virtual Camera**.

1. Close FoxyFace and VRChat.
2. Install [OBS](https://obsproject.com/), here is [a video](https://www.youtube.com/watch?v=QGxdTGhhJyI). You need only the installation from it.
3. Add your camera to the scene in OBS, here is [a video](https://www.youtube.com/watch?v=fj-ZWr37wFU). Is your camera a phone? See [Connect DroidCam](/FoxyFace/connection/Connect-DroidCam.md).
4. Press **Start Virtual Camera** in OBS, here is [the guide of OBS](https://obsproject.com/kb/virtual-camera-guide).

Do not close OBS while you play. Start the virtual camera again every time before you start VRChat and FoxyFace.

## Step 2. Choose the camera in VRChat

1. Start VRChat and press `Esc`. In the menu press the gear (1), then the button with the arrows (2). The big settings window opens.

   ![The gear and the button that opens the big settings window](/images/v2/vrchat/OpenSettings.png)

2. Scroll the list on the left and open **Tracking & IK** (1).
3. Turn on **Enable Selfie Expression** (2). If you want to move the hands too, also turn on **Selfie Expression Also Moves Hands**.
4. Press **Change Webcam Device** (3).

   ![Tracking and IK, Enable Selfie Expression and Change Webcam Device](/images/v2/vrchat/SelfieExpression.png)

5. Choose the camera and close the list:
   - **Windows 11**: your usual camera (1).
   - **OBS**: **OBS Virtual Camera** (2).

   ![The list of cameras in VRChat](/images/v2/vrchat/ChangeWebcam.png)

6. In the same window scroll down a little and turn on three switches. FoxyFace moves the eyes and the face, so VRChat must not do it too:
   - **Disable Eye Look Tracking** (1).
   - **Disable Eye Lid Tracking** (2).
   - **Disable Face Tracking** (3).

   ![Three switches that turn off the eyes and the face in VRChat](/images/v2/vrchat/DisableTracking.png)

   Does your avatar use the eye and face tracking of VRChat itself? Then leave these switches off, see [which avatars work](/Programs/VRChat.md#which-avatars-work).

Close the menu and move your head: the avatar must repeat it. If the avatar looks to the side, look straight at the screen and press **Recenter** in **Tracking & IK**. If the game became slow, choose a lower **Selfie Expression Quality Level** there.

## Step 3. Choose the camera in FoxyFace

1. Start FoxyFace and press **Settings** under the word **Camera**.

   ![The button Settings of the camera](/images/v2/main/OpenCameraSettings@2x.png)

2. Choose the camera (1) and press **Apply and Save** (2):
   - **Windows 11**: the same camera as in VRChat.
   - **OBS**: **[DSHOW] OBS Virtual Camera**, as in the picture.

   ![OBS Virtual Camera in the list of FoxyFace](/images/v2/camera/SelectOBS@2x.png)

3. Open the [Camera Preview](/FoxyFace/ui/camera/Camera-Settings.md#open-camera-preview-when-you-set-up-the-camera). You must see yourself. With OBS the picture must be the same as in OBS.

Done: VRChat turns the head and moves the hands, and FoxyFace moves the face. If something moves that you do not want, turn it off in the menu of the avatar, in the settings of Selfie Expression or in [Check Avatar](/FoxyFace/ui/output/Check-Avatar.md).
