"use client";

import Link from "next/link";
import { useState } from "react";
import { useUser } from "../context/UserContext";
import { apiFetch } from "../lib/api";

export default function CourseActions() {
  const { user } = useUser();
  const [result, setResult] = useState("");

  // Туршилт: товч нуусан ч API руу шууд хүсэлт илгээвэл backend шалгана.
  // Байхгүй id (9999) ашигладаг тул өгөгдөл устахгүй:
  //   student/teacher → 403 (эрх хүрэхгүй), admin → 404 (эрх хүрсэн, хичээл байхгүй)
  const tryDelete = async () => {
    setResult("Илгээж байна...");
    try {
      await apiFetch("/courses/9999", { method: "DELETE" });
      setResult("Амжилттай");
    } catch (err) {
      setResult(`Backend хариу: ${err.message}`);
    }
  };

  return (
    <div>
      <div className="actions">
        {(user?.role === "admin" || user?.role === "teacher") && (
          <Link href="/dashboard">Course нэмэх (Dashboard)</Link>
        )}

        {user?.role === "admin" && (
          <Link href="/dashboard">Course устгах (Dashboard)</Link>
        )}

        {user?.role === "student" && (
          <span className="muted">Student эрхэд нэмэх, устгах үйлдэл харагдахгүй.</span>
        )}
      </div>

      <h3>Эрхийн туршилт</h3>
      <p className="muted">
        Frontend дээр товч нуух нь backend-ийн Authorization-ийг орлохгүй.
        Энэ товч бүх хэрэглэгчид харагдах ба DELETE /courses/9999 хүсэлтийг шууд илгээнэ.
      </p>
      <button type="button" onClick={tryDelete}>DELETE /courses/9999 илгээх</button>
      {result && <p>{result}</p>}
    </div>
  );
}