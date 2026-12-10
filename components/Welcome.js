"use client";

import { useState } from "react";

// Client Component: хэрэглэгчийн оруулгад хариу үйлдэл үзүүлдэг тул "use client" хэрэгтэй
export default function Welcome() {
  const [name, setName] = useState("");

  return (
    <section>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Нэрээ оруулна уу"
      />
      <p>Сайн байна уу, {name}</p>
    </section>
  );
}