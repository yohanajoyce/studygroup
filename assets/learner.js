/* ============================================================
   LEARNER.JS — Logika khusus halaman Learner
   Dipakai oleh: learner.html
   ============================================================ */

let pendingJoinGroupId = '';
let currentLearnerSession = null;

/* ---------- Inisialisasi halaman dengan data user yang login ---------- */

function sgInitLearnerPage(session) {
  currentLearnerSession = session;

  document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = session.name);
  document.querySelectorAll('[data-user-initials]').forEach(el => el.textContent = sgGetInitials(session.name));
  document.querySelectorAll('[data-user-firstname]').forEach(el => el.textContent = session.name.split(' ')[0]);
}

/* ---------- Render Study Group ---------- */

// Render kartu mini untuk beranda (hscroll)
function renderHomeGroupMini() {
  const wrap = document.getElementById('homeGroupMiniWrap');
  if (!wrap) return;

  const groups = sgGetGroups().slice(0, 6);
  wrap.innerHTML = groups.map(g => sgMiniCardHTML(g)).join('');
}

function sgMiniCardHTML(g) {
  const joined = sgIsMember(g, currentLearnerSession.email);
  return `
    <div class="sg-mini" onclick="openJoinModal('${g.id}')">
      <div class="sg-mini-header">
        <div class="sg-mini-icon" style="background:${g.iconBg};">${sgGroupIconSVG(g.icon)}</div>
        <div><div class="sg-mini-name">${g.name}</div><div class="sg-mini-sub">${g.course} · ${g.semester}</div></div>
      </div>
      <div class="sg-mini-meta">
        <div class="sg-mini-stat"><strong>${g.members.length}</strong> anggota</div>
        <div class="sg-mini-stat">·</div>
        <div class="sg-mini-stat">${g.day}</div>
      </div>
      <button class="sg-join-btn" ${joined ? 'style="background:var(--success-light);color:var(--success);"' : ''}>
        ${joined ? '✓ Bergabung' : '+ Gabung Group'}
      </button>
    </div>`;
}

// Render daftar lengkap kartu di screen "Study Group"
function renderFullGroupList() {
  const wrap = document.getElementById('fullGroupListWrap');
  if (!wrap) return;

  const groups = sgGetGroups();

  if (groups.length === 0) {
    wrap.innerHTML = `<div class="empty-state">
        <div class="empty-state-icon">📚</div>
        <div class="empty-state-text">Belum ada study group. Coba lagi nanti!</div>
      </div>`;
    return;
  }

  wrap.innerHTML = groups.map(g => sgFullCardHTML(g)).join('');
}

function sgFullCardHTML(g) {
  const joined = sgIsMember(g, currentLearnerSession.email);
  const isFull = g.members.length >= g.maxMembers;
  const tutorLabel = g.tutorName ? ('✓ Tutor: ' + g.tutorName) : 'Butuh Tutor';
  const tutorBadgeClass = g.tutorName ? 'badge-success' : 'badge-warn';

  const memberAvatars = g.members.slice(0, 3).map(email =>
    `<div class="sg-member-av" style="background:#EEF0FE;color:#4F46E5;">${sgGroupInitialsFromEmail(email)}</div>`
  ).join('');
  const extraCount = g.members.length > 3 ? `<div class="sg-member-av" style="background:#F1F5F9;color:#64748B;">+${g.members.length - 3}</div>` : '';

  let actionBtn;
  if (joined) {
    actionBtn = `<button class="sg-joined-btn">✓ Bergabung</button>`;
  } else if (isFull) {
    actionBtn = `<button class="sg-joined-btn" style="background:var(--g100);color:var(--g400);" disabled>Penuh</button>`;
  } else {
    actionBtn = `<button class="sg-join-full" onclick="openJoinModal('${g.id}')">Gabung</button>`;
  }

  return `
    <div class="sg-card">
      <div class="sg-card-banner" style="background:${g.bannerGrad};"></div>
      <div class="sg-card-body">
        <div class="sg-card-top">
          <div class="sg-icon-lg" style="background:${g.iconBg};">${sgGroupIconSVG(g.icon)}</div>
          <div style="flex:1;">
            <div class="sg-card-name">${g.name}</div>
            <div class="sg-card-course">${g.course} · ${g.semester}</div>
            <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">
              <span class="badge ${tutorBadgeClass}">${tutorLabel}</span>
              <span class="badge badge-primary">${sgFormatMemberBadge(g)}</span>
            </div>
          </div>
        </div>
        <div class="sg-card-desc">${g.description || 'Belum ada deskripsi.'}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="badge badge-accent">${g.day} · ${g.time}</span>
          <span class="badge badge-primary">Video call</span>
        </div>
        <div class="sg-card-footer">
          <div class="sg-members">${memberAvatars}${extraCount}</div>
          <span class="sg-member-count">${g.members.length} anggota bergabung</span>
          ${actionBtn}
        </div>
      </div>
    </div>`;
}

