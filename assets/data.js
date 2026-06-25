/* ============================================================
   DATA.JS — Penyimpanan & logika Study Group (localStorage)
   Dipakai oleh: learner.html, tutor.html
   ============================================================ */

const SG_GROUPS_KEY = 'sg_groups';

/* ---------- Util penyimpanan ---------- */

function sgGetGroups() {
  try {
    return JSON.parse(localStorage.getItem(SG_GROUPS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function sgSaveGroups(groups) {
  localStorage.setItem(SG_GROUPS_KEY, JSON.stringify(groups));
}

function sgGenId() {
  return 'sg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

/* ---------- Seed data contoh (biar tidak kosong saat pertama dibuka) ---------- */

function sgSeedDemoGroups() {
  const groups = sgGetGroups();
  if (groups.length > 0) return; // sudah pernah di-seed, jangan diulang

  const seed = [
    {
      id: sgGenId(),
      name: 'Statistika Deskriptif',
      course: 'Statistika',
      semester: 'Semester 3-4',
      description: 'Kelompok belajar statistika deskriptif untuk mahasiswa semester 3-4. Cocok untuk yang mau persiapan UTS/UAS!',
      day: 'Selasa & Kamis',
      time: '19.00 WIB',
      maxMembers: 20,
      tutorEmail: 'rizky@demo.com',
      tutorName: 'Gojo Satoru',
      members: ['ariel@demo.com'],
      icon: 'chart',
      iconBg: '#EEF0FE',
      bannerGrad: 'linear-gradient(90deg, #4F46E5, #4F46E5)',
      createdAt: new Date().toISOString()
    },
    {
      id: sgGenId(),
      name: 'Kalkulus Integral',
      course: 'Matematika',
      semester: 'Semester 1-2',
      description: 'Belajar integral dari dasar sampai teknik substitusi dan parsial.',
      day: 'Senin & Rabu',
      time: '20.00 WIB',
      maxMembers: 15,
      tutorEmail: 'rizky@demo.com',
      tutorName: 'Gojo Satoru',
      members: [],
      icon: 'integral',
      iconBg: '#FCE9F1',
      bannerGrad: 'linear-gradient(90deg, #DB2777, #4F46E5)',
      createdAt: new Date().toISOString()
    },
    {
      id: sgGenId(),
      name: 'Fisika Dasar 2',
      course: 'Fisika',
      semester: 'Semester 2',
      description: 'Grup belajar Fisika Dasar 2 — listrik, magnet, optik. Masih butuh tutor! Kalau kamu jago fisika, bantu yuk.',
      day: 'Kamis',
      time: '14.00 WIB',
      maxMembers: 10,
      tutorEmail: '',
      tutorName: '',
      members: [],
      icon: 'bolt',
      iconBg: '#E0F2FE',
      bannerGrad: 'linear-gradient(90deg, #0891B2, #4F46E5)',
      createdAt: new Date().toISOString()
    }
  ];

  sgSaveGroups(seed);
}

/* ---------- Membuat study group baru (oleh Tutor) ---------- */

function sgCreateGroup({ name, course, semester, description, day, time, maxMembers }, tutorSession) {
  const groups = sgGetGroups();

  const newGroup = {
    id: sgGenId(),
    name: name.trim(),
    course: course.trim(),
    semester,
    description: description.trim(),
    day,
    time,
    maxMembers: Number(maxMembers) || 15,
    tutorEmail: tutorSession.email,
    tutorName: tutorSession.name,
    members: [],
    icon: 'book',
    iconBg: '#EEF0FE',
    bannerGrad: 'linear-gradient(90deg, #4F46E5, #DB2777)',
    createdAt: new Date().toISOString()
  };

  groups.unshift(newGroup);
  sgSaveGroups(groups);
  return newGroup;
}

/* ---------- Gabung study group (oleh Learner) ---------- */

function sgJoinGroup(groupId, learnerSession) {
  const groups = sgGetGroups();
  const group = groups.find(g => g.id === groupId);
  if (!group) return { ok: false, message: 'Study group tidak ditemukan.' };

  if (group.members.includes(learnerSession.email)) {
    return { ok: false, message: 'Kamu sudah bergabung di grup ini.' };
  }
  if (group.members.length >= group.maxMembers) {
    return { ok: false, message: 'Study group ini sudah penuh.' };
  }

  group.members.push(learnerSession.email);
  sgSaveGroups(groups);
  return { ok: true, group };
}

function sgIsMember(group, email) {
  return group.members.includes(email);
}

/* ---------- Keluarkan anggota dari study group (oleh Tutor) ---------- */

function sgRemoveMember(groupId, learnerEmail) {
  const groups = sgGetGroups();
  const group = groups.find(g => g.id === groupId);
  if (!group) return { ok: false, message: 'Study group tidak ditemukan.' };

  const idx = group.members.indexOf(learnerEmail);
  if (idx === -1) return { ok: false, message: 'Anggota tidak ditemukan di grup ini.' };

  group.members.splice(idx, 1);
  sgSaveGroups(groups);
  return { ok: true, group };
}

/* ---------- Cari nama anggota dari email (lewat data akun terdaftar) ---------- */

function sgGetUserNameByEmail(email) {
  const users = sgGetUsers();
  const user = users.find(u => u.email === email);
  return user ? user.name : email;
}

/* ---------- Helper tampilan ---------- */

function sgGroupInitialsFromEmail(email) {
  if (!email) return '??';
  return email.slice(0, 2).toUpperCase();
}

function sgFormatMemberBadge(group) {
  return group.members.length + '/' + group.maxMembers + ' anggota';
}

/* ---------- Ikon study group (SVG transparan, bukan emoji) ---------- */

const SG_GROUP_ICONS = {
  chart: '<path d="M18 20V10"></path><path d="M12 20V4"></path><path d="M6 20v-6"></path>',
  integral: '<path d="M16 4c-2 0-3 1.5-3.4 4l-1.2 8c-.4 2.5-1.4 4-3.4 4"></path><path d="M8 4c2 0 3 1.5 3.4 4"></path>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"></rect><line x1="8" y1="6" x2="16" y2="6"></line><line x1="8" y1="11" x2="8" y2="11"></line><line x1="12" y1="11" x2="12" y2="11"></line><line x1="16" y1="11" x2="16" y2="11"></line><line x1="8" y1="15" x2="8" y2="15"></line><line x1="12" y1="15" x2="12" y2="15"></line><line x1="16" y1="15" x2="16" y2="15"></line><line x1="8" y1="19" x2="8" y2="19"></line>',
  code: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  coin: '<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',
  flask: '<path d="M9 2v6.5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L15 8.5V2"></path><line x1="9" y1="2" x2="15" y2="2"></line>',
};

function sgGroupIconSVG(name) {
  const inner = SG_GROUP_ICONS[name] || SG_GROUP_ICONS.book;
  return '<svg class="sg-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
}
