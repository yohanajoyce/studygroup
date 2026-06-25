/* ============================================================
   AUTH.JS — Sistem login & register sederhana via localStorage
   Dipakai oleh: login.html
   Disertakan juga di learner.html & tutor.html untuk cek session
   ============================================================ */

const SG_USERS_KEY = 'sg_users';       // daftar semua akun terdaftar
const SG_SESSION_KEY = 'sg_session';   // siapa yang sedang login sekarang

/* ---------- Util penyimpanan ---------- */

function sgGetUsers() {
  try {
    return JSON.parse(localStorage.getItem(SG_USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function sgSaveUsers(users) {
  localStorage.setItem(SG_USERS_KEY, JSON.stringify(users));
}

function sgGetSession() {
  try {
    return JSON.parse(localStorage.getItem(SG_SESSION_KEY)) || null;
  } catch (e) {
    return null;
  }
}

function sgSetSession(user) {
  // Jangan simpan password di session
  const { password, ...safeUser } = user;
  localStorage.setItem(SG_SESSION_KEY, JSON.stringify(safeUser));
}

function sgLogout() {
  localStorage.removeItem(SG_SESSION_KEY);
  window.location.href = 'login.html';
}

/* ---------- Seed akun demo (biar langsung bisa dicoba) ---------- */

function sgSeedDemoUsers() {
  const users = sgGetUsers();
  const hasDemo = users.some(u => u.email === 'ariel@demo.com' || u.email === 'rizky@demo.com');
  if (hasDemo) return;

  users.push(
    {
      name: 'Chise Hatori',
      email: 'ariel@demo.com',
      password: 'demo123',
      role: 'learner',
      university: 'Universitas Udayana',
      major: 'Teknik Informatika',
      createdAt: new Date().toISOString()
    },
    {
      name: 'Gojo Satoru',
      email: 'rizky@demo.com',
      password: 'demo123',
      role: 'tutor',
      university: 'Universitas Udayana',
      major: 'Teknik Informatika',
      createdAt: new Date().toISOString()
    }
  );
  sgSaveUsers(users);
}

/* ---------- Registrasi ---------- */

function sgRegister({ name, email, password, role, university, major }) {
  const users = sgGetUsers();
  const emailNorm = email.trim().toLowerCase();

  if (users.some(u => u.email === emailNorm)) {
    return { ok: false, message: 'Email ini sudah terdaftar. Coba login.' };
  }

  const newUser = {
    name: name.trim(),
    email: emailNorm,
    password, // catatan: ini contoh edukatif, jangan simpan password polos di aplikasi produksi sungguhan
    role,
    university: university || '',
    major: major || '',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  sgSaveUsers(users);
  sgSetSession(newUser);

  return { ok: true, user: newUser };
}

/* ---------- Login ---------- */

function sgLogin({ email, password }) {
  const users = sgGetUsers();
  const emailNorm = email.trim().toLowerCase();
  const user = users.find(u => u.email === emailNorm);

  if (!user) {
    return { ok: false, message: 'Email belum terdaftar. Silakan daftar dulu.' };
  }
  if (user.password !== password) {
    return { ok: false, message: 'Password salah. Coba lagi.' };
  }

  sgSetSession(user);
  return { ok: true, user };
}

/* ---------- Penjaga halaman (route guard) ---------- */

// Panggil di awal learner.html / tutor.html untuk memastikan
// hanya role yang sesuai yang bisa mengakses halaman tersebut.
function sgRequireRole(expectedRole) {
  const session = sgGetSession();
  if (!session) {
    window.location.href = 'login.html';
    return null;
  }
  if (session.role !== expectedRole) {
    // Salah halaman — lempar ke halaman yang sesuai role-nya
    window.location.href = session.role === 'tutor' ? 'tutor.html' : 'learner.html';
    return null;
  }
  return session;
}

function sgGetInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
