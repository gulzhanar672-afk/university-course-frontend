"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

// Сургалтын тайлан — тоонуудыг өөрийн API-аас бодитоор авна
export default function Report() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      apiFetch("/courses"),
      apiFetch("/users?role=student"),
      apiFetch("/users?role=teacher"),
      apiFetch("/departments"),
      apiFetch("/rooms")
    ])
      .then(([courses, students, teachers, departments, rooms]) => {
        setStats({
          courses: courses.length,
          students: students.length,
          teachers: teachers.length,
          departments: departments.length,
          rooms: rooms.length,
          credits: courses.reduce((sum, c) => sum + (Number(c.credits) || 0), 0)
        });
      })
      .catch(() => setError("Тайлангийн мэдээлэл авахад алдаа гарлаа"));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p>Тоон мэдээлэл ачаалж байна...</p>;

  return (
    <section>
      <h2>Course Statistics</h2>
      <div className="stats">
        <div className="stat"><strong>{stats.courses}</strong>Нийт хичээл</div>
        <div className="stat"><strong>{stats.students}</strong>Нийт оюутан</div>
        <div className="stat"><strong>{stats.teachers}</strong>Нийт багш</div>
        <div className="stat"><strong>{stats.departments}</strong>Тэнхим</div>
        <div className="stat"><strong>{stats.rooms}</strong>Өрөө</div>
        <div className="stat"><strong>{stats.credits}</strong>Нийт кредит</div>
      </div>
    </section>
  );
}