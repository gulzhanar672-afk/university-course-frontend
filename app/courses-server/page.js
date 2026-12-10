import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CoursesServerPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/login");
  }

  const response = await fetch(
    `${process.env.API_URL}/courses`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  if (response.status === 401) {
    redirect("/login");
  }

  if (!response.ok) {
    throw new Error("Course мэдээлэл авахад алдаа гарлаа");
  }

  const courses = await response.json();

  return (
    <main>
      <h1>Course жагсаалт — SSR</h1>
      {/* Лаб 5–6: no-store тул refresh бүрт цаг өөрчлөгдөнө (departments-тэй харьцуулах) */}
      <p className="muted">
        Үүсгэсэн цаг: {new Date().toLocaleTimeString("mn-MN")} · кеш: no-store
      </p>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.name}</li>
        ))}
      </ul>
    </main>
  );
}