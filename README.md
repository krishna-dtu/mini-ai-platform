# Mini AI Streaming Chat - Genoshi's Frontend + AI Assignment
A modern, responsive AI chat interface featuring real-time streaming of responses and live, visual tracking of multi-step tool executions.

## ✨ Features
**Real-time Streaming:** AI responses are displayed token-by-token for a dynamic user experience.

**Tool Call Visualization:** Live updates with clear status tracking:

⏳ Pending

⚙️ Running

✅ Completed

❌ Failed

**Multi-Tool Support:** Distinct icons and colors for five simulated tool types:

🌤️ Weather Tool

🔢 Calculator Tool

🖼️ Image Generator Tool

🗄️ Database Query Tool

📝 File Operations Tool

**UX/UI Focused:** Fully responsive design for mobile and desktop, coupled with smooth animations and automatic chat scrolling.

**Error Handling:** Clear notifications for any tool or streaming failures.

🛠️ Tech Stack
Category

Technology

Notes

Frontend Framework

React + Vite

Quick setup and efficient component rendering.

Styling

Tailwind CSS

Utility-first approach for custom, responsive styling.

Language

JavaScript

Core application logic.

UI Components

shadcn-ui (Optional)

Used for building high-quality, accessible UI elements.

## 🚀 How to Run Locally
Follow these steps to get the development environment running:

Clone the Repository

git clone <YOUR_GIT_URL>
cd mini-ai-streaming


Install Dependencies

npm install


Start the Development Server

npm run dev


Open in Browser
The application will be available at http://localhost:5173.

## 📂 Project Structure
src/
 ├─ components/
 │   ├─ ChatBox.jsx             # Main chat message display and input handler
 │   ├─ Message.jsx             # Renders individual messages (user or AI)
 │   └─ ToolVisualizer.jsx      # Displays tool call details and status
 ├─ api/
 │   └─ chatApi.js              # Handles API calls to the AI streaming backend
 ├─ App.jsx                     # Primary component managing state
 └─ main.jsx                    # Entry point

## 🌐 Live Demo
You can view the live application here:
https://mini-ai-platform.vercel.app/

## 💡 Notes
Ensure you run npm install to set up the necessary dependencies.

The design includes small gradients and custom UI touches to ensure a polished and modern aesthetic, focusing on eliminating Cumulative Layout Shift (CLS) for smooth transitions.
