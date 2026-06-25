/* ============================================================
   TUTOR.JS — Logika khusus halaman Tutor
   Dipakai oleh: tutor.html
   ============================================================ */

let currentTutorSession = null;

/* ---------- Inisialisasi halaman dengan data user yang login ---------- */

function sgInitTutorPage(session) {
  currentTutorSession = session;

  document.querySelectorAll('[data-user-name]').forEach(el => el.textContent = session.name);
  document.querySelectorAll('[data-user-initials]').forEach(el => el.textContent = sgGetInitials(session.name));
  document.querySelectorAll('[data-user-firstname]').forEach(el => el.textContent = session.name.split(' ')[0]);
}

/* ---------- Render: Study Group milik Tutor ini (dashboard & screen kelola) ---------- */

function sgMyTutorGroups() {
  return sgGetGroups().filter(g => g.tutorEmail === currentTutorSession.email);
}

function renderTutorDashGroups() {
  const wrap = document.getElementById('tutorDashGroupsWrap');
  if (!wrap) return;

  const myGroups = sgMyTutorGroups();

  if (myGroups.length === 0) {
    wrap.innerHTML = `<div class="empty-state">
        <div class="empty-state-icon">📚</div>
        <div class="empty-state-text">Kamu belum membuat study group</div>
        <button class="btn btn-outline" style="margin-top:14px;" onclick="openModal('createSG')">+ Buat Study Group</button>
      </div>`;
    return;
  }

  wrap.innerHTML = myGroups.slice(0, 3).map(g => `
    <div class="my-sg-card">
      <div class="my-sg-icon" style="background:${g.iconBg};">${sgGroupIconSVG(g.icon)}</div>
      <div>
        <div class="my-sg-name">${g.name}</div>
        <div class="my-sg-meta">${g.members.length} anggota · Sesi berikutnya: ${g.day} ${g.time}</div>
      </div>
      <div class="my-sg-arrow">›</div>
    </div>`).join('');
}

