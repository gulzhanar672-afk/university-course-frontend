import Link from "next/link";
import Welcome from "../components/Welcome";

// Server Component ("use client" байхгүй) дотор Client Component (Welcome) ашиглаж байна
export default function HomePage() {
  return (
    <main className="card">
      <h1>University Course Management</h1>
      <Welcome />
      <p>Сургалтын удирдлагын систем</p>

      <ul>
        <li><Link href="/login">Login</Link></li>
        <li><Link href="/dashboard">Dashboard (CRUD)</Link></li>
        <li><Link href="/courses">Courses — хайлт, сонголт, memo</Link></li>
        <li><Link href="/students">Students</Link></li>
        <li><Link href="/reports">Reports — Lazy Loading (B хувилбар)</Link></li>
        <li><Link href="/reports-static">Reports — шууд import (A хувилбар)</Link></li>
        <li><Link href="/departments">Departments — Server Component, revalidate</Link></li>
        <li><Link href="/courses-client">Course жагсаалт — CSR</Link></li>
        <li><Link href="/courses-server">Course жагсаалт — SSR</Link></li>
        <li><Link href="/about-courses">Хичээлийн мэдээлэл — SSG</Link></li>
      </ul>
    </main>
  );
}