// ============================================
// Fikra Hub v2.4 — Complete Restored & Upgraded JS
// ============================================

const firebaseConfig = {
  apiKey: "AIzaSyBCqfxuilglqJeZtqroK_VBGR8MHmRogCE",
  authDomain: "center-management-eef29.firebaseapp.com",
  projectId: "center-management-eef29",
  storageBucket: "center-management-eef29.firebasestorage.app",
  messagingSenderId: "888174413602",
  appId: "1:888174413602:web:cda66895a70e1a2b29477b",
  measurementId: "G-NJVZZJW3MC"
};

let auth = null;
let db = null;
try {
  if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
  }
} catch (e) {
  console.error('Firebase init failed', e);
}

// ========== CLOUDINARY ==========
const CLOUDINARY_CLOUD = 'dxftijp3';
const CLOUDINARY_PRESET = 'unsigned';

async function uploadToCloudinary(file) {
  if (!file) throw new Error('لم يتم اختيار ملف');
  const resourceType = file.type.startsWith('image/') ? 'image'
    : file.type.startsWith('video/') ? 'video' : 'raw';
  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/${resourceType}/upload`;
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_PRESET);
  formData.append('folder', 'fikra-hub');
  const res = await fetch(url, { method: 'POST', body: formData });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error?.message || 'فشل الرفع');
  }
  return { url: data.secure_url, name: file.name, publicId: data.public_id };
}

// ---------- i18n ----------
const T = {
  ar: {
    appName: "Fikra Hub", appNameShort: "Fikra",
    loginSubtitle: "منصة إدارة الفريق والمشاريع",
    usernamePlaceholder: "اسم المستخدم أو الإيميل",
    passwordPlaceholder: "كلمة المرور",
    loginBtn: "تسجيل الدخول",
    navTeamChat: "دردشة الفريق", navApprovals: "الموافقات",
    navClientProjects: "مشاريع العملاء", navTaskCenter: "مركز التاسكات", navTerms: "بنود العمل",
    langToggle: "EN", logout: "تسجيل الخروج", member: "عضو",
    pageTeamChat: "دردشة الفريق", pageApprovals: "الموافقات",
    pageClientProjects: "مشاريع العملاء", pageTaskCenter: "مركز التاسكات", pageTerms: "بنود العمل",
    addTerm: "إضافة بند", saveTerms: "حفظ البنود",
    moveUp: "↑", moveDown: "↓", deleteTerm: "حذف",
    termsSaved: "تم حفظ البنود بنجاح", termsSaveError: "حصل خطأ أثناء الحفظ",
    startWork: "ابدأ العمل", workingOn: "شغال عليه", alreadyJoined: "أنت بالفعل شغال على العميل ده",
    selectClient: "اختر العميل", noClient: "— بدون عميل —", allClientsFilter: "الكل",
    joinSuccess: "تم الانضمام للعميل",
    confirmFinishClient: "هتنهي الشغل مع العميل ده؟",
    confirmDeleteClient: "هتمسح العميل ده نهائي؟ مفيش رجوع.",
    clientDeleted: "تم مسح العميل",
    online: "متصل", searchPlaceholder: "ابحث...", searchBtn: "بحث",
    messagePlaceholder: "اكتب رسالتك...", sendBtn: "إرسال",
    emptyChat: "لا توجد رسائل بعد", emptyApprovals: "لا توجد طلبات موافقة",
    emptyClients: "لا يوجد عملاء بعد", emptyTasks: "لا توجد تاسكات",
    you: "أنت", daysLeft: "يوم متبقي", daysLate: "يوم تأخير", today: "اليوم",
    like: "إعجاب", dislike: "رفض", comment: "تعليق", addComment: "أضف تعليق...",
    takeTask: "أخذ", markDone: "تم", noFile: "بدون ملف",
    allMembers: "الكل", onlineNow: "متصل الآن", noOneOnline: "لا أحد متصل", youLabel: "أنت",
    confirmClearChat: "مسح كل رسائل الشات؟", confirmClearDone: "مسح كل التاسكات المكتملة؟",
    confirmDelMsg: "مسح؟", confirmDelTask: "مسح هذا التاسك؟",
    deleted: "تم المسح", msgSent: "تم الإرسال",
    navFinance: "المساعد المالي", navAI: "مستشار AI", navLaws: "القوانين والتصويت",
    pageFinance: "المساعد المالي", pageAI: "مستشار AI", pageLaws: "القوانين والتصويت",
    incomeLabel: "إجمالي الدخل", expensesLabel: "مصاريف الشغل",
    commissionsLabel: "عمولات المنصات",
    netProfit: "صافي الربح", reserveFund: "صندوق الاحتياطي", toDistribute: "للتوزيع",
    currentIncome: "دخل الشهر الحالي", noFinanceData: "لا توجد سجلات مالية بعد",
    sharesSaved: "تم حفظ النسب", sharesMust100: "مجموع النسب لازم يكون 100٪",
    monthSaved: "تم حفظ السجل",
    lawTypeNew: "قانون جديد", lawTypeEdit: "تعديل قانون موجود",
    castVote: "التصويت", approve: "موافق", reject: "معترض",
    voteRecorded: "تم تسجيل صوتك", lawApplied: "تم اعتماد القانون بالإجماع",
    proposalSent: "تم طرح المقترح للتصويت", emptyLaws: "لا توجد قوانين مفعلة بعد",
    emptyProposals: "لا توجد اقتراحات قيد التصويت", emptyHistory: "لا يوجد سجل تعديلات",
    needReason: "اكتب ملاحظتك أو سبب الاعتراض للمناقشة", alreadyVoted: "صوتّت بالفعل",
    votesOf: "أصوات", projectCompleted: "تم إنهاء المشروع",
    reserveUpdated: "تم تحديث الصندوق", enterAmount: "أدخل مبلغاً صحيحاً",
    insufficientReserve: "رصيد الصندوق غير كافٍ",
    aiTasksCreated: "تم إنشاء التاسكات", selectClientFirst: "اختر العميل أولاً",
    writeBriefFirst: "اكتب برومبت المشروع أولاً", noClientCode: "بدون كود"
  },
  en: {
    appName: "Fikra Hub", appNameShort: "Fikra",
    loginSubtitle: "Team & Project Management Platform",
    usernamePlaceholder: "Username or email", passwordPlaceholder: "Password",
    loginBtn: "Sign In",
    navTeamChat: "Team Chat", navApprovals: "Approvals",
    navClientProjects: "Client Projects", navTaskCenter: "Task Center", navTerms: "Work Terms",
    langToggle: "ع", logout: "Logout", member: "Member",
    pageTeamChat: "Team Chat", pageApprovals: "Approvals",
    pageClientProjects: "Client Projects", pageTaskCenter: "Task Center", pageTerms: "Work Terms",
    addTerm: "Add Term", saveTerms: "Save Terms",
    moveUp: "↑", moveDown: "↓", deleteTerm: "Delete",
    termsSaved: "Terms saved successfully", termsSaveError: "Error while saving",
    startWork: "Start work", workingOn: "Working on", alreadyJoined: "You already joined this client",
    selectClient: "Select client", noClient: "— No client —", allClientsFilter: "All",
    joinSuccess: "Joined client",
    confirmFinishClient: "Finish work with this client?",
    confirmDeleteClient: "Permanently delete this client?",
    clientDeleted: "Client deleted",
    online: "Online", searchPlaceholder: "Search...", searchBtn: "Search",
    messagePlaceholder: "Type your message...", sendBtn: "Send",
    emptyChat: "No messages yet", emptyApprovals: "No approval requests",
    emptyClients: "No clients yet", emptyTasks: "No tasks",
    you: "You", daysLeft: "days left", daysLate: "days late", today: "Today",
    like: "Like", dislike: "Dislike", comment: "Comment", addComment: "Add comment...",
    takeTask: "Take", markDone: "Done", noFile: "No file",
    allMembers: "All", onlineNow: "Online now", noOneOnline: "No one online", youLabel: "You",
    confirmClearChat: "Delete all chat messages?", confirmClearDone: "Delete all completed tasks?",
    confirmDelMsg: "Delete?", confirmDelTask: "Delete this task?",
    deleted: "Deleted", msgSent: "Sent",
    navFinance: "Finance", navAI: "AI Advisor", navLaws: "Laws & Voting",
    pageFinance: "Finance Assistant", pageAI: "AI Advisor", pageLaws: "Laws & Voting",
    incomeLabel: "Total income", expensesLabel: "Work expenses",
    commissionsLabel: "Platform commissions",
    netProfit: "Net profit", reserveFund: "Reserve fund", toDistribute: "To distribute",
    currentIncome: "Current month income", noFinanceData: "No finance records yet",
    sharesSaved: "Shares saved", sharesMust100: "Shares must total 100%",
    monthSaved: "Record saved",
    lawTypeNew: "New law", lawTypeEdit: "Edit existing law",
    castVote: "Cast vote", approve: "Approve", reject: "Reject",
    voteRecorded: "Vote recorded", lawApplied: "Law applied unanimously",
    proposalSent: "Proposal sent for voting", emptyLaws: "No active laws yet",
    emptyProposals: "No proposals under vote", emptyHistory: "No change history",
    needReason: "Write a reason/note for discussion", alreadyVoted: "Already voted",
    votesOf: "votes", projectCompleted: "Project completed",
    reserveUpdated: "Reserve updated", enterAmount: "Enter a valid amount",
    insufficientReserve: "Insufficient reserve balance",
    aiTasksCreated: "Tasks created", selectClientFirst: "Select a client first",
    writeBriefFirst: "Write a brief first", noClientCode: "No code"
  }
};

// ---------- State ----------
let lang = localStorage.getItem('fikra_lang') || 'ar';
let theme = localStorage.getItem('fikra_theme') || 'dark';
let user = null;
let displayName = '';
let unsubs = [];
let currentClientId = null;
let currentApprovalDetailId = null;
let currentVoteProposalId = null;
let clientMemberFilter = null;
let allChatMsgs = [];
let allApprovals = [];
let allClients = [];
let allTasks = [];
let selectedTaskClientFilter = 'all';
let presenceUnsub = null;
let presenceInterval = null;
let onlineUsers = [];

const $ = id => document.getElementById(id);
const t = () => T[lang];

function showToast(msg, type = '') {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => el.classList.remove('show'), 2800);
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s || '';
  return d.innerHTML;
}

function formatTime(date) {
  if (!date) return '';
  const d = date.toDate ? date.toDate() : new Date(date);
  const p = n => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const end = new Date(dateStr);
  end.setHours(23, 59, 59, 999);
  return Math.ceil((end - new Date()) / 86400000);
}

function deadlineBadge(dateStr) {
  const days = daysUntil(dateStr);
  if (days === null) return '';
  const tr = t();
  let cls = 'ok', text;
  if (days < 0) { cls = 'late'; text = `${Math.abs(days)} ${tr.daysLate}`; }
  else if (days === 0) { cls = 'warn'; text = tr.today; }
  else if (days <= 3) { cls = 'warn'; text = `${days} ${tr.daysLeft}`; }
  else { text = `${days} ${tr.daysLeft}`; }
  return `<span class="deadline-badge ${cls}">📅 ${text}</span>`;
}

function firstName(emailOrName) {
  const raw = (emailOrName || '').split('@')[0];
  return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
}

function avatarLetter(name) {
  return (name || '?').charAt(0).toUpperCase();
}

function money(n) {
  const v = Number(n) || 0;
  return v.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 });
}

// ---------- Badges ----------
const seenKey = () => 'fikra_seen_' + (user?.uid || 'x');
function getSeen() { try { return JSON.parse(localStorage.getItem(seenKey()) || '{}'); } catch { return {}; } }
function setSeen(partial) { localStorage.setItem(seenKey(), JSON.stringify({ ...getSeen(), ...partial })); }
function updateBadges() {
  const s = getSeen();
  const map = {
    teamChat: allChatMsgs.length,
    approvals: allApprovals.length,
    clientProjects: allClients.length,
    taskCenter: allTasks.filter(tk => tk.status !== 'done').length
  };
  Object.keys(map).forEach(page => {
    const badge = document.querySelector(`[data-badge="${page}"]`);
    if (!badge) return;
    const cur = map[page];
    const diff = cur - (s[page] !== undefined ? s[page] : cur);
    if (diff > 0) {
      badge.classList.remove('hidden');
      badge.classList.add('has-count');
      badge.textContent = diff > 9 ? '9+' : String(diff);
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('has-count');
    }
  });
}
function markPageSeen(page) {
  const map = {
    teamChat: allChatMsgs.length,
    approvals: allApprovals.length,
    clientProjects: allClients.length,
    taskCenter: allTasks.filter(tk => tk.status !== 'done').length
  };
  if (map[page] !== undefined) {
    setSeen({ [page]: map[page] });
    updateBadges();
  }
}

// ---------- Lang & Theme ----------
function applyLang(l) {
  lang = l;
  localStorage.setItem('fikra_lang', l);
  const dir = l === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = l;
  document.documentElement.dir = dir;
  document.body.dir = dir;
  const tr = T[l];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (tr[k] !== undefined) el.textContent = tr[k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (tr[k] !== undefined) el.placeholder = tr[k];
  });
  updateThemeIcon();
  renderAiQuickChips();
  if ($('page-finance')?.classList.contains('active')) renderFinance();
  if ($('page-aiAdvisor')?.classList.contains('active')) renderAiStatus();
  if ($('page-laws')?.classList.contains('active')) renderLaws();
}

function applyTheme(th) {
  theme = th;
  localStorage.setItem('fikra_theme', th);
  document.body.setAttribute('data-theme', th);
  updateThemeIcon();
}
function updateThemeIcon() {
  const icon = document.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// ---------- Auth ----------
if (auth) {
  auth.onAuthStateChanged(u => {
    if (u) {
      user = u;
      displayName = firstName(u.email);
      $('loginScreen').style.display = 'none';
      $('dashboard').classList.remove('hidden');
      $('userDisplayName').textContent = displayName;
      $('userAvatar').textContent = avatarLetter(displayName);
      loadAiLocalHistory();
      startListeners();
      startPresence();
      markPageSeen('teamChat');
    } else {
      user = null;
      $('loginScreen').style.display = 'flex';
      $('dashboard').classList.add('hidden');
      unsubs.forEach(fn => fn && fn());
      unsubs = [];
      stopPresence();
    }
  });
}

function doLogin(e) {
  if (e && e.preventDefault) e.preventDefault();
  const raw = ($('usernameInput')?.value || '').trim().toLowerCase();
  const pass = ($('passwordInput')?.value || '').trim();
  const errEl = $('loginError');
  if (!raw || !pass) {
    if (errEl) {
      errEl.textContent = 'الرجاء إدخال اسم المستخدم وكلمة المرور.';
      errEl.classList.remove('hidden');
    }
    return;
  }
  if (!auth) {
    if (errEl) {
      errEl.textContent = 'تعذر الاتصال بخدمة المصادقة (Firebase). تأكد من اتصال الإنترنت ثم أعد تحميل الصفحة.';
      errEl.classList.remove('hidden');
    }
    return;
  }
  const btn = $('loginBtn');
  if (btn) {
    btn.classList.add('is-loading');
    btn.disabled = true;
  }
  const email = raw.includes('@') ? raw : `${raw}@fikra.com`;
  auth.signInWithEmailAndPassword(email, pass)
    .then(() => { if (errEl) errEl.classList.add('hidden'); })
    .catch(err => {
      if (errEl) {
        errEl.textContent = err.message || 'بيانات الدخول غير صحيحة.';
        errEl.classList.remove('hidden');
      }
    })
    .finally(() => {
      if (btn) {
        btn.classList.remove('is-loading');
        btn.disabled = false;
      }
    });
}

$('loginBtn')?.addEventListener('click', doLogin);
$('usernameInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if ($('passwordInput')?.value.trim()) doLogin(e); else $('passwordInput')?.focus(); } });
$('passwordInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(e); });
$('logoutBtn')?.addEventListener('click', () => {
  if (confirm('هل تريد تسجيل الخروج؟')) auth.signOut();
});

// ---------- Sidebar & Navigation Controls ----------
$('themeToggle')?.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
$('langToggle')?.addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));

// Clicking the 3 bars collapses the sidebar (hiding 3 bars, showing only star icon)
$('toggleSidebar')?.addEventListener('click', () => {
  $('sidebar').classList.add('collapsed');
});

// Clicking the Star logo expands the sidebar when collapsed (showing 3 bars again) or toggles on mobile
$('logoStarToggle')?.addEventListener('click', () => {
  const sb = $('sidebar');
  if (sb.classList.contains('collapsed')) {
    sb.classList.remove('collapsed');
  } else {
    sb.classList.add('collapsed');
  }
});

$('mobileMenuBtn')?.addEventListener('click', () => {
  $('sidebar').classList.remove('collapsed');
  $('sidebar').classList.add('open');
  $('sidebarOverlay').classList.add('active');
});
$('sidebarOverlay')?.addEventListener('click', closeMobileSidebar);
function closeMobileSidebar() {
  $('sidebar').classList.remove('open');
  $('sidebarOverlay').classList.remove('active');
}

const pageKeys = {
  teamChat: 'pageTeamChat', approvals: 'pageApprovals',
  clientProjects: 'pageClientProjects', taskCenter: 'pageTaskCenter',
  finance: 'pageFinance', aiAdvisor: 'pageAI', laws: 'pageLaws',
  termsEditor: 'pageTerms'
};

document.querySelectorAll('#navList li').forEach(li => {
  li.addEventListener('click', () => {
    document.querySelectorAll('#navList li').forEach(i => i.classList.remove('active'));
    li.classList.add('active');
    const page = li.getAttribute('data-page');
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    const target = $('page-' + page);
    if (target) target.classList.add('active');
    const key = pageKeys[page];
    if (key) {
      $('pageTitle').textContent = t()[key];
      $('pageTitle').setAttribute('data-i18n', key);
    }
    markPageSeen(page);
    if (page === 'clientProjects') {
      $('clientDetail').classList.add('hidden');
      $('clientsList').classList.remove('hidden');
      $('clientsToolbar').classList.remove('hidden');
    }
    if (page === 'termsEditor') loadTermsEditor();
    if (page === 'finance') renderFinance();
    if (page === 'aiAdvisor') { renderAiQuickChips(); renderAiStatus(); renderAiChat(); populateAiClientSelect(); }
    if (page === 'laws') renderLaws();
    closeMobileSidebar();
  });
});

// ---------- Online Presence (Fixed & Live) ----------
$('onlineStatusBtn')?.addEventListener('click', (e) => {
  e.stopPropagation();
  $('onlineDropdown')?.classList.toggle('show');
});
document.addEventListener('click', () => $('onlineDropdown')?.classList.remove('show'));

function startPresence() {
  if (!user || !db) return;
  const ref = db.collection('presence').doc(user.uid);
  const beat = () => {
    ref.set({
      uid: user.uid,
      name: displayName || firstName(user.email),
      online: true,
      lastSeen: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
  };
  beat();
  if (presenceInterval) clearInterval(presenceInterval);
  presenceInterval = setInterval(beat, 20000);
  window.addEventListener('beforeunload', () => {
    ref.set({ online: false, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
  });
  if (presenceUnsub) presenceUnsub();
  presenceUnsub = db.collection('presence').onSnapshot(snap => {
    const now = Date.now();
    onlineUsers = [];
    snap.forEach(d => {
      const data = d.data();
      let ls = 0;
      if (data.lastSeen) {
        ls = data.lastSeen.toDate ? data.lastSeen.toDate().getTime() : Number(data.lastSeen);
      }
      // Consider online if flagged online and seen within last 2 minutes, OR is current user
      if ((data.online && (!ls || (now - ls) < 120000)) || d.id === user.uid) {
        onlineUsers.push({ uid: data.uid || d.id, name: data.name || 'User' });
      }
    });
    renderOnlineList();
  });
}

function stopPresence() {
  if (presenceInterval) { clearInterval(presenceInterval); presenceInterval = null; }
  if (presenceUnsub) { presenceUnsub(); presenceUnsub = null; }
  if (user && db) {
    db.collection('presence').doc(user.uid).set({
      online: false, lastSeen: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
  }
}

function renderOnlineList() {
  const el = $('onlineMembersList');
  const countBadge = $('onlineCountBadge');
  if (countBadge) countBadge.textContent = String(onlineUsers.length);
  if (!el) return;
  if (!onlineUsers.length) {
    el.innerHTML = `<div class="online-empty">${t().noOneOnline}</div>`;
    return;
  }
  el.innerHTML = onlineUsers.map(u => {
    const isYou = u.uid === user?.uid;
    return `<div class="online-member">
      <span class="om-dot"></span>
      <span class="om-name">${escapeHtml(u.name)}${isYou ? ' (' + t().youLabel + ')' : ''}</span>
    </div>`;
  }).join('');
}

// ---------- Profile Panel ----------
$('userProfileBtn')?.addEventListener('click', () => {
  $('profileName').textContent = displayName;
  $('profileAvatar').textContent = avatarLetter(displayName);
  $('profilePanel').classList.remove('hidden');
  renderProfileTabs();
});
$('closeProfile')?.addEventListener('click', () => $('profilePanel').classList.add('hidden'));
document.querySelectorAll('.profile-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.profile-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.profile-body .tab-content').forEach(c => c.classList.remove('active'));
    $('ptab-' + tab.getAttribute('data-ptab')).classList.add('active');
  });
});
function renderProfileTabs() {
  const myOpen = allTasks.filter(tk => tk.assigneeUid === user?.uid && tk.status !== 'done');
  const myDone = allTasks.filter(tk => tk.assigneeUid === user?.uid && tk.status === 'done');
  const myMsgs = allChatMsgs.filter(m => m.uid === user?.uid).slice(-30).reverse();
  $('ptab-tasks').innerHTML = myOpen.length ? myOpen.map(tk => `<div class="task-item"><div class="task-item-title">${escapeHtml(tk.title)}</div></div>`).join('') : `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
  $('ptab-done').innerHTML = myDone.length ? myDone.map(tk => `<div class="task-item done"><div class="task-item-title">${escapeHtml(tk.title)}</div></div>`).join('') : `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
  $('ptab-msgs').innerHTML = myMsgs.length ? myMsgs.map(m => `<div class="comment"><div><strong>${formatTime(m.createdAt)}</strong><br>${escapeHtml(m.text)}</div></div>`).join('') : `<div class="empty-state"><p>${t().emptyChat}</p></div>`;
}

// ---------- Firestore Listeners ----------
function startListeners() {
  unsubs.forEach(fn => fn && fn());
  unsubs = [];

  unsubs.push(db.collection('teamChat').orderBy('createdAt','asc').limitToLast(150)
    .onSnapshot(snap => {
      allChatMsgs = [];
      snap.forEach(d => allChatMsgs.push({ id: d.id, ...d.data() }));
      renderTeamChat(allChatMsgs);
      updateBadges();
    }));

  unsubs.push(db.collection('approvals').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allApprovals = [];
      snap.forEach(d => allApprovals.push({ id: d.id, ...d.data() }));
      renderApprovals(allApprovals);
      if (currentApprovalDetailId) renderApprovalDetailModal(currentApprovalDetailId);
      updateBadges();
    }));

  unsubs.push(db.collection('clients').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allClients = [];
      snap.forEach(d => allClients.push({ id: d.id, ...d.data() }));
      renderSavedClientCodes();
      if (!$('clientDetail').classList.contains('hidden') && currentClientId) {
        const c = allClients.find(x => x.id === currentClientId);
        if (c) { updateClientDetailHeader(c); renderClientFiles(c); renderClientSpecificTasks(c.id); }
      } else {
        renderClients(allClients);
      }
      renderClientChips();
      populateAiClientSelect();
      updateBadges();
    }));

  unsubs.push(db.collection('tasks').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allTasks = [];
      snap.forEach(d => allTasks.push({ id: d.id, ...d.data() }));
      renderTasks();
      if (currentClientId) renderClientSpecificTasks(currentClientId);
      updateBadges();
    }));

  unsubs.push(db.collection('taskChat').orderBy('createdAt','asc').limitToLast(80)
    .onSnapshot(snap => {
      const msgs = [];
      snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
      renderGenericChat($('taskChatBox'), msgs, 'deleteTaskChatMsg');
    }));

  startFinanceListeners();
  startLawsListeners();
}

// ---------- Team Chat ----------
function renderTeamChat(msgs, q = '') {
  const box = $('chatBox');
  if (!box) return;
  box.innerHTML = '';
  let list = msgs;
  if (q) {
    const ql = q.toLowerCase();
    list = msgs.filter(m => (m.text||'').toLowerCase().includes(ql) || (m.author||'').toLowerCase().includes(ql));
  }
  if (!list.length) {
    box.innerHTML = `<div class="empty-state"><div class="icon">💬</div><p>${t().emptyChat}</p></div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach(m => {
    const own = m.uid === user?.uid;
    const div = document.createElement('div');
    div.className = 'message ' + (own ? 'own' : 'other');
    div.innerHTML = `
      <div class="message-meta">
        <span class="message-author">${own ? t().you : escapeHtml(m.author||'User')}</span>
        <span class="message-time">${formatTime(m.createdAt)}</span>
        ${own ? `<button class="msg-edit" title="تعديل" onclick="editChatMsg('${m.id}','teamChat')">✎</button>` : ''}
        <button class="msg-del" title="حذف" onclick="deleteChatMsg('${m.id}')">✕</button>
      </div>
      <div class="message-text">${escapeHtml(m.text)}${m.edited ? ' <span style="opacity:.6;font-size:.75em">(معدّل)</span>' : ''}</div>`;
    frag.appendChild(div);
  });
  box.appendChild(frag);
  box.scrollTop = box.scrollHeight;
}

