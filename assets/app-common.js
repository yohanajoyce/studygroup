/* ============================================================
   APP-COMMON.JS — Navigasi screen & modal generik
   Dipakai oleh: learner.html, tutor.html
   ============================================================ */

let currentScreen = 0;

function goScreen(i) {
  document.querySelectorAll('.screen').forEach((s, idx) => {
    s.classList.toggle('active', idx === i);
  });
  currentScreen = i;

  // Update bottom nav aktif berdasarkan data-screen pada setiap item nav
  document.querySelectorAll('.bnav-item').forEach(btn => {
    const target = btn.getAttribute('data-screen');
    btn.classList.toggle('active', target !== null && Number(target) === i);
  });

  // FAB hanya tampil di screen tertentu (diatur lewat data-fab-screens pada body)
  const fab = document.getElementById('fabBtn');
  if (fab) {
    const fabScreens = (document.body.getAttribute('data-fab-screens') || '')
      .split(',').map(s => s.trim()).filter(Boolean).map(Number);
    fab.style.display = fabScreens.includes(i) ? 'flex' : 'none';
  }

  window.scrollTo(0, 0);
}

function openModal(id) {
  const el = document.getElementById(id + 'Modal');
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e, id) {
  if (e.target === document.getElementById(id)) closeModal(id);
}
