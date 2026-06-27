# 🌊 WaveMeet – Real-Time Video Conferencing Platform

WaveMeet is a modern **real-time video conferencing application** built using **Next.js**, **WebRTC**, and **Socket.IO**. It enables users to instantly create or join meeting rooms and communicate through secure peer-to-peer audio/video streams with integrated real-time messaging.

Designed with a clean, responsive interface and low-latency communication, WaveMeet delivers a seamless meeting experience across desktop, tablet, and mobile devices.

---

## 🚀 Features

* 🎥 Real-time HD video and audio communication
* 💬 Real-time in-meeting chat
* 🏠 Create and join meetings using unique room IDs
* 👥 Multi-user video conferencing
* 🔗 Share meeting links instantly
* 📋 One-click invite link copying
* 🎙 Microphone mute / unmute
* 📹 Camera on / off controls
* 📞 Leave meeting functionality
* 📱 Fully responsive UI
* ⚡ WebRTC peer-to-peer communication
* 🔄 Socket.IO signaling server
* 🌐 STUN & TURN server integration
* 🎨 Modern meeting interface inspired by professional video conferencing platforms
* 🐳 Docker support for containerized deployment

---

# 🛠 Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* Lucide React

### Backend

* Node.js
* Express.js
* Socket.IO

### Real-Time Communication

* WebRTC
* STUN Servers
* Metered TURN Servers

### Deployment

* Docker
* Docker Compose
* Render

---

# 📂 Project Structure

```text
video_chat/

├── app/
│   ├── components/
│   │   ├── FeatureGrid.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── JoinCard.tsx
│   │   ├── MeetingControls.tsx
│   │   ├── MeetingHeader.tsx
│   │   ├── Navbar.tsx
│   │   ├── StatsSection.tsx
│   │   └── VideoStage.tsx
│   │
│   ├── room/
│   │   └── [roomId]/
│   │       └── page.tsx
│   │
│   ├── globals.css
│   ├── home-client.tsx
│   └── page.tsx
│
├── public/
├── server.ts
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/charmi2506/webrtc-video-chat.git
```

Move into the project

```bash
cd webrtc-video-chat
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open your browser

```text
http://localhost:3000
```

---

# 🐳 Run with Docker

Build and start the application

```bash
docker compose up --build
```

Open

```text
http://localhost:3000
```

---

# 🌐 Deployment

WaveMeet can be deployed on Render.

### Build Command

```bash
npm install && npm run build
```

### Start Command

```bash
npm start
```

---

# 🔗 WebRTC Connectivity

WaveMeet uses a complete WebRTC communication pipeline consisting of:

* **Socket.IO** for signaling
* **STUN servers** for public IP discovery
* **TURN servers** for NAT traversal
* **WebRTC** for peer-to-peer media communication

This enables reliable communication across different ISPs, firewalls, and network configurations.

---

# 🎨 UI Highlights

* Modern landing page
* Responsive meeting dashboard
* Floating local video preview
* Responsive remote video stage
* Professional meeting controls
* Modern chat interface
* Responsive layouts for desktop, tablet, and mobile
* Copy invite link confirmation
* Smooth animations and transitions

---

# 🚧 Challenges Faced

During development, several technical challenges were addressed:

* Establishing stable WebRTC peer connections
* Socket.IO signaling synchronization
* ICE candidate exchange
* NAT traversal using TURN servers
* Multi-peer room management
* Media device permission handling
* Responsive meeting room design
* Cross-network communication reliability

---

# 🚀 Future Enhancements

* Screen sharing
* Fullscreen video mode
* Participant grid layout
* Meeting recording
* User authentication
* Meeting scheduling
* Typing indicators
* Connection quality monitoring
* AI-powered background noise suppression
* Virtual backgrounds

---

# 👩‍💻 Author

**Charmi Gubbala**

AI & Full Stack Developer

---

## ⭐ Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub.

It helps others discover the project and supports future development.
