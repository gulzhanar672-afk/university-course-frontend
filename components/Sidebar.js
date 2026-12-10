"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import UserInfo from "./UserInfo";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/students", label: "Students" },
  { href: "/reports", label: "Reports" },
  { href: "/departments", label: "Departments" }
];

// Бүх хуудсанд давтагдах хажуугийн цэс
export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <UserInfo />
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={pathname === link.href ? "active" : ""}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}