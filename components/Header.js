"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";

// Өмнөх Navbar-ийг Header болгон өргөтгөсөн.
// Хэрэглэгчийн мэдээллийг localStorage-оос биш UserContext-оос авна.
export default function Header() {
  const router = useRouter();
  const { user, logout } = useUser();

  const handleLogout = () => {
    logout(); // Context-ийн user → null, token устна
    router.push("/login");
  };

  return (
    <nav className="navbar">
      <Link href="/"><strong>Course System</strong></Link>
      <Link href="/about-courses">SSG</Link>
      <Link href="/departments">Departments</Link>

      {user ? (
        <>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/students">Students</Link>
          <Link href="/reports">Reports</Link>
          <Link href="/courses-client">CSR</Link>
          <Link href="/courses-server">SSR</Link>
          <span>{user.username} ({user.role})</span>
          <button onClick={handleLogout}>Logout</button>
        </>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </nav>
  );
}