/* ---------- Join Study Group ---------- */

function openJoinModal(groupId) {
  const groups = sgGetGroups();
  const g = groups.find(x => x.id === groupId);
  if (!g) return;

  pendingJoinGroupId = groupId;
  document.getElementById('joinModalTitle').textContent = 'Gabung: ' + g.name;
  document.getElementById('joinModalSub').textContent = 'Pastikan jadwal kamu cocok sebelum bergabung!';
  document.getElementById('jiCourse').textContent = g.course + ' · ' + g.semester;
  document.getElementById('jiTutor').textContent = g.tutorName || 'Belum ada tutor';
  document.getElementById('jiMembers').textContent = sgFormatMemberBadge(g);
  document.getElementById('jiSchedule').textContent = g.day + ', ' + g.time;
  openModal('join');
}

function confirmJoin() {
  const result = sgJoinGroup(pendingJoinGroupId, currentLearnerSession);
  closeModal('joinModal');

  if (!result.ok) {
    alert(result.message);
    return;
  }

  document.getElementById('joinedGroupName').textContent = result.group.name;
  openModal('joinSuccess');

  renderHomeGroupMini();
  renderFullGroupList();
  renderMyGroups();
}

/* ---------- Dashboard: Study Group Saya ---------- */

function renderMyGroups() {
  const wrap = document.getElementById('myGroupsWrap');
  if (!wrap) return;

  const myGroups = sgGetGroups().filter(g => sgIsMember(g, currentLearnerSession.email));

  const statEl = document.getElementById('statGroupsJoined');
  if (statEl) statEl.textContent = myGroups.length;

  if (myGroups.length === 0) {
    wrap.innerHTML = `<div class="empty-state">
        <div class="empty-state-icon">👥</div>
        <div class="empty-state-text">Kamu belum gabung study group apapun</div>
      </div>`;
    return;
  }

  wrap.innerHTML = myGroups.map(g => `
    <div class="my-sg-card">
      <div class="my-sg-icon" style="background:${g.iconBg};">${sgGroupIconSVG(g.icon)}</div>
      <div>
        <div class="my-sg-name">${g.name}</div>
        <div class="my-sg-meta">Sesi berikutnya: ${g.day} · ${g.time}</div>
      </div>
      <div class="my-sg-arrow">›</div>
    </div>`).join('');
}

/* ---------- Navigasi: scroll halus ke section dalam screen ---------- */

function sgScrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ---------- Hitung estimasi "Total Dihemat" vs les privat ---------- */

const SG_AVG_PRIVATE_TUTOR_PRICE = 80000; // estimasi harga rata-rata les privat per sesi

function renderTotalSaved(completedSessions) {
  const el = document.getElementById('statTotalSaved');
  if (!el) return;

  // Rata-rata harga tutor StudyGroup dari data SG_TUTORS yang ada
  const prices = Object.values(SG_TUTORS).map(t => t.priceNum);
  const avgStudyGroupPrice = prices.reduce((a, b) => a + b, 0) / prices.length;

  const savedPerSession = SG_AVG_PRIVATE_TUTOR_PRICE - avgStudyGroupPrice;
  const totalSaved = Math.max(0, Math.round(savedPerSession * completedSessions));

  el.textContent = '~' + Math.round(totalSaved / 1000) + 'K';
}

/* ---------- Rekap Performa Belajar (Beranda Learner) ---------- */

