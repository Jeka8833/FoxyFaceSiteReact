---
title: Update Babble Model
---

# Update Babble Model

FoxyFace shows the sign ⚠️ until you do this. The new model tracks the tongue and the cheeks much better.

:::info

FoxyFace comes with an old version of the neural network from Project Babble, because the license does not allow us to add the new one. In *step 1* you agree to the [license](https://github.com/Project-Babble/ProjectBabble/blob/08c2d6fa14ebf5d47b0eed32f2637ce7ede4c1e2/LICENSE.md) of Project Babble.

:::

1. Download [model.onnx](https://raw.githubusercontent.com/Project-Babble/ProjectBabble/50d03cec35ac43b6fad7507c2dbbfc0e5012b70d/BabbleApp/Models/EFFB0E11BS128V7.5/onnx/model.onnx). Put it into a folder where you will not delete it by accident, for example next to FoxyFace.
2. In FoxyFace press **Settings** under the word **Babble**.

   ![The button Settings of Babble](/images/v2/main/OpenBabbleSettings@2x.png)

3. Press the button **...** and choose the file from *step 1*.

   ![The button that chooses the file](/images/v2/babble/ChooseModel@2x.png)

4. The path to the file must be in the field (1). Press **Apply and Save** (2).

   ![The path is chosen](/images/v2/babble/SaveModel@2x.png)

5. The red text and the sign ⚠️ disappear. Now [do the auto calibration](/FoxyFace/ui/calibration/Auto-Calibration.md), because the new model gives other numbers.

:::warning

If you move or delete the file, FoxyFace cannot load the model. Then do *steps 2-4* again.

:::
