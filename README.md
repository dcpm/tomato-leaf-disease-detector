# Tomato Leaf Disease Detector

A deep learning web app that looks at a photo of a **tomato leaf** and says whether it is **healthy** or which of **9 diseases** it has. The model is a ResNet18 fine-tuned with **PyTorch** on the PlantVillage dataset. A **FastAPI** backend serves it, and the user interacts with a **React** page.

> INFO-6147 Deep Learning with PyTorch, Capstone Project

![Screenshot of the web app](assets/screenshot.png)

## What it can recognize
| | | | | |
|---|---|---|---|---|
| Bacterial spot | Early blight | Late blight | Leaf mold | Septoria leaf spot |
| Spider mites | Target spot | Yellow leaf curl virus | Mosaic virus | Healthy |

The app **only works for tomato leaves**. For any other photo it still answers with one of these 10 classes, so the page says this clearly and flags low-confidence predictions.

## Results
Dataset: 9,325 tomato leaf images (at most 1,000 per class, after removing 14 duplicates), split 70/15/15 into 6,527 training, 1,399 validation and 1,399 test images.

| Model | Validation accuracy | Validation macro-F1 |
|---|---:|---:|
| A. Baseline CNN (trained from scratch, no augmentation) | 93.6% | 93.6% |
| B. CNN + BatchNorm + Dropout + augmentation | 91.0% | 91.1% |
| C. ResNet18, transfer learning (learning rate 0.001) | 96.6% | 96.8% |
| **ResNet18 after tuning (learning rate 0.0001, batch size 32)** | **98.4%** | **98.5%** |

**Final model on the held-out test set (1,399 unseen images): 98.9% accuracy, 98.9% macro precision, 98.9% macro recall, 98.9% macro-F1** (16 mistakes).

- **Transfer learning** was the biggest improvement, and the **learning rate** mattered most during tuning: 0.01 gave 68–81%, 0.001 gave 94–95%, and 0.0001 gave 98%+.
- The remaining mistakes are mostly between diseases that look alike, such as Early blight vs Late blight, and Target spot vs Healthy.
- In the Grad-CAM examples, the model focuses on the leaf and its lesions rather than the background.

| Confusion matrix (test set) | Grad-CAM: where the model looks |
|---|---|
| ![Confusion matrix](ml/outputs/figures/11_test_confusion_matrix.png) | ![Grad-CAM](ml/outputs/figures/13_gradcam.png) |

All experiments are in [`ml/outputs/experiments.csv`](ml/outputs/experiments.csv), and all figures are in [`ml/outputs/figures/`](ml/outputs/figures/).

## How it works
```
plantvillage dataset/color  ──►  ml/tomato_disease_classifier.ipynb  ──►  ml/artifacts/final/
 (tomato classes only)            clean · split · augment · train          tomato_resnet18.pt
                                  compare 3 models · tune · test           class_info.json
                                                                                 │
                        React page (webapp/frontend)  ◄──►  FastAPI (webapp/backend)
                        upload photo, show diagnosis        POST /api/predict  ->  PyTorch model
```

## Project structure
```
ml/
  tomato_disease_classifier.ipynb   the whole ML pipeline, one section per assignment step
  artifacts/final/                  trained model + class_info.json (used by the backend)
  outputs/figures/                  all plots (used in the report and the presentation)
  outputs/splits.csv                which image is in train / val / test
  outputs/experiments.csv           every training run and its hyperparameters
webapp/
  backend/                          FastAPI + PyTorch inference (app.py, predictor.py)
  frontend/                         React (Vite) single page
```

## Getting started

### Requirements
- Python 3.12 and Node.js 20 or newer
- An NVIDIA GPU is recommended for training. The web app runs fine on a CPU.

### 1. Get the dataset
Download PlantVillage (for example the Kaggle mirror **"PlantVillage Dataset"** by *abdallahalidev*, which has `color/`, `grayscale/` and `segmented/` folders). Keep only the 10 `Tomato___*` folders and place them at:
```
plantvillage dataset/color/Tomato___Bacterial_spot/...
```

### 2. Train the model (optional: a trained model is already in `ml/artifacts/final/`)
```bash
pip install -r ml/requirements.txt
python -m jupyter lab ml/tomato_disease_classifier.ipynb     # then "Run All"
```
Or run it from the command line:
```bash
python -m jupyter nbconvert --to notebook --execute --inplace ml/tomato_disease_classifier.ipynb --ExecutePreprocessor.timeout=-1
```
Set the environment variable `QUICK_RUN=1` to check the whole pipeline in a few minutes (tiny subset, 1 epoch).

### 3. Run the web app
**Backend** (terminal 1):
```bash
cd webapp/backend
pip install -r requirements.txt
python -m uvicorn app:app --reload --port 8000
```
API docs: http://localhost:8000/docs

**Frontend** (terminal 2):
```bash
cd webapp/frontend
npm install
npm run dev
```
Open http://localhost:5173

**Single-server option (for a demo):** run `npm run build` in `webapp/frontend`, then start only the backend and open http://localhost:8000.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/info` | Classes, model name, test metrics, confidence threshold |
| POST | `/api/predict` | Multipart field `file` (JPEG/PNG/WebP, max 10 MB). Returns the prediction, the top 3 classes, `is_healthy` and `low_confidence`. |
| GET | `/api/health` | Server status and device (CPU/GPU) |

Example:
```bash
curl -F "file=@webapp/frontend/public/samples/early_blight.jpg" http://localhost:8000/api/predict
```

## Limitations
- The PlantVillage photos were taken in a lab: one leaf, plain background, even light. Photos taken in a field (many leaves, soil, shadows) are harder, and accuracy on them will be lower.
- Some classes come from a single photo session (for example Leaf mold and Mosaic virus), so the model may have learned some of each session's photo conditions as well as the disease itself.
- The model cannot say "this is not a tomato leaf". It always picks one of its 10 classes, sometimes with high confidence: a plain grey image was classified as Septoria leaf spot with 88% confidence. The page explains that it only works for tomato leaves, and it warns when confidence is below 60%, but that warning is not a reliable filter for other images.

## Credits
- Dataset: D. Hughes and M. Salathé, *An open access repository of images on plant health to enable the development of mobile disease diagnostics*, arXiv:1511.08060, 2015.
- S. P. Mohanty, D. Hughes and M. Salathé, *Using Deep Learning for Image-Based Plant Disease Detection*, Frontiers in Plant Science, 2016.
- ResNet: K. He et al., *Deep Residual Learning for Image Recognition*, CVPR 2016. Pretrained weights from torchvision.
