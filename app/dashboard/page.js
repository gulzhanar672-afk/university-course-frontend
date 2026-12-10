"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import { getToken, can } from "../../lib/auth";
import { useUser } from "../../context/UserContext";

const emptyForm = { code: "", name: "", credits: "", departmentId: "", teacherId: "", roomId: "" };

export default function DashboardPage() {
  const router = useRouter();
  // Лаб 5–6: хэрэглэгчийн мэдээллийг Header-тэй ижил Context-оос авна
  const { user } = useUser();
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null: нэмэх, тоо: засах
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const init = async () => {
      // Нэвтрээгүй бол Login руу шилжүүлнэ
      if (!getToken()) {
        router.replace("/login");
        return;
      }
      try {
        // Лаб 5–6: 4 хүсэлтийг дараалуулж биш зэрэг (Promise.all) илгээнэ
        const [c, t, r, d] = await Promise.all([
          apiFetch("/courses"),
          apiFetch("/users?role=teacher"),
          apiFetch("/rooms"),
          apiFetch("/departments")
        ]);
        setCourses(c);
        setTeachers(t);
        setRooms(r);
        setDepartments(d);
      } catch (err) {
        setError(err.message);
      }
    };
    init();
  }, [router]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  // Course нэмэх (POST) / Course засах (PUT)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    const body = JSON.stringify({ ...form, credits: Number(form.credits) });

    try {
      if (editingId) {
        const updated = await apiFetch(`/courses/${editingId}`, { method: "PUT", body });
        setCourses(courses.map((c) => (c.id === editingId ? updated : c)));
        setMessage("Хичээл засагдлаа");
      } else {
        const created = await apiFetch("/courses", { method: "POST", body });
        setCourses([...courses, created]);
        setMessage("Хичээл нэмэгдлээ");
      }
      setForm(emptyForm);
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (course) => {
    setEditingId(course.id);
    setForm({
      code: course.code,
      name: course.name,
      credits: String(course.credits),
      departmentId: course.departmentId ?? "",
      teacherId: course.teacherId ?? "",
      roomId: course.roomId ?? ""
    });
  };

  // Course устгах (DELETE)
  const handleDelete = async (course) => {
    if (!window.confirm(`"${course.name}" хичээлийг устгах уу?`)) return;
    setError("");
    setMessage("");

    try {
      await apiFetch(`/courses/${course.id}`, { method: "DELETE" });
      setCourses(courses.filter((c) => c.id !== course.id));
      setMessage("Хичээл устгагдлаа");
    } catch (err) {
      setError(err.message);
    }
  };

  const teacherName = (id) => {
    const t = teachers.find((x) => x.id === id);
    return t ? `${t.firstName} ${t.lastName}` : "—";
  };

  if (!user) return null;

  return (
    <main>
      <div className="card">
        <h1>Dashboard</h1>
        <p>Хэрэглэгч: <strong>{user.username}</strong>, эрх: <strong>{user.role}</strong></p>
      </div>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {/* Эрхэд тохирсон үйлдэл: форм зөвхөн admin, teacher-т харагдана */}
      {can(user, "course:create") && (
        <div className="card">
          <h2>{editingId ? "Хичээл засах" : "Хичээл нэмэх"}</h2>
          <form onSubmit={handleSubmit}>
            <input placeholder="Код (M.SW216)" value={form.code} onChange={update("code")} required />
            <input placeholder="Нэр" value={form.name} onChange={update("name")} required />
            <input type="number" min="1" placeholder="Кредит" value={form.credits} onChange={update("credits")} required />

            <select value={form.departmentId} onChange={update("departmentId")}>
              <option value="">— Тэнхим сонгох —</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>

            {/* Багш хичээлийг өөр багшид оноож чадахгүй тул зөвхөн admin-д харуулна */}
            {user.role === "admin" && (
              <select value={form.teacherId} onChange={update("teacherId")}>
                <option value="">— Багш сонгох —</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>{t.firstName} {t.lastName}</option>
                ))}
              </select>
            )}

            <select value={form.roomId} onChange={update("roomId")}>
              <option value="">— Өрөө сонгох —</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>{r.code}</option>
              ))}
            </select>

            <div className="actions">
              <button type="submit" className="btn-primary">
                {editingId ? "Хадгалах" : "Нэмэх"}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
                  Болих
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <h2>Хичээлийн жагсаалт</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Код</th>
                <th>Нэр</th>
                <th>Кредит</th>
                <th>Багш</th>
                <th>Үйлдэл</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>{course.code}</td>
                  <td>{course.name}</td>
                  <td>{course.credits}</td>
                  <td>{teacherName(course.teacherId)}</td>
                  <td className="actions">
                    <Link href={`/dashboard/courses/${course.id}`}>Дэлгэрэнгүй</Link>
                    {/* admin бүгдийг, багш зөвхөн өөрийн хичээлийг засна */}
                    {can(user, "course:edit") &&
                      (user.role === "admin" || course.teacherId === user.id) && (
                      <button onClick={() => startEdit(course)}>Засах</button>
                    )}
                    {can(user, "course:delete") && (
                      <button className="btn-danger" onClick={() => handleDelete(course)}>Устгах</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}