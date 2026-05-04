const KEY = "HOSPITAL_AUTH_V1";

// Demo users (replace later with database)
const USERS = [
  { id: "1", role: "admin",   username: "admin",   password: "admin123" },
  { id: "2", role: "staff",   username: "staff",   password: "staff123" },
  { id: "3", role: "doctor",  username: "doctor",  password: "doctor123" },
  { id: "4", role: "patient", username: "patient", password: "patient123" },
];

export function getSession() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function login(username, password) {
  const user = USERS.find(
    u => u.username === username && u.password === password
  );
  if (!user) throw new Error("Invalid username or password");

  const session = {
    id: user.id,
    username: user.username,
    role: user.role,
    loggedInAt: new Date().toISOString(),
  };

  localStorage.setItem(KEY, JSON.stringify(session));
  return session;
}

export function logout() {
  localStorage.removeItem(KEY);
}