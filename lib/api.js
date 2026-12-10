import { getToken, clearAuth } from "./auth";

export async function apiFetch(path, options = {}) {
  const token = getToken();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  // 401 — token байхгүй, хүчингүй, хугацаа дууссан → дахин нэвтрэх
  if (response.status === 401) {
    clearAuth();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = "/login";
    throw new Error("Дахин нэвтэрнэ үү");
  }

  // 204 — DELETE-ийн хариунд body байхгүй
  const data = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    // 403 — нэвтэрсэн ч эрх хүрэхгүй
    const message = response.status === 403
      ? "Танд энэ үйлдлийг хийх эрх байхгүй (403)"
      : data?.message || `Алдаа (${response.status})`;
    throw new Error(message);
  }

  return data;
}