"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import CourseLiveUpdates from "../../components/CourseLiveUpdates";

// Real-time туршилтын хуудас: хичээл сонгоод түүний room-д холбогдоно
export default function CoursesLivePage() {
  const [courses, setCourses] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch("/courses")
      .then((data) => {
        setCourses(data);
        if (data.length > 0) setSelectedId(String(data[0].id));
      })
      .catch((err) => setError(err.message));
  }, []);

  return (
    <section>
      <h2>Хичээлийн real-time мэдэгдэл</h2>
      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
          ))}
        </select>
      </div>

      {/* key өөрчлөгдөхөд хуучин socket disconnect болж, шинэ room-д холбогдоно */}
      {selectedId && <CourseLiveUpdates key={selectedId} courseId={selectedId} />}
    </section>
  );
}
