---
title: Check Avatar
---

# Check Avatar

Some parts of the face can look bad on your avatar: the author made a mistake, or the movement looks strange. In this window FoxyFace moves the parts one by one, **without the camera**. You look at the avatar and turn off what you do not like.

Your choice is saved **for this avatar only**.

:::warning[Do not skip this step]

This is one of the most important steps if you want a perfect result. **Every avatar has something that you have to turn off**. Do the check for every avatar that you wear.

:::

## How to check

1. Put on the avatar in the game. Open [Output](/FoxyFace/ui/output/Output.md) and press **Check Avatar**. For other apps the button is called **Check**.

   ![The button Check Avatar](/images/v2/output/CheckAvatarButton@2x.png)

2. Press **Start**.

   ![The button Start](/images/v2/output/CheckStart@2x.png)

3. Look at the face of the avatar. FoxyFace moves one part and asks about it (1). In this picture it opens and closes the mouth.

   ![The question about one parameter](/images/v2/output/CheckQuestion@2x.png)

4. Does it look good? Press **Yes, Next** (2). Does it not move or look bad? Press **No, Turn It Off** (3).

**Back** returns to the previous part, **Stop** ends the check. You can go on later: select a parameter in the list, and the check starts from it.

:::tip

A mirror in the game helps a lot. In VRChat you can also use the camera of the game.

:::

## Turn off only one half

Some parameters have two sides, for example "puff the cheek" and "suck the cheek". Open the parameter with the arrow and turn off only one side (1). A parameter that is completely off has the state **Off** (2).

![A half of a parameter is off](/images/v2/output/CheckHalf@2x.png)

The button **Test** moves only this parameter, also if it is off.

## Advanced

:::info

You almost never need these settings.

:::

![Advanced settings](/images/v2/output/CheckAdvanced@2x.png)

### When a parameter is off

What the avatar does instead of the movement that you have turned off (2):

![You smile. The avatar repeats it with other shapes, or does not smile](/images/v2/diagrams/ParameterIsOff.svg)

FoxyFace does the same if your avatar never had this movement. The setting works for the parameters that you turn off after you have changed it.

### Calculation

How FoxyFace finds the face for your avatar (3):

| Calculation                   | Moves softly    | Replaces missing movements | When to use it                                    |
|-------------------------------|-----------------|----------------------------|---------------------------------------------------|
| **Closest face, smooth**      | yes             | yes                        | Almost always. It is the default                  |
| **Closest face, exact**       | no, it can jump | yes                        | For a recording, if exactness is more important   |
| **Every parameter by itself** | yes             | no                         | To compare the result with another program         |

### Speed limit and Additional speed

They work only for "Closest face, smooth" (4).

- **Speed limit**: how many times faster than your face the avatar can move. Good values are from `1.0` to `1.5`. Below `1.0` the avatar blinks too late.
- **Additional speed**: the speed that is always allowed, also when your face does not move. A smaller number is calmer, but the avatar reacts later.

### Reset All Choices

Turns on all parameters of this avatar and returns the default calculation (5).

## Where is it saved?

Every avatar has its own file in the folder `configs/vrchat`. The menu [Tools > Open Settings Folder](/FoxyFace/ui/main/Main-Window.md#menu-tools) opens it. [Reset All Settings](/FoxyFace/ui/main/Main-Window.md#reset-all-settings) does not delete these files.
