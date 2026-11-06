// ============================================
// Fikra Hub v2 - Full Application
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

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// ========== CLOUDINARY CONFIG (Unsigned - الحساب الجديد) ==========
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
    console.error('Cloudinary Response:', data);
    throw new Error(data.error?.message || 'فشل الرفع');
  }

  return {
    url: data.secure_url,
    name: file.name,
    publicId: data.public_id
  };
}


// ---------- i18n ----------
const T = {
  ar: {
    appName: "Fikra Hub", appNameShort: "Fikra",
    loginSubtitle: "منصة إدارة الفريق والمشاريع",
    usernamePlaceholder: "اسم المستخدم أو الإيميل",
    passwordPlaceholder: "كلمة المرور",
    loginBtn: "تسجيل الدخول", loginHint: "استخدم اسم المستخدم أو الإيميل الكامل",
    navTeamChat: "دردشة الفريق", navApprovals: "الموافقات",
    navClientProjects: "مشاريع العملاء", navTaskCenter: "مركز التاسكات", navTerms: "بنود العمل",
    langToggle: "EN", logout: "تسجيل الخروج", member: "عضو",
    pageTeamChat: "دردشة الفريق", pageApprovals: "الموافقات",
    pageClientProjects: "مشاريع العملاء", pageTaskCenter: "مركز التاسكات", pageTerms: "بنود العمل",
    termsHint: "عدّل البنود هنا — التغييرات تظهر مباشرة في صفحة البورتفوليو",
    addTerm: "إضافة بند", saveTerms: "حفظ البنود",
    pageTitleAr: "عنوان الصفحة (عربي)", pageTitleEn: "Page Title (EN)",
    pageSubAr: "العنوان الفرعي (عربي)", pageSubEn: "Subtitle (EN)",
    highlightTip: "نصيحة:", highlightTipText: 'حدّد النص بالماوس ثم استخدم أزرار التنسيق (غامق / هايلايت / خط تحت). زر الترجمة يملأ الحقل المقابل تلقائياً.',
    termTitleAr: "عنوان البند (عربي)", termTitleEn: "Term Title (EN)",
    termBodyAr: "محتوى البند (عربي)", termBodyEn: "Term Body (EN)",
    moveUp: "↑", moveDown: "↓", deleteTerm: "حذف",
    termsSaved: "تم حفظ البنود بنجاح", termsSaveError: "حصل خطأ أثناء الحفظ",
    startWork: "ابدأ العمل", workingOn: "شغال عليه", alreadyJoined: "أنت بالفعل شغال على العميل ده",
    filterByClient: "العملاء اللي شغال عليهم:", selectClient: "اختر العميل",
    noClient: "— بدون عميل —", allClientsFilter: "الكل",
    joinSuccess: "تم الانضمام للعميل", noJoinedClients: "مفيش عملاء مشترك فيهم — ادخل مشروع عميل واضغط ابدأ العمل",
    finishClient: "انتهى", deleteClient: "مسح العميل",
    confirmFinishClient: "هتنهي الشغل مع العميل ده وتتشال من قائمة شغلك؟",
    confirmDeleteClient: "هتمسح العميل ده نهائي مع ملاحظاته وملفاته وشاته؟ مفيش رجوع.",
    clientFinished: "تم إنهاء العميل", clientDeleted: "تم مسح العميل",
    online: "متصل", searchPlaceholder: "ابحث في السجل...", searchBtn: "بحث",
    messagePlaceholder: "اكتب رسالتك...", sendBtn: "إرسال",
    emptyChat: "لا توجد رسائل بعد", emptyApprovals: "لا توجد طلبات موافقة",
    emptyClients: "لا يوجد عملاء بعد", emptyTasks: "لا توجد تاسكات",
    addApproval: "رفع للموافقة", addClient: "عميل جديد", addTask: "إضافة تاسك",
    descPlaceholder: "الوصف...", clientNamePlaceholder: "اسم العميل",
    taskTitlePlaceholder: "عنوان التاسك", deadline: "تاريخ التسليم",
    cancel: "إلغاء", submit: "إرسال", save: "حفظ", upload: "رفع ملف",
    back: "رجوع", tabNotes: "ملاحظات", tabFiles: "الملفات", tabChat: "شات العميل",
    notesPlaceholder: "ملاحظات العميل ومتطلباته...",
    myTasks: "تاسكاتي", allTasks: "كل التاسكات", taskChat: "شات التاسكات",
    completedTasks: "التاسكات المكتملة", messageLog: "سجل الرسائل",
    loginEmpty: "الرجاء إدخال اسم المستخدم وكلمة المرور.",
    loginWrong: "بيانات الدخول غير صحيحة.", loginNetwork: "مشكلة في الاتصال.",
    loginLoading: "جاري الدخول...", logoutConfirm: "هل تريد تسجيل الخروج؟",
    msgSent: "تم الإرسال", newMessage: "رسالة جديدة", you: "أنت",
    daysLeft: "يوم متبقي", daysLate: "يوم تأخير", today: "اليوم",
    like: "إعجاب", dislike: "رفض", comment: "تعليق", addComment: "أضف تعليق...",
    takeTask: "أخذ", markDone: "تم", noFile: "بدون ملف",
    allMembers: "الكل", onlineNow: "متصل الآن", noOneOnline: "لا أحد متصل", youLabel: "أنت",
    clearChat: "مسح الشات", clearDone: "مسح المكتمل", clearAllTasks: "مسح الكل",
    confirmClearChat: "مسح كل رسائل الشات؟ لا يمكن التراجع.",
    confirmClearDone: "مسح كل التاسكات المكتملة؟",
    confirmClearAllTasks: "مسح كل التاسكات (المفتوحة والمكتملة)؟",
    confirmDelMsg: "مسح هذه الرسالة؟", confirmDelTask: "مسح هذا التاسك؟",
    deleted: "تم المسح"
  },
  en: {
    appName: "Fikra Hub", appNameShort: "Fikra",
    loginSubtitle: "Team & Project Management Platform",
    usernamePlaceholder: "Username or email",
    passwordPlaceholder: "Password",
    loginBtn: "Sign In", loginHint: "Use username or full email",
    navTeamChat: "Team Chat", navApprovals: "Approvals",
    navClientProjects: "Client Projects", navTaskCenter: "Task Center", navTerms: "Work Terms",
    langToggle: "ع", logout: "Logout", member: "Member",
    pageTeamChat: "Team Chat", pageApprovals: "Approvals",
    pageClientProjects: "Client Projects", pageTaskCenter: "Task Center", pageTerms: "Work Terms",
    termsHint: "Edit terms here — changes appear live on the portfolio page",
    addTerm: "Add Term", saveTerms: "Save Terms",
    pageTitleAr: "Page Title (AR)", pageTitleEn: "Page Title (EN)",
    pageSubAr: "Subtitle (AR)", pageSubEn: "Subtitle (EN)",
    highlightTip: "Tip:", highlightTipText: 'Select text with the mouse, then use the toolbar (Bold / Highlight / Underline). The translate button fills the opposite field automatically.',
    termTitleAr: "Term Title (AR)", termTitleEn: "Term Title (EN)",
    termBodyAr: "Term Body (AR)", termBodyEn: "Term Body (EN)",
    moveUp: "↑", moveDown: "↓", deleteTerm: "Delete",
    termsSaved: "Terms saved successfully", termsSaveError: "Error while saving",
    startWork: "Start work", workingOn: "Working on", alreadyJoined: "You already joined this client",
    filterByClient: "Clients you're working on:", selectClient: "Select client",
    noClient: "— No client —", allClientsFilter: "All",
    joinSuccess: "Joined client", noJoinedClients: "No joined clients — open a client project and click Start work",
    finishClient: "Finished", deleteClient: "Delete client",
    confirmFinishClient: "End work with this client and remove them from your list?",
    confirmDeleteClient: "Permanently delete this client with notes, files and chat? Cannot be undone.",
    clientFinished: "Client finished", clientDeleted: "Client deleted",
    online: "Online", searchPlaceholder: "Search...", searchBtn: "Search",
    messagePlaceholder: "Type your message...", sendBtn: "Send",
    emptyChat: "No messages yet", emptyApprovals: "No approval requests",
    emptyClients: "No clients yet", emptyTasks: "No tasks",
    addApproval: "Submit for Approval", addClient: "New Client", addTask: "Add Task",
    descPlaceholder: "Description...", clientNamePlaceholder: "Client name",
    taskTitlePlaceholder: "Task title", deadline: "Deadline",
    cancel: "Cancel", submit: "Submit", save: "Save", upload: "Upload",
    back: "Back", tabNotes: "Notes", tabFiles: "Files", tabChat: "Client Chat",
    notesPlaceholder: "Client notes and requirements...",
    myTasks: "My Tasks", allTasks: "All Tasks", taskChat: "Task Chat",
    completedTasks: "Completed Tasks", messageLog: "Message Log",
    loginEmpty: "Please enter username and password.",
    loginWrong: "Invalid credentials.", loginNetwork: "Network problem.",
    loginLoading: "Signing in...", logoutConfirm: "Do you want to log out?",
    msgSent: "Sent", newMessage: "New message", you: "You",
    daysLeft: "days left", daysLate: "days late", today: "Today",
    like: "Like", dislike: "Dislike", comment: "Comment", addComment: "Add comment...",
    takeTask: "Take", markDone: "Done", noFile: "No file",
    allMembers: "All", onlineNow: "Online now", noOneOnline: "No one online", youLabel: "You",
    clearChat: "Clear chat", clearDone: "Clear done", clearAllTasks: "Clear all",
    confirmClearChat: "Delete all chat messages? This cannot be undone.",
    confirmClearDone: "Delete all completed tasks?",
    confirmClearAllTasks: "Delete ALL tasks (open and completed)?",
    confirmDelMsg: "Delete this message?", confirmDelTask: "Delete this task?",
    deleted: "Deleted"
  }
};

