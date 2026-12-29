---
title: Filter and Curve
---

# Filter and Curve

The camera is not perfect, and the numbers tremble even if you sit still. A **filter** removes the trembling. A **curve** makes a movement stronger, weaker or turns it over.

## Global Smoothing

**Start with it.** It works for the whole face at once. Open [Manual Calibration](/FoxyFace/ui/calibration/Manual-Calibration.md) and look at the bottom of the window:

![The list Global Smoothing](/images/v2/calibration/GlobalSmoothing@2x.png)

- **Off**: no delay, but the face can tremble.
- **Light**: removes small trembling, you will hardly notice the delay. The default.
- **Strong**: a very calm face, but small movements get lost. Try it if the face still trembles.

You need the rest of this page only if one part of the face still behaves badly.

## Filter and curve of one parameter

Press **Filter and Curve** next to the parameter.

![The button Filter and Curve](/images/v2/calibration/OpenFilter@2x.png)

![The parts of Filter and Curve](/images/v2/calibration/FilterAndCurve@2x.png)

1. The button shows **(Changed)** if the parameter has its own settings.
2. The kind of the [filter](#which-filter).
3. The last 5 seconds: the gray line is your face, the blue line is what apps get.
4. A ready [curve](#curve).
5. The curve itself. The white point shows your face at this moment.
6. **Reset** returns the default settings of this parameter, **Copy to...** [gives them to other parameters](#copy-to-other-parameters).

Everything works at once. Press **Apply and Save** at the bottom of the window to save it.

## Which filter?

The same movement of the mouth with three filters:

![Off, Noise Filter and One Euro on the same movement](/images/v2/calibration/FilterComparison@2x.png)

| Filter               | When to use it                                                                          |
|----------------------|-----------------------------------------------------------------------------------------|
| **Global Smoothing** | The same as for the whole face. The default                                             |
| **Off**              | The parameter must react at once, trembling does not matter                             |
| **Noise Filter**     | **The best choice for almost everything**: the eyes, the mouth, the brows               |
| **One Euro**         | For slow movements that must be very smooth, for example the head and the eyes          |

### Noise Filter

It has only one number, **Threshold**. FoxyFace thinks that smaller movements are trembling.

Hold your face still and look at the gray line. A good threshold is 1.5 to 2 times its height. For example, the line goes from `0.10` to `0.12`, so its height is `0.02`. Set the threshold to `0.03`.

### One Euro

- **Minimum cutoff**: smaller is smoother, but the avatar is later.
- **Beta**: larger is less delay in quick movements.
- **Derivative cutoff**: larger notices the beginning of a movement sooner. Usually you do not change it.

First set Beta to `0`, hold your face still and decrease Minimum cutoff until the line does not tremble. Then move quickly and increase Beta until the delay is small enough. You can play with this filter [on the website of its author](https://gery.casiez.net/1euro/).

## Curve

The curve decides what the avatar gets (from the bottom to the top) for the movement of your face (from the left to the right).

![Seven ready curves](/images/v2/calibration/Curves@2x.png)

| Curve          | What it does                                                                                       |
|----------------|----------------------------------------------------------------------------------------------------|
| **Straight**   | Changes nothing. The default                                                                       |
| **Dead Zone**  | Ignores small values. Use it if a calm cheek is always a little puffed                             |
| **Fast Start** | A small movement is already visible. Use it if the avatar hardly smiles                            |
| **Slow Start** | A small movement is almost invisible. Use it if the avatar reacts too strongly                     |
| **S-Curve**    | Calm near a calm face and near the strongest movement, quick in the middle                         |
| **Switch**     | Only yes or no. Use it for the tongue: it is either in or out                                      |
| **Inverted**   | The other way round                                                                                |

### Your own curve

- **Move** a point with the left mouse button.
- **Add** a point with a double click.
- **Remove** a point with the right mouse button.

## Copy to other parameters

You have set up the left side of the mouth? Do not repeat everything for the right one. Press **Copy to...**

![The window Copy Settings](/images/v2/calibration/CopySettings@2x.png)

1. Choose what to copy.
2. This button chooses the same part on the other side of the face. You can also choose any parameters in the list.
3. Press **Copy**.

## The head and the eyes

The rotation of the head and the direction of an eye have one filter for all directions. So `HeadYaw` shows "Filter: See HeadPitch", open the filter there. They do not have a curve, but they have **Sensitivity**: `1` is the angle as it is, `2` turns twice as far.