async function sendTeamMsg() {
  const text = $('messageInput').value.trim();
  if (!text || !user) return;
  $('sendBtn').disabled = true;
  try {
    await db.collection('teamChat').add({
      text, uid: user.uid, author: displayName,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    $('messageInput').value = '';
    $('messageInput').style.height = 'auto';
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('sendBtn').disabled = false; $('messageInput').focus(); }
}
$('sendBtn')?.addEventListener('click', sendTeamMsg);
$('messageInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTeamMsg(); }
});
$('chatSearchBtn')?.addEventListener('click', () => renderTeamChat(allChatMsgs, $('chatSearchInput').value.trim()));
$('clearChatBtn')?.addEventListener('click', async () => {
  if (!confirm(t().confirmClearChat)) return;
  const snap = await db.collection('teamChat').get();
  const batch = db.batch();
  snap.forEach(d => batch.delete(d.ref));
  await batch.commit();
  showToast(t().deleted, 'success');
});
window.deleteChatMsg = async function(id) {
  if (!confirm(t().confirmDelMsg)) return;
  await db.collection('teamChat').doc(id).delete();
  showToast(t().deleted, 'success');
};

// ---------- Approvals (Preview Cards + Expanded RGB Detail Card + Editable Comments) ----------
function renderApprovals(list, q = '') {
  const el = $('approvalsList');
  if (!el) return;
  let items = list;
  if (q) {
    const ql = q.toLowerCase();
    items = list.filter(a =>
      (a.desc||'').toLowerCase().includes(ql) ||
      (a.author||'').toLowerCase().includes(ql) ||
      (a.fileName||'').toLowerCase().includes(ql)
    );
  }
  if (!items.length) {
    el.innerHTML = `<div class="empty-state"><div class="icon">✅</div><p>${t().emptyApprovals}</p></div>`;
    return;
  }
  el.innerHTML = items.map(a => {
    const likes = a.likes || [];
    const dislikes = a.dislikes || [];
    const comments = a.comments || [];
    const myLike = likes.includes(user?.uid);
    const myDislike = dislikes.includes(user?.uid);
    const shortDesc = (a.desc || '').length > 120 ? a.desc.slice(0, 120) + '...' : (a.desc || '');
    return `
    <div class="card" onclick="openApprovalDetail('${a.id}')">
      <div class="card-title" style="justify-content:space-between;">
        <span>👤 ${escapeHtml(a.author || '')}</span>
        <div style="display:flex;gap:4px" onclick="event.stopPropagation()">
          <button class="msg-edit" title="تعديل الطلب" onclick="editApproval('${a.id}')">✎</button>
          <button class="msg-del" title="حذف الطلب" onclick="deleteApproval('${a.id}')">✕</button>
        </div>
      </div>
      <div class="card-desc">${escapeHtml(shortDesc)}</div>
      <div class="card-meta">
        <span>🕒 ${formatTime(a.createdAt)}</span>
        ${a.fileUrl ? `<a class="card-file" href="${a.fileUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">📎 ${escapeHtml(a.fileName||'ملف مرفق')}</a>` : `<span>${t().noFile}</span>`}
      </div>
      <div class="reaction-bar" onclick="event.stopPropagation()">
        <button class="reaction-btn ${myLike?'active-like':''}" onclick="toggleReaction('${a.id}','like')">👍 ${likes.length}</button>
        <button class="reaction-btn ${myDislike?'active-dislike':''}" onclick="toggleReaction('${a.id}','dislike')">👎 ${dislikes.length}</button>
        <span style="margin-inline-start:auto;font-size:0.8rem;color:var(--primary);font-weight:600;">💬 ${comments.length} تعليق · اضغط للتفاصيل</span>
      </div>
    </div>`;
  }).join('');
}

window.openApprovalDetail = function(id) {
  currentApprovalDetailId = id;
  renderApprovalDetailModal(id);
  $('approvalDetailModal').classList.remove('hidden');
};

window.closeApprovalDetail = function() {
  currentApprovalDetailId = null;
  $('approvalDetailModal').classList.add('hidden');
};

function renderApprovalDetailModal(id) {
  const a = allApprovals.find(x => x.id === id);
  if (!a) { closeApprovalDetail(); return; }
  const likes = a.likes || [];
  const dislikes = a.dislikes || [];
  const likeNames = a.likeNames || {};
  const dislikeNames = a.dislikeNames || {};
  const comments = a.comments || [];
  const myLike = likes.includes(user?.uid);
  const myDislike = dislikes.includes(user?.uid);

  $('appDetAuthor').innerHTML = `👤 ${escapeHtml(a.author || 'عضو')} <button class="msg-edit" title="تعديل النص" onclick="editApproval('${a.id}')">✎ تعديل</button>`;
  $('appDetMeta').innerHTML = `<span>🕒 أُرسلت في: ${formatTime(a.createdAt)}</span>` + (a.editedAt ? `<span>· (معدّلة)</span>` : '');
  $('appDetDesc').textContent = a.desc || 'بدون وصف نصي';
  $('appDetFile').innerHTML = a.fileUrl
    ? `<a class="btn-ghost" href="${a.fileUrl}" target="_blank" rel="noopener">📎 فتح الملف المرفق: ${escapeHtml(a.fileName || 'ملف')}</a>`
    : '';

  $('appDetReactions').innerHTML = `
    <button class="reaction-btn ${myLike?'active-like':''}" onclick="toggleReaction('${a.id}','like')">👍 إعجاب (${likes.length})</button>
    <button class="reaction-btn ${myDislike?'active-dislike':''}" onclick="toggleReaction('${a.id}','dislike')">👎 رفض (${dislikes.length})</button>
  `;

  let likersHtml = '';
  likes.forEach(uid => {
    const nm = likeNames[uid] || (uid === user.uid ? displayName : 'عضو');
    likersHtml += `<span class="liker-pill">👍 ${escapeHtml(nm)}</span>`;
  });
  dislikes.forEach(uid => {
    const nm = dislikeNames[uid] || (uid === user.uid ? displayName : 'عضو');
    likersHtml += `<span class="liker-pill dislike">👎 ${escapeHtml(nm)}</span>`;
  });
  $('appDetLikersList').innerHTML = likersHtml || `<span style="font-size:0.78rem;color:var(--text-muted);">لا توجد تفاعلات بعد</span>`;

  $('appDetCommentsList').innerHTML = comments.length
    ? comments.map((c, idx) => `
      <div class="comment">
        <div style="flex:1;">
          <strong>${escapeHtml(c.author)}</strong>
          <span style="font-size:0.72rem;color:var(--text-muted);margin-inline-start:6px;">${c.at ? formatTime(c.at) : ''}</span>
          ${c.edited ? '<span style="font-size:0.7rem;opacity:0.7;">(معدّل)</span>' : ''}
          <div style="margin-top:3px;color:var(--text);">${escapeHtml(c.text)}</div>
        </div>
        <div class="comment-actions">
          ${c.uid === user?.uid ? `<button class="msg-edit" title="تعديل التعليق" onclick="editApprovalComment('${a.id}', ${idx})">✎</button>` : ''}
          ${(c.uid === user?.uid || a.uid === user?.uid) ? `<button class="msg-del" title="حذف التعليق" onclick="deleteApprovalComment('${a.id}', ${idx})">✕</button>` : ''}
        </div>
      </div>`).join('')
    : `<div style="font-size:0.82rem;color:var(--text-muted);text-align:center;padding:12px;">لا توجد تعليقات بعد</div>`;

  $('appDetAddCommentBtn').onclick = () => addDetailComment(a.id);
}

async function addDetailComment(id) {
  const inp = $('appDetNewComment');
  const text = (inp?.value || '').trim();
  if (!text) return;
  await db.collection('approvals').doc(id).update({
    comments: firebase.firestore.FieldValue.arrayUnion({
      author: displayName, text, uid: user.uid, at: Date.now()
    })
  });
  inp.value = '';
}

window.editApprovalComment = function(approvalId, idx) {
  const a = allApprovals.find(x => x.id === approvalId);
  if (!a || !a.comments || !a.comments[idx]) return;
  const oldCmt = a.comments[idx];
  openEditModal({
    title: 'تعديل التعليق',
    value: oldCmt.text || '',
    onSave: async (newText) => {
      const updated = [...a.comments];
      updated[idx] = { ...oldCmt, text: newText, edited: true, editedAt: Date.now() };
      await db.collection('approvals').doc(approvalId).update({ comments: updated });
      showToast('تم تعديل التعليق ✨', 'success');
    }
  });
};

window.deleteApprovalComment = async function(approvalId, idx) {
  if (!confirm('حذف هذا التعليق؟')) return;
  const a = allApprovals.find(x => x.id === approvalId);
  if (!a || !a.comments) return;
  const updated = [...a.comments];
  updated.splice(idx, 1);
  await db.collection('approvals').doc(approvalId).update({ comments: updated });
  showToast(t().deleted, 'success');
};

window.toggleReaction = async function(id, type) {
  const ref = db.collection('approvals').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return;
  const data = doc.data();
  let likes = data.likes || [];
  let dislikes = data.dislikes || [];
  let likeNames = data.likeNames || {};
  let dislikeNames = data.dislikeNames || {};

  if (type === 'like') {
    if (likes.includes(user.uid)) {
      likes = likes.filter(u => u !== user.uid);
      delete likeNames[user.uid];
    } else {
      likes.push(user.uid);
      likeNames[user.uid] = displayName;
      dislikes = dislikes.filter(u => u !== user.uid);
      delete dislikeNames[user.uid];
    }
  } else {
    if (dislikes.includes(user.uid)) {
      dislikes = dislikes.filter(u => u !== user.uid);
      delete dislikeNames[user.uid];
    } else {
      dislikes.push(user.uid);
      dislikeNames[user.uid] = displayName;
      likes = likes.filter(u => u !== user.uid);
      delete likeNames[user.uid];
    }
  }
  await ref.update({ likes, dislikes, likeNames, dislikeNames });
};

window.deleteApproval = async function(id) {
  if (!confirm(t().confirmDelMsg)) return;
  await db.collection('approvals').doc(id).delete();
  if (currentApprovalDetailId === id) closeApprovalDetail();
  showToast(t().deleted, 'success');
};

$('addApprovalBtn')?.addEventListener('click', () => $('approvalModal').classList.remove('hidden'));
$('cancelApproval')?.addEventListener('click', () => $('approvalModal').classList.add('hidden'));
$('submitApproval')?.addEventListener('click', async () => {
  const desc = $('approvalDesc').value.trim();
  const file = $('approvalFileInput').files[0];
  if (!desc && !file) return;
  $('submitApproval').disabled = true;
  try {
    let fileUrl = null, fileName = null;
    if (file) {
      const uploaded = await uploadToCloudinary(file);
      fileUrl = uploaded.url;
      fileName = uploaded.name;
    }
    await db.collection('approvals').add({
      desc, fileUrl, fileName,
      author: displayName, uid: user.uid,
      likes: [], dislikes: [], likeNames: {}, dislikeNames: {}, comments: [],
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    $('approvalModal').classList.add('hidden');
    $('approvalDesc').value = '';
    $('approvalFileInput').value = '';
    showToast(t().msgSent, 'success');
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('submitApproval').disabled = false; }
});
$('approvalSearchBtn')?.addEventListener('click', () => renderApprovals(allApprovals, $('approvalSearchInput').value.trim()));

// ---------- Clients & Persistent Client Codes ----------
function getSavedClientCodes() {
  try { return JSON.parse(localStorage.getItem('fikra_saved_client_codes') || '[]'); }
  catch { return []; }
}

function saveClientCodeToStore(code, name, price = 0) {
  if (!code) return;
  const list = getSavedClientCodes();
  const existingIdx = list.findIndex(x => x.code === code);
  const entry = { code, name, price, savedAt: Date.now() };
  if (existingIdx >= 0) list[existingIdx] = entry;
  else list.unshift(entry);
  localStorage.setItem('fikra_saved_client_codes', JSON.stringify(list));
  renderSavedClientCodes();
}

function renderSavedClientCodes() {
  // Sync active Firestore clients into local ledger so nothing is ever lost
  const stored = getSavedClientCodes();
  allClients.forEach(c => {
    if (c.code && !stored.some(s => s.code === c.code)) {
      stored.unshift({ code: c.code, name: c.name, price: c.price || 0, savedAt: Date.now() });
    }
  });
  localStorage.setItem('fikra_saved_client_codes', JSON.stringify(stored));

  const box = $('clientCodesList');
  if (!box) return;
  if (!stored.length) {
    box.innerHTML = `<span style="font-size:0.85rem;color:var(--text-muted);">لا توجد أكواد محفوظة بعد</span>`;
    return;
  }
  box.innerHTML = stored.map(item => `
    <div class="saved-code-pill" onclick="copyCodeToClipboard('${escapeHtml(item.code)}')" title="اضغط لنسخ الكود">
      <span class="client-code-badge">${escapeHtml(item.code)}</span>
      <strong>${escapeHtml(item.name)}</strong>
      ${item.price ? `<span style="color:var(--success);font-size:0.78rem;">(${money(item.price)})</span>` : ''}
    </div>
  `).join('');
}

window.toggleClientCodesLedger = function() {
  $('clientCodesLedger')?.classList.toggle('hidden');
  renderSavedClientCodes();
};
$('toggleClientCodesBtn')?.addEventListener('click', toggleClientCodesLedger);

window.copyCodeToClipboard = function(code) {
  navigator.clipboard?.writeText(code);
  showToast(`تم نسخ كود العميل: ${code}`, 'success');
};

function renderClients(list, q = '') {
  const el = $('clientsList');
  if (!el) return;
  let items = list;
  if (q) {
    const ql = q.toLowerCase();
    items = list.filter(c => (c.name||'').toLowerCase().includes(ql) || (c.code||'').toLowerCase().includes(ql));
  }
  if (!items.length) {
    el.innerHTML = `<div class="empty-state"><div class="icon">📁</div><p>${t().emptyClients}</p></div>`;
    return;
  }
  el.innerHTML = items.map(c => {
    const clientTasksCount = allTasks.filter(tk => tk.clientId === c.id && tk.status !== 'done').length;
    const isDone = c.status === 'completed';
    return `
    <div class="card" onclick="openClient('${c.id}')" style="${isDone ? 'opacity:0.78;' : ''}">
      <div class="card-title">
        <span class="client-code-badge" onclick="event.stopPropagation();copyCodeToClipboard('${escapeHtml(c.code || '')}')" title="نسخ الكود">${escapeHtml(c.code || t().noClientCode)}</span>
        <span>${escapeHtml(c.name)}</span>
        ${isDone ? '<span class="joined-badge" style="margin-inline-start:auto">✅ مكتمل</span>' : (isJoinedClient(c) ? '<span class="task-client-tag" style="margin-inline-start:auto">● ' + t().workingOn + '</span>' : '')}
      </div>
      <div class="card-meta">
        ${c.price ? `<span class="client-price-tag">💰 ${money(c.price)}</span>` : ''}
        ${deadlineBadge(c.deadline)}
        <span>📋 ${clientTasksCount} تاسك</span>
        <span>${formatTime(c.createdAt)}</span>
      </div>
    </div>`;
  }).join('');
}

window.openClient = function(id) {
  currentClientId = id;
  clientMemberFilter = null;
  const c = allClients.find(x => x.id === id);
  if (!c) return;
  $('clientsList').classList.add('hidden');
  $('clientsToolbar').classList.add('hidden');
  $('clientCodesLedger').classList.add('hidden');
  $('clientDetail').classList.remove('hidden');
  updateClientDetailHeader(c);
  $('clientNotes').value = c.notes || '';
  renderClientFiles(c);
  renderClientSpecificTasks(id);
  loadClientChat(id);
  document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach((tb,i) => tb.classList.toggle('active', i === 0));
  document.querySelectorAll('#clientDetail .tab-content').forEach((tc,i) => tc.classList.toggle('active', i === 0));
};

function isJoinedClient(c) {
  if (!c || !user) return false;
  return (c.members || []).some(m => m.uid === user?.uid);
}

function updateClientDetailHeader(c) {
  $('clientDetailName').innerHTML = (c.code ? `<span class="client-code-badge" onclick="copyCodeToClipboard('${escapeHtml(c.code)}')">${escapeHtml(c.code)}</span> ` : '') + escapeHtml(c.name || '—') + (c.price ? ` <span class="client-price-tag">· ${money(c.price)}</span>` : '');
  const deadlineHtml = deadlineBadge(c.deadline);
  const existing = $('clientDetailDeadline');
  if (existing) {
    existing.outerHTML = deadlineHtml ? deadlineHtml.replace('class="deadline-badge', 'id="clientDetailDeadline" class="deadline-badge') : '<span id="clientDetailDeadline" class="deadline-badge"></span>';
  }
  const joined = isJoinedClient(c);
  const isDone = c.status === 'completed';
  if ($('joinClientBtn')) $('joinClientBtn').style.display = (joined || isDone) ? 'none' : '';
  if ($('joinedBadge')) {
    $('joinedBadge').classList.toggle('hidden', !joined && !isDone);
    $('joinedBadge').textContent = isDone ? '✅ ' + t().projectCompleted : t().workingOn;
  }
  if ($('finishClientBtn')) $('finishClientBtn').style.display = (joined && !isDone) ? '' : 'none';
}

$('joinClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId || !user) return;
  await db.collection('clients').doc(currentClientId).update({
    members: firebase.firestore.FieldValue.arrayUnion({ uid: user.uid, name: displayName, joinedAt: Date.now() })
  });
  showToast(t().joinSuccess, 'success');
});

$('finishClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId || !user || !confirm(t().confirmFinishClient)) return;
  const c = allClients.find(x => x.id === currentClientId);
  if (!c) return;
  const members = (c.members || []).filter(m => m.uid !== user.uid);
  await db.collection('clients').doc(currentClientId).update({
    members, status: 'completed',
    completedAt: firebase.firestore.FieldValue.serverTimestamp(),
    completedBy: displayName
  });
  if (c.price && Number(c.price) > 0) {
    const now = new Date();
    const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    await db.collection('financeMonths').add({
      month: monthKey, income: Number(c.price), expenses: 0, commissions: 0,
      note: `إيراد مشروع: ${c.name} (${c.code || ''})`,
      source: 'client', clientId: c.id, createdBy: displayName,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  }
  showToast(`${t().projectCompleted}: ${c.name}`, 'success');
  $('backToClients').click();
});

$('deleteClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId || !confirm(t().confirmDeleteClient)) return;
  const id = currentClientId;
  await db.collection('clients').doc(id).delete();
  showToast(t().clientDeleted, 'success');
  $('backToClients').click();
});

$('backToClients')?.addEventListener('click', () => {
  currentClientId = null;
  $('clientDetail').classList.add('hidden');
  $('clientsList').classList.remove('hidden');
  $('clientsToolbar').classList.remove('hidden');
  renderClients(allClients);
});

document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('#clientDetail .tab-content').forEach(c => c.classList.remove('active'));
    $('tab-' + tab.getAttribute('data-tab')).classList.add('active');
  });
});