// ---------- State ----------
let lang = localStorage.getItem('fikra_lang') || 'ar';
let theme = localStorage.getItem('fikra_theme') || 'light';
let user = null;
let displayName = '';
let unsubs = [];
let currentClientId = null;
let clientMemberFilter = null;
let allChatMsgs = [];
let allApprovals = [];
let allClients = [];
let allTasks = [];
let selectedTaskClientFilter = 'all'; // 'all' | clientId
let joinedClientIds = new Set(); // clients current user has joined
let notifOk = false;
let presenceUnsub = null;
let presenceInterval = null;
let onlineUsers = [];
// last seen counts for badges
const seenKey = () => 'fikra_seen_' + (user?.uid || 'x');
function getSeen() {
  try { return JSON.parse(localStorage.getItem(seenKey()) || '{}'); } catch { return {}; }
}
function setSeen(partial) {
  const s = { ...getSeen(), ...partial };
  localStorage.setItem(seenKey(), JSON.stringify(s));
}
function updateBadges() {
  const s = getSeen();
  const map = {
    teamChat: allChatMsgs.length,
    approvals: allApprovals.length,
    clientProjects: allClients.length,
    taskCenter: allTasks.filter(t => t.status !== 'done').length
  };
  Object.keys(map).forEach(page => {
    const badge = document.querySelector(`[data-badge="${page}"]`);
    if (!badge) return;
    const cur = map[page];
    const prev = s[page] ?? cur; // first time no badge
    const diff = cur - (s[page] !== undefined ? s[page] : cur);
    if (diff > 0) {
      badge.classList.remove('hidden');
      badge.classList.add('has-count');
      badge.textContent = diff > 9 ? '9+' : String(diff);
    } else {
      badge.classList.add('hidden');
      badge.classList.remove('has-count');
      badge.textContent = '';
    }
  });
}
function markPageSeen(page) {
  const map = {
    teamChat: allChatMsgs.length,
    approvals: allApprovals.length,
    clientProjects: allClients.length,
    taskCenter: allTasks.filter(t => t.status !== 'done').length
  };
  if (map[page] !== undefined) {
    setSeen({ [page]: map[page] });
    updateBadges();
  }
}

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
const t = () => T[lang];

function showToast(msg, type = '') {
  const el = $('toast');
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
  end.setHours(23,59,59,999);
  const now = new Date();
  return Math.ceil((end - now) / 86400000);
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

// ---------- Language & Theme ----------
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
auth.onAuthStateChanged(u => {
  if (u) {
    user = u;
    displayName = firstName(u.email);
    $('loginScreen').style.display = 'none';
    $('dashboard').classList.remove('hidden');
    $('userDisplayName').textContent = displayName;
    $('userAvatar').textContent = avatarLetter(displayName);
    startListeners();
    startPresence();
    requestNotif();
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

function doLogin() {
  const raw = $('usernameInput').value.trim().toLowerCase();
  const pass = $('passwordInput').value.trim();
  const tr = t();
  if (!raw || !pass) { showLoginError(tr.loginEmpty); return; }
  $('loginBtn').textContent = tr.loginLoading;
  $('loginBtn').disabled = true;
  const email = raw.includes('@') ? raw : `${raw}@fikra.com`;
  auth.signInWithEmailAndPassword(email, pass)
    .then(() => $('loginError').classList.add('hidden'))
    .catch(err => {
      if (['auth/user-not-found','auth/wrong-password','auth/invalid-email','auth/invalid-credential'].includes(err.code))
        showLoginError(tr.loginWrong);
      else if (err.code === 'auth/network-request-failed') showLoginError(tr.loginNetwork);
      else showLoginError(err.message);
    })
    .finally(() => {
      $('loginBtn').textContent = tr.loginBtn;
      $('loginBtn').disabled = false;
    });
}

function showLoginError(msg) {
  $('loginError').textContent = msg;
  $('loginError').classList.remove('hidden');
}

$('loginBtn').addEventListener('click', doLogin);
$('passwordInput').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
$('usernameInput').addEventListener('keydown', e => { if (e.key === 'Enter') $('passwordInput').focus(); });

$('logoutBtn').addEventListener('click', () => {
  if (confirm(t().logoutConfirm)) auth.signOut();
});

// ---------- UI Controls ----------
$('themeToggle').addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
$('langToggle').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
$('toggleSidebar').addEventListener('click', () => $('sidebar').classList.toggle('collapsed'));
$('mobileMenuBtn').addEventListener('click', () => {
  $('sidebar').classList.add('open');
  $('sidebarOverlay').classList.add('active');
});
$('sidebarOverlay').addEventListener('click', closeMobileSidebar);
function closeMobileSidebar() {
  $('sidebar').classList.remove('open');
  $('sidebarOverlay').classList.remove('active');
}

// Navigation
const pageKeys = {
  teamChat: 'pageTeamChat', approvals: 'pageApprovals',
  clientProjects: 'pageClientProjects', taskCenter: 'pageTaskCenter',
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
    // reset client detail
    if (page === 'clientProjects') {
      $('clientDetail').classList.add('hidden');
      $('clientsList').classList.remove('hidden');
      $('clientsToolbar').classList.remove('hidden');
    }
    closeMobileSidebar();
  });
});

// ---------- Profile Panel ----------
$('userProfileBtn').addEventListener('click', openProfile);
$('closeProfile').addEventListener('click', () => $('profilePanel').classList.add('hidden'));

function openProfile() {
  $('profileName').textContent = displayName;
  $('profileAvatar').textContent = avatarLetter(displayName);
  $('profilePanel').classList.remove('hidden');
  renderProfileTasks();
  renderProfileDone();
  renderProfileMsgs();
}

document.querySelectorAll('.profile-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.profile-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.profile-body .tab-content').forEach(c => c.classList.remove('active'));
    $('ptab-' + tab.getAttribute('data-ptab')).classList.add('active');
  });
});

function renderProfileTasks() {
  const list = allTasks.filter(tk => tk.assigneeUid === user.uid && tk.status !== 'done');
  const el = $('ptab-tasks');
  if (!list.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyTasks}</p></div>`; return; }
  el.innerHTML = list.map(tk => `
    <div class="task-item">
      <div class="task-item-title">${escapeHtml(tk.title)}</div>
      <div class="task-item-desc">${escapeHtml(tk.desc || '')}</div>
    </div>
  `).join('');
}

function renderProfileDone() {
  const list = allTasks.filter(tk => tk.assigneeUid === user.uid && tk.status === 'done');
  const el = $('ptab-done');
  if (!list.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyTasks}</p></div>`; return; }
  el.innerHTML = list.map(tk => `
    <div class="task-item done">
      <div class="task-item-title">${escapeHtml(tk.title)}</div>
      <div class="task-item-desc">${escapeHtml(tk.desc || '')}</div>
    </div>
  `).join('');
}

