"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || process.env.NEXT_PUBLIC_API_URL;

// Сонгосон хичээлийн room-д холбогдож, courseUpdated event-ийг refresh-гүйгээр харуулна
export default function CourseLiveUpdates({ courseId }) {
  const [status, setStatus] = useState("Холбогдож байна...");
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    if (!courseId) return;

    const socket = io(SOCKET_URL);

    socket.on("connect", () => {
      setStatus(`Холбогдсон (socket ${socket.id})`);
      // Дахин холбогдох бүрт room-доо буцаж нэгдэнэ
      socket.emit("joinCourse", String(courseId));
    });

    socket.on("disconnect", () => setStatus("Холболт тасарсан"));
    socket.on("connect_error", () => setStatus("Socket серверт холбогдож чадсангүй"));

    socket.on("courseUpdated", (data) => {
      console.log("Live update:", data);
      setUpdates((prev) => [{ ...data, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 10));
    });

    // Component устахад socket-ийг хаана
    return () => {
      socket.disconnect();
      console.log(`Socket disconnected: course-${courseId}`);
    };
  }, [courseId]);

  return (
    <section>
      <p className="muted">Room: course-{courseId} — {status}</p>
      {updates.length === 0 ? (
        <p className="muted">Өөр tab-аас энэ хичээлийг засахад мэдэгдэл энд гарна.</p>
      ) : (
        <ul>
          {updates.map((u, i) => (
            <li key={i}>
              <strong>{u.time}</strong> — {u.message}: {u.code} {u.name} ({u.credits} кредит)
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