$('saveNotesBtn')?.addEventListener('click', async () => {
  if (!currentClientId) return;
  await db.collection('clients').doc(currentClientId).update({ notes: $('clientNotes').value });
  showToast(t().msgSent, 'success');
});

$('uploadClientFileBtn')?.addEventListener('click', async () => {
  const file = $('clientFileInput').files[0];
  if (!file || !currentClientId) return;
  $('uploadClientFileBtn').disabled = true;
  try {
    const uploaded = await uploadToCloudinary(file);
    await db.collection('clients').doc(currentClientId).update({
      files: firebase.firestore.FieldValue.arrayUnion({ name: uploaded.name, url: uploaded.url, by: displayName, at: Date.now() })
    });
    $('clientFileInput').value = '';
    showToast(t().msgSent, 'success');
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('uploadClientFileBtn').disabled = false; }
});

function renderClientFiles(c) {
  const files = c.files || [];
  const el = $('clientFilesList');
  if (!el) return;
  el.innerHTML = files.length ? files.map((f, idx) => `
    <div class="file-item">
      <a href="${f.url}" target="_blank" rel="noopener">📎 ${escapeHtml(f.name)}</a>
      <span style="color:var(--text-muted);font-size:0.8rem">${escapeHtml(f.by||'')}</span>
      <button class="msg-del" onclick="deleteClientFile(${idx})">✕</button>
    </div>`).join('') : `<div class="empty-state"><p>${t().noFile}</p></div>`;
}

window.deleteClientFile = async function(idx) {
  if (!currentClientId || !confirm(t().confirmDelMsg)) return;
  const c = allClients.find(x => x.id === currentClientId);
  if (!c || !c.files) return;
  const files = [...c.files];
  files.splice(idx, 1);
  await db.collection('clients').doc(currentClientId).update({ files });
  showToast(t().deleted, 'success');
};

function renderClientSpecificTasks(clientId) {
  const el = $('clientSpecificTasksList');
  if (!el) return;
  const list = allTasks.filter(tk => tk.clientId === clientId);
  el.innerHTML = list.length ? list.map(taskCard).join('') : `<div class="empty-state"><p>لا توجد تاسكات مرتبطة بهذا العميل بعد</p></div>`;
}

$('addClientSpecificTaskBtn')?.addEventListener('click', () => {
  populateTaskClientSelect();
  if (currentClientId && $('taskClientSelect')) $('taskClientSelect').value = currentClientId;
  $('taskModal').classList.remove('hidden');
});