function renderProfileMsgs() {
  const list = allChatMsgs.filter(m => m.uid === user.uid).slice(-30).reverse();
  const el = $('ptab-msgs');
  if (!list.length) { el.innerHTML = `<div class="empty-state"><p>${t().emptyChat}</p></div>`; return; }
  el.innerHTML = list.map(m => `
    <div class="comment">
      <strong>${formatTime(m.createdAt)}</strong><br>${escapeHtml(m.text)}
    </div>
  `).join('');
}

// ---------- Listeners ----------
function startListeners() {
  unsubs.forEach(fn => fn && fn());
  unsubs = [];

  // Team Chat
  unsubs.push(db.collection('teamChat').orderBy('createdAt','asc').limitToLast(150)
    .onSnapshot(snap => {
      allChatMsgs = [];
      snap.forEach(d => allChatMsgs.push({ id: d.id, ...d.data() }));
      renderTeamChat(allChatMsgs);
      updateBadges();
      // notif
      snap.docChanges().forEach(ch => {
        if (ch.type === 'added') {
          const d = ch.doc.data();
          if (d.uid !== user.uid && document.hidden) showBrowserNotif(d.author, d.text);
        }
      });
    }));

  // Approvals
  unsubs.push(db.collection('approvals').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allApprovals = [];
      snap.forEach(d => allApprovals.push({ id: d.id, ...d.data() }));
      renderApprovals(allApprovals);
      updateBadges();
    }));

  // Clients
  unsubs.push(db.collection('clients').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allClients = [];
      snap.forEach(d => allClients.push({ id: d.id, ...d.data() }));
      if (!$('clientDetail').classList.contains('hidden') && currentClientId) {
        const c = allClients.find(x => x.id === currentClientId);
        if (c) {
          updateClientDetailHeader(c);
          renderClientFiles(c);
        }
      } else {
        renderClients(allClients);
      }
      // refresh task filters if task center is open
      refreshJoinedSet();
      renderClientChips();
      updateBadges();
    }));

  // Tasks
  unsubs.push(db.collection('tasks').orderBy('createdAt','desc')
    .onSnapshot(snap => {
      allTasks = [];
      snap.forEach(d => allTasks.push({ id: d.id, ...d.data() }));
      renderTasks();
    }));

  // Task Chat
  unsubs.push(db.collection('taskChat').orderBy('createdAt','asc').limitToLast(80)
    .onSnapshot(snap => {
      const msgs = [];
      snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
      renderGenericChat($('taskChatBox'), msgs, 'deleteTaskChatMsg');
    }));
}

// ---------- Team Chat ----------
function renderTeamChat(msgs, q = '') {
  const box = $('chatBox');
  box.innerHTML = '';
  let list = msgs;
  if (q) {
    const ql = q.toLowerCase();
    list = msgs.filter(m =>
      (m.text||'').toLowerCase().includes(ql) ||
      (m.author||'').toLowerCase().includes(ql) ||
      formatTime(m.createdAt).includes(ql)
    );
  }
  if (!list.length) {
    box.innerHTML = `<div class="empty-state"><div class="icon">💬</div><p>${t().emptyChat}</p></div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach(m => {
    const own = m.uid === user.uid;
    const div = document.createElement('div');
    div.className = 'message ' + (own ? 'own' : 'other');
    div.innerHTML = `
      <div class="message-meta">
        <span class="message-author">${own ? t().you : escapeHtml(m.author||'User')}</span>
        <span class="message-time">${formatTime(m.createdAt)}</span>
        <button class="msg-del" title="Delete" onclick="deleteChatMsg('${m.id}')">✕</button>
      </div>
      <div class="message-text">${escapeHtml(m.text)}</div>`;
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

$('sendBtn').addEventListener('click', sendTeamMsg);
$('messageInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTeamMsg(); }
});
$('messageInput').addEventListener('input', () => {
  $('messageInput').style.height = 'auto';
  $('messageInput').style.height = Math.min($('messageInput').scrollHeight, 110) + 'px';
});
$('chatSearchBtn').addEventListener('click', () => renderTeamChat(allChatMsgs, $('chatSearchInput').value.trim()));
$('chatSearchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') renderTeamChat(allChatMsgs, $('chatSearchInput').value.trim());
});

// ---------- Approvals ----------
function renderApprovals(list, q = '') {
  const el = $('approvalsList');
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
    const myLike = likes.includes(user.uid);
    const myDislike = dislikes.includes(user.uid);
    return `
    <div class="card" data-id="${a.id}">
      <div class="card-title" style="display:flex;justify-content:space-between;align-items:center">
        <span>${escapeHtml(a.author || '')}</span>
        <button class="msg-del" title="Delete" onclick="deleteApproval('${a.id}')">✕</button>
      </div>
      <div class="card-desc">${escapeHtml(a.desc || '')}</div>
      <div class="card-meta">
        <span>${formatTime(a.createdAt)}</span>
        ${a.fileUrl ? `<a class="card-file" href="${a.fileUrl}" target="_blank" rel="noopener">📎 ${escapeHtml(a.fileName||'file')}</a>` : `<span>${t().noFile}</span>`}
      </div>
      <div class="reaction-bar">
        <button class="reaction-btn ${myLike?'active-like':''}" onclick="toggleReaction('${a.id}','like')">👍 ${t().like} ${likes.length}</button>
        <button class="reaction-btn ${myDislike?'active-dislike':''}" onclick="toggleReaction('${a.id}','dislike')">👎 ${t().dislike} ${dislikes.length}</button>
      </div>
      <div class="comments-section">
        ${comments.map(c => `<div class="comment"><strong>${escapeHtml(c.author)}</strong>: ${escapeHtml(c.text)}</div>`).join('')}
        <div class="comment-input-row">
          <input type="text" id="cmt-${a.id}" placeholder="${t().addComment}">
          <button onclick="addComment('${a.id}')">${t().comment}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

window.toggleReaction = async function(id, type) {
  const ref = db.collection('approvals').doc(id);
  const doc = await ref.get();
  if (!doc.exists) return;
  const data = doc.data();
  let likes = data.likes || [];
  let dislikes = data.dislikes || [];
  if (type === 'like') {
    if (likes.includes(user.uid)) likes = likes.filter(u => u !== user.uid);
    else { likes.push(user.uid); dislikes = dislikes.filter(u => u !== user.uid); }
  } else {
    if (dislikes.includes(user.uid)) dislikes = dislikes.filter(u => u !== user.uid);
    else { dislikes.push(user.uid); likes = likes.filter(u => u !== user.uid); }
  }
  // Auto-delete when reaches 3 likes
  if (likes.length >= 3) {
    await ref.delete();
    showToast(t().deleted, 'success');
    return;
  }
  await ref.update({ likes, dislikes });
};

window.deleteApproval = async function(id) {
  if (!confirm(t().confirmDelMsg || 'Delete?')) return;
  try {
    await db.collection('approvals').doc(id).delete();
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

window.addComment = async function(id) {
  const input = document.getElementById('cmt-' + id);
  const text = (input?.value || '').trim();
  if (!text) return;
  const ref = db.collection('approvals').doc(id);
  await ref.update({
    comments: firebase.firestore.FieldValue.arrayUnion({
      author: displayName, text, uid: user.uid, at: Date.now()
    })
  });
  if (input) input.value = '';
};

$('addApprovalBtn').addEventListener('click', () => $('approvalModal').classList.remove('hidden'));
$('cancelApproval').addEventListener('click', () => $('approvalModal').classList.add('hidden'));
$('submitApproval').addEventListener('click', async () => {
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
      likes: [], dislikes: [], comments: [],
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    $('approvalModal').classList.add('hidden');
    $('approvalDesc').value = '';
    $('approvalFileInput').value = '';
    showToast(t().msgSent, 'success');
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('submitApproval').disabled = false; }
});
$('approvalSearchBtn').addEventListener('click', () => renderApprovals(allApprovals, $('approvalSearchInput').value.trim()));

// ---------- Clients ----------
function renderClients(list, q = '') {
  const el = $('clientsList');
  let items = list;
  if (q) {
    const ql = q.toLowerCase();
    items = list.filter(c => (c.name||'').toLowerCase().includes(ql));
  }
  if (!items.length) {
    el.innerHTML = `<div class="empty-state"><div class="icon">📁</div><p>${t().emptyClients}</p></div>`;
    return;
  }
  el.innerHTML = items.map(c => `
    <div class="card" onclick="openClient('${c.id}')">
      <div class="card-title">${escapeHtml(c.name)}
        ${isJoinedClient(c) ? '<span class="task-client-tag" style="margin-inline-start:8px">● ' + t().workingOn + '</span>' : ''}
      </div>
      <div class="card-meta">
        ${deadlineBadge(c.deadline)}
        <span>${formatTime(c.createdAt)}</span>
      </div>
    </div>
  `).join('');
}

window.openClient = function(id) {
  currentClientId = id;
  clientMemberFilter = null;
  const c = allClients.find(x => x.id === id);
  if (!c) return;
  $('clientsList').classList.add('hidden');
  $('clientsToolbar').classList.add('hidden');
  $('clientDetail').classList.remove('hidden');
  updateClientDetailHeader(c);
  $('clientNotes').value = c.notes || '';
  renderClientFiles(c);
  loadClientChat(id);
  // tabs reset
  document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach((tb,i) => {
    tb.classList.toggle('active', i === 0);
  });
  document.querySelectorAll('#clientDetail .tab-content').forEach((tc,i) => {
    tc.classList.toggle('active', i === 0);
  });
};

function isJoinedClient(c) {
  if (!c || !user) return false;
  const members = c.members || [];
  return members.some(m => m.uid === user.uid);
}

function updateClientDetailHeader(c) {
  $('clientDetailName').textContent = c.name;
  const deadlineHtml = deadlineBadge(c.deadline);
  const existing = $('clientDetailDeadline');
  if (existing) {
    if (deadlineHtml) {
      existing.outerHTML = deadlineHtml.replace('class="deadline-badge', 'id="clientDetailDeadline" class="deadline-badge');
    } else {
      existing.outerHTML = '<span id="clientDetailDeadline" class="deadline-badge"></span>';
    }
  }

  const joined = isJoinedClient(c);
  const joinBtn = $('joinClientBtn');
  const joinedBadge = $('joinedBadge');
  const finishBtn = $('finishClientBtn');
  if (joinBtn && joinedBadge) {
    if (joined) {
      joinBtn.style.display = 'none';
      joinedBadge.classList.remove('hidden');
      if (finishBtn) finishBtn.style.display = '';
    } else {
      joinBtn.style.display = '';
      joinedBadge.classList.add('hidden');
      if (finishBtn) finishBtn.style.display = 'none';
    }
  }
}

// Join / Start work on a client
$('joinClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId || !user) return;
  const c = allClients.find(x => x.id === currentClientId);
  if (!c) return;
  if (isJoinedClient(c)) {
    showToast(t().alreadyJoined, 'error');
    return;
  }
  $('joinClientBtn').disabled = true;
  try {
    await db.collection('clients').doc(currentClientId).update({
      members: firebase.firestore.FieldValue.arrayUnion({
        uid: user.uid,
        name: displayName,
        joinedAt: Date.now()
      })
    });
    showToast(t().joinSuccess, 'success');
  } catch (e) {
    showToast(e.message, 'error');
  } finally {
    $('joinClientBtn').disabled = false;
  }
});

// Finish work with client (remove me from members only)
$('finishClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId || !user) return;
  if (!confirm(t().confirmFinishClient)) return;
  const c = allClients.find(x => x.id === currentClientId);
  if (!c) return;
  const members = (c.members || []).filter(m => m.uid !== user.uid);
  $('finishClientBtn').disabled = true;
  try {
    await db.collection('clients').doc(currentClientId).update({ members });
    showToast(t().clientFinished, 'success');
    // go back to list
    currentClientId = null;
    $('clientDetail').classList.add('hidden');
    $('clientsList').classList.remove('hidden');
    $('clientsToolbar').classList.remove('hidden');
    renderClients(allClients);
  } catch (e) {
    showToast(e.message, 'error');
  } finally {
    $('finishClientBtn').disabled = false;
  }
});

// Delete client entirely (and its chat subcollection best-effort)
$('deleteClientBtn')?.addEventListener('click', async () => {
  if (!currentClientId) return;
  if (!confirm(t().confirmDeleteClient)) return;
  const id = currentClientId;
  $('deleteClientBtn').disabled = true;
  try {
    // delete chat messages if any
    try {
      const chatSnap = await db.collection('clientChats').doc(id).collection('messages').get();
      const batch = db.batch();
      let n = 0;
      chatSnap.forEach(d => {
        batch.delete(d.ref);
        n++;
      });
      if (n > 0) await batch.commit();
      await db.collection('clientChats').doc(id).delete().catch(() => {});
    } catch (_) { /* ignore chat cleanup errors */ }

    await db.collection('clients').doc(id).delete();
    showToast(t().clientDeleted, 'success');
    currentClientId = null;
    $('clientDetail').classList.add('hidden');
    $('clientsList').classList.remove('hidden');
    $('clientsToolbar').classList.remove('hidden');
  } catch (e) {
    showToast(e.message, 'error');
  } finally {
    $('deleteClientBtn').disabled = false;
  }
});

$('backToClients').addEventListener('click', () => {
  currentClientId = null;
  $('clientDetail').classList.add('hidden');
  $('clientsList').classList.remove('hidden');
  $('clientsToolbar').classList.remove('hidden');
  renderClients(allClients);
});

// Client tabs
document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#clientDetail .detail-tabs .tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('#clientDetail .tab-content').forEach(c => c.classList.remove('active'));
    $('tab-' + tab.getAttribute('data-tab')).classList.add('active');
  });
});

