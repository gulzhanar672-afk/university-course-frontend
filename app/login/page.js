"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveAuth } from "../../lib/auth";
import { useUser } from "../../context/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Нэвтрэхэд алдаа гарлаа");
        return;
      }

      saveAuth(data.token, data.user);
      setUser(data.user); // Лаб 5–6: username, role-ийг Context-д хадгална
      router.push("/dashboard");
    } catch (err) {
      setError("Backend сервертэй холбогдож чадсангүй");
    }
  };

  return (
    <main className="card auth-box">
      <h1>Нэвтрэх</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-primary">Нэвтрэх</button>
      </form>
    </main>
  );
}