const TOKEN_KEY = "token";
const USER_KEY = "user";

export function getTokenExpiry(token) {
  try {
    const payload = token.split(".")[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const data = JSON.parse(atob(payload));
    return data.exp ? data.exp * 1000 : null; 
  } catch {
    return null;
  }
}
export function isTokenExpired(token) {
  const exp = getTokenExpiry(token);
  return !exp || Date.now() >= exp;
}

export function saveAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));

  const exp = getTokenExpiry(token);
  const maxAge = exp ? Math.max(0, Math.floor((exp - Date.now()) / 1000)) : 3600;
  document.cookie = `${TOKEN_KEY}=${token}; path=/; max-age=${maxAge}; SameSite=Lax`;

  window.dispatchEvent(new Event("auth-change"));
}

export function getToken() {
  if (typeof window === "undefined") return null;
  const token = localStorage.getItem(TOKEN_KEY);

  if (token && isTokenExpired(token)) {
    clearAuth();
    return null;
  }
  return token;
}

export function getUser() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  document.cookie = `${TOKEN_KEY}=; path=/; max-age=0`;
  window.dispatchEvent(new Event("auth-change"));
}


export function can(user, action) {
  if (!user) return false;

  const permissions = {
    "course:create": ["admin", "teacher"],
    "course:edit": ["admin", "teacher"],
    "course:delete": ["admin"]
  };

  return (permissions[action] || []).includes(user.role);
}