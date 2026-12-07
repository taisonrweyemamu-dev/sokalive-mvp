const STORAGE_KEY = "sokalike_staff_session";

// Akaunti za majaribio (MVP pekee — baadaye zihamie MySQL + Backend)
const DEMO_ACCOUNTS = [
  {
    email: "admin@sokalike.tz",
    password: "password123",
    name: "Juma Admin",
    role: "admin",
  },
  {
    email: "mod@sokalike.tz",
    password: "password123",
    name: "Amina Mod",
    role: "moderator",
  },
];

export function getSavedSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loginStaff({ email, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const normalizedEmail = email.trim().toLowerCase();
      const account = DEMO_ACCOUNTS.find(
        (acc) => acc.email === normalizedEmail && acc.password === password
      );

      if (!account) {
        reject(new Error("Barua pepe au nenosiri si sahihi."));
        return;
      }

      const session = {
        name: account.name,
        email: account.email,
        role: account.role,
        loggedInAt: new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      resolve(session);
    }, 250);
  });
}

export function logoutStaff() {
  localStorage.removeItem(STORAGE_KEY);
}