function renderPerformanceRecap(completedSessions) {
  const elSessions = document.getElementById('perfTotalSessions');
  const elHours = document.getElementById('perfStudyHours');
  const elSubjects = document.getElementById('perfSubjectsCount');
  if (!elSessions) return; // section tidak ada di halaman ini

  // Mata kuliah unik yang sedang dipelajari, dari study group yang sudah diikuti learner
  const myGroups = sgGetGroups().filter(g => sgIsMember(g, currentLearnerSession.email));
  const uniqueCourses = [...new Set(myGroups.map(g => g.course))];
  const subjectsCount = Math.max(uniqueCourses.length, 1); // minimal 1 biar tidak terasa kosong di demo

  // Estimasi jam belajar: rata-rata 75 menit per sesi
  const estimatedHours = Math.round((completedSessions * 75 / 60) * 10) / 10;

  elSessions.textContent = completedSessions;
  elHours.textContent = estimatedHours;
  elSubjects.textContent = subjectsCount;
}

/* ---------- Sistem Booking Dinamis ---------- */

let sgBookingState = { date: null, time: null, duration: 90 };

function renderBookingScreen() {
  const t = SG_TUTORS[currentTutorId];
  if (!t) return;

  // Ambil tanggal unik dari schedule (urut, tanpa duplikat)
  const uniqueDates = [];
  t.schedule.forEach(s => {
    if (!uniqueDates.some(d => d.date === s.date)) {
      uniqueDates.push({ day: s.day, date: s.date });
    }
  });

  sgBookingState.date = uniqueDates[0] ? uniqueDates[0].date : null;
  const firstAvailable = t.schedule.find(s => !s.taken);
  sgBookingState.time = firstAvailable ? firstAvailable.time : null;
  sgBookingState.duration = 90;

  const dateWrap = document.getElementById('bookingDateWrap');
  if (dateWrap) {
    dateWrap.innerHTML = uniqueDates.map(d => `
      <div class="date-btn${d.date === sgBookingState.date ? ' sel' : ''}" onclick="sgSelectBookingDate(${d.date})" data-date="${d.date}">
        <div class="date-day">${d.day}</div><div class="date-num">${d.date}</div>
      </div>`).join('');
  }

  renderBookingTimes();
  renderBookingDurations();
  updateBookingSummary();
}

function renderBookingTimes() {
  const t = SG_TUTORS[currentTutorId];
  const timeWrap = document.getElementById('bookingTimeWrap');
  if (!timeWrap || !t) return;

  const slotsForDate = t.schedule.filter(s => s.date === sgBookingState.date);

  timeWrap.innerHTML = slotsForDate.map(s => {
    if (s.taken) {
      return `<div class="time-btn full">${s.time}</div>`;
    }
    const isSel = s.time === sgBookingState.time;
    return `<div class="time-btn${isSel ? ' sel' : ''}" onclick="sgSelectBookingTime('${s.time}')">${s.time}</div>`;
  }).join('');
}

function renderBookingDurations() {
  const durWrap = document.getElementById('bookingDurationWrap');
  if (!durWrap) return;
  const options = [60, 90, 120];
  durWrap.innerHTML = options.map(d => `
    <div class="dur-btn${d === sgBookingState.duration ? ' sel' : ''}" onclick="sgSelectBookingDuration(${d})">${d} mnt</div>
  `).join('');
}

function sgSelectBookingDate(date) {
  sgBookingState.date = date;
  const t = SG_TUTORS[currentTutorId];
  const slotsForDate = t.schedule.filter(s => s.date === date && !s.taken);
  sgBookingState.time = slotsForDate[0] ? slotsForDate[0].time : null;

  document.querySelectorAll('#bookingDateWrap .date-btn').forEach(el => {
    el.classList.toggle('sel', Number(el.getAttribute('data-date')) === date);
  });
  renderBookingTimes();
  updateBookingSummary();
}

function sgSelectBookingTime(time) {
  sgBookingState.time = time;
  renderBookingTimes();
  updateBookingSummary();
}

function sgSelectBookingDuration(duration) {
  sgBookingState.duration = duration;
  renderBookingDurations();
  updateBookingSummary();
}