let clientChatUnsub = null;
function loadClientChat(clientId) {
  if (clientChatUnsub) clientChatUnsub();
  clientChatUnsub = db.collection('clientChats').doc(clientId).collection('messages')
    .orderBy('createdAt','asc').limitToLast(100)
    .onSnapshot(snap => {
      let msgs = [];
      snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
      const members = [...new Set(msgs.map(m => m.author).filter(Boolean))];
      const filterEl = $('clientMemberFilter');
      if (filterEl) {
        filterEl.innerHTML = `<button class="member-chip ${!clientMemberFilter?'active':''}" onclick="setClientMemberFilter(null)">${t().allMembers}</button>` +
          members.map(m => `<button class="member-chip ${clientMemberFilter===m?'active':''}" onclick="setClientMemberFilter('${escapeHtml(m)}')">${escapeHtml(m)}</button>`).join('');
      }
      if (clientMemberFilter) msgs = msgs.filter(m => m.author === clientMemberFilter);
      renderGenericChat($('clientChatBox'), msgs, 'deleteClientChatMsg');
    });
}
window.setClientMemberFilter = function(name) {
  clientMemberFilter = name;
  if (currentClientId) loadClientChat(currentClientId);
};
async function sendClientMsg() {
  const text = $('clientMsgInput').value.trim();
  if (!text || !currentClientId) return;
  await db.collection('clientChats').doc(currentClientId).collection('messages').add({
    text, uid: user.uid, author: displayName, createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('clientMsgInput').value = '';
}
$('clientSendBtn')?.addEventListener('click', sendClientMsg);
$('clientMsgInput')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendClientMsg(); } });

function generateClientCode() {
  const used = new Set([...allClients.map(c => c.code), ...getSavedClientCodes().map(s => s.code)]);
  for (let i = 0; i < 60; i++) {
    const code = 'F' + (1000 + Math.floor(Math.random() * 9000));
    if (!used.has(code)) return code;
  }
  return 'F' + Date.now().toString().slice(-4);
}

$('addClientBtn')?.addEventListener('click', () => {
  if ($('clientCodeInput')) $('clientCodeInput').value = generateClientCode();
  $('clientModal').classList.remove('hidden');
});
$('cancelClient')?.addEventListener('click', () => $('clientModal').classList.add('hidden'));

$('submitClient')?.addEventListener('click', async () => {
  const name = $('clientNameInput').value.trim();
  const deadline = $('clientDeadlineInput').value;
  const price = Number($('clientPriceInput')?.value) || 0;
  let code = ($('clientCodeInput')?.value || '').trim().toUpperCase();
  if (!code) code = generateClientCode();
  if (!code.startsWith('F')) code = 'F' + code;
  if (!name) return;

  await db.collection('clients').add({
    name, code, price,
    deadline: deadline || null, notes: '', files: [], members: [], status: 'active',
    createdBy: displayName, uid: user.uid,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });

  saveClientCodeToStore(code, name, price);

  $('clientModal').classList.add('hidden');
  $('clientNameInput').value = '';
  $('clientDeadlineInput').value = '';
  if ($('clientPriceInput')) $('clientPriceInput').value = '';
  showToast(`تمت إضافة العميل وحفظ الكود: ${code}`, 'success');
});
$('clientSearchBtn')?.addEventListener('click', () => renderClients(allClients, $('clientSearchInput').value.trim()));

// ---------- Tasks (Linked with Clients & Navigation) ----------
function renderClientChips() {
  const bar = $('clientChips');
  if (!bar) return;
  bar.innerHTML =
    `<button type="button" class="client-chip ${selectedTaskClientFilter === 'all' ? 'active' : ''}" onclick="setTaskClientFilter('all')">${t().allClientsFilter}</button>` +
    allClients.map(c => `
      <button type="button" class="client-chip ${selectedTaskClientFilter === c.id ? 'active' : ''}" onclick="setTaskClientFilter('${c.id}')">
        <span class="chip-dot"></span>${escapeHtml((c.code ? c.code + ' · ' : '') + c.name)}
      </button>`).join('');
}

window.setTaskClientFilter = function(id) {
  selectedTaskClientFilter = id;
  renderClientChips();
  renderTasks($('taskSearchInput')?.value?.trim() || '');
};

function renderTasks(q = '') {
  renderClientChips();
  let items = allTasks;
  if (q) {
    const ql = q.toLowerCase();
    items = items.filter(tk =>
      (tk.title||'').toLowerCase().includes(ql) ||
      (tk.desc||'').toLowerCase().includes(ql) ||
      (tk.clientName||'').toLowerCase().includes(ql)
    );
  }
  const my = items.filter(tk => tk.assigneeUid === user?.uid && tk.status !== 'done');
  let all = items.filter(tk => tk.status !== 'done');
  if (selectedTaskClientFilter !== 'all') {
    all = all.filter(tk => tk.clientId === selectedTaskClientFilter);
  }
  $('myTasksList').innerHTML = my.length ? my.map(taskCard).join('') : `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
  $('allTasksList').innerHTML = all.length ? all.map(taskCard).join('') : `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
}

function taskCard(tk) {
  const isMine = tk.assigneeUid === user?.uid;
  const isOpen = !tk.assigneeUid;
  const linkedClient = tk.clientId ? allClients.find(c => c.id === tk.clientId) : null;
  const clientBadgeText = linkedClient ? `${linkedClient.code ? linkedClient.code + ' · ' : ''}${linkedClient.name}` : tk.clientName;
  return `
    <div class="task-item ${tk.status==='done'?'done':''}" onclick="openTaskDetail('${tk.id}')" style="cursor:pointer">
      <div class="task-item-title">${escapeHtml(tk.title)}</div>
      <div class="task-item-desc">${escapeHtml(tk.desc||'')}</div>
      <div class="card-meta">
        ${clientBadgeText ? `<span class="task-client-tag" onclick="event.stopPropagation();jumpToClient('${tk.clientId}')" title="افتح ملف العميل">📁 ${escapeHtml(clientBadgeText)}</span>` : ''}
        ${tk.assignee ? `<span>👤 ${escapeHtml(tk.assignee)}</span>` : ''}
      </div>
      <div class="task-item-actions" onclick="event.stopPropagation()">
        ${isOpen ? `<button class="take-btn" onclick="takeTask('${tk.id}')">${t().takeTask}</button>` : ''}
        ${isMine && tk.status !== 'done' ? `<button class="done-btn" onclick="doneTask('${tk.id}')">${t().markDone}</button>` : ''}
        <button class="del-btn" onclick="deleteTask('${tk.id}')">✕</button>
      </div>
    </div>`;
}

window.jumpToClient = function(clientId) {
  if (!clientId) return;
  const c = allClients.find(x => x.id === clientId);
  if (!c) return;
  document.querySelector('[data-page="clientProjects"]')?.click();
  setTimeout(() => openClient(clientId), 50);
};

window.openTaskDetail = function(id) {
  const tk = allTasks.find(t => t.id === id);
  if (!tk) return;
  $('taskDetailTitle').textContent = tk.title || '—';
  $('taskDetailDesc').textContent = tk.desc || 'لا يوجد وصف إضافي';
  $('taskDetailMeta').innerHTML = [
    tk.clientName ? `📁 ${escapeHtml(tk.clientName)}` : '',
    tk.assignee ? `👤 ${escapeHtml(tk.assignee)}` : 'غير مسند لأحد',
    tk.status === 'done' ? '✅ مكتمل' : '🟡 قيد التنفيذ',
    formatTime(tk.createdAt)
  ].filter(Boolean).map(p => `<span>${p}</span>`).join(' · ');
  const isMine = tk.assigneeUid === user?.uid;
  const isOpen = !tk.assigneeUid;
  let actions = '';
  if (isOpen) actions += `<button class="btn-primary" onclick="takeTask('${tk.id}'); closeTaskDetail();">${t().takeTask}</button>`;
  if (isMine && tk.status !== 'done') actions += `<button class="btn-accent" onclick="doneTask('${tk.id}'); closeTaskDetail();">${t().markDone}</button>`;
  if (tk.clientId) actions += `<button class="btn-ghost" onclick="closeTaskDetail(); jumpToClient('${tk.clientId}');">📁 فتح مشروع العميل</button>`;
  actions += `<button class="btn-danger" onclick="deleteTask('${tk.id}'); closeTaskDetail();">✕ حذف</button>`;
  $('taskDetailActions').innerHTML = actions;
  $('taskDetailModal').classList.remove('hidden');
};
window.closeTaskDetail = () => $('taskDetailModal').classList.add('hidden');
$('closeTaskDetail')?.addEventListener('click', closeTaskDetail);
window.takeTask = async id => { await db.collection('tasks').doc(id).update({ assignee: displayName, assigneeUid: user.uid }); showToast(t().msgSent, 'success'); };
window.doneTask = async id => { await db.collection('tasks').doc(id).update({ status: 'done' }); showToast(t().msgSent, 'success'); };
window.deleteTask = async id => { if (confirm(t().confirmDelTask)) { await db.collection('tasks').doc(id).delete(); showToast(t().deleted, 'success'); } };

