import DepartmentSearch from "../../components/DepartmentSearch";

// Дасгал 2, 6: Server Component, нийтийн өгөгдөл, revalidate кеш.
// Тэнхимийн жагсаалт ховор өөрчлөгддөг тул 60 секунд кешлэнэ.
// Production (npm run build && npm start) горимд 60 секундын дотор refresh хийхэд
// доорх "Үүсгэсэн цаг" өөрчлөгдөхгүй — кешээс ирсэн гэсэн үг.
export const revalidate = 60;

export default async function DepartmentsPage() {
  let departments = [];
  let error = "";

  try {
    const response = await fetch(`${process.env.API_URL}/departments`, {
      next: { revalidate: 60 }
    });
    if (!response.ok) throw new Error();
    departments = await response.json();
  } catch {
    error = "Тэнхимийн мэдээлэл авахад алдаа гарлаа (backend ажиллаж байгаа эсэхийг шалгана уу)";
  }

  return (
    <main className="card">
      <h1>Departments — Server Component</h1>
      <p className="muted">
        Үүсгэсэн цаг: {new Date().toLocaleTimeString("mn-MN")} · кеш: revalidate 60 сек
      </p>
      {error ? <p className="error">{error}</p> : <DepartmentSearch departments={departments} />}
    </main>
  );
}