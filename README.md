# Real-Time Election Analytics API (Node.js)

A high-throughput, non-blocking backend service designed to process and broadcast live election data to a React Single Page Application.

## Architecture
This project leverages **Node.js** and **Express.js** to handle RESTful API requests, while heavily utilizing **Socket.io** (WebSockets) to establish a persistent, bidirectional communication channel with the client. This allows the server to bypass traditional HTTP polling and push live vote counts and demographic shifts instantly to the frontend dashboard.

## Key Features
* **Event-Driven Asynchronous I/O:** Engineered to handle concurrent data requests without bottlenecking the main execution thread.
* **WebSocket Broadcasting:** Real-time synchronization emitting live JSON payloads to all connected clients every few seconds.
* **CORS & Payload Management:** Configured middleware for secure data endpoint handling.

## Tech Stack
* Node.js
* Express.js
* Socket.io (WebSockets)