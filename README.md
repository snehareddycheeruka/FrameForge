# FrameForge – AI Video Frame Interpolation System

**FrameForge** is an AI-powered video frame interpolation system that generates intermediate frames between two input images to create smoother video sequences.

The system uses Google's **FILM (Frame Interpolation for Large Motion)** model to estimate motion between consecutive frames and generate additional frames. Users can upload two images, select an interpolation level, and generate a video containing the original and interpolated frames.

## ✨ Features

- **Image Upload:** Upload two images as the starting and ending frames.
- **AI-Powered Interpolation:** Uses Google's FILM model to generate intermediate frames.
- **Multiple Interpolation Levels:** Choose different interpolation levels to control the number of generated frames.
- **Video Generation:** Combines the generated frames into an MP4 video.
- **Upload Progress:** Displays the progress of image uploads and processing.
- **Job Management:** Stores user and interpolation job information in MongoDB.
- **Download Output:** Download the generated interpolated video.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| AI Model | Google FILM |
| AI Processing | Python, TensorFlow, TensorFlow Hub |
| AI Server | Flask |
| Communication | REST API |
| Tunneling | ngrok |
| Deployment | Vercel |

## 🏗️ System Architecture

FrameForge follows a client-server architecture with a separate AI processing service.

1. **Frontend:** The React application allows users to upload images, choose interpolation settings, and view or download generated videos.
2. **Backend:** The Node.js and Express server handles API requests, user operations, and communication between the frontend, database, and AI service.
3. **Database:** MongoDB stores user information and interpolation job details.
4. **AI Processing Service:** A Python Flask server loads the Google FILM model and performs frame interpolation.
5. **Video Generation:** The generated frames are combined into an MP4 video and returned to the application.

### Processing Workflow

1. User uploads two input images.
2. The frontend sends the images and selected settings to the backend.
3. The backend forwards the request to the Python AI service.
4. The FILM model generates intermediate frames.
5. The generated frames are assembled into a video.
6. The resulting video is returned to the application.

## 🎞️ Interpolation Levels

FrameForge provides multiple interpolation levels:

| Level | Total Frames |
|---|---:|
| Level 1 | 3 |
| Level 2 | 5 |
| Level 3 | 9 |
| Level 4 | 17 |
| Level 5 | 33 |
| Level 6 | 65 |
| Level 7 | 129 |
| Level 8 | 257 |

Higher interpolation levels generate more intermediate frames and require additional processing time and computational resources.

## 📁 Project Structure

The project contains separate frontend, backend, and AI processing components.

```text
FrameForge/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── ai-model/
│   └── FILM processing files
│
├── README.md
└── .gitignore
```

*The folder structure above is illustrative. Update it to match the actual repository before publishing.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB
- Python 3.11
- Google Colab with a compatible runtime
- ngrok account for exposing the AI service

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/FrameForge.git

cd FrameForge
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/frameforge
JWT_SECRET=your_secret_key
COLAB_TUNNEL_URL=your_ngrok_url
```

Start the backend:

```bash
npm start
```

Use the appropriate npm script if your project uses a different start command.

### 3. Set Up the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

### 4. Start the AI Processing Service

The AI processing service runs separately using Python, Flask, TensorFlow, and the Google FILM model.

- Open the AI processing notebook in Google Colab.
- Set up the required dependencies.
- Load the FILM model.
- Start the Flask server.
- Expose the server using ngrok.
- Update `COLAB_TUNNEL_URL` in the backend environment configuration.

**Important:** The Google Colab runtime and ngrok tunnel must remain active while using the AI interpolation functionality.

## 🚀 Deployment

The frontend can be deployed using Vercel.

The backend, database, and AI processing service require their own accessible hosting environments for a fully online application.

The current development setup uses MongoDB locally and Google Colab for AI processing.

## 🔮 Future Enhancements

- Improve interpolation quality for large object movements.
- Reduce ghosting and visual artifacts in generated frames.
- Optimize processing time for higher interpolation levels.
- Deploy the AI processing service on a dedicated GPU environment.
- Support direct video-to-video frame interpolation.
- Improve scalability and overall processing performance.

## 👩‍💻 Project Information

**Project Name:** FrameForge – AI Video Frame Interpolation System

**Domain:** Artificial Intelligence, Computer Vision and Multimedia Processing

**Core Model:** Google FILM (Frame Interpolation for Large Motion)

## 📄 License

This project is developed for educational and academic purposes. Add an appropriate open-source license before allowing others to reuse or distribute the code.