# ArtSense AI

**ArtSense AI** is a full-stack web application that analyzes paintings, sketches, and digital artworks to identify their **broad artistic era** and **specific historical art movement** across **137 WikiArt styles**.

---

## Features

- **137 Art Movement Classification:** Predicts both high-level historical eras (e.g., _Baroque & Rococo_, _Renaissance_, _Impressionism & Post-Impressionism_) and the top 5 fine-grained sub-styles with confidence scores.
- **Dynamic Painting-Adaptive UI:** Automatically extracts the dominant pigment from any uploaded artwork and smoothly transitions the interface accent color to match the painting.
- **Drag-and-Drop Artwork Input:** Supports clicking or dragging and dropping JPG, PNG, or WEBP artwork files with instant preview.
- **Light & Dark Gallery Themes:** Built with Tailwind CSS v4 and shadcn/ui for high-contrast readability across desktop and mobile devices.
- **Extensible Model Selector:** Designed to support switching between pretrained and custom-trained vision models.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, Lucide Icons
- **Backend:** Python, Django, Django REST Framework (`django-cors-headers`)
- **Machine Learning:** PyTorch, Hugging Face `transformers` (`SigLIP2` fine-tuned on 137 WikiArt classes), Pillow

---

## Getting Started (Local Setup)

### 1. Clone the Repository

```bash
git clone https://github.com/MelvinThankachan/artsense-ai
cd artsense-ai
```

---

### 2. Set Up & Run the Backend (Django API)

Open a terminal in the project root folder (`artsense-ai`) and run:

```bash
cd backend

# Create and activate a virtual environment
python3 -m venv venv

# On Linux / macOS:
source venv/bin/activate

# On Windows (Command Prompt / PowerShell):
# venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Start the Django development server
python manage.py runserver
```

> **Note:** Once `venv` is activated, `python` automatically points to your virtual environment on Linux, macOS, and Windows. On the very first prediction request, the backend will download the pretrained WikiArt classification model weights from Hugging Face (internet connection required once; cached locally afterward).

The backend API will be running at: **`http://127.0.0.1:8000`**

---

### 3. Set Up & Run the Frontend (React + Vite)

Open a **second terminal** in the project root folder (`artsense-ai`) and run:

```bash
cd frontend

# Install Node dependencies
npm install

# Start the Vite development server
npm run dev
```

Open the local URL shown in your terminal (usually **`http://localhost:5173`**) in your browser.

---

## How to Use

1. Ensure both the **Django backend (`:8000`)** and **Vite frontend (`:5173`)** servers are running.
2. Click or drag and drop a painting image into the **Artwork Input** card.
3. Click **Classify Artwork** to view the **Primary Art Era**, **Broad Movement Distribution**, and **Top 5 Specific Styles**.
4. Click **Try Another Artwork** to reset the canvas and test another image.

---

## Troubleshooting

- **"Could not connect to Django backend" error:** Verify that `python manage.py runserver` is running on `http://127.0.0.1:8000` in your first terminal.
- **Slow first classification:** The initial request downloads and loads the vision model into memory; subsequent predictions run much faster.
