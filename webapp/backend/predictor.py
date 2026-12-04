"""Loads the trained ResNet18 and turns an uploaded image into class probabilities.

The preprocessing here must match `eval_transform` in ml/tomato_disease_classifier.ipynb,
so its settings (resize, crop size, mean, std) are read from class_info.json, which the notebook writes.
"""
import io
import json
import os
from pathlib import Path

import torch
import torch.nn as nn
from PIL import Image, ImageOps
from torchvision import models, transforms

# <project>/ml/artifacts/final, unless the MODEL_DIR environment variable points elsewhere
DEFAULT_MODEL_DIR = Path(__file__).resolve().parents[2] / "ml" / "artifacts" / "final"
ALLOWED_FORMATS = {"JPEG", "PNG", "WEBP"}


class InvalidImageError(ValueError):
    """The uploaded file is not an image we can read."""


class TomatoLeafClassifier:
    def __init__(self, model_dir=None):
        model_dir = Path(model_dir or os.environ.get("MODEL_DIR") or DEFAULT_MODEL_DIR)
        self.info = json.loads((model_dir / "class_info.json").read_text())
        self.classes = self.info["classes"]
        self.threshold = self.info["confidence_threshold"]
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

        # Same architecture as in the notebook: ResNet18 with a new 10-class last layer
        model = models.resnet18(weights=None)
        model.fc = nn.Linear(model.fc.in_features, len(self.classes))
        weights = torch.load(model_dir / "tomato_resnet18.pt", map_location=self.device, weights_only=True)
        model.load_state_dict(weights)
        self.model = model.to(self.device).eval()

        self.transform = transforms.Compose([
            transforms.Resize(self.info["resize"]),
            transforms.CenterCrop(self.info["image_size"]),
            transforms.ToTensor(),
            transforms.Normalize(self.info["mean"], self.info["std"]),
        ])

    def load_image(self, image_bytes):
        try:
            image = Image.open(io.BytesIO(image_bytes))
            image_format = image.format
            image = ImageOps.exif_transpose(image).convert("RGB")  # respect phone camera rotation
        except (OSError, Image.DecompressionBombError) as exc:
            raise InvalidImageError("The file is not a valid image.") from exc
        if image_format not in ALLOWED_FORMATS:
            raise InvalidImageError("Please upload a JPEG, PNG or WebP image.")
        return image

    @torch.no_grad()
    def predict(self, image_bytes, top_k=3):
        image = self.load_image(image_bytes)
        batch = self.transform(image).unsqueeze(0).to(self.device)   # shape [1, 3, 224, 224]
        probabilities = torch.softmax(self.model(batch), dim=1)[0].cpu()
        top = torch.topk(probabilities, k=min(top_k, len(self.classes)))
        ranked = [
            {"key": self.classes[i]["key"], "name": self.classes[i]["name"], "confidence": round(p, 4)}
            for p, i in zip(top.values.tolist(), top.indices.tolist())
        ]
        best = ranked[0]
        return {
            "prediction": best,
            "top3": ranked,
            "is_healthy": best["key"] == self.info["healthy_key"],
            "low_confidence": best["confidence"] < self.threshold,
        }