$('saveNotesBtn').addEventListener('click', async () => {
  if (!currentClientId) return;
  await db.collection('clients').doc(currentClientId).update({ notes: $('clientNotes').value });
  showToast(t().msgSent, 'success');
});

$('uploadClientFileBtn').addEventListener('click', async () => {
  const file = $('clientFileInput').files[0];
  if (!file || !currentClientId) return;
  $('uploadClientFileBtn').disabled = true;
  try {
    const uploaded = await uploadToCloudinary(file);
    await db.collection('clients').doc(currentClientId).update({
      files: firebase.firestore.FieldValue.arrayUnion({
        name: uploaded.name, url: uploaded.url, by: displayName, at: Date.now()
      })
    });
    $('clientFileInput').value = '';
    showToast(t().msgSent, 'success');
  } catch (e) { showToast(e.message, 'error'); }
  finally { $('uploadClientFileBtn').disabled = false; }
});

function renderClientFiles(c) {
  const files = c.files || [];
  const el = $('clientFilesList');
  if (!files.length) { el.innerHTML = `<div class="empty-state"><p>${t().noFile}</p></div>`; return; }
  el.innerHTML = files.map((f, idx) => `
    <div class="file-item">
      <a href="${f.url}" target="_blank" rel="noopener">📎 ${escapeHtml(f.name)}</a>
      <span style="color:var(--text-muted);font-size:0.8rem">${escapeHtml(f.by||'')}</span>
      <button class="msg-del" title="Delete" onclick="deleteClientFile(${idx})">✕</button>
    </div>
  `).join('');
}