function populateTaskClientSelect() {
  const sel = $('taskClientSelect');
  if (!sel) return;
  sel.innerHTML = `<option value="">${t().noClient}</option>` +
    allClients.map(c => `<option value="${c.id}">${escapeHtml((c.code ? c.code + ' — ' : '') + c.name)}</option>`).join('');
}
$('addTaskBtn')?.addEventListener('click', () => { populateTaskClientSelect(); $('taskModal').classList.remove('hidden'); });
$('cancelTask')?.addEventListener('click', () => $('taskModal').classList.add('hidden'));
$('submitTask')?.addEventListener('click', async () => {
  const title = $('taskTitleInput').value.trim();
  const desc = $('taskDescInput').value.trim();
  if (!title) return;
  const clientId = $('taskClientSelect')?.value || '';
  const client = clientId ? allClients.find(c => c.id === clientId) : null;
  await db.collection('tasks').add({
    title, desc, status: 'open', assignee: null, assigneeUid: null,
    clientId: clientId || null, clientName: client ? client.name : null,
    createdBy: displayName, uid: user.uid,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('taskModal').classList.add('hidden');
  $('taskTitleInput').value = '';
  $('taskDescInput').value = '';
  showToast(t().msgSent, 'success');
});
$('taskSearchBtn')?.addEventListener('click', () => renderTasks($('taskSearchInput').value.trim()));
$('clearDoneTasksBtn')?.addEventListener('click', async () => {
  if (!confirm(t().confirmClearDone)) return;
  const snap = await db.collection('tasks').where('status', '==', 'done').get();
  const batch = db.batch();
  snap.forEach(d => batch.delete(d.ref));
  await batch.commit();
  showToast(t().deleted, 'success');
});
async function sendTaskMsg() {
  const text = $('taskMsgInput').value.trim();
  if (!text) return;
  await db.collection('taskChat').add({ text, uid: user.uid, author: displayName, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
  $('taskMsgInput').value = '';
}
$('taskSendBtn')?.addEventListener('click', sendTaskMsg);
$('taskMsgInput')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTaskMsg(); } });
window.deleteTaskChatMsg = async id => { if (confirm(t().confirmDelMsg)) { await db.collection('taskChat').doc(id).delete(); showToast(t().deleted, 'success'); } };
window.deleteClientChatMsg = async id => { if (currentClientId && confirm(t().confirmDelMsg)) { await db.collection('clientChats').doc(currentClientId).collection('messages').doc(id).delete(); showToast(t().deleted, 'success'); } };

function renderGenericChat(box, msgs, deleteFn) {
  if (!box) return;
  box.innerHTML = '';
  if (!msgs.length) { box.innerHTML = `<div class="empty-state"><p>${t().emptyChat}</p></div>`; return; }
  msgs.forEach(m => {
    const own = m.uid === user?.uid;
    const div = document.createElement('div');
    div.className = 'message ' + (own ? 'own' : 'other');
    const parentPath = deleteFn === 'deleteClientChatMsg' ? `clientChats/${currentClientId}/messages` : 'taskChat';
    div.innerHTML = `
      <div class="message-meta">
        <span class="message-author">${own ? t().you : escapeHtml(m.author||'')}</span>
        <span class="message-time">${formatTime(m.createdAt)}</span>
        ${own ? `<button class="msg-edit" onclick="editChatMsg('${m.id}','${parentPath}')">✎</button>` : ''}
        <button class="msg-del" onclick="${deleteFn}('${m.id}')">✕</button>
      </div>
      <div class="message-text">${escapeHtml(m.text)}${m.edited ? ' <span style="opacity:.6;font-size:.75em">(معدّل)</span>' : ''}</div>`;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}

// ============================================
// FINANCE MODULE (Full Dual Names + Always Renders + Cloudinary Backup)
// ============================================
const TEAM_MEMBERS = [
  { id: 'youssef', name_ar: 'يوسف أحمد', name_en: 'Youssef Ahmed' },
  { id: 'mohamed1', name_ar: 'محمد طارق', name_en: 'Mohamed Tarek' },
  { id: 'mohamed2', name_ar: 'محمد محمود', name_en: 'Mohamed Mahmoud' },
  { id: 'ibrahim', name_ar: 'إبراهيم محمد', name_en: 'Ibrahim Mohamed' }
];
function teamName(m) { return lang === 'ar' ? m.name_ar : m.name_en; }

let financeMonths = [];
let financeSettings = {
  reservePct: 10,
  shares: { youssef: 25, mohamed1: 25, mohamed2: 25, ibrahim: 25 },
  reserveBalance: 0,
  distributedPreview: null,
  payoutWithdrawn: false,
  lastWithdrawnAt: null,
  lastWithdrawnBy: ''
};
let reserveLedger = [];
let financePeriod = 'month';

function monthLabel(key) {
  if (!key) return '';
  const [y, m] = key.split('-');
  const namesAr = ['', 'يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const namesEn = ['', 'Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${(lang === 'ar' ? namesAr : namesEn)[parseInt(m, 10)] || m} ${y}`;
}

function calcMonthNet(rec) {
  return (Number(rec.income) || 0) - (Number(rec.expenses) || 0) - (Number(rec.commissions) || 0);
}

function startFinanceListeners() {
  unsubs.push(db.collection('financeMonths').orderBy('createdAt', 'desc')
    .onSnapshot(snap => {
      financeMonths = [];
      snap.forEach(d => financeMonths.push({ id: d.id, ...d.data() }));
      financeMonths.sort((a, b) => String(b.month || '').localeCompare(String(a.month || '')));
      renderFinance();
    }, () => renderFinance()));

  unsubs.push(db.collection('content').doc('financeSettings')
    .onSnapshot(doc => {
      if (doc.exists) {
        const d = doc.data();
        financeSettings.reservePct = d.reservePct ?? 10;
        financeSettings.shares = d.shares || financeSettings.shares;
        financeSettings.reserveBalance = d.reserveBalance ?? 0;
        financeSettings.distributedPreview = d.distributedPreview || null;
        financeSettings.payoutWithdrawn = !!d.payoutWithdrawn;
        financeSettings.lastWithdrawnAt = d.lastWithdrawnAt || null;
        financeSettings.lastWithdrawnBy = d.lastWithdrawnBy || '';
        reserveLedger = d.ledger || [];
      }
      renderFinance();
    }, () => renderFinance()));
}

function computeTotals(months) {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const currentKey = `${y}-${String(m).padStart(2, '0')}`;
  let filtered = months;
  if (financePeriod === 'month') filtered = months.filter(x => x.month === currentKey);
  else if (financePeriod === 'year') filtered = months.filter(x => (x.month || '').startsWith(String(y)));
  else if (financePeriod === 'week') {
    const weekAgo = Date.now() - 7 * 86400000;
    filtered = months.filter(x => {
      const ts = x.createdAt?.toDate ? x.createdAt.toDate().getTime() : Date.now();
      return ts >= weekAgo;
    });
  }
  let income = 0, expenses = 0, commissions = 0, net = 0;
  filtered.forEach(r => {
    income += Number(r.income) || 0;
    expenses += Number(r.expenses) || 0;
    commissions += Number(r.commissions) || 0;
    net += calcMonthNet(r);
  });
  return { income, expenses, commissions, net };
}

function renderFinance() {
  renderFinanceSummary();
  renderSharesEditor();
  renderIncomeLog();
  renderStatements();
  renderReserveLedger();
  if ($('reserveBalanceDisplay')) $('reserveBalanceDisplay').textContent = money(financeSettings.reserveBalance) + ' 💰';
  if ($('reservePctInput')) $('reservePctInput').value = financeSettings.reservePct;
  updateCalcResult();
}

function renderFinanceSummary() {
  const el = $('financeSummary');
  if (!el) return;
  const totals = computeTotals(financeMonths);
  const tr = t();
  const reserveCut = totals.net > 0 ? totals.net * (financeSettings.reservePct / 100) : 0;
  const distributable = totals.net - reserveCut;
  el.innerHTML = `
    <div class="fin-sum-card"><div class="fin-sum-label">${tr.incomeLabel}</div><div class="fin-sum-value">${money(totals.income)}</div></div>
    <div class="fin-sum-card"><div class="fin-sum-label">${tr.expensesLabel} + ${tr.commissionsLabel}</div><div class="fin-sum-value">${money(totals.expenses + totals.commissions)}</div></div>
    <div class="fin-sum-card accent"><div class="fin-sum-label">${tr.netProfit}</div><div class="fin-sum-value">${money(totals.net)}</div></div>
    <div class="fin-sum-card"><div class="fin-sum-label">${tr.reserveFund} (${financeSettings.reservePct}%)</div><div class="fin-sum-value">${money(reserveCut)}</div></div>
    <div class="fin-sum-card highlight"><div class="fin-sum-label">${tr.toDistribute}</div><div class="fin-sum-value">${money(distributable)}</div></div>
  `;
}

function renderSharesEditor() {
  const el = $('sharesEditor');
  if (!el) return;
  let sum = 0;
  Object.values(financeSettings.shares).forEach(v => sum += Number(v) || 0);
  el.innerHTML = TEAM_MEMBERS.map(m => `
    <div class="share-row">
      <span class="share-name">${teamName(m)}</span>
      <input type="number" min="0" max="100" step="1" value="${financeSettings.shares[m.id] ?? 25}" onchange="updateShare('${m.id}', this.value)">
      <span style="color:var(--text-muted);font-size:0.9rem">%</span>
    </div>
  `).join('') + `
    <div style="text-align:center;padding:10px;font-weight:700;color:${sum === 100 ? 'var(--success)' : 'var(--danger)'}">
      المجموع: ${sum}% ${sum === 100 ? '✅' : '⚠️ (يجب أن يساوي 100%)'}
    </div>
  `;
}

window.updateShare = function(memberId, val) {
  financeSettings.shares[memberId] = Number(val) || 0;
  renderSharesEditor();
  renderStatements();
};

function renderIncomeLog() {
  const el = $('monthsList');
  if (!el) return;
  const tr = t();
  if (!financeMonths.length) {
    el.innerHTML = `<div class="empty-state"><p>${tr.noFinanceData}</p></div>`;
    return;
  }
  el.innerHTML = financeMonths.map(r => {
    const net = calcMonthNet(r);
    const reserveCut = net > 0 ? net * (financeSettings.reservePct / 100) : 0;
    const distributable = net - reserveCut;
    return `
      <div class="month-row">
        <div class="month-head" style="justify-content:space-between;">
          <div>
            <strong>${monthLabel(r.month)}</strong>
            ${r.note ? `<span class="month-note"> — ${escapeHtml(r.note)}</span>` : ''}
          </div>
          <button class="msg-del" title="حذف السجل" onclick="deleteFinanceRecord('${r.id}')">✕</button>
        </div>
        <div class="month-stats">
          <span>${tr.incomeLabel}: <strong>${money(r.income)}</strong></span>
          <span>${tr.expensesLabel}: ${money(r.expenses)}</span>
          <span>${tr.commissionsLabel}: ${money(r.commissions)}</span>
          <span class="net">${tr.netProfit}: ${money(net)}</span>
          <span>${tr.reserveFund}: ${money(reserveCut)}</span>
          <span>${tr.toDistribute}: <strong>${money(distributable)}</strong></span>
        </div>
      </div>`;
  }).join('');
}

window.deleteFinanceRecord = async function(id) {
  if (!confirm('حذف هذا السجل المالي؟')) return;
  await db.collection('financeMonths').doc(id).delete();
  showToast(t().deleted, 'success');
};

function computeDistributablePool() {
  let totalDistributable = 0;
  let totalReserveFromRecords = 0;
  financeMonths.forEach(r => {
    if (r.withdrawn) return;
    const net = calcMonthNet(r);
    const reserveCut = net > 0 ? net * (financeSettings.reservePct / 100) : 0;
    totalReserveFromRecords += reserveCut;
    totalDistributable += (net - reserveCut);
  });
  return { totalDistributable, totalReserveFromRecords };
}

function renderStatements() {
  const el = $('statementsList');
  if (!el) return;
  const { totalDistributable } = computeDistributablePool();
  const isWithdrawn = financeSettings.payoutWithdrawn && totalDistributable === 0 && financeSettings.distributedPreview;

  const badge = $('payoutStatusBadge');
  if (badge) {
    if (isWithdrawn) {
      badge.className = 'payout-status-pill withdrawn';
      badge.textContent = '✅ تم سحب المستحقات';
    } else if (totalDistributable > 0) {
      badge.className = 'payout-status-pill pending';
      badge.textContent = '💰 جاهز للتوزيع والسحب';
    } else {
      badge.className = 'payout-status-pill pending';
      badge.textContent = '⏳ لا توجد أرباح معلقة';
    }
  }

  const withdrawBtn = $('withdrawDistributedBtn');
  if (withdrawBtn) {
    withdrawBtn.disabled = totalDistributable <= 0;
    withdrawBtn.textContent = isWithdrawn ? '✅ تم سحب كل المستحقات (الصندوق محفوظ)' : '✅ سحب مستحقات الأعضاء';
  }

  const totals = {};
  TEAM_MEMBERS.forEach(m => {
    const share = Number(financeSettings.shares[m.id]) || 0;
    if (isWithdrawn && financeSettings.distributedPreview && financeSettings.distributedPreview[m.id] !== undefined) {
      totals[m.id] = financeSettings.distributedPreview[m.id];
    } else {
      totals[m.id] = totalDistributable * (share / 100);
    }
  });

  el.innerHTML = TEAM_MEMBERS.map(m => `
    <div class="statement-row ${isWithdrawn ? 'is-withdrawn' : ''}">
      <span class="statement-name">${teamName(m)}</span>
      <span class="statement-value">${money(totals[m.id])}</span>
      <span class="statement-pct">${financeSettings.shares[m.id] ?? 25}%</span>
      <span class="statement-status-tag">${isWithdrawn ? 'تم السحب ✓' : (totals[m.id] > 0 ? 'مستحق' : '0')}</span>
    </div>
  `).join('');
}

$('distributeMoneyBtn')?.addEventListener('click', async () => {
  const totalPct = Object.values(financeSettings.shares).reduce((a, b) => a + (Number(b) || 0), 0);
  if (totalPct !== 100) {
    showToast(t().sharesMust100, 'error');
    return;
  }
  const { totalDistributable } = computeDistributablePool();
  if (totalDistributable <= 0) {
    showToast('لا يوجد صافي أرباح متاح للتوزيع حالياً', 'error');
    return;
  }
  const preview = {};
  TEAM_MEMBERS.forEach(m => {
    const share = Number(financeSettings.shares[m.id]) || 0;
    preview[m.id] = Number((totalDistributable * (share / 100)).toFixed(2));
  });
  financeSettings.distributedPreview = preview;
  financeSettings.payoutWithdrawn = false;
  await db.collection('content').doc('financeSettings').set({
    reservePct: financeSettings.reservePct,
    shares: financeSettings.shares,
    reserveBalance: financeSettings.reserveBalance,
    distributedPreview: preview,
    payoutWithdrawn: false,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
  renderStatements();
  showToast('تم حساب وتوزيع حصص الأعضاء في الكشف (صندوق الاحتياطي ثابت) 💸', 'success');
});

$('withdrawDistributedBtn')?.addEventListener('click', async () => {
  const { totalDistributable, totalReserveFromRecords } = computeDistributablePool();
  if (totalDistributable <= 0) {
    showToast('لا توجد مستحقات متاحة للسحب حالياً', 'error');
    return;
  }
  const ok = confirm(`هل أنت متأكد من سحب مستحقات الأعضاء (${money(totalDistributable)})؟\nسيبقى مبلغ الاحتياطي (${money(financeSettings.reserveBalance + totalReserveFromRecords)}) ثابتاً في الصندوق.`);
  if (!ok) return;

  const preview = {};
  TEAM_MEMBERS.forEach(m => {
    const share = Number(financeSettings.shares[m.id]) || 0;
    preview[m.id] = Number((totalDistributable * (share / 100)).toFixed(2));
  });

  const batch = db.batch();
  financeMonths.forEach(r => {
    if (!r.withdrawn) {
      batch.update(db.collection('financeMonths').doc(r.id), {
        withdrawn: true,
        withdrawnAt: Date.now(),
        withdrawnBy: displayName
      });
    }
  });
  await batch.commit();

  const updatedReserve = (Number(financeSettings.reserveBalance) || 0) + totalReserveFromRecords;
  const newLedger = totalReserveFromRecords > 0
    ? [...reserveLedger, { amount: totalReserveFromRecords, by: `${displayName} (اقتطاع تلقائي)`, at: Date.now() }].slice(-200)
    : reserveLedger;

  await db.collection('content').doc('financeSettings').set({
    reserveBalance: updatedReserve,
    ledger: newLedger,
    distributedPreview: preview,
    payoutWithdrawn: true,
    lastWithdrawnAt: Date.now(),
    lastWithdrawnBy: displayName,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });

  showToast('تم سحب مستحقات الأعضاء بالكامل وظل صندوق الاحتياطي ثابتاً ✅', 'success');
});

function renderReserveLedger() {
  const el = $('reserveLedger');
  if (!el) return;
  el.innerHTML = reserveLedger.slice(-15).reverse().map(e => `
    <div class="ledger-row">
      <span class="ledger-type ${e.amount >= 0 ? 'pos' : 'neg'}">${e.amount >= 0 ? '↑ إيداع' : '↓ سحب'}</span>
      <strong>${money(Math.abs(e.amount))}</strong>
      <span class="ledger-meta">${escapeHtml(e.by || '')} · ${formatTime(e.at)}</span>
    </div>
  `).join('');
}

function updateCalcResult() {
  const income = Number($('calcIncome')?.value) || 0;
  const expenses = Number($('calcExpenses')?.value) || 0;
  const commissions = Number($('calcCommissions')?.value) || 0;
  const net = income - expenses - commissions;
  const reserve = net > 0 ? net * (financeSettings.reservePct / 100) : 0;
  const dist = net - reserve;
  if ($('calcNet')) $('calcNet').textContent = money(net);
  if ($('calcReserve')) $('calcReserve').textContent = money(reserve);
  if ($('calcDist')) $('calcDist').textContent = money(dist);
}
['calcIncome','calcExpenses','calcCommissions'].forEach(id => $(id)?.addEventListener('input', updateCalcResult));

$('saveCalcEntryBtn')?.addEventListener('click', async () => {
  const income = Number($('calcIncome')?.value) || 0;
  const expenses = Number($('calcExpenses')?.value) || 0;
  const commissions = Number($('calcCommissions')?.value) || 0;
  const note = $('calcNote')?.value || '';
  if (!income && !expenses && !commissions) { showToast(t().enterAmount, 'error'); return; }
  const now = new Date();
  const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  $('saveCalcEntryBtn').disabled = true;
  try {
    await db.collection('financeMonths').add({
      month: monthKey, income, expenses, commissions, note, source: 'calc',
      createdBy: displayName, createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast(t().monthSaved, 'success');
    $('calcIncome').value = ''; $('calcExpenses').value = ''; $('calcCommissions').value = ''; $('calcNote').value = '';
    updateCalcResult();
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('saveCalcEntryBtn').disabled = false; }
});

$('reserveDepositBtn')?.addEventListener('click', () => handleReserveChange(1));
$('reserveWithdrawBtn')?.addEventListener('click', () => handleReserveChange(-1));
async function handleReserveChange(sign) {
  if (sign < 0 && (Number(financeSettings.reserveBalance) || 0) <= 0) {
    showToast('رصيد الصندوق فارغ', 'error');
    return;
  }
  const amount = Number($('reserveAmountInput')?.value) || 0;
  if (amount <= 0) { showToast(t().enterAmount, 'error'); return; }
  if (sign < 0 && amount > financeSettings.reserveBalance) { showToast(t().insufficientReserve, 'error'); return; }
  if (sign < 0) {
    const ok = confirm(`هل أنت متأكد من سحب مبلغ ${money(amount)} من صندوق الاحتياطي؟`);
    if (!ok) return;
  }
  const newBalance = financeSettings.reserveBalance + sign * amount;
  const newLedger = [...reserveLedger, { amount: sign * amount, by: displayName, at: Date.now() }].slice(-200);
  await db.collection('content').doc('financeSettings').set({
    reserveBalance: newBalance, ledger: newLedger,
    reservePct: financeSettings.reservePct, shares: financeSettings.shares,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
  $('reserveAmountInput').value = '';
  showToast(sign < 0 ? `تم سحب ${money(amount)} من صندوق الاحتياطي` : t().reserveUpdated, 'success');
}

$('saveSharesBtn')?.addEventListener('click', async () => {
  const total = Object.values(financeSettings.shares).reduce((a, b) => a + (Number(b) || 0), 0);
  if (total !== 100) { showToast(t().sharesMust100, 'error'); return; }
  const reservePct = Number($('reservePctInput')?.value) || 10;
  await db.collection('content').doc('financeSettings').set({
    reservePct, shares: financeSettings.shares,
    reserveBalance: financeSettings.reserveBalance, ledger: reserveLedger,
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
  showToast(t().sharesSaved, 'success');
});

document.querySelectorAll('#financePeriodTabs .period-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#financePeriodTabs .period-tab').forEach(x => x.classList.remove('active'));
    tab.classList.add('active');
    financePeriod = tab.getAttribute('data-period');
    renderFinanceSummary();
  });
});

// Sync Finance Backup to Cloudinary
$('syncFinanceCloudBtn')?.addEventListener('click', async () => {
  const btn = $('syncFinanceCloudBtn');
  btn.disabled = true;
  try {
    const payload = JSON.stringify({
      exportedAt: new Date().toISOString(),
      exportedBy: displayName,
      settings: financeSettings,
      records: financeMonths
    }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const file = new File([blob], `fikra-finance-${Date.now()}.json`, { type: 'application/json' });
    const res = await uploadToCloudinary(file);
    await db.collection('content').doc('financeSettings').set({ lastCloudBackupUrl: res.url }, { merge: true });
    showToast('تمت مزامنة السجل المالي على Cloudinary بنجاح ☁️', 'success');
  } catch (e) {
    showToast('خطأ في المزامنة: ' + e.message, 'error');
  } finally {
    btn.disabled = false;
  }
});

// ============================================
// AI ADVISOR MODULE (LocalStorage Persistence + Smart Intent + Real Grid Photos)
// ============================================
let aiMessages = [];
let aiUploadedMedia = [];

const aiStorageKey = () => 'fikra_ai_chat_' + (user?.uid || 'guest');
function loadAiLocalHistory() {
  try {
    const saved = localStorage.getItem(aiStorageKey());
    if (saved) aiMessages = JSON.parse(saved);
  } catch { aiMessages = []; }
}
function saveAiLocalHistory() {
  try {
    localStorage.setItem(aiStorageKey(), JSON.stringify(aiMessages.slice(-80)));
  } catch (e) { console.warn('LocalStorage save failed', e); }
}

const AI_PRESET_QUESTIONS_AR = [
  "أهلاً 👋",
  "اعمل لي تحليل لوضعنا في فكرة وهل شايف نتك أكتر الفترة دي؟",
  "ملخص وضع الفريق والمشاريع الحالي بالأرقام",
  "فيه مشاريع أو تاسكات متأخرة؟",
  "إزاي ننجز الشغل أسرع كفريق (4 أفراد)؟",
  "نركز على إيه عشان نزود الدخل الشهر ده؟",
  "اقترح تقسيمات Grid حقيقية بصور واقعية لمواقع الويب",
  "أفكار لإقناع العميل بالسعر وباقة الصيانة السنوية",
  "إزاي نكتب عرض سعر احترافي يكسب العميل؟",
  "خطوات تسليم مشروع العميل باحترافية",
  "إزاي نقسم الأرباح والاحتياطي بشكل عادل بين الأربعة؟",
  "نصائح لتحسين سرعة وأداء كود Front-End",
  "إزاي نتعامل مع العميل اللي بيطلب تعديلات كتير؟",
  "خطة تسويق سريعة لجذب عملاء جدد لفريق فكرة",
  "توزيع الأدوار الأمثل بين يوسف ومحمد طارق ومحمد محمود وإبراهيم",
  "أهم الحاجات اللي نراجعها قبل رفع أي موقع Live"
];

const AI_PRESET_QUESTIONS_EN = [
  "Hello 👋",
  "Current team & projects status summary",
  "Are there any overdue tasks or clients?",
  "How can we finish work faster?",
  "What should we focus on to grow revenue?",
  "Show real website Grid layout examples",
  "Front-End code performance best practices",
  "How to distribute profits & reserve fairly?",
  "Client project delivery checklist",
  "How to upsell annual maintenance packages"
];

function renderAiQuickChips() {
  const el = $('aiQuickChips');
  if (!el) return;
  const list = lang === 'ar' ? AI_PRESET_QUESTIONS_AR : AI_PRESET_QUESTIONS_EN;
  el.innerHTML = list.map(q => `
    <button type="button" class="ai-chip" onclick="askAi('${escapeHtml(q)}')">${escapeHtml(q)}</button>
  `).join('');
}

function computeAiStats() {
  const openTasks = allTasks.filter(t => t.status !== 'done').length;
  const doneTasks = allTasks.filter(t => t.status === 'done').length;
  const activeClients = allClients.filter(c => c.status !== 'completed').length;
  const overdue = allClients.filter(c => c.status !== 'completed' && c.deadline && daysUntil(c.deadline) < 0).length;
  const now = new Date();
  const curKey = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const currentIncome = financeMonths.filter(m => m.month === curKey).reduce((s, m) => s + (Number(m.income)||0), 0);
  return { openTasks, doneTasks, activeClients, overdue, currentIncome };
}

function renderAiStatus() {
  const el = $('aiStatusCard');
  if (!el) return;
  const stats = computeAiStats();
  el.innerHTML = `
    <div class="ai-stat-row"><span>📋 التاسكات المفتوحة</span><strong>${stats.openTasks}</strong></div>
    <div class="ai-stat-row"><span>✅ التاسكات المكتملة</span><strong>${stats.doneTasks}</strong></div>
    <div class="ai-stat-row"><span>📁 العملاء النشطين</span><strong>${stats.activeClients}</strong></div>
    <div class="ai-stat-row"><span>⏰ مشاريع متأخرة</span><strong>${stats.overdue}</strong></div>
    <div class="ai-stat-row"><span>💰 دخل الشهر</span><strong>${money(stats.currentIncome)}</strong></div>
  `;
}

// Real Web Design Grid Examples with Realistic Photography + Lightbox Preview
const REAL_GRID_ITEMS = [
  {
    id: 'bento',
    title: '1. Landing Page (Hero + Bento Grid)',
    desc: 'تقسيم 12 عمود حديث: Hero عريض في الأعلى + بطاقات Bento غير متماثلة للمميزات والإحصائيات.',
    img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'dashboard',
    title: '2. SaaS Analytics Dashboard Grid',
    desc: 'Sidebar جانبي ثابت + 4 بطاقات KPI علوية + تقسيم 8:4 للرسوم البيانية والنشاط المباشر.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'portfolio',
    title: '3. Portfolio & Agency Asymmetric Grid',
    desc: 'تقسيم 50/50 غير متماثل بين التعريف الإبداعي وشبكة عرض المشاريع التفاعلية.',
    img: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=85'
  },
  {
    id: 'ecommerce',
    title: '4. E-Commerce Filter + Auto-Fit Cards',
    desc: 'عمود فلاتر جانبي + شبكة منتجات متجاوبة repeat(auto-fit, minmax(240px, 1fr)).',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85'
  }
];

window.openGridPreview = function(id) {
  const item = REAL_GRID_ITEMS.find(x => x.id === id);
  if (!item) return;
  if ($('gridLightboxTitle')) $('gridLightboxTitle').textContent = item.title;
  if ($('gridLightboxDesc')) $('gridLightboxDesc').textContent = item.desc;
  if ($('gridLightboxImg')) $('gridLightboxImg').src = item.img;
  if ($('gridLightboxOpenLink')) $('gridLightboxOpenLink').href = item.img;
  $('gridPreviewModal')?.classList.remove('hidden');
};

window.closeGridPreview = function() {
  $('gridPreviewModal')?.classList.add('hidden');
};

const REAL_GRID_EXAMPLES_HTML = `
  <div class="ai-real-grids">
    ${REAL_GRID_ITEMS.map(g => `
      <div class="grid-example-card" onclick="openGridPreview('${g.id}')" style="cursor:pointer" title="اضغط لتكبير الصورة">
        <img src="${g.img}" alt="${escapeHtml(g.title)}" loading="lazy">
        <div class="grid-example-body">
          <strong>${escapeHtml(g.title)}</strong>
          <span>${escapeHtml(g.desc)}</span>
        </div>
      </div>
    `).join('')}
  </div>
`;

window.aiShowRealGridExamples = function() {
  aiMessages.push({
    role: 'user',
    text: lang === 'ar' ? 'اعرض لي أمثلة حقيقية لتقسيمات Grid لصفحات الويب' : 'Show real website Grid layout examples',
    at: Date.now()
  });
  aiMessages.push({
    role: 'ai',
    text: lang === 'ar'
      ? '📐 هذه أشهر 4 تقسيمات Grid حقيقية مستخدمة في مواقع الويب الحديثة (Landing Page, Dashboard, Portfolio, E-Commerce):'
      : '📐 Here are 4 real-world CSS Grid layouts used in modern websites:',
    html: REAL_GRID_EXAMPLES_HTML,
    at: Date.now() + 100
  });
  saveAiLocalHistory();
  renderAiChat();
};

function generateSmartAiResponse(question) {
  const raw = (question || '').trim();
  const q = raw.toLowerCase();
  const stats = computeAiStats();

  // 1. Natural Conversational Greetings (does NOT dump dashboard stats unless asked)
  const greetingPattern = /^(أهلا|اهلا|أهلاً|اهلاً|مرحبا|مرحبًا|السلام عليكم|هاي|هلو|ازيك|إزيك|عامل إيه|صباح الخير|مساء الخير|hi|hello|hey|good morning|good evening)\b/i;
  if (greetingPattern.test(raw) || raw.length <= 8 && (q.includes('اهلا') || q.includes('أهلا') || q.includes('hi') || q.includes('hello'))) {
    return {
      text: lang === 'ar'
        ? `أهلاً بك يا ${displayName || 'بطل'}! 👋
أنا مستشار تيم Fikra الذكي. إيه سؤالك النهاردة أو إيه اللي تحب نشتغل عليه سوا؟`
        : `Hello ${displayName || 'there'}! 👋
I'm Fikra's smart advisor. What is your question today or how can I help you?`
    };
  }

  // 2. Media Analysis
  if (aiUploadedMedia.length > 0) {
    return { text: analyzeMediaHeuristics() };
  }

  // 3. Real Website Grid Layouts
  if (q.includes('grid') || q.includes('جريد') || q.includes('تقسيم') || q.includes('لاندنج') || q.includes('landing') || q.includes('تصميم') || q.includes('واجهة')) {
    return {
      text: lang === 'ar'
        ? '📐 إليك أمثلة حقيقية لتقسيمات Grid لصفحات الويب (Landing Pages, Dashboards, Portfolios) تقدر تعتمد عليها في مشاريع العملاء:'
        : '📐 Here are real website Grid layout examples you can use for client projects:',
      html: REAL_GRID_EXAMPLES_HTML
    };
  }

  // 4. Overdue check
  if (q.includes('متأخر') || q.includes('overdue') || q.includes('late') || q.includes('تسليم')) {
    if (stats.overdue === 0) {
      return {
        text: lang === 'ar'
          ? `✅ الوضع ممتاز! لا يوجد أي مشروع عميل متأخر عن موعد التسليم حالياً.
لديكم ${stats.activeClients} مشاريع نشطة و ${stats.openTasks} تاسك مفتوح.`
          : `✅ All clear! No overdue client projects right now. You have ${stats.activeClients} active clients and ${stats.openTasks} open tasks.`
      };
    }
    return {
      text: lang === 'ar'
        ? `⚠️ تنبيه: يوجد ${stats.overdue} مشروع متأخر عن الديدلاين!
افتح صفحة "مشاريع العملاء" وابدأ بالمشروع صاحب الشارة الحمراء فوراً.`
        : `⚠️ Alert: ${stats.overdue} client project(s) are overdue! Check Client Projects immediately.`
    };
  }

  // 5. Speed & Productivity
  if (q.includes('أسرع') || q.includes('faster') || q.includes('إنجاز') || q.includes('سرعة')) {
    return {
      text: lang === 'ar'
        ? `🚀 خطة عملية لتسريع إنجاز تيم Fikra:

1. استخدم أداة "من برومبت → تاسكات" هنا لتقسيم طلب كل عميل لمهام صغيرة واضحة.
2. كل فرد من الأربعة (يوسف، محمد طارق، محمد محمود، إبراهيم) يختار 2 تاسك فقط في اليوم.
3. ارفع المعاينات أولاً بأول في قسم "الموافقات" لتفادي التعديلات المتأخرة.`
        : `🚀 Practical plan to speed up Fikra team:

1. Use "Brief → Tasks" to split client requirements.
2. Pick 2 focused tasks per member daily.
3. Post early previews in Approvals.`
    };
  }

  // 6. Revenue & Finance
  if (q.includes('دخل') || q.includes('أرباح') || q.includes('توزيع') || q.includes('فلوس') || q.includes('income') || q.includes('revenue')) {
    return {
      text: lang === 'ar'
        ? `💰 نصائح لزيادة دخل الفريق وتنظيمه:

• الدخل المسجل للشهر الحالي: ${money(stats.currentIncome)}.
• اعرض على كل عميل يستلم موقعه باقة "الصيانة والتحديثات السنوية" بنصف السعر.
• تأكد من اقتطاع نسبة صندوق الاحتياطي (10%) قبل توزيع الأرباح على الأربعة.`
        : `💰 Revenue & Finance tips:

• Current month logged income: ${money(stats.currentIncome)}.
• Upsell annual maintenance packages.
• Keep the 10% reserve cut before distributing shares.`
    };
  }

  // 7. Code & Front-End Performance
  if (q.includes('كود') || q.includes('code') || q.includes('أداء') || q.includes('front')) {
    return {
      text: lang === 'ar'
        ? `💻 أفضل ممارسات كود Front-End لمشاريع Fikra:

1. استخدم CSS Grid و Flexbox بدل الأبعاد الثابتة لضمان التجاوب على الموبايل.
2. فعّل loading="lazy" للصور واستخدم صيغة WebP لتسريع التحميل.
3. نظّم ملفات JS في دوال صغيرة مع معالجة الأخطاء بـ try/catch.`
        : `💻 Front-End best practices:

1. Use responsive CSS Grid & Flexbox.
2. Use WebP + loading="lazy" for images.
3. Modularize JS functions with try/catch.`
    };
  }

  // Workload & team analysis ("نتك أكتر")
  if (q.includes('نتك') || q.includes('تحليل') || q.includes('فكرة') || q.includes('ضغط')) {
    const ratio = stats.activeClients > 0 ? (stats.openTasks / stats.activeClients).toFixed(1) : stats.openTasks;
    const advice = (stats.overdue > 0 || stats.openTasks >= 8)
      ? '🔥 القرار: أيوة، محتاجين نتك أكتر الأسبوع ده عشان نقفل المتأخر ونسلم المشاريع المفتوحة بسرعة.'
      : stats.activeClients === 0
      ? '📢 القرار: نتك أكتر في التسويق وجذب عملاء جدد لأن المشاريع النشطة هادية وعندكم طاقة استيعابية.'
      : '⚡ القرار: الرتم متوازن — لو قفلتوا التاسكات المفتوحة بدري هتسلموا قبل الديدلاين وتفتحوا مجال لعميل جديد.';
    return {
      text: `🧠 تحليل وضع فريق Fikra الحالي:

• المشاريع النشطة: ${stats.activeClients} مشروع
• التاسكات المفتوحة: ${stats.openTasks} تاسك (بمعدل ${ratio} تاسك لكل مشروع)
• التاسكات المكتملة: ${stats.doneTasks} تاسك
• المشاريع المتأخرة: ${stats.overdue}
• دخل الشهر الحالي: ${money(stats.currentIncome)}

${advice}`
    };
  }

  // Client negotiation & pricing
  if (q.includes('إقناع') || q.includes('اقناع') || q.includes('عرض سعر') || q.includes('تعديلات')) {
    return {
      text: `🤝 نصائح للتعامل مع العميل والتسعير:

1. ركّز على النتيجة (سرعة الموقع، التجاوب على الموبايل، وجذب العملاء) مش مجرد الكود.
2. ثبّت في الاتفاق إن السعر يشمل جولتين تعديل فقط، وأي إضافة جديدة تتسعّر كتاسك مستقل.
3. اعرض باقة الصيانة السنوية بعد التسليم كضمان مستمر للفريق.`
    };
  }

  // Team roles & marketing
  if (q.includes('أدوار') || q.includes('توزيع') || q.includes('تسويق') || q.includes('live')) {
    return {
      text: `👥 تنظيم الفريق والتسليم:

• يوسف أحمد: قيادة النظام والربط التقني والـ Deployment.
• محمد طارق: بناء الصفحات الرئيسية والـ Grids المتجاوبة.
• محمد محمود: التفاعلات والـ JavaScript وتحسين الأداء.
• إبراهيم محمد: مراجعة الجودة (QA) على الموبايل والديسكتوب ومتابعة التسليم.`
    };
  }

  // 8. Summary (only when explicitly asked)
  if (q.includes('ملخص') || q.includes('وضع') || q.includes('status') || q.includes('summary')) {
    return {
      text: lang === 'ar'
        ? `📊 ملخص حالة Fikra Hub الآن:

• المشاريع النشطة: ${stats.activeClients}
• التاسكات المفتوحة: ${stats.openTasks}
• التاسكات المكتملة: ${stats.doneTasks}
• المشاريع المتأخرة: ${stats.overdue}
• دخل الشهر الحالي: ${money(stats.currentIncome)}`
        : `📊 Fikra Hub Status:

• Active Clients: ${stats.activeClients}
• Open Tasks: ${stats.openTasks}
• Done Tasks: ${stats.doneTasks}
• Overdue: ${stats.overdue}
• Monthly Income: ${money(stats.currentIncome)}`
    };
  }

  // 9. Delivery / Maintenance
  if (q.includes('تسليم') || q.includes('صيانة') || q.includes('عميل')) {
    return {
      text: lang === 'ar'
        ? `📋 قائمة مراجعة تسليم مشروع العميل:

1. اختبار الموقع على شاشات الموبايل والتابلت والديسكتوب.
2. التأكد من سرعة الصور والروابط وأزرار التواصل.
3. أرشفة كود المشروع برقم كود العميل (Fxxxx) وتذكيره بضمان الصيانة.`
        : `📋 Delivery checklist:

1. Test mobile, tablet & desktop responsiveness.
2. Verify links, forms & image loading.
3. Archive project under client F-code.`
    };
  }

  // Default helpful conversational reply
  return {
    text: lang === 'ar'
      ? `فهمت سؤالك بخصوص "${raw}".
تقدر تسألني عن:
• تحليل وضع المشاريع والتاسكات المتأخرة
• أمثلة تقسيمات Grid حقيقية لمواقع الويب
• نصائح تحسين الكود والأداء أو زيادة الدخل
• أو ارفع صورة/فيديو لتحليل أبعادها وجودتها!`
      : `Got your question about "${raw}". You can ask about overdue tasks, real Grid layouts, code performance, revenue tips, or attach an image/video for analysis!`
  };
}

function renderAiChat() {
  const box = $('aiChatBox');
  if (!box) return;
  if (!aiMessages.length) {
    box.innerHTML = `<div class="empty-state"><div class="icon">🤖</div><p>${lang === 'ar' ? 'أهلاً! اسأل المستشار عن أي حاجة تخص الشغل أو التصميم' : 'Hello! Ask the advisor anything about work or design'}</p></div>`;
    return;
  }
  box.innerHTML = aiMessages.map(m => `
    <div class="message ${m.role === 'user' ? 'own' : 'other'}">
      <div class="message-meta">
        <span class="message-author">${m.role === 'user' ? t().you : '🤖 مستشار Fikra'}</span>
        <span class="message-time">${formatTime(new Date(m.at))}</span>
      </div>
      <div class="message-text" style="white-space:pre-wrap">${escapeHtml(m.text)}</div>
      ${m.html ? m.html : ''}
      ${m.media ? `<div class="ai-media-preview">${m.media.map(md => `
        <div class="ai-media-item">
          ${md.type === 'image' ? `<img src="${md.url}" alt="">` : `<video src="${md.url}" controls></video>`}
          <div class="media-info">${escapeHtml(md.name)}</div>
        </div>`).join('')}</div>` : ''}
    </div>`).join('');
  box.scrollTop = box.scrollHeight;
}

window.askAi = function(question) {
  aiMessages.push({ role: 'user', text: question, at: Date.now() });
  saveAiLocalHistory();
  renderAiChat();
  setTimeout(() => {
    const res = generateSmartAiResponse(question);
    aiMessages.push({ role: 'ai', text: res.text, html: res.html || '', at: Date.now() });
    saveAiLocalHistory();
    renderAiChat();
  }, 250);
};

function sendAi() {
  const input = $('aiMsgInput');
  const text = (input?.value || '').trim();
  if (!text && !aiUploadedMedia.length) return;
  input.value = '';

  const msg = { role: 'user', text: text || 'حلل الملفات المرفقة', at: Date.now() };
  if (aiUploadedMedia.length) msg.media = [...aiUploadedMedia];
  aiMessages.push(msg);
  saveAiLocalHistory();
  renderAiChat();

  const btnLabel = $('aiMediaBtnLabel');
  if (aiUploadedMedia.length && btnLabel) btnLabel.classList.add('is-analyzing');

  setTimeout(() => {
    const res = generateSmartAiResponse(text);
    aiMessages.push({ role: 'ai', text: res.text, html: res.html || '', at: Date.now() });
    aiUploadedMedia = [];
    renderAiMediaPreview();
    if (btnLabel) btnLabel.classList.remove('is-analyzing');
    saveAiLocalHistory();
    renderAiChat();
  }, 600);
}
$('aiSendBtn')?.addEventListener('click', sendAi);
$('aiMsgInput')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAi(); } });

$('aiRefreshBtn')?.addEventListener('click', () => {
  aiMessages = [];
  localStorage.removeItem(aiStorageKey());
  renderAiChat();
  renderAiStatus();
  showToast('تم مسح المحادثة المحلية', 'success');
});

function populateAiClientSelect() {
  const sel = $('aiClientSelect');
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = `<option value="">${t().selectClient}</option>` +
    allClients.map(c => `<option value="${c.id}">${escapeHtml((c.code ? c.code + ' — ' : '') + c.name)}</option>`).join('');
  if (current) sel.value = current;
}

$('aiCreateTasksBtn')?.addEventListener('click', async () => {
  const clientId = $('aiClientSelect')?.value || '';
  const brief = ($('aiBriefInput')?.value || '').trim();
  if (!clientId) { showToast(t().selectClientFirst, 'error'); return; }
  if (!brief) { showToast(t().writeBriefFirst, 'error'); return; }
  const client = allClients.find(c => c.id === clientId);
  if (!client) return;
  const btn = $('aiCreateTasksBtn');
  btn.disabled = true;
  try {
    const lines = brief.split(/\r?\n/).map(l => l.replace(/^[\-•*·\d.)]+\s*/, '').trim()).filter(l => l.length > 2);
    if (!lines.length) { showToast('اكتب بنود واضحة', 'error'); return; }
    const batch = db.batch();
    lines.forEach(title => {
      const ref = db.collection('tasks').doc();
      batch.set(ref, {
        title, desc: '', status: 'open', assignee: null, assigneeUid: null,
        clientId: client.id, clientName: client.name,
        createdBy: displayName + ' (AI)', uid: user.uid,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    });
    await batch.commit();
    showToast(`${t().aiTasksCreated}: ${lines.length}`, 'success');
    $('aiBriefInput').value = '';
  } catch (e) { showToast(e.message, 'error'); }
  finally { btn.disabled = false; }
});

// Media Analysis with loading border animation
function renderAiMediaPreview() {
  const el = $('aiMediaPreview');
  if (!el) return;
  el.innerHTML = aiUploadedMedia.map(m => `
    <div class="ai-media-item">
      ${m.type === 'image' ? `<img src="${m.url}" alt="">` : `<video src="${m.url}" controls></video>`}
      <div class="media-info">${escapeHtml(m.name)} · ${(m.size/1024).toFixed(1)}KB ${m.width ? `· ${m.width}×${m.height}` : ''}</div>
    </div>
  `).join('');
}

window.aiAttachMedia = async function(input) {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const btnLabel = $('aiMediaBtnLabel');
  if (btnLabel) btnLabel.classList.add('is-analyzing');

  for (const file of files) {
    try {
      const media = await new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const base = { name: file.name, size: file.size, type: file.type.startsWith('image/') ? 'image' : 'video', url };
        if (file.type.startsWith('image/')) {
          const img = new Image();
          img.onload = () => resolve({ ...base, width: img.width, height: img.height });
          img.onerror = () => reject(new Error('فشل تحميل الصورة'));
          img.src = url;
        } else if (file.type.startsWith('video/')) {
          const vid = document.createElement('video');
          vid.onloadedmetadata = () => resolve({ ...base, width: vid.videoWidth, height: vid.videoHeight, duration: vid.duration });
          vid.onerror = () => reject(new Error('فشل تحميل الفيديو'));
          vid.src = url;
        } else resolve(base);
      });
      aiUploadedMedia.push(media);
    } catch (e) { showToast(e.message, 'error'); }
  }
  renderAiMediaPreview();
  input.value = '';
  setTimeout(() => { if (btnLabel) btnLabel.classList.remove('is-analyzing'); }, 900);
};

function analyzeMediaHeuristics() {
  const lines = ['📊 **تحليل الملفات المرفقة:**'];
  aiUploadedMedia.forEach((m, idx) => {
    const mb = (m.size / 1024 / 1024).toFixed(2);
    lines.push(`
🖼️ **${idx + 1}: ${m.name}** (${mb} MB)`);
    if (m.width && m.height) {
      const ar = (m.width / m.height).toFixed(2);
      const ratioHint = Math.abs(ar - 1) < 0.05 ? 'مربعة 1:1' : ar > 1.6 ? 'أفقية 16:9 (مناسبة للـ Hero/Banner)' : 'رأسية / بطاقة';
      lines.push(`• الأبعاد: ${m.width}×${m.height} — ${ratioHint}`);
      if (m.type === 'image' && m.size > 500 * 1024) lines.push('⚠️ الحجم كبير نسبياً للويب — يُنصح بضغطها إلى WebP.');
      else if (m.type === 'image') lines.push('✅ حجم الصورة ممتاز وسريع التحميل.');
    }
    if (m.type === 'video' && m.duration) {
      lines.push(`• المدة: ${m.duration.toFixed(1)} ثانية`);
    }
  });
  return lines.join('\n');
}

// ============================================
// LAWS & VOTING MODULE (Full Vote -> Unanimous Approval / Discussion & Edit -> Log)
// ============================================
let activeLaws = [];
let lawProposals = [];
let lawHistory = [];

function startLawsListeners() {
  unsubs.push(db.collection('laws').orderBy('createdAt', 'desc')
    .onSnapshot(snap => {
      activeLaws = [];
      snap.forEach(d => activeLaws.push({ id: d.id, ...d.data() }));
      renderLaws();
    }));

  unsubs.push(db.collection('lawProposals').orderBy('createdAt', 'desc')
    .onSnapshot(snap => {
      lawProposals = [];
      snap.forEach(d => lawProposals.push({ id: d.id, ...d.data() }));
      renderLaws();
    }));

  unsubs.push(db.collection('lawHistory').orderBy('at', 'desc').limit(60)
    .onSnapshot(snap => {
      lawHistory = [];
      snap.forEach(d => lawHistory.push({ id: d.id, ...d.data() }));
      renderLaws();
    }));
}

function renderLaws() {
  renderActiveLaws();
  renderVotingList();
  renderLawsHistory();
}

function renderActiveLaws() {
  const el = $('activeLawsList');
  if (!el) return;
  const active = activeLaws.filter(l => l.status === 'active');
  if (!active.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyLaws}</p></div>`; return; }
  el.innerHTML = active.map(l => `
    <div class="law-card">
      <div class="law-head">
        <strong>⚖️ ${escapeHtml(l.title || '')}</strong>
        <span class="law-meta">اعتُمد بواسطة: ${escapeHtml(l.createdBy || '')} · ${formatTime(l.createdAt)}</span>
      </div>
      <div class="law-body">${escapeHtml(l.body || '')}</div>
    </div>`).join('');
}

function renderVotingList() {
  const el = $('votingList');
  const badge = $('votingCountBadge');
  const voting = lawProposals.filter(p => p.status === 'voting' || p.status === 'discussion');
  if (badge) {
    badge.textContent = String(voting.length);
    badge.classList.toggle('hidden', voting.length === 0);
  }
  if (!el) return;
  if (!voting.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyProposals}</p></div>`; return; }

  el.innerHTML = voting.map(p => {
    const votes = p.votes || {};
    const voteMeta = p.voteMeta || {};
    const approveCount = Object.values(votes).filter(v => v === 'approve').length;
    const rejectCount = Object.values(votes).filter(v => v === 'reject').length;
    const totalVotes = approveCount + rejectCount;
    const myVote = votes[user?.uid];
    const needsDiscussion = p.status === 'discussion' || rejectCount > 0;

    const notesHtml = Object.entries(voteMeta).map(([uid, meta]) => `
      <div style="margin-top:4px;">
        <strong>${escapeHtml(meta.by || 'عضو')}</strong> (${votes[uid] === 'approve' ? '✅ موافق' : '❌ معترض'}):
        <span>${escapeHtml(meta.reason || 'بدون ملاحظة')}</span>
      </div>
    `).join('');

    return `
      <div class="law-card proposal-card">
        <div class="law-head">
          <strong>${escapeHtml(p.title || '')}</strong>
          <span class="law-type-badge">${p.type === 'edit' ? t().lawTypeEdit : t().lawTypeNew}</span>
          ${needsDiscussion ? `<span class="deadline-badge warn">💬 للمناقشة والتعديل</span>` : ''}
          <button class="msg-edit" title="تعديل البند وإعادة طرحه للتصويت" onclick="editAndResetProposal('${p.id}')">✎ تعديل وإعادة تصويت</button>
          <button class="msg-del" title="إلغاء المقترح" onclick="cancelProposal('${p.id}')">✕ إلغاء</button>
        </div>
        <div class="law-body">${escapeHtml(p.body || '')}</div>
        <div class="vote-summary">
          <span class="vote-count approve">👍 موافق: ${approveCount}</span>
          <span class="vote-count reject">👎 معترض: ${rejectCount}</span>
          <span class="vote-count total">${totalVotes}/4 ${t().votesOf}</span>
        </div>
        ${notesHtml ? `<div class="discussion-notes"><strong>ملاحظات التصويت والمناقشة:</strong>${notesHtml}</div>` : ''}
        <div style="margin-top:12px;">
          ${!myVote
            ? `<button class="btn-accent" onclick="openVoteModal('${p.id}')">${t().castVote}</button>`
            : `<div class="voted-badge ${myVote}">${myVote === 'approve' ? '✅ ' + t().approve : '❌ ' + t().reject}</div>`}
        </div>
      </div>`;
  }).join('');
}

window.editAndResetProposal = function(proposalId) {
  const p = lawProposals.find(x => x.id === proposalId);
  if (!p) return;
  openEditModal({
    title: 'تعديل البند بعد المناقشة (سيُعاد التصويت)',
    value: p.body || '',
    onSave: async (newBody) => {
      await db.collection('lawProposals').doc(proposalId).update({
        body: newBody,
        votes: {},
        voteMeta: {},
        status: 'voting',
        editedAt: firebase.firestore.FieldValue.serverTimestamp(),
        editedBy: displayName
      });
      await db.collection('lawHistory').add({
        title: p.title, body: newBody, action: 'edited_in_discussion',
        by: displayName, at: Date.now()
      });
      showToast('تم تعديل البند وإعادة طرحه للتصويت من جديد ✅', 'success');
    }
  });
};

window.cancelProposal = async function(proposalId) {
  if (!confirm('إلغاء هذا المقترح نهائياً وتسجيله في السجل؟')) return;
  const p = lawProposals.find(x => x.id === proposalId);
  if (p) {
    await db.collection('lawHistory').add({
      title: p.title, body: p.body, action: 'cancelled',
      by: displayName, at: Date.now()
    });
  }
  await db.collection('lawProposals').doc(proposalId).delete();
  showToast('تم إلغاء المقترح وحفظه في السجل', 'success');
};

function renderLawsHistory() {
  const el = $('lawsHistoryList');
  if (!el) return;
  if (!lawHistory.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyHistory}</p></div>`; return; }
  const actionLabels = {
    new: '✅ اعتماد قانون جديد',
    edit: '✏️ اعتماد تعديل قانون',
    edited_in_discussion: '💬 تعديل بند بعد المناقشة',
    cancelled: '❌ إلغاء مقترح'
  };
  el.innerHTML = lawHistory.map(h => `
    <div class="law-card">
      <div class="law-head">
        <strong>${escapeHtml(h.title || '')}</strong>
        <span class="law-type-badge">${actionLabels[h.action] || h.action}</span>
        <span class="law-meta">${escapeHtml(h.by || '')} · ${formatTime(h.at)}</span>
      </div>
      ${h.body ? `<div class="law-body">${escapeHtml(h.body)}</div>` : ''}
    </div>`).join('');
}

document.querySelectorAll('.laws-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.laws-tabs .tab').forEach(x => x.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.laws-tab-content').forEach(c => c.classList.remove('active'));
    $('ltab-' + tab.getAttribute('data-ltab')).classList.add('active');
  });
});