function updateBookingSummary() {
  const t = SG_TUTORS[currentTutorId];
  if (!t) return;

  const sessionCost = Math.round(t.priceNum * (sgBookingState.duration / 60));
  const platformFee = Math.round(sessionCost * 0.1);
  const total = sessionCost + platformFee;

  const fmt = n => 'Rp' + n.toLocaleString('id-ID');

  const el = id => document.getElementById(id);
  if (el('paySessionLabel')) el('paySessionLabel').textContent = 'Biaya sesi (' + sgBookingState.duration + ' menit)';
  if (el('paySessionValue')) el('paySessionValue').textContent = fmt(sessionCost);
  if (el('payFeeValue')) el('payFeeValue').textContent = fmt(platformFee);
  if (el('payTotalValue')) el('payTotalValue').textContent = fmt(total);

  const confirmBtn = el('bookingConfirmBtn');
  if (confirmBtn) {
    confirmBtn.disabled = !sgBookingState.date || !sgBookingState.time;
  }
}

/* ---------- Booking Sesi ---------- */

function showBookingSuccess() {
  if (!sgBookingState.date || !sgBookingState.time) return;

  const t = SG_TUTORS[currentTutorId];
  const nameEl = document.getElementById('bookingSuccessTutorName');
  if (nameEl && t) nameEl.textContent = t.name;

  const detailEl = document.getElementById('bookingSuccessDetail');
  if (detailEl && t) {
    const sched = t.schedule.find(s => s.date === sgBookingState.date);
    const dayLabel = sched ? sched.day : '';
    detailEl.textContent = dayLabel + ', ' + sgBookingState.date + ' · ' + sgBookingState.time + ' WIB (' + sgBookingState.duration + ' menit)';
  }

  openModal('success');
}

/* ---------- Data Tutor & Profil Dinamis ---------- */

const SG_TUTORS = {
  gojo: {
    initials: 'GS',
    avClass: 'av-blue',
    name: 'Gojo Satoru',
    university: 'Universitas Udayana',
    major: 'Teknik Informatika',
    subjects: ['Statistika', 'Kalkulus', 'Matematika Diskrit', 'Aljabar Linear', 'Probabilitas'],
    about: 'Mahasiswa TI semester 7 Unud. Sudah mengajar selama 1 tahun di platform ini. Suka menjelaskan dengan analogi & contoh nyata yang dekat sama kehidupan kampus. Bisa bantu sampai UTS/UAS!',
    rating: '4.9',
    sessions: '52',
    reviews: '38',
    price: 'Rp35.000',
    priceNum: 35000,
    schedule: [
      { day: 'Sen', date: 23, time: '14.00' },
      { day: 'Sel', date: 24, time: '10.00', taken: true },
      { day: 'Sel', date: 24, time: '15.00' },
      { day: 'Rab', date: 25, time: '13.00' },
      { day: 'Kam', date: 26, time: '09.00', taken: true },
      { day: 'Jum', date: 27, time: '16.00' }
    ]
  },
  zoro: {
    initials: 'RZ',
    avClass: 'av-purple',
    name: 'Roronoa Zoro',
    university: 'Universitas Udayana',
    major: 'Matematika',
    subjects: ['Statistika', 'Riset Operasi'],
    about: 'Mahasiswa Matematika Unud yang fokus di riset operasi dan statistika. Penjelasannya tegas dan to the point, cocok buat yang mau langsung paham inti materinya.',
    rating: '4.8',
    sessions: '31',
    reviews: '24',
    price: 'Rp25.000',
    priceNum: 25000,
    schedule: [
      { day: 'Sen', date: 23, time: '08.00' },
      { day: 'Sen', date: 23, time: '20.00', taken: true },
      { day: 'Rab', date: 25, time: '08.00' },
      { day: 'Kam', date: 26, time: '19.00' },
      { day: 'Sab', date: 28, time: '10.00' }
    ]
  },
  dazai: {
    initials: 'DO',
    avClass: 'av-green',
    name: 'Dazai Osamu',
    university: 'Universitas Udayana',
    major: 'Statistika',
    subjects: ['Statistika', 'Pemrograman R', 'Python'],
    about: 'Mahasiswa Statistika Unud, jago mengolah data dengan R dan Python. Santai saat menjelaskan, sering pakai studi kasus dunia nyata biar gampang nyantol.',
    rating: '4.7',
    sessions: '27',
    reviews: '19',
    price: 'Rp20.000',
    priceNum: 20000,
    schedule: [
      { day: 'Sel', date: 24, time: '13.00', taken: true },
      { day: 'Sel', date: 24, time: '17.00' },
      { day: 'Kam', date: 26, time: '13.00' },
      { day: 'Jum', date: 27, time: '17.00' },
      { day: 'Sab', date: 28, time: '09.00' },
      { day: 'Sab', date: 28, time: '14.00', taken: true }
    ]
  },
  kaneki: {
    initials: 'KK',
    avClass: 'av-orange',
    name: 'Kaneki Ken',
    university: 'Universitas Udayana',
    major: 'Ekonomi',
    subjects: ['Akuntansi', 'Ekonomi Mikro'],
    about: 'Mahasiswa Ekonomi UNUD dengan pengalaman mengajar akuntansi dasar dan ekonomi mikro. Sabar dan detail, sering dipakai untuk persiapan UTS/UAS.',
    rating: '4.9',
    sessions: '63',
    reviews: '41',
    price: 'Rp30.000',
    priceNum: 30000,
    schedule: [
      { day: 'Sen', date: 23, time: '11.00' },
      { day: 'Rab', date: 25, time: '11.00', taken: true },
      { day: 'Rab', date: 25, time: '16.00' },
      { day: 'Jum', date: 27, time: '11.00' },
      { day: 'Min', date: 29, time: '10.00' }
    ]
  }
};

