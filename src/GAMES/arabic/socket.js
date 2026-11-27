import { io } from "socket.io-client";

const URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

export const socket = io(URL);

// emit + jawab ka intezar (8 sec timeout)
export function request(event, payload = {}) {
  return new Promise((resolve) => {
    socket.timeout(8000).emit(event, payload, (err, res) => {
      if (err) resolve({ ok: false, error: "Server ne jawab nahi diya. Dobara try karo." });
      else resolve(res);
    });
  });
}