$('proposeLawBtn')?.addEventListener('click', () => {
  $('lawTitleInput').value = '';
  $('lawBodyInput').value = '';
  $('lawTypeSelect').value = 'new';
  $('editLawSelectWrap').classList.add('hidden');
  $('editLawSelect').innerHTML = activeLaws.filter(l => l.status === 'active').map(l => `<option value="${l.id}">${escapeHtml(l.title || '')}</option>`).join('');
  $('lawModal').classList.remove('hidden');
});
$('cancelLaw')?.addEventListener('click', () => $('lawModal').classList.add('hidden'));
$('lawTypeSelect')?.addEventListener('change', () => {
  $('editLawSelectWrap').classList.toggle('hidden', $('lawTypeSelect').value !== 'edit');
});

$('submitLaw')?.addEventListener('click', async () => {
  const title = ($('lawTitleInput')?.value || '').trim();
  const body = ($('lawBodyInput')?.value || '').trim();
  const type = $('lawTypeSelect')?.value || 'new';
  const targetLawId = type === 'edit' ? ($('editLawSelect')?.value || '') : null;
  if (!title || !body) return;
  await db.collection('lawProposals').add({
    title, body, type, targetLawId,
    votes: {}, voteMeta: {}, status: 'voting',
    createdBy: displayName, uid: user.uid,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('lawModal').classList.add('hidden');
  showToast(t().proposalSent, 'success');
  document.querySelector('[data-ltab="voting"]')?.click();
});

window.openVoteModal = function(proposalId) {
  currentVoteProposalId = proposalId;
  const p = lawProposals.find(x => x.id === proposalId);
  if (!p) return;
  $('voteProposalTitle').textContent = p.title || '';
  $('voteReasonInput').value = '';
  $('voteModal').classList.remove('hidden');
};
$('cancelVote')?.addEventListener('click', () => { $('voteModal').classList.add('hidden'); currentVoteProposalId = null; });
$('voteApproveBtn')?.addEventListener('click', () => castVote('approve'));
$('voteRejectBtn')?.addEventListener('click', () => castVote('reject'));

async function castVote(decision) {
  if (!currentVoteProposalId) return;
  const reason = ($('voteReasonInput')?.value || '').trim();
  if (decision === 'reject' && !reason) { showToast(t().needReason, 'error'); return; }
  const ref = db.collection('lawProposals').doc(currentVoteProposalId);
  const doc = await ref.get();
  if (!doc.exists) return;
  const p = doc.data();
  const votes = { ...(p.votes || {}), [user.uid]: decision };
  const voteMeta = { ...(p.voteMeta || {}), [user.uid]: { reason, at: Date.now(), by: displayName } };

  const allApprove = Object.values(votes).filter(v => v === 'approve').length >= 4 && !Object.values(votes).some(v => v === 'reject');
  const anyReject = Object.values(votes).some(v => v === 'reject');
  const allVoted = Object.keys(votes).length >= 4;

  let newStatus = 'voting';
  if (allApprove) newStatus = 'approved';
  else if (anyReject) newStatus = 'discussion';

  await ref.update({ votes, voteMeta, status: newStatus });

  if (newStatus === 'approved') {
    if (p.type === 'edit' && p.targetLawId) {
      await db.collection('laws').doc(p.targetLawId).update({
        title: p.title, body: p.body, updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      await db.collection('lawHistory').add({ title: p.title, body: p.body, action: 'edit', by: displayName, at: Date.now() });
    } else {
      await db.collection('laws').add({
        title: p.title, body: p.body, status: 'active',
        createdBy: p.createdBy, uid: p.uid, createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      await db.collection('lawHistory').add({ title: p.title, body: p.body, action: 'new', by: displayName, at: Date.now() });
    }
    showToast(t().lawApplied, 'success');
  } else if (anyReject) {
    showToast('تم تسجيل الاعتراض — البند مفتوح للمناقشة والتعديل', '');
  } else {
    showToast(t().voteRecorded, 'success');
  }
  $('voteModal').classList.add('hidden');
  currentVoteProposalId = null;
}

// ============================================
// TERMS EDITOR (Separated from Laws, Synced with Fikra Portfolio)
// ============================================
let termsState = {
  pageTitle_ar: 'بنود وأساسيات العمل مع تيم فكرة',
  pageTitle_en: 'Terms & Basics of Working with Fikra Team',
  pageSub_ar: 'الشروط والأحكام الأساسية للتعاون معنا',
  pageSub_en: 'Core terms and conditions for collaborating with us',
  terms: []
};

const DEFAULT_TERMS = [
  { title_ar: "التواصل والدعم أثناء العمل", title_en: "Communication & Support", body_ar: "بتشتغل مباشرة مع الفريق طوال مدة التنفيذ.", body_en: "You work directly with the team during execution." },
  { title_ar: "ضمان السنة والصيانة", title_en: "One-Year Warranty & Maintenance", body_ar: "بعد التسليم، معاك سنة كاملة صيانة مجانية للأخطاء البرمجية.", body_en: "After delivery, you get one full year of bug-fix maintenance." },
  { title_ar: "إحالة صديق — خصم ٥٠٪", title_en: "Refer a Friend — 50% Off", body_ar: "لو جبت عميل جديد تحصل على خصم ٥٠٪ على مشروعك القادم.", body_en: "Refer a friend and get 50% off your next project." }
];

async function loadTermsEditor() {
  try {
    const doc = await db.collection('content').doc('terms').get();
    if (doc.exists && doc.data().terms?.length) {
      termsState = { ...termsState, ...doc.data() };
    } else {
      termsState.terms = JSON.parse(JSON.stringify(DEFAULT_TERMS));
    }
  } catch {
    termsState.terms = JSON.parse(JSON.stringify(DEFAULT_TERMS));
  }
  if ($('termsPageTitleAr')) $('termsPageTitleAr').value = termsState.pageTitle_ar || '';
  if ($('termsPageTitleEn')) $('termsPageTitleEn').value = termsState.pageTitle_en || '';
  if ($('termsPageSubAr')) $('termsPageSubAr').value = termsState.pageSub_ar || '';
  if ($('termsPageSubEn')) $('termsPageSubEn').value = termsState.pageSub_en || '';
  renderTermsEditor();
}

async function translateText(text, langpair) {
  const plain = (text || '').replace(/<[^>]+>/g, ' ').trim();
  if (!plain) return '';
  const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(plain)}&langpair=${langpair}`);
  const data = await res.json();
  return (data.responseData?.translatedText || '').trim();
}

window.translateField = async function(fromId, toId, langpair) {
  const from = $(fromId), to = $(toId);
  if (!from || !to || !from.value.trim()) return;
  to.value = await translateText(from.value, langpair);
  showToast('تمت الترجمة', 'success');
};

window.translateTermTitle = async function(idx, fromLang) {
  const inp = $(`title-${idx}-${fromLang}`);
  const tgt = $(`title-${idx}-${fromLang === 'ar' ? 'en' : 'ar'}`);
  if (!inp || !tgt || !inp.value.trim()) return;
  tgt.value = await translateText(inp.value, fromLang === 'ar' ? 'ar|en' : 'en|ar');
  termsState.terms[idx][fromLang === 'ar' ? 'title_en' : 'title_ar'] = tgt.value;
  showToast('تمت الترجمة', 'success');
};

window.translateTermBody = async function(idx, fromLang) {
  const ed = $(`rte-${idx}-${fromLang}`);
  const tgt = $(`rte-${idx}-${fromLang === 'ar' ? 'en' : 'ar'}`);
  if (!ed || !tgt || !ed.innerText.trim()) return;
  tgt.innerText = await translateText(ed.innerText, fromLang === 'ar' ? 'ar|en' : 'en|ar');
  termsState.terms[idx][fromLang === 'ar' ? 'body_en' : 'body_ar'] = tgt.innerHTML;
  showToast('تمت الترجمة', 'success');
};

window.rteCmd = function(editorId, cmd) {
  const ed = $(editorId);
  if (!ed) return;
  ed.focus();
  document.execCommand(cmd, false, null);
};

function renderTermsEditor() {
  const list = $('termsEditorList');
  if (!list) return;
  list.innerHTML = termsState.terms.map((term, i) => `
    <div class="term-editor-card">
      <div class="term-ed-header">
        <div class="term-ed-num">${i + 1}</div>
        <div class="term-ed-actions">
          <button type="button" onclick="moveTerm(${i}, -1)">↑</button>
          <button type="button" onclick="moveTerm(${i}, 1)">↓</button>
          <button type="button" class="del-term-btn" onclick="deleteTerm(${i})">حذف</button>
        </div>
      </div>
      <div class="fields">
        <div class="field">
          <div class="rte-label-row"><label>عنوان البند (عربي)</label><button type="button" class="btn-translate" onclick="translateTermTitle(${i},'ar')">EN ↗</button></div>
          <input type="text" id="title-${i}-ar" value="${escapeHtml(term.title_ar || '')}" onchange="termsState.terms[${i}].title_ar=this.value">
        </div>
        <div class="field">
          <div class="rte-label-row"><label>Term Title (EN)</label><button type="button" class="btn-translate" onclick="translateTermTitle(${i},'en')">عر ↗</button></div>
          <input type="text" id="title-${i}-en" value="${escapeHtml(term.title_en || '')}" onchange="termsState.terms[${i}].title_en=this.value">
        </div>
        <div class="field full">
          <div class="rte-label-row"><label>محتوى البند (عربي)</label><button type="button" class="btn-translate" onclick="translateTermBody(${i},'ar')">EN ↗</button></div>
          <div class="rte-wrap">
            <div class="rte-toolbar">
              <button type="button" onclick="rteCmd('rte-${i}-ar','bold')"><b>B</b></button>
              <button type="button" onclick="rteCmd('rte-${i}-ar','underline')"><u>U</u></button>
            </div>
            <div class="rte-editor" id="rte-${i}-ar" contenteditable="true" oninput="termsState.terms[${i}].body_ar=this.innerHTML">${term.body_ar || ''}</div>
          </div>
        </div>
        <div class="field full">
          <div class="rte-label-row"><label>Term Body (EN)</label><button type="button" class="btn-translate" onclick="translateTermBody(${i},'en')">عر ↗</button></div>
          <div class="rte-wrap">
            <div class="rte-toolbar">
              <button type="button" onclick="rteCmd('rte-${i}-en','bold')"><b>B</b></button>
              <button type="button" onclick="rteCmd('rte-${i}-en','underline')"><u>U</u></button>
            </div>
            <div class="rte-editor" id="rte-${i}-en" contenteditable="true" oninput="termsState.terms[${i}].body_en=this.innerHTML">${term.body_en || ''}</div>
          </div>
        </div>
      </div>
    </div>`).join('');
}

window.moveTerm = function(idx, dir) {
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= termsState.terms.length) return;
  [termsState.terms[idx], termsState.terms[newIdx]] = [termsState.terms[newIdx], termsState.terms[idx]];
  renderTermsEditor();
};
window.deleteTerm = function(idx) {
  if (!confirm('حذف هذا البند؟')) return;
  termsState.terms.splice(idx, 1);
  renderTermsEditor();
};
$('addTermBtn')?.addEventListener('click', () => {
  termsState.terms.push({ title_ar: '', title_en: '', body_ar: '', body_en: '' });
  renderTermsEditor();
});
$('saveTermsBtn')?.addEventListener('click', async () => {
  termsState.pageTitle_ar = $('termsPageTitleAr')?.value.trim() || '';
  termsState.pageTitle_en = $('termsPageTitleEn')?.value.trim() || '';
  termsState.pageSub_ar = $('termsPageSubAr')?.value.trim() || '';
  termsState.pageSub_en = $('termsPageSubEn')?.value.trim() || '';
  termsState.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  await db.collection('content').doc('terms').set(termsState);
  showToast(t().termsSaved, 'success');
});

// ============================================
// UNIVERSAL EDIT MODAL + PALETTE BALL
// ============================================
let _editContext = null;

function showPaletteBall() {
  const wrap = document.createElement('div');
  wrap.className = 'rgb-ball-wrap';
  wrap.id = 'rgbBallWrap';
  wrap.innerHTML = '<div class="rgb-ball"></div>';
  document.body.appendChild(wrap);
}
function hidePaletteBall() {
  document.getElementById('rgbBallWrap')?.remove();
}

window.openEditModal = function({ title, value, onSave }) {
  $('editModalTitle').textContent = '✎ ' + (title || 'تعديل');
  $('editModalInput').value = value || '';
  _editContext = { onSave };
  $('editModal').classList.remove('hidden');
  setTimeout(() => $('editModalInput').focus(), 80);
};

window.closeEditModal = function() {
  $('editModal').classList.add('hidden');
  _editContext = null;
};

window.saveEditModal = async function() {
  if (!_editContext) return;
  const val = $('editModalInput').value.trim();
  if (!val) return;
  $('editModal').classList.add('hidden');
  showPaletteBall();
  try {
    await new Promise(r => setTimeout(r, 450));
    await _editContext.onSave(val);
  } catch (e) {
    showToast(e.message, 'error');
  } finally {
    hidePaletteBall();
    _editContext = null;
  }
};

window.editApproval = function(id) {
  const a = allApprovals.find(x => x.id === id);
  if (!a) return;
  openEditModal({
    title: 'تعديل نص الطلب',
    value: a.desc || '',
    onSave: async (val) => {
      await db.collection('approvals').doc(id).update({
        desc: val, editedAt: firebase.firestore.FieldValue.serverTimestamp(), editedBy: displayName
      });
      showToast('تم التعديل بنجاح ✨', 'success');
    }
  });
};

window.editChatMsg = async function(id, colOrPath) {
  const ref = colOrPath.includes('/') ? db.doc(colOrPath + '/' + id) : db.collection(colOrPath).doc(id);
  const doc = await ref.get();
  if (!doc.exists) return;
  openEditModal({
    title: 'تعديل الرسالة',
    value: doc.data().text || '',
    onSave: async (val) => {
      await ref.update({ text: val, edited: true, editedAt: firebase.firestore.FieldValue.serverTimestamp() });
      showToast('تم تعديل الرسالة ✨', 'success');
    }
  });
};

$('editModal')?.addEventListener('click', e => { if (e.target === $('editModal')) closeEditModal(); });
$('approvalDetailModal')?.addEventListener('click', e => { if (e.target === $('approvalDetailModal')) closeApprovalDetail(); });

// ============================================
// INIT
// ============================================
applyTheme(theme);
applyLang(lang);

// Global rotating RGB border pulse on any button click
document.addEventListener('click', (e) => {
  const btn = e.target && typeof e.target.closest === 'function'
    ? e.target.closest('button, .media-analyze-btn')
    : null;
  if (!btn || btn.disabled) return;
  btn.classList.remove('btn-click-ring');
  void btn.offsetWidth;
  btn.classList.add('btn-click-ring');
  clearTimeout(btn.__ringTimer);
  btn.__ringTimer = setTimeout(() => {
    btn.classList.remove('btn-click-ring');
  }, 650);
});


// ===== MOBILE DRAWER & TOUCH ENHANCEMENTS =====
$('closeMobileSidebarBtn')?.addEventListener('click', closeMobileSidebar);

const _logoStar = $('logoStarToggle');
if (_logoStar) {
  const newLogoStar = _logoStar.cloneNode(true);
  _logoStar.parentNode.replaceChild(newLogoStar, _logoStar);
  newLogoStar.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      closeMobileSidebar();
      return;
    }
    const sb = $('sidebar');
    if (sb.classList.contains('collapsed')) {
      sb.classList.remove('collapsed');
    } else {
      sb.classList.add('collapsed');
    }
  });
}

// Swipe gesture to close mobile sidebar
let _touchStartX = 0;
document.addEventListener('touchstart', e => {
  _touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
document.addEventListener('touchend', e => {
  if (window.innerWidth > 768) return;
  const sb = $('sidebar');
  if (!sb || !sb.classList.contains('open')) return;
  const dx = e.changedTouches[0].screenX - _touchStartX;
  const isRtl = document.documentElement.dir === 'rtl';
  if ((isRtl && dx > 60) || (!isRtl && dx < -60)) {
    closeMobileSidebar();
  }
}, { passive: true });
