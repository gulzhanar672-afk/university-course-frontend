"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";

export default function CoursesClientPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/courses")
      .then((data) => setCourses(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Ачаалж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main className="card">
      <h1>Course жагсаалт — CSR</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    </main>
  );
}