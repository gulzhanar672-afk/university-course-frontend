"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

// Ховор ашиглагддаг компонент — Students хуудсанд next/dynamic-аар ачаалагдана
export default function StudentDetails({ studentId, onClose }) {
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch(`/users/${studentId}`)
      .then(setStudent)
      .catch((err) => setError(err.message));
  }, [studentId]);

  if (error) return <p className="error">{error}</p>;
  if (!student) return <p>Оюутны мэдээлэл ачаалж байна...</p>;

  const fullName = `${student.firstName || ""} ${student.lastName || ""}`.trim();

  return (
    <div>
      <h3>{fullName || student.username}</h3>
      <p>ID: {student.id}</p>
      <p>Username: {student.username}</p>
      <p>Имэйл: {student.email || "—"}</p>
      <p>Эрх: {student.role}</p>
      <button type="button" onClick={onClose}>Хаах</button>
    </div>
  );
}