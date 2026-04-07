# physioAI - Physiotherapy Rehab App

Welcome to **physioAI**, an intelligent, React-based web application tailored to bridge the gap between physiotherapists and their patients. physioAI brings advanced computer vision integrated directly into the browser to monitor, track, and guide patients through their rehabilitation exercises in real-time.

---

## 🌟 Features

- **Computer Vision Posture Tracking** 🏃‍♂️
  Powered by **TensorFlow.js** and **MediaPipe Pose**, the application tracks patient posture during live exercises natively through their camera viewport. It compares the user's movements to the correct form.
- **Real-Time Visual Feedback** 🔴🟢
  Using color-coded indicators, the app visually guides users indicating which muscles they are targeting correctly (green) or incorrectly (red).
- **Dedicated Patient Dashboard** 👤
  A sleek, mobile-friendly interface for patients to view their exercise schedules, jump into live guided exercises, and review their progress via built-in charts.
- **Comprehensive Clinician Portal** 👩‍⚕️
  A fully equipped layout for physiotherapists to manage their practice. Includes a **Progress Dashboard**, an **Alert Panel**, and easy-access navigation to view holistic patient progress data.
- **Responsive & Premium Design** ✨
  Built with **Tailwind CSS** and **Radix UI**, providing an accessible, fast, and beautiful interface that works seamlessly on both desktop and mobile devices.

## 🛠 Tech Stack

- **Frontend Framework:** React 18 & Vite
- **Styling:** Tailwind CSS
- **UI Components:** Radix UI, Lucide React, Framer Motion
- **Machine Learning / AI:** `@tensorflow/tfjs`, `@mediapipe/pose`, `@tensorflow-models/pose-detection`
- **Data Visualization:** Recharts

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-link>
   cd physioAI
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Experience the app:**
   Open [http://localhost:5173](http://localhost:5173) (or the port specified by Vite) in your browser.


## 📄 License
This project is for educational and portfolio purposes. Feel free to explore and build upon it!