window.deleteClientFile = async function(idx) {
  if (!currentClientId || !confirm(t().confirmDelMsg || 'Delete this file?')) return;
  const c = allClients.find(x => x.id === currentClientId);
  if (!c || !c.files || !c.files[idx]) return;
  const files = [...c.files];
  files.splice(idx, 1);
  try {
    await db.collection('clients').doc(currentClientId).update({ files });
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

let clientChatUnsub = null;
function loadClientChat(clientId) {
  if (clientChatUnsub) clientChatUnsub();
  clientChatUnsub = db.collection('clientChats').doc(clientId).collection('messages')
    .orderBy('createdAt','asc').limitToLast(100)
    .onSnapshot(snap => {
      let msgs = [];
      snap.forEach(d => msgs.push({ id: d.id, ...d.data() }));
      // member filter chips
      const members = [...new Set(msgs.map(m => m.author).filter(Boolean))];
      const filterEl = $('clientMemberFilter');
      filterEl.innerHTML = `<button class="member-chip ${!clientMemberFilter?'active':''}" onclick="setClientMemberFilter(null)">${t().allMembers}</button>` +
        members.map(m => `<button class="member-chip ${clientMemberFilter===m?'active':''}" onclick="setClientMemberFilter('${escapeHtml(m)}')">${escapeHtml(m)}</button>`).join('');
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
    text, uid: user.uid, author: displayName,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('clientMsgInput').value = '';
}
$('clientSendBtn').addEventListener('click', sendClientMsg);
$('clientMsgInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendClientMsg(); }
});

$('addClientBtn').addEventListener('click', () => $('clientModal').classList.remove('hidden'));
$('cancelClient').addEventListener('click', () => $('clientModal').classList.add('hidden'));
$('submitClient').addEventListener('click', async () => {
  const name = $('clientNameInput').value.trim();
  const deadline = $('clientDeadlineInput').value;
  if (!name) return;
  await db.collection('clients').add({
    name, deadline: deadline || null, notes: '', files: [], members: [],
    createdBy: displayName, uid: user.uid,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('clientModal').classList.add('hidden');
  $('clientNameInput').value = '';
  $('clientDeadlineInput').value = '';
  showToast(t().msgSent, 'success');
});
$('clientSearchBtn').addEventListener('click', () => renderClients(allClients, $('clientSearchInput').value.trim()));

// ---------- Tasks ----------
function getJoinedClients() {
  if (!user) return [];
  return allClients.filter(c => isJoinedClient(c));
}

function refreshJoinedSet() {
  joinedClientIds = new Set(getJoinedClients().map(c => c.id));
}

function renderClientChips() {
  const bar = $('clientChips');
  if (!bar) return;
  const joined = getJoinedClients();
  const tr = t();
  if (!joined.length) {
    bar.innerHTML = `<span class="no-joined-hint">${tr.noJoinedClients}</span>`;
    return;
  }
  bar.innerHTML =
    `<button type="button" class="client-chip ${selectedTaskClientFilter === 'all' ? 'active' : ''}" onclick="setTaskClientFilter('all')">${tr.allClientsFilter}</button>` +
    joined.map(c => `
      <button type="button" class="client-chip ${selectedTaskClientFilter === c.id ? 'active' : ''}"
        onclick="setTaskClientFilter('${c.id}')">
        <span class="chip-dot"></span>${escapeHtml(c.name)}
      </button>
    `).join('');
}

window.setTaskClientFilter = function(id) {
  selectedTaskClientFilter = id;
  renderClientChips();
  renderTasks($('taskSearchInput')?.value?.trim() || '');
};

function renderTasks(q = '') {
  refreshJoinedSet();
  renderClientChips();

  let items = allTasks;
  if (q) {
    const ql = q.toLowerCase();
    items = items.filter(tk =>
      (tk.title||'').toLowerCase().includes(ql) ||
      (tk.desc||'').toLowerCase().includes(ql) ||
      (tk.assignee||'').toLowerCase().includes(ql) ||
      (tk.clientName||'').toLowerCase().includes(ql)
    );
  }

  // My tasks: assigned to me, not done
  const my = items.filter(tk => tk.assigneeUid === user.uid && tk.status !== 'done');

  // All tasks: not done, filtered by selected client if any
  let all = items.filter(tk => tk.status !== 'done');
  if (selectedTaskClientFilter !== 'all') {
    all = all.filter(tk => tk.clientId === selectedTaskClientFilter);
  } else {
    // When "All", still only show tasks for joined clients OR tasks with no client
    // OR show everything - user asked to see clients they joined. Showing all tasks is fine with chips.
    // Filter to: tasks linked to joined clients + unassigned-client tasks
    all = all.filter(tk => !tk.clientId || joinedClientIds.has(tk.clientId));
  }

  $('myTasksList').innerHTML = my.length ? my.map(taskCard).join('') :
    `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
  $('allTasksList').innerHTML = all.length ? all.map(taskCard).join('') :
    `<div class="empty-state"><p>${t().emptyTasks}</p></div>`;
}

function taskCard(tk) {
  const isMine = tk.assigneeUid === user.uid;
  const isOpen = !tk.assigneeUid;
  return `
    <div class="task-item ${tk.status==='done'?'done':''}" onclick="openTaskDetail('${tk.id}')" style="cursor:pointer">
      <div class="task-item-title">${escapeHtml(tk.title)}</div>
      <div class="task-item-desc">${escapeHtml(tk.desc||'')}</div>
      <div class="card-meta">
        ${tk.clientName ? `<span class="task-client-tag">📁 ${escapeHtml(tk.clientName)}</span>` : ''}
        ${tk.assignee ? `<span>👤 ${escapeHtml(tk.assignee)}</span>` : ''}
        <span>${formatTime(tk.createdAt)}</span>
      </div>
      <div class="task-item-actions" onclick="event.stopPropagation()">
        ${isOpen ? `<button class="take-btn" onclick="takeTask('${tk.id}')">${t().takeTask}</button>` : ''}
        ${isMine && tk.status !== 'done' ? `<button class="done-btn" onclick="doneTask('${tk.id}')">${t().markDone}</button>` : ''}
        <button class="del-btn" onclick="deleteTask('${tk.id}')">✕</button>
      </div>
    </div>`;
}

window.openTaskDetail = function(id) {
  const tk = allTasks.find(t => t.id === id);
  if (!tk) return;
  const tr = t();
  $('taskDetailTitle').textContent = tk.title || '—';
  $('taskDetailDesc').textContent = tk.desc || '';
  const metaParts = [];
  if (tk.clientName) metaParts.push(`📁 ${escapeHtml(tk.clientName)}`);
  if (tk.assignee) metaParts.push(`👤 ${escapeHtml(tk.assignee)}`);
  metaParts.push(tk.status === 'done' ? '✅ Done' : '🟡 Open');
  metaParts.push(formatTime(tk.createdAt));
  if (tk.createdBy) metaParts.push(`by ${escapeHtml(tk.createdBy)}`);
  $('taskDetailMeta').innerHTML = metaParts.map(p => `<span>${p}</span>`).join(' · ');
  const isMine = tk.assigneeUid === user.uid;
  const isOpen = !tk.assigneeUid;
  let actions = '';
  if (isOpen) actions += `<button class="btn-primary" onclick="takeTask('${tk.id}'); closeTaskDetail();">${tr.takeTask}</button>`;
  if (isMine && tk.status !== 'done') actions += `<button class="btn-accent" onclick="doneTask('${tk.id}'); closeTaskDetail();">${tr.markDone}</button>`;
  actions += `<button class="btn-danger" onclick="deleteTask('${tk.id}'); closeTaskDetail();">✕ Delete</button>`;
  $('taskDetailActions').innerHTML = actions;
  $('taskDetailModal').classList.remove('hidden');
};

window.closeTaskDetail = function() {
  $('taskDetailModal').classList.add('hidden');
};

window.takeTask = async function(id) {
  await db.collection('tasks').doc(id).update({
    assignee: displayName, assigneeUid: user.uid
  });
  showToast(t().msgSent, 'success');
};

window.doneTask = async function(id) {
  await db.collection('tasks').doc(id).update({ status: 'done' });
  showToast(t().msgSent, 'success');
};

function populateTaskClientSelect() {
  const sel = $('taskClientSelect');
  if (!sel) return;
  const joined = getJoinedClients();
  const tr = t();
  sel.innerHTML = `<option value="">${tr.noClient}</option>` +
    joined.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('');
  // pre-select filter if a client chip is active
  if (selectedTaskClientFilter !== 'all') {
    sel.value = selectedTaskClientFilter;
  }
}

$('addTaskBtn').addEventListener('click', () => {
  populateTaskClientSelect();
  $('taskModal').classList.remove('hidden');
});
$('cancelTask').addEventListener('click', () => $('taskModal').classList.add('hidden'));
$('closeTaskDetail')?.addEventListener('click', closeTaskDetail);
$('taskDetailModal')?.addEventListener('click', (e) => { if (e.target === $('taskDetailModal')) closeTaskDetail(); });
$('submitTask').addEventListener('click', async () => {
  const title = $('taskTitleInput').value.trim();
  const desc = $('taskDescInput').value.trim();
  if (!title) return;
  const clientId = $('taskClientSelect')?.value || '';
  const client = clientId ? allClients.find(c => c.id === clientId) : null;
  await db.collection('tasks').add({
    title, desc, status: 'open',
    assignee: null, assigneeUid: null,
    clientId: clientId || null,
    clientName: client ? client.name : null,
    createdBy: displayName, uid: user.uid,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('taskModal').classList.add('hidden');
  $('taskTitleInput').value = '';
  $('taskDescInput').value = '';
  if ($('taskClientSelect')) $('taskClientSelect').value = '';
  showToast(t().msgSent, 'success');
});
$('taskSearchBtn').addEventListener('click', () => renderTasks($('taskSearchInput').value.trim()));

async function sendTaskMsg() {
  const text = $('taskMsgInput').value.trim();
  if (!text) return;
  await db.collection('taskChat').add({
    text, uid: user.uid, author: displayName,
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
  $('taskMsgInput').value = '';
}
$('taskSendBtn').addEventListener('click', sendTaskMsg);
$('taskMsgInput').addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTaskMsg(); }
});

// ---------- Generic chat render ----------
function renderGenericChat(box, msgs, deleteFn) {
  if (!box) return;
  box.innerHTML = '';
  if (!msgs.length) {
    box.innerHTML = `<div class="empty-state"><p>${t().emptyChat}</p></div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  msgs.forEach(m => {
    const own = m.uid === user.uid;
    const div = document.createElement('div');
    div.className = 'message ' + (own ? 'own' : 'other');
    const delBtn = deleteFn
      ? `<button class="msg-del" title="Delete" onclick="${deleteFn}('${m.id}')">✕</button>`
      : '';
    div.innerHTML = `
      <div class="message-meta">
        <span class="message-author">${own ? t().you : escapeHtml(m.author||'')}</span>
        <span class="message-time">${formatTime(m.createdAt)}</span>
        ${delBtn}
      </div>
      <div class="message-text">${escapeHtml(m.text)}</div>`;
    frag.appendChild(div);
  });
  box.appendChild(frag);
  box.scrollTop = box.scrollHeight;
}


// ---------- Presence (online users) ----------
function startPresence() {
  if (!user) return;
  const ref = db.collection('presence').doc(user.uid);

  const beat = () => {
    ref.set({
      uid: user.uid,
      name: displayName,
      online: true,
      lastSeen: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
  };
  beat();
  if (presenceInterval) clearInterval(presenceInterval);
  presenceInterval = setInterval(beat, 25000);

  window.addEventListener('beforeunload', () => {
    ref.set({ online: false, lastSeen: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
  });

  if (presenceUnsub) presenceUnsub();
  presenceUnsub = db.collection('presence').onSnapshot(snap => {
    const now = Date.now();
    onlineUsers = [];
    snap.forEach(d => {
      const data = d.data();
      const ls = data.lastSeen?.toDate ? data.lastSeen.toDate().getTime() : 0;
      // online if flagged and seen in last 70s
      if (data.online && ls && (now - ls) < 70000) {
        onlineUsers.push({ uid: data.uid || d.id, name: data.name || 'User' });
      }
    });
    renderOnlineList();
  });
}

function stopPresence() {
  if (presenceInterval) { clearInterval(presenceInterval); presenceInterval = null; }
  if (presenceUnsub) { presenceUnsub(); presenceUnsub = null; }
  if (user) {
    db.collection('presence').doc(user.uid).set({
      online: false,
      lastSeen: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true }).catch(() => {});
  }
}

function renderOnlineList() {
  const el = $('onlineMembersList');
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


// ---------- Delete / Clear ----------
window.deleteChatMsg = async function(id) {
  if (!confirm(t().confirmDelMsg)) return;
  try {
    await db.collection('teamChat').doc(id).delete();
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

window.deleteTask = async function(id) {
  if (!confirm(t().confirmDelTask)) return;
  try {
    await db.collection('tasks').doc(id).delete();
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

window.deleteTaskChatMsg = async function(id) {
  if (!confirm(t().confirmDelMsg)) return;
  try {
    await db.collection('taskChat').doc(id).delete();
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

window.deleteClientChatMsg = async function(id) {
  if (!currentClientId || !confirm(t().confirmDelMsg)) return;
  try {
    await db.collection('clientChats').doc(currentClientId).collection('messages').doc(id).delete();
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
};

async function clearCollection(col, queryFn) {
  let q = db.collection(col);
  if (queryFn) q = queryFn(q);
  const snap = await q.get();
  const batchSize = 400;
  let batch = db.batch();
  let n = 0;
  for (const doc of snap.docs) {
    batch.delete(doc.ref);
    n++;
    if (n >= batchSize) {
      await batch.commit();
      batch = db.batch();
      n = 0;
    }
  }
  if (n > 0) await batch.commit();
}

document.getElementById('clearChatBtn')?.addEventListener('click', async () => {
  if (!confirm(t().confirmClearChat)) return;
  try {
    await clearCollection('teamChat');
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
});

document.getElementById('clearDoneTasksBtn')?.addEventListener('click', async () => {
  if (!confirm(t().confirmClearDone)) return;
  try {
    await clearCollection('tasks', q => q.where('status', '==', 'done'));
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
});

document.getElementById('clearAllTasksBtn')?.addEventListener('click', async () => {
  if (!confirm(t().confirmClearAllTasks)) return;
  try {
    await clearCollection('tasks');
    showToast(t().deleted, 'success');
  } catch (e) { showToast(e.message, 'error'); }
});

// ---------- Terms Editor ----------
let termsState = {
  pageTitle_ar: '',
  pageTitle_en: '',
  pageSub_ar: '',
  pageSub_en: '',
  footer_ar: 'FIKRA Creative Digital Studio · جميع الحقوق محفوظة',
  footer_en: 'FIKRA Creative Digital Studio · All rights reserved',
  terms: []
};

const DEFAULT_TERMS = [
  {
    title_ar: "التواصل والدعم أثناء العمل",
    title_en: "Communication & Support During Work",
    body_ar: `بتشتغل مباشرة مع <strong>الليدر</strong>، بيتواصل معاك، بيظبط معاك الحاجة، بيعدلها، ويقولك على كل تفصيلة. بيفضل متواصل معاك على مدار فترة الشغل كلها.
          في الخلفية، باقي التيم بيشتغل على التعديلات. هتشوف الحاجة وهي بتتعدل قدامك.
          <br><br>
          التواصل يتم عن طريق <span class="highlight">Discord</span> أو <span class="highlight">WhatsApp</span> — حسب اللي تحبه.`,
    body_en: `You work directly with the <strong>leader</strong>. He communicates with you, adjusts everything, makes edits, and keeps you informed on every detail. He stays in touch throughout the entire project period.
          In the background, the rest of the team works on the modifications. You get to see the work being updated live.
          <br><br>
          Communication happens via <span class="highlight">Discord</span> or <span class="highlight">WhatsApp</span> — whichever you prefer.`
  },
  {
    title_ar: "ضمان السنة والصيانة",
    title_en: "One-Year Warranty & Maintenance",
    body_ar: `بعد التسليم، معاك <strong>سنة كاملة</strong> أي صيانة أو تعديل (إضافة أو حذف) بيكون <span class="highlight">بنص السعر</span>.
          بعد انتهاء السنة، بترجع الأسعار للسعر الكامل من أول وجديد.
          <br><br>
          لو عملت معانا أكتر من <strong>٣–٤ تعديلات</strong> خلال السنة، بنمدد معاك <span class="highlight">سنة زيادة</span> بنفس الخصومات.`,
    body_en: `After delivery, you get a full <strong>one year</strong> of any maintenance or modifications (additions or removals) at <span class="highlight">half price</span>.
          After the year ends, prices return to the full rate.
          <br><br>
          If you request more than <strong>3–4 modifications</strong> during the year, we extend your discount period by an <span class="highlight">extra year</span>.`
  },
  {
    title_ar: "إحالة صديق — خصم ٥٠٪",
    title_en: "Refer a Friend — 50% Off",
    body_ar: `لو جبت حد من زمايلك أو معارفك يشتغل معانا، <strong>أنت والشخص اللي جبته</strong> بتاخدوا <span class="highlight">خصم ٥٠٪</span> على أول مشروع.
          <br><br>
          الخصم ده بيتراكم مع الخصومات التانية، فممكن يوصل لـ <span class="highlight">حوالي ٧٥٪ إجمالي</span>.
          الخصم ده ساري خلال فترة السنة فقط. حتى لو جبت أكتر من شخص، الخصم الأقصى بيفضل ٧٥٪.`,
    body_en: `If you bring a friend or acquaintance to work with us, <strong>both you and the person you referred</strong> get a <span class="highlight">50% discount</span> on the first project.
          <br><br>
          This stacks with other discounts and can reach approximately <span class="highlight">75% total</span>.
          The referral discount is valid only during the one-year period. Even with multiple referrals, the maximum discount remains 75%.`
  },
  {
    title_ar: "الاستلام النهائي والمسؤولية",
    title_en: "Final Acceptance & Responsibility",
    body_ar: `بمجرد ما تستلم الشغل وتوافق عليه، <strong>مفيش رجوع</strong> — الشغل بقى بتاعك.
          هتفضل معانا طول فترة الدعم، وهتشوف التطورات بنفسك.
          <br><br>
          المواقع المتوسطة عادةً بتخلص في <span class="highlight">يوم أو يومين</span>، والمشاريع الكبيرة أقصى حاجة <span class="highlight">أسبوع ونص</span> حسب ضغط الشغل. بتاخد رقم دور وهنقولك فاضل كام.
          <br><br>
          <strong>مهم:</strong> إحنا مش مسؤولين عن أي تعديلات بتعملها أنت بنفسك بعد ما نفتح لك صلاحيات الأدمن. أي مشكلة تحصل بعد كده هتحتاج تدفع عشان نصلحها (وبتطبق عليها خصم الـ ٥٠٪ طالما لسه جوه السنة).`,
    body_en: `Once you receive and accept the work, <strong>there is no return</strong> — the work is yours.
          You stay with us throughout the support period and can see the progress yourself.
          <br><br>
          Medium websites usually take <span class="highlight">1–2 days</span>. Large projects take up to <span class="highlight">1.5 weeks</span> depending on workload. You receive a queue number and we keep you updated.
          <br><br>
          <strong>Important:</strong> We are not responsible for any changes you make yourself after we grant you admin access. Any issues that occur afterward will require paid fixes (still at 50% discount if within the one-year period).`
  }
];

async function loadTermsEditor() {
  try {
    const doc = await db.collection('content').doc('terms').get();
    if (doc.exists && doc.data().terms?.length) {
      termsState = { ...termsState, ...doc.data() };
    } else {
      termsState.terms = JSON.parse(JSON.stringify(DEFAULT_TERMS));
      termsState.pageTitle_ar = "بنود وأساسيات العمل مع تيم فكرة";
      termsState.pageTitle_en = "Terms & Basics of Working with Fikra Team";
      termsState.pageSub_ar = "الشروط والأحكام الأساسية للتعاون معنا";
      termsState.pageSub_en = "Core terms and conditions for collaborating with us";
    }
  } catch (e) {
    console.warn(e);
    termsState.terms = JSON.parse(JSON.stringify(DEFAULT_TERMS));
  }
  $('termsPageTitleAr').value = termsState.pageTitle_ar || '';
  $('termsPageTitleEn').value = termsState.pageTitle_en || '';
  $('termsPageSubAr').value = termsState.pageSub_ar || '';
  $('termsPageSubEn').value = termsState.pageSub_en || '';
  renderTermsEditor();
}

// ---- Translation (MyMemory – free, no API key) ----
async function translateText(text, langpair) {
  if (!text || !text.trim()) return '';
  // Strip HTML for translation quality, then we only use for plain fields or re-apply carefully
  const plain = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!plain) return '';
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(plain)}&langpair=${langpair}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Translation request failed');
  const data = await res.json();
  if (data.responseStatus !== 200 && data.responseStatus !== '200') {
    throw new Error(data.responseDetails || 'Translation failed');
  }
  return (data.responseData?.translatedText || '').trim();
}

window.translateField = async function(fromId, toId, langpair) {
  const from = $(fromId);
  const to = $(toId);
  if (!from || !to) return;
  const text = from.value || from.innerText || '';
  if (!text.trim()) {
    showToast(lang === 'ar' ? 'اكتب نص أولاً' : 'Write text first', 'error');
    return;
  }
  const btn = event?.currentTarget;
  if (btn) btn.disabled = true;
  try {
    const translated = await translateText(text, langpair);
    if (to.tagName === 'INPUT' || to.tagName === 'TEXTAREA') {
      to.value = translated;
    } else {
      to.innerText = translated;
    }
    // sync state for page meta
    if (fromId === 'termsPageTitleAr') termsState.pageTitle_ar = from.value;
    if (fromId === 'termsPageTitleEn') termsState.pageTitle_en = from.value;
    if (toId === 'termsPageTitleAr') termsState.pageTitle_ar = translated;
    if (toId === 'termsPageTitleEn') termsState.pageTitle_en = translated;
    if (fromId === 'termsPageSubAr') termsState.pageSub_ar = from.value;
    if (fromId === 'termsPageSubEn') termsState.pageSub_en = from.value;
    if (toId === 'termsPageSubAr') termsState.pageSub_ar = translated;
    if (toId === 'termsPageSubEn') termsState.pageSub_en = translated;
    showToast(lang === 'ar' ? 'تمت الترجمة' : 'Translated', 'success');
  } catch (e) {
    showToast((lang === 'ar' ? 'فشلت الترجمة: ' : 'Translation failed: ') + e.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
};

window.translateTermBody = async function(idx, fromLang) {
  const fromField = fromLang === 'ar' ? 'body_ar' : 'body_en';
  const toField = fromLang === 'ar' ? 'body_en' : 'body_ar';
  const langpair = fromLang === 'ar' ? 'ar|en' : 'en|ar';
  const editor = document.getElementById(`rte-${idx}-${fromLang}`);
  const target = document.getElementById(`rte-${idx}-${fromLang === 'ar' ? 'en' : 'ar'}`);
  if (!editor || !target) return;
  const html = editor.innerHTML;
  const plain = editor.innerText || '';
  if (!plain.trim()) {
    showToast(lang === 'ar' ? 'اكتب نص أولاً' : 'Write text first', 'error');
    return;
  }
  const btn = event?.currentTarget;
  if (btn) btn.disabled = true;
  try {
    const translated = await translateText(plain, langpair);
    // Put plain translated text; user can re-apply formatting
    target.innerText = translated;
    if (termsState.terms[idx]) {
      termsState.terms[idx][fromField] = cleanRteHtml(html);
      termsState.terms[idx][toField] = translated;
    }
    showToast(lang === 'ar' ? 'تمت الترجمة' : 'Translated', 'success');
  } catch (e) {
    showToast((lang === 'ar' ? 'فشلت الترجمة: ' : 'Translation failed: ') + e.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
};

window.translateTermTitle = async function(idx, fromLang) {
  const fromField = fromLang === 'ar' ? 'title_ar' : 'title_en';
  const toField = fromLang === 'ar' ? 'title_en' : 'title_ar';
  const langpair = fromLang === 'ar' ? 'ar|en' : 'en|ar';
  const input = document.getElementById(`title-${idx}-${fromLang}`);
  const target = document.getElementById(`title-${idx}-${fromLang === 'ar' ? 'en' : 'ar'}`);
  if (!input || !target) return;
  const text = input.value;
  if (!text.trim()) {
    showToast(lang === 'ar' ? 'اكتب عنوان أولاً' : 'Write a title first', 'error');
    return;
  }
  const btn = event?.currentTarget;
  if (btn) btn.disabled = true;
  try {
    const translated = await translateText(text, langpair);
    target.value = translated;
    if (termsState.terms[idx]) {
      termsState.terms[idx][fromField] = text;
      termsState.terms[idx][toField] = translated;
    }
    showToast(lang === 'ar' ? 'تمت الترجمة' : 'Translated', 'success');
  } catch (e) {
    showToast((lang === 'ar' ? 'فشلت الترجمة: ' : 'Translation failed: ') + e.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
};

// ---- Rich text helpers ----
function cleanRteHtml(html) {
  // Normalize: keep only allowed tags
  const div = document.createElement('div');
  div.innerHTML = html || '';
  // Convert <b> to <strong>, <i> ignored, keep u, span.highlight, br, strong
  div.querySelectorAll('b').forEach(el => {
    const s = document.createElement('strong');
    s.innerHTML = el.innerHTML;
    el.replaceWith(s);
  });
  // Remove empty spans without class
  div.querySelectorAll('span').forEach(el => {
    if (!el.classList.contains('highlight') && !el.style.color) {
      el.replaceWith(...el.childNodes);
    }
  });
  return div.innerHTML
    .replace(/&nbsp;/g, ' ')
    .replace(/\n/g, '')
    .trim();
}

window.rteCmd = function(editorId, cmd) {
  const editor = document.getElementById(editorId);
  if (!editor) return;
  editor.focus();
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;

  if (cmd === 'bold') {
    document.execCommand('bold', false, null);
  } else if (cmd === 'underline') {
    document.execCommand('underline', false, null);
  } else if (cmd === 'highlight') {
    // Wrap selection in span.highlight
    const range = sel.getRangeAt(0);
    if (range.collapsed) return;
    const span = document.createElement('span');
    span.className = 'highlight';
    try {
      range.surroundContents(span);
    } catch {
      // complex selection – fallback
      document.execCommand('foreColor', false, '#a855f7');
    }
  } else if (cmd === 'removeFormat') {
    document.execCommand('removeFormat', false, null);
    // also strip highlight spans in selection
    const range = sel.getRangeAt(0);
    const container = range.commonAncestorContainer.nodeType === 3
      ? range.commonAncestorContainer.parentElement
      : range.commonAncestorContainer;
    if (container) {
      container.querySelectorAll?.('span.highlight')?.forEach(s => {
        if (sel.containsNode(s, true)) s.replaceWith(...s.childNodes);
      });
    }
  }
  // sync after command
  const m = editorId.match(/rte-(\d+)-(ar|en)/);
  if (m) {
    const idx = +m[1];
    const field = m[2] === 'ar' ? 'body_ar' : 'body_en';
    if (termsState.terms[idx]) {
      termsState.terms[idx][field] = cleanRteHtml(editor.innerHTML);
    }
  }
};

function syncRteFromDom() {
  document.querySelectorAll('[id^="rte-"]').forEach(ed => {
    const m = ed.id.match(/rte-(\d+)-(ar|en)/);
    if (!m) return;
    const idx = +m[1];
    const field = m[2] === 'ar' ? 'body_ar' : 'body_en';
    if (termsState.terms[idx]) {
      termsState.terms[idx][field] = cleanRteHtml(ed.innerHTML);
    }
  });
  document.querySelectorAll('[id^="title-"]').forEach(inp => {
    const m = inp.id.match(/title-(\d+)-(ar|en)/);
    if (!m) return;
    const idx = +m[1];
    const field = m[2] === 'ar' ? 'title_ar' : 'title_en';
    if (termsState.terms[idx]) termsState.terms[idx][field] = inp.value;
  });
}

function renderTermsEditor() {
  const list = $('termsEditorList');
  if (!list) return;
  const tr = t();
  list.innerHTML = termsState.terms.map((term, i) => `
    <div class="term-editor-card" data-idx="${i}">
      <div class="term-ed-header">
        <div class="term-ed-num">${i + 1}</div>
        <div class="term-ed-actions">
          <button type="button" onclick="moveTerm(${i}, -1)" title="${tr.moveUp}">↑</button>
          <button type="button" onclick="moveTerm(${i}, 1)" title="${tr.moveDown}">↓</button>
          <button type="button" class="del-term-btn" onclick="deleteTerm(${i})">${tr.deleteTerm}</button>
        </div>
      </div>
      <div class="fields">
        <div class="field">
          <div class="rte-label-row">
            <label>${tr.termTitleAr}</label>
            <button type="button" class="btn-translate" onclick="translateTermTitle(${i},'ar')">EN ↗</button>
          </div>
          <input type="text" id="title-${i}-ar" value="${escapeHtml(term.title_ar || '')}"
            onchange="updateTermField(${i},'title_ar',this.value)">
        </div>
        <div class="field">
          <div class="rte-label-row">
            <label>${tr.termTitleEn}</label>
            <button type="button" class="btn-translate" onclick="translateTermTitle(${i},'en')">عر ↗</button>
          </div>
          <input type="text" id="title-${i}-en" value="${escapeHtml(term.title_en || '')}"
            onchange="updateTermField(${i},'title_en',this.value)">
        </div>
        <div class="field full">
          <div class="rte-label-row">
            <label>${tr.termBodyAr}</label>
            <button type="button" class="btn-translate" onclick="translateTermBody(${i},'ar')">EN ↗</button>
          </div>
          <div class="rte-wrap">
            <div class="rte-toolbar">
              <button type="button" onclick="rteCmd('rte-${i}-ar','bold')" title="Bold"><b>B</b></button>
              <button type="button" onclick="rteCmd('rte-${i}-ar','highlight')" title="Highlight">✦</button>
              <button type="button" onclick="rteCmd('rte-${i}-ar','underline')" title="Underline"><u>U</u></button>
              <span class="sep"></span>
              <button type="button" onclick="rteCmd('rte-${i}-ar','removeFormat')" title="Clear">✕</button>
            </div>
            <div class="rte-editor" id="rte-${i}-ar" contenteditable="true"
              oninput="updateTermField(${i},'body_ar',cleanRteHtml(this.innerHTML))"
              onblur="updateTermField(${i},'body_ar',cleanRteHtml(this.innerHTML))"></div>
          </div>
        </div>
        <div class="field full">
          <div class="rte-label-row">
            <label>${tr.termBodyEn}</label>
            <button type="button" class="btn-translate" onclick="translateTermBody(${i},'en')">عر ↗</button>
          </div>
          <div class="rte-wrap">
            <div class="rte-toolbar">
              <button type="button" onclick="rteCmd('rte-${i}-en','bold')" title="Bold"><b>B</b></button>
              <button type="button" onclick="rteCmd('rte-${i}-en','highlight')" title="Highlight">✦</button>
              <button type="button" onclick="rteCmd('rte-${i}-en','underline')" title="Underline"><u>U</u></button>
              <span class="sep"></span>
              <button type="button" onclick="rteCmd('rte-${i}-en','removeFormat')" title="Clear">✕</button>
            </div>
            <div class="rte-editor" id="rte-${i}-en" contenteditable="true"
              oninput="updateTermField(${i},'body_en',cleanRteHtml(this.innerHTML))"
              onblur="updateTermField(${i},'body_en',cleanRteHtml(this.innerHTML))"></div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Set HTML content after render (safe)
  termsState.terms.forEach((term, i) => {
    const ar = document.getElementById(`rte-${i}-ar`);
    const en = document.getElementById(`rte-${i}-en`);
    if (ar) ar.innerHTML = term.body_ar || '';
    if (en) en.innerHTML = term.body_en || '';
  });
}

window.updateTermField = function(idx, field, value) {
  if (termsState.terms[idx]) termsState.terms[idx][field] = value;
};

window.moveTerm = function(idx, dir) {
  syncRteFromDom();
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= termsState.terms.length) return;
  const tmp = termsState.terms[idx];
  termsState.terms[idx] = termsState.terms[newIdx];
  termsState.terms[newIdx] = tmp;
  renderTermsEditor();
};

window.deleteTerm = function(idx) {
  if (!confirm(t().deleteTerm + '?')) return;
  syncRteFromDom();
  termsState.terms.splice(idx, 1);
  renderTermsEditor();
};

$('addTermBtn')?.addEventListener('click', () => {
  syncRteFromDom();
  termsState.terms.push({
    title_ar: '', title_en: '',
    body_ar: '', body_en: ''
  });
  renderTermsEditor();
  const list = $('termsEditorList');
  if (list) list.scrollTop = list.scrollHeight;
});

$('saveTermsBtn')?.addEventListener('click', async () => {
  syncRteFromDom();
  termsState.pageTitle_ar = $('termsPageTitleAr').value.trim();
  termsState.pageTitle_en = $('termsPageTitleEn').value.trim();
  termsState.pageSub_ar = $('termsPageSubAr').value.trim();
  termsState.pageSub_en = $('termsPageSubEn').value.trim();
  termsState.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  termsState.updatedBy = displayName;

  $('saveTermsBtn').disabled = true;
  try {
    await db.collection('content').doc('terms').set(termsState);
    showToast(t().termsSaved, 'success');
  } catch (e) {
    showToast(t().termsSaveError + ': ' + e.message, 'error');
  } finally {
    $('saveTermsBtn').disabled = false;
  }
});

// Load terms when navigating to the page
document.querySelectorAll('#navList li').forEach(li => {
  li.addEventListener('click', () => {
    if (li.getAttribute('data-page') === 'termsEditor') {
      loadTermsEditor();
    }
  });
});

// Expose cleanRteHtml for inline handlers
window.cleanRteHtml = cleanRteHtml;

// ---------- Notifications ----------
function requestNotif() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') notifOk = true;
  else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(p => { notifOk = p === 'granted'; });
  }
}
function showBrowserNotif(author, text) {
  if (!notifOk || !document.hidden) return;
  try {
    const n = new Notification(`${t().newMessage} — ${author}`, {
      body: (text||'').substring(0,120), tag: 'fikra'
    });
    n.onclick = () => { window.focus(); n.close(); };
  } catch(e) {}
}

// ---------- Init ----------
applyLang(lang);
applyTheme(theme);

// Online dropdown toggle (touch-friendly)
document.getElementById('onlineWrap')?.addEventListener('click', (e) => {
  e.stopPropagation();
  $('onlineWrap').classList.toggle('open');
});
document.addEventListener('click', () => $('onlineWrap')?.classList.remove('open'));
