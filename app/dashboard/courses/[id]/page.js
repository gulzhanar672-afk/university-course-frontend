"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../../../lib/api";
import { getToken } from "../../../../lib/auth";

// Нэг хичээлийн дэлгэрэнгүй (Dynamic route: /dashboard/courses/[id])
export default function CourseDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const [course, setCourse] = useState(null);
  const [teacher, setTeacher] = useState(null);
  const [room, setRoom] = useState(null);
  const [department, setDepartment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const c = await apiFetch(`/courses/${id}`);
        setCourse(c);
        // Багш, өрөө, тэнхим оноогоогүй бол 404 буцаадаг тул алдааг null болгоно
        const [t, r, d] = await Promise.all([
          apiFetch(`/courses/${id}/teacher`).catch(() => null),
          apiFetch(`/courses/${id}/room`).catch(() => null),
          apiFetch(`/courses/${id}/department`).catch(() => null)
        ]);
        setTeacher(t);
        setRoom(r);
        setDepartment(d);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, router]);

  if (loading) return <p>Мэдээлэл ачаалж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main className="card">
      <h1>{course.name}</h1>
      <p>ID: {course.id}</p>
      <p>Код: {course.code}</p>
      <p>Кредит: {course.credits}</p>
      <p>Тэнхим: {department ? department.name : "—"}</p>
      <p>Багш: {teacher ? `${teacher.firstName} ${teacher.lastName}` : "—"}</p>
      <p>Өрөө: {room ? `${room.code} (${room.building}-р байр)` : "—"}</p>
      <Link href="/dashboard">← Dashboard руу буцах</Link>
    </main>
  );
}