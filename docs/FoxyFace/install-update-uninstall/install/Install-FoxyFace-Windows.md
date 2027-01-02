---
title: Install FoxyFace Windows
---

import GitHubDownload from '@site/src/components/GitHubDownload';

# Install FoxyFace Windows

To install the FoxyFace program, follow these steps in order:
1. Open the page of FoxyFace on GitHub:

   <GitHubDownload file="FoxyFace.zip"/>

   On GitHub press **FoxyFace.zip** in the list **Assets**, and the download starts:

   ![DownloadFoxyFace](/images/FoxyFace/install-update-uninstall/install/DownloadFoxyFace.png)

2. [Unzip](https://www.youtube.com/watch?v=r9hpiyzOOTY) the archive downloaded in *step 1* into any folder from which you feel comfortable running the program. The final result should look like this:<br />![UnzipedFoxyFaceResult](/images/FoxyFace/install-update-uninstall/install/UnzipedFoxyFaceResult.png)<br /><br />
3. Run the FoxyFace program.<br />![RunFoxyFace](/images/FoxyFace/install-update-uninstall/install/RunFoxyFace.png)<br /><br />
4. The first start can take a minute. This window means that everything is installed:

   ![The main window of FoxyFace](/images/v2/main/MainWindow@2x.png)

## What is next?

1. [Choose the camera and turn on OSC in VRChat](/FirstSetup/FirstSetup.md#step-2-choose-the-camera).
2. [Update the neural network Babble](/FoxyFace/ui/babble/Update-Babble-Model.md).

You do not need VRCFaceTracking, see [What's New in v2](/Whats-New.md#do-i-still-need-vrcfacetracking).

:::warning[You had FoxyFace v1?]

v2 does not support the settings of v1. Even if you move the old `config.json` to the right place, the result is not guaranteed. See [Update FoxyFace](/FoxyFace/install-update-uninstall/Update-FoxyFace.md#from-v1-to-v2).

:::

## Error 0xc06d007e or similar
![FoxyFaceCrash](/images/FoxyFace/install-update-uninstall/install/FoxyFaceCrash.png)<br />

This error is most likely related to the fact that you are using an **outdated version of Windows** (all versions below **Windows 10**.0.19041 (**20H1**) are considered outdated). To solve this problem, there is a version of FoxyFace called FoxyFace-CPU-Only. It will not use your graphics card's hardware acceleration but will instead use your CPU, which can put a very heavy load on your computer if it is not powerful enough.

To run FoxyFace on an outdated Windows version, follow these steps:
1. Open the page of FoxyFace on GitHub:

   <GitHubDownload file="FoxyFace-CPU-Only.zip"/>

   On GitHub press **FoxyFace-CPU-Only.zip** in the list **Assets**, and the download starts:

   ![FoxyFaceCpuOnly](/images/FoxyFace/install-update-uninstall/install/FoxyFaceCpuOnly.png)

2. Follow steps 2-4 from the guide above.

<br/>

## The program does not start

FoxyFace creates the file `latest.log` in its folder. [Send it to the developer](/Troubleshooting.md#report-a-problem), and we will find the reason.
