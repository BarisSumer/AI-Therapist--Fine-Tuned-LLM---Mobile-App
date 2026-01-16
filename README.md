# 🧠 AI Therapist: Fine-Tuned LLM & Mobile App

![Python](https://img.shields.io/badge/Python-3.10%2B-blue)
![PyTorch](https://img.shields.io/badge/AI-PyTorch%20%26%20Transformers-orange)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green)
![React Native](https://img.shields.io/badge/Mobile-React%20Native-blueviolet)

**AI Therapist** is a full-stack mental health counseling application powered by a fine-tuned Large Language Model (LLM). It uses **Mistral-7B**, fine-tuned via **QLoRA** on counseling datasets, to provide empathetic and context-aware responses. The system is deployed via a **FastAPI** backend accessed through a cross-platform **React Native** mobile application.

## 🌟 Key Features

* **Custom Fine-Tuned Model:** Utilizes `Mistral-7B-Instruct-v0.1` fine-tuned with 4-bit quantization (QLoRA) on the `mental_health_counseling_conversations` dataset.
* **Hugging Face Integration:** The trained model adapter is hosted on Hugging Face Hub for easy deployment and inference.
* **Secure API Tunneling:** Backend runs on FastAPI and uses **Ngrok** to expose the local server to the internet for remote mobile access.
* **Mobile Interface:** A modern React Native app featuring dark/light mode support, real-time messaging, and auto-scrolling chat bubbles.

## 🏗️ System Architecture

1.  **Training:** The model is trained on Google Colab (A100 GPU) using `PEFT`, `BitsAndBytes`, and `Transformers`.
2.  **Inference:** The API loads the base Mistral model + LoRA adapters to generate responses.
3.  **Connectivity:** Ngrok creates a public tunnel to the FastAPI server.
4.  **Frontend:** The mobile app sends user prompts to the API and displays the streaming response.

## 🛠️ Installation & Setup

### 1. Model Training (Python)
*Located in `training/`*

If you want to re-train the model yourself:
1.  Install dependencies: `transformers`, `peft`, `bitsandbytes`, `trl`, `accelerate`.
2.  Run `train_model.py` to fine-tune Mistral-7B using the provided dataset.
3.  Use `upload_to_hf.py` to push your new model adapter to Hugging Face.

### 2. Backend API Setup
*Located in `backend/`*

1.  Install requirements:
    ```bash
    pip install fastapi uvicorn pyngrok nest-asyncio torch transformers
    ```
2.  Open `api_server.py` and update the `model_id` with your Hugging Face repository name.
3.  Add your Ngrok authtoken in the script where indicated.
4.  Run the server:
    ```bash
    python api_server.py
    ```
5.  Copy the public Ngrok URL (e.g., `https://xxxx.ngrok-free.app`).

### 3. Mobile App Setup (React Native)
*Located in `mobile-app/`*

1.  Navigate to the mobile app directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Open `App.js` and update the `API_URL` variable with your Ngrok URL (append `/chat` at the end).
4.  Run the app:
    ```bash
    npx expo start
    ```

## 📂 Project Structure

```text
ai-therapist/
├── training/
│   ├── train_model.py         # QLoRA fine-tuning script
│   └── upload_to_hf.py        # Hugging Face upload script
├── backend/
│   └── api_server.py          # FastAPI server with Ngrok integration
├── mobile-app/
│   └── App.js                 # React Native source code
└── README.md
