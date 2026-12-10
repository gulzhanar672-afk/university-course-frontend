"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "../../lib/api";
import { getToken } from "../../lib/auth";
import SearchBox from "../../components/SearchBox";
import CourseList from "../../components/CourseList";
import CourseDetail from "../../components/CourseDetail";
import CourseActions from "../../components/CourseActions";

const filterCourses = (courses, keyword) =>
  courses.filter((course) =>
    (course.name || "").toLowerCase().includes(keyword.toLowerCase())
  );

export default function CoursesPage() {
  const router = useRouter();

  // Дасгал 3: Local state
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [keyword, setKeyword] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  // Дасгал 5: render ажиглах тоолуур ба A/B хувилбар сонгох
  const [counter, setCounter] = useState(0);
  const [optimized, setOptimized] = useState(true);

  // Дасгал 6: dependency array-д зөвхөн router тул нэг удаа fetch хийнэ
  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    Promise.all([
      apiFetch("/courses"),
      apiFetch("/departments"),
      apiFetch("/users?role=teacher")
    ])
      .then(([c, d, t]) => {
        setCourses(c);
        setDepartments(d);
        setTeachers(t);
      })
      .catch(() => setError("Мэдээлэл авахад алдаа гарлаа"))
      .finally(() => setLoading(false));
  }, [router]);

  // Дасгал 5: useMemo — courses, keyword өөрчлөгдөөгүй бол өмнөх үр дүнг ашиглана
  const memoFiltered = useMemo(() => {
    console.log("filter тооцоолол ажиллав (useMemo)");
    return filterCourses(courses, keyword);
  }, [courses, keyword]);

  // Дасгал 5: useCallback — render бүрт ижил функцийн reference хадгална
  const memoHandleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  // A хувилбар: оновчлолгүй (render бүрт шинэ массив, шинэ функц)
  const filteredCourses = optimized ? memoFiltered : filterCourses(courses, keyword);
  const handleSelect = optimized ? memoHandleSelect : (id) => setSelectedId(id);

  const selectedCourse = courses.find((c) => c.id === selectedId) || null;

  if (loading) return <p>Мэдээлэл ачаалж байна...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main>
      <div className="card">
        <h1>Courses</h1>
        <CourseActions />
      </div>

      <div className="card">
        <h2>Render туршилт</h2>
        <div className="toolbar">
          <button type="button" onClick={() => setCounter((n) => n + 1)}>
            Counter: {counter}
          </button>
          <label>
            <input
              type="checkbox"
              checked={optimized}
              onChange={(e) => {
                console.countReset("CourseItem render"); // тоолуурыг 0-ээс эхлүүлнэ
                setOptimized(e.target.checked);
              }}
            />{" "}
            Оновчлол (React.memo + useMemo + useCallback)
          </label>
        </div>
        <p className="muted">
          F12 → Console нээгээд Counter дарна. Оновчлол асаалттай бол CourseItem дахин render хийхгүй.
        </p>
      </div>

      <div className="card">
        <h2>Хичээл хайх</h2>
        <SearchBox
          value={keyword}
          onChange={setKeyword}
          onClear={() => setKeyword("")}
          placeholder="Хичээлийн нэр..."
        />
        <p className="muted">Олдсон: {filteredCourses.length} / {courses.length}</p>
        <CourseList
          courses={filteredCourses}
          selectedId={selectedId}
          onSelect={handleSelect}
          optimized={optimized}
        />
      </div>

      <div className="card">
        <h2>Сонгосон хичээл</h2>
        <CourseDetail
          course={selectedCourse}
          departments={departments}
          teachers={teachers}
          onClose={() => setSelectedId(null)}
        />
      </div>
    </main>
  );
}