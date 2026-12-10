"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../lib/api";
import { getToken } from "../../lib/auth";
import SearchBox from "../../components/SearchBox";

// Дасгал 7: оюутан сонгох хүртэл StudentDetails-ийн JS татагдахгүй
const StudentDetails = dynamic(() => import("../../components/StudentDetails"), {
  loading: () => <p>Дэлгэрэнгүй ачаалж байна...</p>
});

export default function StudentsPage() {
  const router = useRouter();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    // Өмнөх лабораторийн бодит API: оюутнууд /users?role=student дээр байдаг
    apiFetch("/users?role=student")
      .then(setStudents)
      .catch(() => setError("Мэдээлэл авахад алдаа гарлаа"))
      .finally(() => setLoading(false));
  }, [router]);

  const filtered = useMemo(() => {
    const k = keyword.toLowerCase();
    return students.filter((s) =>
      `${s.firstName} ${s.lastName} ${s.username}`.toLowerCase().includes(k)
    );
  }, [students, keyword]);

  if (loading) return <p>Мэдээлэл ачаалж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main>
      <div className="card">
        <h1>Students</h1>
        <SearchBox
          value={keyword}
          onChange={setKeyword}
          onClear={() => setKeyword("")}
          placeholder="Оюутны нэр, username..."
        />
        <ul className="course-list">
          {filtered.map((s) => (
            <li key={s.id} className={s.id === selectedId ? "selected" : ""}>
              <span>
                {s.firstName || s.lastName ? `${s.firstName} ${s.lastName}` : s.username}
              </span>
              <button type="button" onClick={() => setSelectedId(s.id)}>Дэлгэрэнгүй</button>
            </li>
          ))}
        </ul>
      </div>

      {selectedId && (
        <div className="card">
          <StudentDetails studentId={selectedId} onClose={() => setSelectedId(null)} />
        </div>
      )}
    </main>
  );
}