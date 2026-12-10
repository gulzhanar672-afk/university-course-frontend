"use client";

import Link from "next/link";

// Сонгосон нэг Course-ийн дэлгэрэнгүй
export default function CourseDetail({ course, departments, teachers, onClose }) {
  if (!course) return <p className="muted">Хичээл сонгоогүй байна.</p>;

  const department = departments.find((d) => d.id === course.departmentId);
  const teacher = teachers.find((t) => t.id === course.teacherId);

  return (
    <div>
      <h3>{course.name}</h3>
      <p>ID: {course.id}</p>
      <p>Код: {course.code}</p>
      <p>Кредит: {course.credits}</p>
      <p>Тэнхим: {department ? department.name : "—"}</p>
      <p>Багш: {teacher ? `${teacher.firstName} ${teacher.lastName}` : "—"}</p>
      <div className="actions">
        <Link href={`/dashboard/courses/${course.id}`}>Бүрэн дэлгэрэнгүй</Link>
        <button type="button" onClick={onClose}>Хаах</button>
      </div>
    </div>
  );
}