function renderTutorGroupList() {
  const wrap = document.getElementById('tutorGroupListWrap');
  if (!wrap) return;

  const myGroups = sgMyTutorGroups();

  if (myGroups.length === 0) {
    wrap.innerHTML = `<div class="empty-state">
        <div class="empty-state-icon">📚</div>
        <div class="empty-state-text">Buat study group baru untuk menjangkau lebih banyak learner</div>
        <button class="btn btn-outline" style="margin-top:14px;" onclick="openModal('createSG')">+ Buat Study Group</button>
      </div>`;
    return;
  }

  wrap.innerHTML = myGroups.map(g => {
    const memberAvatars = g.members.slice(0, 3).map(email =>
      `<div class="sg-member-av" style="background:#EEF0FE;color:#4F46E5;">${sgGroupInitialsFromEmail(email)}</div>`
    ).join('');
    const extraCount = g.members.length > 3 ? `<div class="sg-member-av" style="background:#F1F5F9;color:#64748B;">+${g.members.length - 3}</div>` : '';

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
                <span class="badge badge-success">✓ Aktif</span>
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
            <span class="sg-member-count">${g.members.length} anggota</span>
            <button class="sg-join-full" onclick="openManageGroupModal('${g.id}')">Kelola</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

/* ---------- Kelola Anggota Study Group ---------- */

let currentManagedGroupId = null;

function openManageGroupModal(groupId) {
  currentManagedGroupId = groupId;
  renderManageGroupModal();
  openModal('manageGroup');
}

function renderManageGroupModal() {
  const groups = sgGetGroups();
  const g = groups.find(x => x.id === currentManagedGroupId);
  if (!g) return;

  document.getElementById('manageGroupTitle').textContent = g.name;
  document.getElementById('manageGroupSub').textContent = g.course + ' · ' + sgFormatMemberBadge(g);

  const listWrap = document.getElementById('manageGroupMembersWrap');

  if (g.members.length === 0) {
    listWrap.innerHTML = `<div class="empty-state" style="padding:24px 0;">
        <div class="empty-state-text">Belum ada anggota yang bergabung di grup ini.</div>
      </div>`;
    return;
  }

  listWrap.innerHTML = g.members.map(email => {
    const name = sgGetUserNameByEmail(email);
    const initials = sgGroupInitialsFromEmail(email);
    return `
      <div style="display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid var(--g100);">
        <div class="av av-sm av-blue">${initials}</div>
        <div style="flex:1; min-width:0;">
          <div style="font-weight:700; font-size:13px; color:var(--g900);">${name}</div>
          <div style="font-size:11px; color:var(--g400);">${email}</div>
        </div>
        <button onclick="confirmRemoveMember('${email}')" style="background:var(--g100); border:none; border-radius:8px; padding:6px 12px; font-size:11px; font-weight:700; color:var(--danger); cursor:pointer; font-family:'Plus Jakarta Sans',sans-serif; flex-shrink:0;">Keluarkan</button>
      </div>`;
  }).join('');
}

function confirmRemoveMember(email) {
  const name = sgGetUserNameByEmail(email);
  if (!confirm('Keluarkan ' + name + ' dari study group ini?')) return;

  const result = sgRemoveMember(currentManagedGroupId, email);
  if (!result.ok) {
    alert(result.message);
    return;
  }

  renderManageGroupModal();
  renderTutorDashGroups();
  renderTutorGroupList();
}

/* ---------- Buat Study Group ---------- */

function submitCreateSG() {
  const name = document.getElementById('sgNameInput').value.trim();
  const course = document.getElementById('sgCourseInput').value.trim();
  const semester = document.getElementById('sgSemesterInput').value;
  const description = document.getElementById('sgDescInput').value.trim();
  const day = document.getElementById('sgDayInput').value;
  const time = document.getElementById('sgTimeInput').value;
  const maxMembers = document.getElementById('sgMaxInput').value;

  if (!name || !course) {
    alert('Nama study group dan mata kuliah wajib diisi.');
    return;
  }

  sgCreateGroup({ name, course, semester, description, day, time, maxMembers }, currentTutorSession);

  // Reset form
  document.getElementById('sgNameInput').value = '';
  document.getElementById('sgCourseInput').value = '';
  document.getElementById('sgDescInput').value = '';

  closeModal('createSGModal');
  renderTutorDashGroups();
  renderTutorGroupList();
}

/* ---------- Toggle ketersediaan menerima booking ---------- */

function toggleAvailability(el) {
  el.classList.toggle('off');
}

/* ---------- Grafik Penghasilan (SVG combo chart: bar + line, dengan grid & legend) ---------- */

const SG_INCOME_HISTORY = [
  { label: 'Jan', gross: 290000 },
  { label: 'Feb', gross: 310000 },
  { label: 'Mar', gross: 280000 },
  { label: 'Apr', gross: 350000 },
  { label: 'Mei', gross: 375000 },
  { label: 'Jun', gross: 420000 }
];
const SG_PLATFORM_FEE_RATE = 0.1; // potongan platform 10%, dipakai untuk menghitung penghasilan bersih

function renderIncomeChart() {
  const svg = document.getElementById('incomeChart');
  if (!svg) return;

  const data = SG_INCOME_HISTORY.map(d => ({
    label: d.label,
    gross: d.gross,
    net: Math.round(d.gross * (1 - SG_PLATFORM_FEE_RATE))
  }));

  const W = 320, H = 200;
  const padLeft = 34, padRight = 8, padTop = 16, padBottom = 26;
  const chartW = W - padLeft - padRight;
  const chartH = H - padTop - padBottom;

  const maxVal = Math.max(...data.map(d => d.gross)) * 1.15; // beri ruang 15% di atas bar tertinggi
  const gap = 10;
  const barW = (chartW - gap * (data.length + 1)) / data.length;

  const yForVal = v => padTop + chartH - (v / maxVal) * chartH;
  const fmtK = v => Math.round(v / 1000) + 'K';

  // ----- Grid horizontal + label sumbu Y (4 garis bantu) -----
  const gridLines = 4;
  let gridSvg = '';
  for (let i = 0; i <= gridLines; i++) {
    const val = (maxVal / gridLines) * i;
    const y = yForVal(val);
    gridSvg += `
      <line x1="${padLeft}" y1="${y}" x2="${W - padRight}" y2="${y}" stroke="var(--g200)" stroke-width="1"></line>
      <text x="${padLeft - 6}" y="${y + 3}" text-anchor="end" font-size="8" fill="var(--g400)" font-family="Plus Jakarta Sans, sans-serif">${fmtK(val)}</text>
    `;
  }

  // ----- Bar penghasilan kotor -----
  let barsSvg = '';
  const points = [];
  data.forEach((d, i) => {
    const x = padLeft + gap + i * (barW + gap);
    const yTop = yForVal(d.gross);
    const barH = (padTop + chartH) - yTop;
    const isLast = i === data.length - 1;
    const cx = x + barW / 2;

    barsSvg += `
      <rect x="${x}" y="${yTop}" width="${barW}" height="${barH}" rx="5"
        fill="${isLast ? 'var(--accent)' : 'var(--primary-light)'}"></rect>
      <text x="${cx}" y="${H - 8}" text-anchor="middle"
        font-size="9" fill="var(--g500)" font-family="Plus Jakarta Sans, sans-serif">${d.label}</text>
      <text x="${cx}" y="${yTop - 6}" text-anchor="middle"
        font-size="8" font-weight="700" fill="${isLast ? 'var(--accent)' : 'var(--g400)'}" font-family="Plus Jakarta Sans, sans-serif">${fmtK(d.gross)}</text>
    `;
    points.push([cx, yForVal(d.net)]);
  });

  // ----- Garis tren penghasilan bersih (setelah potongan platform) -----
  const linePath = points.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ' ' + p[1]).join(' ');
  let lineSvg = `<path d="${linePath}" fill="none" stroke="var(--tutor)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`;
  points.forEach(p => {
    lineSvg += `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="white" stroke="var(--tutor)" stroke-width="2"></circle>`;
  });

  svg.innerHTML = gridSvg + barsSvg + lineSvg;
}

/* ---------- Jalankan saat halaman dimuat ---------- */

document.addEventListener('DOMContentLoaded', function () {
  const session = sgRequireRole('tutor');
  if (!session) return; // sudah di-redirect oleh sgRequireRole

  sgSeedDemoGroups();
  sgInitTutorPage(session);
  renderTutorDashGroups();
  renderTutorGroupList();
  renderIncomeChart();
  goScreen(0);
});
