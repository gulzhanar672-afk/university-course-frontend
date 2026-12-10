"use client";

import { useUser } from "../context/UserContext";

export default function UserInfo() {
  const { user } = useUser();

  if (!user) return <p>Нэвтрээгүй байна</p>;

  return (
    <div>
      <p>Хэрэглэгч: <strong>{user.username}</strong></p>
      <p>Эрх: <strong>{user.role}</strong></p>
    </div>
  );
}