let currentTutorId = 'gojo';

function showTutorProfile(tutorId) {
  const t = SG_TUTORS[tutorId];
  if (!t) return;
  currentTutorId = tutorId;

  document.querySelectorAll('[data-tutor-initials]').forEach(el => el.textContent = t.initials);
  document.querySelectorAll('[data-tutor-name]').forEach(el => el.textContent = t.name);
  document.querySelectorAll('[data-tutor-uni]').forEach(el => el.textContent = t.university + ' · ' + t.major);
  document.querySelectorAll('[data-tutor-major]').forEach(el => el.textContent = t.subjects[0] || t.major);
  document.querySelectorAll('[data-tutor-about]').forEach(el => el.textContent = t.about);
  document.querySelectorAll('[data-tutor-about-title]').forEach(el => el.textContent = 'Tentang ' + t.name.split(' ')[0]);
  document.querySelectorAll('[data-tutor-rating]').forEach(el => el.textContent = t.rating);
  document.querySelectorAll('[data-tutor-sessions]').forEach(el => el.textContent = t.sessions);
  document.querySelectorAll('[data-tutor-reviews]').forEach(el => el.textContent = t.reviews);
  document.querySelectorAll('[data-tutor-price]').forEach(el => el.textContent = t.price);

  const subjWrap = document.getElementById('tutorSubjectsWrap');
  if (subjWrap) {
    subjWrap.innerHTML = t.subjects.map(s => '<span class="tag">' + s + '</span>').join('');
  }

  const schedWrap = document.getElementById('tutorScheduleWrap');
  if (schedWrap) {
    schedWrap.innerHTML = t.schedule.map(s =>
      `<div class="sched-slot${s.taken ? '' : ' av'}">${s.day} · ${s.time}</div>`
    ).join('');
  }

  const avLg = document.getElementById('tutorProfileAvatar');
  if (avLg) avLg.textContent = t.initials;

  const avSm = document.getElementById('bookingTutorAvatar');
  if (avSm) {
    avSm.textContent = t.initials;
    avSm.className = 'av av-sm ' + t.avClass;
  }

  goScreen(3);
}

/* ---------- Jalankan saat halaman dimuat ---------- */

document.addEventListener('DOMContentLoaded', function () {
  const session = sgRequireRole('learner');
  if (!session) return; // sudah di-redirect oleh sgRequireRole

  sgSeedDemoGroups();
  sgInitLearnerPage(session);
  renderHomeGroupMini();
  renderFullGroupList();
  renderMyGroups();
  renderTotalSaved(7);
  renderPerformanceRecap(7);
  goScreen(0);
});
