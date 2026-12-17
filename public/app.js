
const schoolWeeks = [
  { n: 1, start: "2026-09-07", end: "2026-09-13", note: "Bắt đầu học kỳ I" },
  { n: 2, start: "2026-09-14", end: "2026-09-20", note: "" },
  { n: 3, start: "2026-09-21", end: "2026-09-27", note: "" },
  { n: 4, start: "2026-09-28", end: "2026-10-04", note: "" },
  { n: 5, start: "2026-10-05", end: "2026-10-11", note: "" },
  { n: 6, start: "2026-10-12", end: "2026-10-18", note: "" },
  { n: 7, start: "2026-10-19", end: "2026-10-25", note: "" },
  { n: 8, start: "2026-10-26", end: "2026-11-01", note: "" },
  { n: 9, start: "2026-11-02", end: "2026-11-08", note: "" },
  { n: 10, start: "2026-11-09", end: "2026-11-15", note: "" },
  { n: 11, start: "2026-11-16", end: "2026-11-22", note: "" },
  { n: 12, start: "2026-11-23", end: "2026-11-29", note: "" },
  { n: 13, start: "2026-11-30", end: "2026-12-06", note: "" },
  { n: 14, start: "2026-12-07", end: "2026-12-13", note: "" },
  { n: 15, start: "2026-12-14", end: "2026-12-20", note: "" },
  { n: 16, start: "2026-12-21", end: "2026-12-27", note: "" },
  { n: 17, start: "2026-12-28", end: "2027-01-03", note: "" },
  { n: 18, start: "2027-01-04", end: "2027-01-10", note: "Kết thúc học kỳ I" },
  { n: 19, start: "2027-01-11", end: "2027-01-17", note: "Bắt đầu học kỳ II" },
  { n: 20, start: "2027-01-18", end: "2027-01-24", note: "" },
  { n: 21, start: "2027-01-25", end: "2027-01-31", note: "" },
  { n: null, start: "2027-02-01", end: "2027-02-07", note: "Dự kiến nghỉ Tết ÂL", holiday: true },
  { n: null, start: "2027-02-08", end: "2027-02-14", note: "Dự kiến nghỉ Tết ÂL", holiday: true },
  { n: 22, start: "2027-02-15", end: "2027-02-21", note: "" },
  { n: 23, start: "2027-02-22", end: "2027-02-28", note: "" },
  { n: 24, start: "2027-03-01", end: "2027-03-07", note: "" },
  { n: 25, start: "2027-03-08", end: "2027-03-14", note: "" },
  { n: 26, start: "2027-03-15", end: "2027-03-21", note: "" },
  { n: 27, start: "2027-03-22", end: "2027-03-28", note: "" },
  { n: 28, start: "2027-03-29", end: "2027-04-04", note: "" },
  { n: 29, start: "2027-04-05", end: "2027-04-11", note: "" },
  { n: 30, start: "2027-04-12", end: "2027-04-18", note: "" },
  { n: 31, start: "2027-04-19", end: "2027-04-25", note: "" },
  { n: 32, start: "2027-04-26", end: "2027-05-02", note: "" },
  { n: 33, start: "2027-05-03", end: "2027-05-09", note: "" },
  { n: 34, start: "2027-05-10", end: "2027-05-16", note: "" },
  { n: 35, start: "2027-05-17", end: "2027-05-23", note: "Kết thúc học kỳ II" },
  { n: null, start: "2027-05-24", end: "2027-05-30", note: "Tổng kết", holiday: true }
];

function getWeeksForYear(startYear) {
  const diff = (Number(startYear) || 2026) - 2026;
  if (diff === 0) return schoolWeeks;

  return schoolWeeks.map((week) => {
    const s = new Date(`${week.start}T00:00:00`);
    s.setFullYear(s.getFullYear() + diff);
    const e = new Date(`${week.end}T00:00:00`);
    e.setFullYear(e.getFullYear() + diff);
    const formatYMD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      ...week,
      start: formatYMD(s),
      end: formatYMD(e)
    };
  });
}

function getActiveSchoolWeeks() {
  const [yearStr, mmStr] = (state.month || "2026-09").split("-");
  const year = Number(yearStr) || 2026;
  const month = Number(mmStr) || 9;
  const startYear = month >= 8 ? year : year - 1;
  return getWeeksForYear(startYear);
}


const defaultTeacherInfo = {
  teacherCode: "",
  subject: "",
  assignment: "",
  email: "",
  rankCode: "V.07.04.31",
  salaryLevel: "",
  salaryCoeff: "",
  positionAllowance: "",
  weeklyNorm: 19
};

const ADMIN_EMAIL = "phdungvt@gmail.com";
const DEFAULT_GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwh9ORItBoPn8YAl2xYh0Q9k6AJHSYFXamQeF9skFIzfZOEjmCc_pYOgTUpDkZ3GpRsGQ/exec";
const LEGACY_GOOGLE_SCRIPT_URLS = [
  "https://script.google.com/macros/s/AKfycbzheUfXYdNhJMrSRbx6wWIf3EpmBExbGlH2PRuDL3h6B7sW3vJm58VoXaDy3BY9twAkaA/exec",
  "https://script.google.com/macros/s/AKfycbyx6Xm_lYkcHiOeHFSwbB765uxdR7EFZzze-bghJrJpaNlaBywkpCO2tkKB_CMtUzJ-YQ/exec"
];
const defaultSigners = {
  principalTitle: "PHÓ HIỆU TRƯỞNG",
  principalName: "Võ Thanh Phong",
  teamLeaderName: "Lê Thị Mỹ Phụng"
};

function slugifyVietnamese(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const rawTeacherSeed = [
  { code: "100001", name: "Trương Thanh Phương", subject: "Kế toán", loginCode: "TP105" },
  { code: "100002", name: "Nguyễn Thị Thu Thủy", subject: "Thủ quỹ", loginCode: "TP318" },
  { code: "100003", name: "Nguyễn Thái Thị Thu An", subject: "Văn thư", loginCode: "TP742" },
  { code: "100004", name: "Trịnh Thị Nhung", subject: "Y tế", loginCode: "TP529" },
  { code: "100005", name: "Huỳnh Thị Diễm Trinh", subject: "Y tế", loginCode: "TP681" },
  { code: "100006", name: "Dương Văn Nghiêm", subject: "Bảo vệ", loginCode: "TP407" },
  { code: "100007", name: "Dương Trí Hiếu", subject: "Bảo vệ", loginCode: "TP853" },
  { code: "100008", name: "Đinh Kim Lài", subject: "CBQL", loginCode: "TP214" },
  { code: "100009", name: "Lê Thị Xuân Mai", subject: "Ngữ văn", loginCode: "TP936" },
  { code: "100010", name: "Nguyễn Ánh Nguyệt", subject: "Ngữ văn", loginCode: "TP162" },
  { code: "100011", name: "Trương Thị Kim Liễu", subject: "Ngữ văn", loginCode: "TP870" },
  { code: "100012", name: "Trần Thị Thu Hồ", subject: "Ngữ văn", loginCode: "TP345" },
  { code: "100013", name: "Đào Thị Thùy Trang", subject: "Ngữ văn", loginCode: "TP619" },
  { code: "100014", name: "Dương Nhật Minh", subject: "Ngữ văn", loginCode: "TP784" },
  { code: "100015", name: "Đinh Thái Quyển", subject: "Tư vấn tâm lý học sinh", loginCode: "TP450" },
  { code: "100016", name: "Phạm Thị Hường", subject: "Thư viện", loginCode: "TP293" },
  { code: "100017", name: "Lâm Thị Thúy Quỳnh", subject: "Thư viện", loginCode: "TP827" },
  { code: "100018", name: "Võ Thanh Phong", subject: "CBQL", loginCode: "TP138" },
  { code: "100019", name: "Lâm Thị Giữ", subject: "Lịch sử - Địa lý", loginCode: "TP674" },
  { code: "100020", name: "Nguyễn Thị Diễm Thùy", subject: "Lịch sử - GDCD", loginCode: "TP503" },
  { code: "100021", name: "Lê Đức Thắng", subject: "Lịch sử - Địa lý", loginCode: "TP941" },
  { code: "100022", name: "Phạm Xuân Thưởng", subject: "Lịch sử - Địa lý", loginCode: "TP286" },
  { code: "100023", name: "Lê Hồng Hải", subject: "Địa lý", loginCode: "TP715" },
  { code: "100024", name: "Trần Thị Vân", subject: "GDCD", loginCode: "TP839" },
  { code: "100025", name: "Nguyễn Thị Thanh Vân", subject: "Lịch sử", loginCode: "TP362" },
  { code: "100026", name: "Võ Thị Kim Nga", subject: "Lịch sử - Địa lý", loginCode: "TP597" },
  { code: "100027", name: "Hồ Thị Phương Thảo", subject: "TPT Đội", loginCode: "TP420" },
  { code: "100028", name: "Lê Thị Mỹ Phụng", subject: "Tiếng Anh", loginCode: "TP651" },
  { code: "100029", name: "Hà Thị Hoàng Oanh", subject: "Tiếng Anh", loginCode: "TP198" },
  { code: "100030", name: "Tô Thị Thùy Dung", subject: "Tiếng Anh", loginCode: "TP834" },
  { code: "100031", name: "Lê Thị Thu Thảo", subject: "Tiếng Anh", loginCode: "TP476" },
  { code: "100032", name: "Trần Ngô Mộng Quyền", subject: "Tiếng Anh", loginCode: "TP902" },
  { code: "100033", name: "Hồ Minh Triều", subject: "CBQL", loginCode: "TP357" },
  { code: "100034", name: "Nguyễn Văn Ngoan", subject: "Toán", loginCode: "TP728" },
  { code: "100035", name: "Đinh Thị Oanh", subject: "Toán", loginCode: "TP185" },
  { code: "100036", name: "Hồ Ngọc Đệ", subject: "Toán", loginCode: "TP639" },
  { code: "100037", name: "Nguyễn Duy Hoài", subject: "Toán", loginCode: "TP491" },
  { code: "100038", name: "Võ Thị Kiều Tiên", subject: "Toán", loginCode: "TP820" },
  { code: "100039", name: "Bùi Thiện Nhân", subject: "Toán", loginCode: "TP264" },
  { code: "100040", name: "Võ Văn Thái", subject: "Toán", loginCode: "TP573" },
  { code: "100041", name: "Nguyễn Thị Quyên", subject: "Tin học", loginCode: "TP915" },
  { code: "100042", name: "Lê Văn Cường", subject: "Tin học", loginCode: "TP386" },
  { code: "100043", name: "Võ Văn Hà", subject: "Vật lý", loginCode: "TP749" },
  { code: "100044", name: "Trương Thiện Tánh", subject: "Hóa học - KHTN", loginCode: "TP130" },
  { code: "100045", name: "Nguyễn Thị Thu Hà", subject: "Vật lý", loginCode: "TP863" },
  { code: "100046", name: "Châu Thị Cẩm Hồng", subject: "Hóa - KHTN", loginCode: "TP417" },
  { code: "100047", name: "Nguyễn Thị Bích Tuyền", subject: "Sinh học", loginCode: "TP682" },
  { code: "100048", name: "Nguyễn Thị Phước Hoài", subject: "Hóa học", loginCode: "TP259" },
  { code: "100049", name: "Trương Thị Thủy Tiên", subject: "Hóa học - KHTN", loginCode: "TP904" },
  { code: "100050", name: "Đặng Thị Ngọc Yến", subject: "Vật lý - KHTN", loginCode: "TP531" },
  { code: "100051", name: "Võ Thị Út Thủy", subject: "Công nghệ (KTCN)", loginCode: "TP768" },
  { code: "100052", name: "Lê Thị Ngọc Giàu", subject: "Công nghệ (KTNN)", loginCode: "TP325" },
  { code: "100053", name: "Nguyễn Sỹ Tuấn", subject: "Thiết bị", loginCode: "TP846" },
  { code: "100054", name: "Diệp Văn Long", subject: "Thiết bị", loginCode: "TP172" },
  { code: "100055", name: "Lê Văn Cường", subject: "Giáo dục thể chất", loginCode: "TP690" },
  { code: "100056", name: "Trần Hưng Việt", subject: "Giáo dục thể chất", loginCode: "TP437" },
  { code: "100057", name: "Lê Văn Phúc", subject: "Giáo dục thể chất", loginCode: "TP981" },
  { code: "100058", name: "Dương Phương Hồng", subject: "Giáo dục thể chất", loginCode: "TP206" },
  { code: "100059", name: "Trần Huỳnh Diễm Thê", subject: "Âm nhạc", loginCode: "TP753" },
  { code: "100060", name: "Nguyễn Thị Tú Huyên", subject: "Âm nhạc", loginCode: "TP389" },
  { code: "100061", name: "Bùi Lê Phạm Thị Diễm Phương", subject: "Mĩ thuật", loginCode: "TP612" },
  { code: "100062", name: "Võ Văn Tuấn Nhỏ", subject: "Mĩ thuật", loginCode: "TP948" },
  { code: "Admin", name: "Phạm Anh Dũng", subject: "Quản trị hệ thống", loginCode: "TP999" }
];

let teachers = rawTeacherSeed.map((item) => {
  const id = slugifyVietnamese(item.code + "-" + item.name);
  return {
    id,
    ...defaultTeacherInfo,
    teacherCode: item.code,
    name: item.name,
    subject: item.subject || "",
    email: item.loginCode || ""
  };
});

const els = {
  loginOverlay: document.querySelector("#loginOverlay"),
  brandTeacherName: document.querySelector("#brandTeacherName"),
  mobileTeacherName: document.querySelector("#mobileTeacherName"),
  monthSelect: document.querySelector("#monthSelect"),
  mobileMonthSelect: document.querySelector("#mobileMonthSelect"),
  teacherSelect: document.querySelector("#teacherSelect"),
  teacherName: document.querySelector("#teacherName"),
  subject: document.querySelector("#subject"),
  assignment: document.querySelector("#assignment"),
  rankCode: document.querySelector("#rankCode"),
  salaryLevel: document.querySelector("#salaryLevel"),
  salaryCoeff: document.querySelector("#salaryCoeff"),
  positionAllowance: document.querySelector("#positionAllowance"),
  weeklyNorm: document.querySelector("#weeklyNorm"),
  principalTitle: document.querySelector("#principalTitle"),
  principalName: document.querySelector("#principalName"),
  teamLeaderName: document.querySelector("#teamLeaderName"),
  googleSheetUrl: document.querySelector("#googleSheetUrl"),
  adminConfigPanel: document.querySelector("#adminConfigPanel"),
  loginEmail: document.querySelector("#loginEmail"),
  loginCode: document.querySelector("#loginCode"),
  syncStatus: document.querySelector("#syncStatus"),
  allowanceList: document.querySelector("#allowanceList"),
  weekRows: document.querySelector("#weekRows"),
  mobileWeekCards: document.querySelector("#mobileWeekCards"),
  entryTableWrap: document.querySelector("#entryTableWrap"),
  viewModeCardBtn: document.querySelector("#viewModeCardBtn"),
  viewModeTableBtn: document.querySelector("#viewModeTableBtn"),
  weekHint: document.querySelector("#weekHint"),
  weekCountBadge: document.querySelector("#weekCountBadge"),
  printArea: document.querySelector("#printArea"),
  tabButtons: document.querySelectorAll(".tab-button"),
  tabPanels: document.querySelectorAll(".tab-panel"),
  mobileBottomNavItems: document.querySelectorAll(".mobile-bottom-nav .nav-item"),
  mobileLogoutBtn: document.querySelector("#mobileLogoutBtn"),
  mobileSaveBtn: document.querySelector("#mobileSaveBtn"),
  mobileActionSave: document.querySelector("#mobileActionSave"),
  mobileActionExcel: document.querySelector("#mobileActionExcel"),
  mobileActionPdf: document.querySelector("#mobileActionPdf"),
  mobileActionPersonalSummary: document.querySelector("#mobileActionPersonalSummary"),
  mobileActionLeaderSummary: document.querySelector("#mobileActionLeaderSummary")
};


const defaultTimetable = [
  { day: "Thứ hai", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] },
  { day: "Thứ ba", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] },
  { day: "Thứ tư", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] },
  { day: "Thứ năm", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] },
  { day: "Thứ sáu", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] },
  { day: "Thứ bảy", morning: ["", "", "", "", ""], afternoon: ["", "", "", "", ""] }
];

let state = {
  timetable: JSON.parse(JSON.stringify(defaultTimetable)),
  month: "2026-09",
  teacherId: teachers[0].id,
  profile: { ...teachers[0] },
  signers: { ...defaultSigners },
  allowances: [],
  entries: []
};
let lastLeaderSummaryError = "";

function dateOnly(value) {
  return new Date(`${value}T00:00:00`);
}

function formatDate(value) {
  const d = dateOnly(value);
  return d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
}

function formatShortDate(value) {
  const d = dateOnly(value);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(month) {
  const [year, mm] = month.split("-");
  return `tháng ${Number(mm)} năm ${year}`;
}

function storageKey() {
  return recordStorageKey(state.teacherId, state.month);
}

function recordStorageKey(teacherId, month) {
  return `ke-gio:${teacherId}:${month}`;
}

function googleSheetUrlKey() {
  return "ke-gio:google-sheet-url";
}

function signerSettingsKey() {
  return "ke-gio:signers";
}

function securityCodeKey(teacherCode) {
  return `ke-gio:security-code:${teacherCode || state.teacherId}`;
}

function loginSessionKey() {
  return "ke-gio:login-session";
}

function monthsFromWeeks() {
  const [yearStr, mmStr] = (state.month || "2026-09").split("-");
  const year = Number(yearStr) || 2026;
  const month = Number(mmStr) || 9;
  const startYear = month >= 8 ? year : year - 1;
  const weeks = getWeeksForYear(startYear);

  const months = new Set();
  weeks.forEach((week) => {
    const startYm = week.start.substring(0, 7);
    const endYm = week.end.substring(0, 7);
    months.add(startYm);
    months.add(endYm);
  });
  return [...months].sort();
}

function weeksForMonth(month) {
  const [year, mm] = month.split("-").map(Number);
  const monthStartStr = `${year}-${String(mm).padStart(2, "0")}-01`;
  const lastDay = new Date(year, mm, 0).getDate();
  const monthEndStr = `${year}-${String(mm).padStart(2, "0")}-${String(lastDay).padStart(2, "0")}`;

  const startYear = mm >= 8 ? year : year - 1;
  const weeks = getWeeksForYear(startYear);

  if (cloud) return weeks.filter(w => w.start.startsWith(month));
  return weeks.filter((week) => week.start <= monthEndStr && week.end >= monthStartStr);
}


function getWeekEndOptions(startDateStr, currentEndDateStr) {
  const d = dateOnly(startDateStr);
  const addDays = (num) => {
    const next = new Date(d);
    next.setDate(next.getDate() + num);
    return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-${String(next.getDate()).padStart(2, "0")}`;
  };

  const fri = addDays(4); // Thứ 5 học / Thứ Sáu
  const sat = addDays(5); // Thứ 6 học / Thứ Bảy (12/09)
  const sun = addDays(6); // Thứ 7 học / Chủ Nhật (13/09)

  const options = [
    { value: sat, label: `${formatShortDate(sat)} (T6)` },
    { value: sun, label: `${formatShortDate(sun)} (T7)` },
    { value: fri, label: `${formatShortDate(fri)} (T5)` }
  ];

  if (currentEndDateStr && !options.some((o) => o.value === currentEndDateStr)) {
    options.unshift({ value: currentEndDateStr, label: `${formatShortDate(currentEndDateStr)}` });
  }

  return options;
}

function defaultEntries() {
  const rule = localStorage.getItem("ke-gio:week-end-rule") || "sun";
  const daysToAdd = rule === "sat" ? 5 : rule === "fri" ? 4 : 6;

  return weeksForMonth(state.month).map((week) => {
    const dStart = dateOnly(week.start);
    const dEnd = new Date(dStart);
    dEnd.setDate(dEnd.getDate() + daysToAdd);
    const customEnd = `${dEnd.getFullYear()}-${String(dEnd.getMonth() + 1).padStart(2, "0")}-${String(dEnd.getDate()).padStart(2, "0")}`;

    return {
      key: `${week.n || "holiday"}:${week.start}`,
      n: week.n,
      start: week.start,
      end: customEnd,
      status: week.holiday ? "holiday" : "teaching",
      content: week.holiday ? week.note : state.profile.assignment,
      regular: week.holiday ? 0 : "",
      extra: week.holiday ? 0 : "",
      reduction: 0,
      note: week.note || ""
    };
  });
}

function loadCurrentRecord() {
  const saved = cloud ? null : localStorage.getItem(storageKey());
  const expectedEntries = defaultEntries();

  if (saved) {
    try {
      const savedState = JSON.parse(saved);
      const savedProfile = savedState.profile || {};

      // Nếu savedState.entries rỗng (0 tuần do lỗi cache cũ) -> nạp lại defaultEntries()
      if (!savedState.entries || !Array.isArray(savedState.entries) || savedState.entries.length === 0) {
        state.entries = expectedEntries;
      } else {
        // Tự động map lại các tuần khớp chính xác với khung tuần của tháng
        state.entries = expectedEntries.map((defEntry, idx) => {
          const matched = savedState.entries.find((e) => e.start === defEntry.start || (e.n && e.n === defEntry.n)) || savedState.entries[idx];
          if (matched) {
            return {
              ...defEntry,
              regular: matched.regular !== undefined && matched.regular !== "" ? matched.regular : defEntry.regular,
              extra: matched.extra !== undefined && matched.extra !== "" ? matched.extra : defEntry.extra,
              reduction: matched.reduction !== undefined && matched.reduction !== "" ? matched.reduction : defEntry.reduction,
              content: matched.content !== undefined ? matched.content : defEntry.content,
              status: matched.status !== undefined ? matched.status : defEntry.status
            };
          }
          return defEntry;
        });
      }

      state.allowances = savedState.allowances || [];
      state.timetable = savedState.timetable || JSON.parse(JSON.stringify(defaultTimetable));
      state.profile = {
        ...state.profile,
        rankCode: savedProfile.rankCode || state.profile.rankCode,
        salaryLevel: savedProfile.salaryLevel || state.profile.salaryLevel,
        salaryCoeff: savedProfile.salaryCoeff || state.profile.salaryCoeff,
        positionAllowance: savedProfile.positionAllowance || state.profile.positionAllowance,
        weeklyNorm: savedProfile.weeklyNorm ?? state.profile.weeklyNorm,
        assignment: savedProfile.assignment || state.profile.assignment
      };
      return;
    } catch (e) {
      console.error("Error loading record:", e);
    }
  }

  state.entries = expectedEntries;
  state.allowances = [];
  state.timetable = JSON.parse(JSON.stringify(defaultTimetable));
}

function saveCurrentRecord() {
  syncProfileFromInputs();
  syncSignerInputs();
  if (cloud) return cloud.draft();
  localStorage.setItem(storageKey(), JSON.stringify(state));
}

function saveGoogleSheetUrl() {
  localStorage.setItem(googleSheetUrlKey(), normalizedGoogleScriptUrl(els.googleSheetUrl.value));
}

function normalizedGoogleScriptUrl(value) {
  const url = String(value || "").trim();
  if (!url || LEGACY_GOOGLE_SCRIPT_URLS.includes(url)) return DEFAULT_GOOGLE_SCRIPT_URL;
  return url;
}

function isAdminEmail(email) {
  const clean = String(email || "").trim().toLowerCase();
  return clean === ADMIN_EMAIL.toLowerCase() || clean === "tp999" || clean === "admin";
}

function updateAdminConfigVisibility(isAdmin = false) {
  els.adminConfigPanel.classList.toggle("hidden", !isAdmin);
}

function setLoginOverlayVisible(visible) {
  els.loginOverlay.classList.toggle("hidden", !visible);
}

function setBrandTeacherName() {
  els.brandTeacherName.textContent = state.profile.name || "";
}

function loadSignerSettings() {
  try {
    const loaded = { ...defaultSigners, ...(JSON.parse(localStorage.getItem(signerSettingsKey()) || "{}")) };
    if (loaded.principalName === "Lê Văn Cường" || !loaded.principalName) {
      loaded.principalName = "Võ Thanh Phong";
      localStorage.setItem(signerSettingsKey(), JSON.stringify(loaded));
    }
    return loaded;
  } catch (error) {
    return { ...defaultSigners };
  }
}

function saveSignerSettings() {
  localStorage.setItem(signerSettingsKey(), JSON.stringify(state.signers));
}

function googleScriptUrl() {
  const normalized = normalizedGoogleScriptUrl(els.googleSheetUrl.value);
  if (els.googleSheetUrl.value.trim() !== normalized) {
    els.googleSheetUrl.value = normalized;
    localStorage.setItem(googleSheetUrlKey(), normalized);
  }
  return normalized;
}

function switchViewTab(tabName) {
  els.tabButtons.forEach((button) => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", active ? "true" : "false");
  });
  els.tabPanels.forEach((panel) => {
    const active = panel.dataset.tabPanel === tabName;
    panel.classList.toggle("hidden", !active);
  });
}

function logoutTeacher() {
  if (cloud) { saveCurrentRecord(); location.reload(); return; }
  saveCurrentRecord();
  localStorage.removeItem(loginSessionKey());
  els.loginCode.value = "";
  showLoggedOutTeacherSelect();
  updateAdminConfigVisibility(false);
  setLoginOverlayVisible(true);
  setSyncStatus("Đã đăng xuất. Vui lòng đăng nhập để tiếp tục.", "success");
  renderAll();
}

function getLoginSession() {
  try {
    return JSON.parse(localStorage.getItem(loginSessionKey()) || "null");
  } catch (error) {
    return null;
  }
}

function saveLoginSession(session) {
  localStorage.setItem(loginSessionKey(), JSON.stringify(session));
}

function showLoggedOutTeacherSelect() {
  teachers = [];
  state.teacherId = "";
  state.profile = { ...defaultTeacherInfo, name: "" };
  state.signers = loadSignerSettings();
  state.entries = defaultEntries();
  state.allowances = [];
  els.teacherSelect.innerHTML = '<option value="">Vui lòng đăng nhập</option>';
  els.teacherSelect.value = "";
  els.teacherSelect.disabled = true;
  setProfileInputs();
  setSignerInputs();
  setBrandTeacherName();
}

function setSyncStatus(message, type = "") {
  els.syncStatus.textContent = message;
  els.syncStatus.className = `sync-status${type ? ` ${type}` : ""}`;
}

function friendlyGoogleError(message) {
  const text = String(message || "");
  if (text.includes("Unsupported action")) {
    return "Apps Script đang là bản cũ, chưa hỗ trợ đăng nhập. Admin cần copy lại file google-apps-script.gs lên Apps Script rồi Deploy lại Web App.";
  }
  if (text.includes("MailApp.sendEmail") || text.includes("script.send_mail")) {
    return "Apps Script chưa được cấp quyền gửi mail. Vào Apps Script, chọn hàm setupAuthorization, bấm Run và cấp quyền, sau đó Deploy lại Web App.";
  }
  return text;
}

function buildMonthlySummaryPayload() {
  const { totals } = calculate();
  return {
    action: "upsertMonthlySummary",
    teacherId: state.teacherId,
    teacherCode: state.profile.teacherCode || state.teacherId,
    teacherName: state.profile.name,
    subject: state.profile.subject,
    email: state.profile.email || "",
    month: state.month,
    actual: Number(totals.actual.toFixed(2)),
    surplus: Number(Math.max(totals.diff, 0).toFixed(2)),
    shortage: Number(Math.max(-totals.diff, 0).toFixed(2)),
    updatedAt: new Date().toISOString()
  };
}

async function syncMonthlySummaryToGoogleSheet() {
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  if (!url) {
    setSyncStatus("Chưa cấu hình đồng bộ Google Sheet.");
    return false;
  }

  const teacherCode = state.profile.teacherCode || state.teacherId;
  const session = getLoginSession();
  const securityCode = session?.teacherCode === teacherCode ? session.securityCode : "";
  if (!securityCode) {
    setSyncStatus("Vui lòng đăng nhập bằng email và mật khẩu trước khi lưu.", "error");
    return false;
  }

  setSyncStatus("Đang xác thực và gửi tổng hợp tháng lên Google Sheet...");
  try {
    const result = await requestGoogleScript(url, {
      ...buildMonthlySummaryPayload(),
      securityCode
    });
    if (result.ok) {
      setSyncStatus("Đã gửi tổng hợp tháng lên Google Sheet.", "success");
      return true;
    }
    if (String(result.error || "").includes("Mã bảo mật")) {
      localStorage.removeItem(loginSessionKey());
    }
    setSyncStatus(friendlyGoogleError(result.error) || "Mã bảo mật không đúng.", "error");
    return false;
  } catch (error) {
    setSyncStatus("Không gửi được Google Sheet. Kiểm tra lại Apps Script URL.", "error");
    return false;
  }
}

async function loadLeaderSummaryFromGoogleSheet() {
  lastLeaderSummaryError = "";
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  if (!url) {
    lastLeaderSummaryError = "Chưa có Apps Script URL để tải tổng hợp lãnh đạo.";
    setSyncStatus(lastLeaderSummaryError, "error");
    return null;
  }
  const session = getLoginSession();
  const sessionEmail = session?.email || session?.teacher?.email || "";
  if (!sessionEmail || !session?.securityCode) {
    lastLeaderSummaryError = "Vui lòng đăng nhập bằng tài khoản admin để xuất tổng hợp lãnh đạo.";
    setSyncStatus(lastLeaderSummaryError, "error");
    return null;
  }
  if (!isAdminEmail(sessionEmail)) {
    lastLeaderSummaryError = "Chỉ tài khoản admin mới được xuất tổng hợp lãnh đạo.";
    setSyncStatus(lastLeaderSummaryError, "error");
    return null;
  }


  setSyncStatus("Đang tải tổng hợp lãnh đạo từ Google Sheet...");
  try {
    const result = await requestGoogleScript(url, {
      action: "leaderSummary",
      email: sessionEmail,
      teacherCode: session.teacherCode || "",
      securityCode: session.securityCode
    });
    if (!result.ok || !Array.isArray(result.teachers)) {
      lastLeaderSummaryError = friendlyGoogleError(result.error) || "Không tải được tổng hợp lãnh đạo.";
      setSyncStatus(lastLeaderSummaryError, "error");
      return null;
    }
    setSyncStatus(`Đã tải tổng hợp ${result.teachers.length} giáo viên từ Google Sheet.`, "success");
    return result.teachers.map((teacher, index) => ({
      id: teacher.id || `sheet-row-${index + 1}`,
      name: teacher.name || "",
      subject: teacher.subject || "",
      monthly: teacher.monthly || {}
    }));
  } catch (error) {
    lastLeaderSummaryError = "Không tải được tổng hợp lãnh đạo. Kiểm tra lại Apps Script URL.";
    setSyncStatus(lastLeaderSummaryError, "error");
    return null;
  }
}

async function requestGoogleScript(url, params) {
  const query = new URLSearchParams(params);
  const fullUrl = `${url}${url.includes("?") ? "&" : "?"}${query.toString()}`;
  const response = await fetch(fullUrl, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`Google Script request failed: ${response.status}`);
  }
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (e) {
    // Handle JSONP-wrapped response if any
    const match = text.match(/^[^(]*\(([\s\S]*)\)\s*;?\s*$/);
    if (match) return JSON.parse(match[1]);
    throw new Error("Invalid response from Google Script");
  }
}

function syncProfileFromInputs() {
  state.profile = {
    ...state.profile,
    name: els.teacherName.value.trim(),
    subject: els.subject.value.trim(),
    assignment: els.assignment.value.trim(),
    rankCode: els.rankCode.value.trim(),
    salaryLevel: els.salaryLevel.value.trim(),
    salaryCoeff: els.salaryCoeff.value.trim(),
    positionAllowance: els.positionAllowance.value.trim(),
    weeklyNorm: Number(els.weeklyNorm.value || 0)
  };
}

function syncSignerInputs() {
  state.signers = {
    principalTitle: els.principalTitle.value.trim() || defaultSigners.principalTitle,
    principalName: els.principalName.value.trim() || defaultSigners.principalName,
    teamLeaderName: els.teamLeaderName.value.trim() || defaultSigners.teamLeaderName
  };
  saveSignerSettings();
}

function setProfileInputs() {
  els.teacherName.value = state.profile.name || "";
  els.subject.value = state.profile.subject || "";
  els.assignment.value = state.profile.assignment || "";
  els.rankCode.value = state.profile.rankCode || "";
  els.salaryLevel.value = state.profile.salaryLevel || "";
  els.salaryCoeff.value = state.profile.salaryCoeff || "";
  els.positionAllowance.value = state.profile.positionAllowance || "";
  els.weeklyNorm.value = state.profile.weeklyNorm || 0;
  setBrandTeacherName();
}

function setSignerInputs() {
  els.principalTitle.value = state.signers.principalTitle || defaultSigners.principalTitle;
  if (state.signers.principalName === "Lê Văn Cường" || !state.signers.principalName) {
    state.signers.principalName = "Võ Thanh Phong";
  }
  els.principalName.value = state.signers.principalName;
  els.teamLeaderName.value = state.signers.teamLeaderName || "";
}

function updateCurrentTeacherMetadata() {
  const option = [...els.teacherSelect.options].find((item) => item.value === state.teacherId);
  if (option) option.textContent = teacherOptionLabel(state.profile);
}

function refreshLiveOutputs() {
  syncProfileFromInputs();
  syncSignerInputs();
  setBrandTeacherName();
  updateCurrentTeacherMetadata();
  renderPreview();
}

function teacherOptionLabel(teacher) {
  return [teacher.name, teacher.subject, teacher.teacherCode].filter(Boolean).join(" - ");
}

function populateTeacherSelect() {
  els.teacherSelect.innerHTML = "";
  teachers.forEach((teacher) => {
    const option = document.createElement("option");
    option.value = teacher.id;
    option.textContent = teacherOptionLabel(teacher);
    els.teacherSelect.appendChild(option);
  });
}

async function loadTeacherDirectoryFromGoogleSheet() {
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  if (!url) {
    setSyncStatus("Chưa có Apps Script URL để tải danh sách giáo viên.", "error");
    return;
  }
  setSyncStatus("Đang tải danh sách giáo viên từ Google Sheet...");
  try {
    const currentCode = state.profile.teacherCode;
    const currentName = state.profile.name;
    const result = await requestGoogleScript(url, { action: "teachers" });
    if (!result.ok || !Array.isArray(result.teachers)) {
      setSyncStatus(friendlyGoogleError(result.error) || "Không tải được danh sách giáo viên.", "error");
      return;
    }
    teachers = result.teachers.map((teacher) => ({
      ...defaultTeacherInfo,
      id: teacher.id || slugifyVietnamese(`${teacher.teacherCode || ""}-${teacher.name || ""}`),
      teacherCode: teacher.teacherCode || "",
      name: teacher.name || "",
      subject: teacher.subject || "",
      email: teacher.email || ""
    }));
    populateTeacherSelect();
    const selectedTeacher =
      teachers.find((teacher) => teacher.teacherCode && teacher.teacherCode === currentCode) ||
      teachers.find((teacher) => teacher.name && teacher.name === currentName) ||
      teachers[0];
    state.teacherId = selectedTeacher?.id || state.teacherId;
    els.teacherSelect.value = state.teacherId;
    resetForSelection();
    setSyncStatus(`Đã tải ${teachers.length} giáo viên từ Google Sheet.`, "success");
  } catch (error) {
    setSyncStatus("Không tải được danh sách giáo viên. Kiểm tra lại Apps Script URL.", "error");
  }
}

async function requestNewSecurityCode() {
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  if (!url) {
    setSyncStatus("Chưa có Apps Script URL để gửi lại mã.", "error");
    return;
  }
  const teacherCode = state.profile.teacherCode || state.teacherId;
  if (!teacherCode) {
    setSyncStatus("Chưa chọn giáo viên để đổi mã.", "error");
    return;
  }
  const email = state.profile.email || "email trong danh sách giáo viên";
  setSyncStatus(`Đang gửi mã mới về ${email}...`);
  try {
    const result = await requestGoogleScript(url, {
      action: "resetCode",
      teacherCode,
      teacherName: state.profile.name
    });
    if (result.ok) {
      localStorage.removeItem(securityCodeKey(teacherCode));
      setSyncStatus(`Đã đổi mã. Xin vào mail ${result.email || email} để lấy mã mới.`, "success");
    } else {
      setSyncStatus(friendlyGoogleError(result.error) || "Không gửi được mã mới.", "error");
    }
  } catch (error) {
    setSyncStatus("Không gửi được mã mới. Kiểm tra lại Apps Script URL.", "error");
  }
}

function applyLoggedInTeacher(teacher, securityCode = "") {
  const loggedTeacher = {
    ...defaultTeacherInfo,
    id: teacher.id || slugifyVietnamese(`${teacher.teacherCode || ""}-${teacher.name || ""}`),
    teacherCode: teacher.teacherCode || "",
    name: teacher.name || "",
    subject: teacher.subject || "",
    email: teacher.email || ""
  };
  teachers = [loggedTeacher];
  state.teacherId = loggedTeacher.id;
  state.profile = { ...loggedTeacher };
  populateTeacherSelect();
  els.teacherSelect.value = state.teacherId;
  els.teacherSelect.disabled = true;
  if (securityCode) {
    saveLoginSession({
      teacherCode: loggedTeacher.teacherCode,
      email: loggedTeacher.email,
      securityCode,
      teacher: loggedTeacher,
      isAdmin: isAdminEmail(loggedTeacher.email)
    });
  }
  updateAdminConfigVisibility(isAdminEmail(loggedTeacher.email));
  resetForSelection();
}

async function loginTeacher() {
  if (cloud) return cloud.login();
  const url = googleScriptUrl();
  const email = els.loginEmail.value.trim();
  const securityCode = els.loginCode.value.trim();
  saveGoogleSheetUrl();
  if (!url) {
    setSyncStatus("Chưa có Apps Script URL để đăng nhập. Admin cần cấu hình URL Apps Script hoặc gửi URL để nhúng cố định vào app.", "error");
    return;
  }
  if (!email) {
    setSyncStatus("Vui lòng nhập mã giáo viên đăng nhập.", "error");
    return;
  }
  if (!/^\d{6}$/.test(securityCode)) {
    setSyncStatus("Vui lòng nhập mật khẩu 6 chữ số.", "error");
    return;
  }
  setSyncStatus("Đang đăng nhập...");
  try {
    const result = await requestGoogleScript(url, { action: "login", email, securityCode });
    if (!result.ok) {
      setSyncStatus(friendlyGoogleError(result.error) || "Không đăng nhập được.", "error");
      return;
    }
    applyLoggedInTeacher(result.teacher, securityCode);
    setLoginOverlayVisible(false);
    setSyncStatus(`Đã đăng nhập: ${result.teacher.name}.`, "success");
  } catch (error) {
    setSyncStatus("Không đăng nhập được. Kiểm tra lại Apps Script URL.", "error");
  }
}


function openForgotPasswordModal() {
  const overlay = document.querySelector("#forgotPasswordOverlay");
  const loginEmail = document.querySelector("#loginEmail")?.value.trim();
  const teacherInput = document.querySelector("#forgotTeacherCodeInput");
  const status = document.querySelector("#forgotPasswordStatus");

  if (teacherInput && loginEmail) {
    teacherInput.value = loginEmail;
  }
  if (status) {
    status.textContent = "";
    status.className = "sync-status";
  }
  if (overlay) overlay.classList.remove("hidden");
}

function closeForgotPasswordModal() {
  const overlay = document.querySelector("#forgotPasswordOverlay");
  if (overlay) overlay.classList.add("hidden");
}

async function sendForgotPasswordHandler() {
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  const teacherCode = document.querySelector("#forgotTeacherCodeInput")?.value.trim();
  const status = document.querySelector("#forgotPasswordStatus");
  const submitBtn = document.querySelector("#submitForgotPasswordBtn");

  if (!url) {
    if (status) {
      status.textContent = "Chưa cấu hình Google Apps Script URL. Hoặc liên hệ admin trường";
      status.className = "sync-status error";
    }
    return;
  }

  if (!teacherCode) {
    if (status) {
      status.textContent = "Vui lòng nhập mã giáo viên.";
      status.className = "sync-status error";
    }
    return;
  }

  if (status) {
    status.textContent = "Đang kiểm tra và gửi mật khẩu vào email của bạn...";
    status.className = "sync-status";
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.classList.add("is-loading");
    const label = submitBtn.querySelector(".button-label");
    if (label) label.textContent = "Đang gửi...";
  }

  try {
    const result = await requestGoogleScript(url, {
      action: "forgotPassword",
      teacherCode: teacherCode,
      email: teacherCode
    });

    if (result.ok) {
      const emailText = result.email ? ` [${result.email}] ` : " ";
      const msg = result.message || `Bạn hãy vào mail của bạn:${emailText}để lấy mật khẩu. Hoặc liên hệ admin trường`;
      if (status) {
        status.innerHTML = `<strong style="color: #15803d; line-height: 1.4; display: block;">${msg}</strong>`;
        status.className = "sync-status success";
      }
    } else {
      if (status) {
        status.textContent = friendlyGoogleError(result.error) || (result.error || "Không gửi được mật khẩu. Hoặc liên hệ admin trường");
        status.className = "sync-status error";
      }
    }
  } catch (err) {
    if (status) {
      status.textContent = "Lỗi kết nối máy chủ. Hoặc liên hệ admin trường";
      status.className = "sync-status error";
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove("is-loading");
      const label = submitBtn.querySelector(".button-label");
      if (label) label.textContent = "Gửi vào Email";
    }
  }
}

async function requestLoginSecurityCode() {
  openForgotPasswordModal();
}

function numberValue(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function totalAllowanceReduction() {
  return state.allowances.reduce((sum, item) => sum + numberValue(item.periods), 0);
}

function calculate() {
  const weeklyNorm = numberValue(state.profile.weeklyNorm);
  const allowancePerWeek = totalAllowanceReduction();
  const rows = state.entries.map((entry) => {
    const active = entry.status === "teaching";
    const regular = active ? numberValue(entry.regular) : 0;
    const extra = active ? numberValue(entry.extra) : 0;
    const reduction = active ? numberValue(entry.reduction) + allowancePerWeek : 0;
    const actual = regular + extra;
    const norm = active ? weeklyNorm : 0;
    const remainingNorm = Math.max(norm - reduction, 0);
    const diff = actual - remainingNorm;
    return { ...entry, regular, extra, reduction, actual, norm, remainingNorm, diff };
  });

  const totals = rows.reduce(
    (acc, row) => {
      acc.actual += row.actual;
      acc.norm += row.norm;
      acc.reduction += row.reduction;
      acc.remainingNorm += row.remainingNorm;
      acc.diff += row.diff;
      return acc;
    },
    { actual: 0, norm: 0, reduction: 0, remainingNorm: 0, diff: 0 }
  );

  return { rows, totals };
}

function calculateRecord(record) {
  const profile = record?.profile || {};
  const entries = record?.entries || [];
  const allowances = record?.allowances || [];
  const weeklyNorm = numberValue(profile.weeklyNorm);
  const allowancePerWeek = allowances.reduce((sum, item) => sum + numberValue(item.periods), 0);
  const rows = entries.map((entry) => {
    const active = entry.status === "teaching";
    const regular = active ? numberValue(entry.regular) : 0;
    const extra = active ? numberValue(entry.extra) : 0;
    const reduction = active ? numberValue(entry.reduction) + allowancePerWeek : 0;
    const actual = regular + extra;
    const norm = active ? weeklyNorm : 0;
    const remainingNorm = Math.max(norm - reduction, 0);
    const diff = actual - remainingNorm;
    return { ...entry, regular, extra, reduction, actual, norm, remainingNorm, diff };
  });
  const totals = rows.reduce(
    (acc, row) => {
      acc.actual += row.actual;
      acc.norm += row.norm;
      acc.reduction += row.reduction;
      acc.remainingNorm += row.remainingNorm;
      acc.diff += row.diff;
      return acc;
    },
    { actual: 0, norm: 0, reduction: 0, remainingNorm: 0, diff: 0 }
  );
  return { rows, totals };
}

function storedRecord(teacherId, month) {
  if (teacherId === state.teacherId && month === state.month) return JSON.parse(JSON.stringify(state));
  const saved = localStorage.getItem(recordStorageKey(teacherId, month));
  return saved ? JSON.parse(saved) : null;
}

function teachersWithSavedRecords() {
  const months = summaryMonths();
  const savedTeachers = teachers.filter((teacher) =>
    months.some((month) => localStorage.getItem(recordStorageKey(teacher.id, month)))
  );
  if (!savedTeachers.some((teacher) => teacher.id === state.teacherId)) {
    savedTeachers.push({ ...state.profile, id: state.teacherId });
  }
  return savedTeachers;
}

function summaryMonths() {
  return monthsFromWeeks().filter((month) => {
    const monthNumber = Number(month.slice(5, 7));
    return monthNumber >= 9 || monthNumber <= 5;
  });
}

function resultText(value) {
  if (value > 0) return `Thừa ${formatNumber(value)} tiết`;
  if (value < 0) return `Thiếu ${formatNumber(Math.abs(value))} tiết`;
  return "Không thừa, thiếu";
}

function signatureResultText(value) {
  if (value > 0) return `Thừa: +${formatNumber(value)} tiết`;
  if (value < 0) return `Thiếu: -${formatNumber(Math.abs(value))} tiết`;
  return "Không thừa, thiếu";
}

function formatNumber(value) {
  return Number(value.toFixed(2)).toLocaleString("vi-VN");
}

function statusLabel(status) {
  return {
    teaching: "Kê giờ",
    no_report: "Không kê giờ",
    holiday: "Nghỉ theo khung"
  }[status];
}

function renderAllowances() {
  els.allowanceList.innerHTML = "";
  state.allowances.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "allowance-row";
    row.innerHTML = `
      <input class="allowance-duty-input" list="allowanceDutyOptions" aria-label="Công tác kiêm nhiệm" value="${escapeAttr(item.name || "")}" placeholder="Chọn hoặc nhập: Chủ nhiệm, tổ trưởng..." />
      <input aria-label="Từ ngày hưởng kiêm nhiệm" value="${escapeAttr(item.from || "")}" placeholder="Từ..." />
      <input aria-label="Đến ngày hưởng kiêm nhiệm" value="${escapeAttr(item.to || "")}" placeholder="Đến..." />
      <input aria-label="Số tiết giảm" type="number" min="0" step="0.5" value="${escapeAttr(item.periods ?? "")}" />
      <button type="button" class="secondary" aria-label="Xóa">×</button>
    `;
    const [nameInput, fromInput, toInput, periodInput, removeBtn] = row.children;
    nameInput.addEventListener("input", () => {
      state.allowances[index].name = nameInput.value;
      refreshLiveOutputs();
    });
    nameInput.addEventListener("change", renderAll);
    fromInput.addEventListener("input", () => {
      state.allowances[index].from = fromInput.value;
      refreshLiveOutputs();
    });
    fromInput.addEventListener("change", renderAll);
    toInput.addEventListener("input", () => {
      state.allowances[index].to = toInput.value;
      refreshLiveOutputs();
    });
    toInput.addEventListener("change", renderAll);
    periodInput.addEventListener("input", () => {
      state.allowances[index].periods = periodInput.value;
      refreshLiveOutputs();
    });
    periodInput.addEventListener("change", () => {
      state.allowances[index].periods = periodInput.value;
      renderAll();
    });
    removeBtn.addEventListener("click", () => {
      state.allowances.splice(index, 1);
      renderAll();
    });
    els.allowanceList.appendChild(row);
  });
}

function renderWeeks() {
  const { rows, totals } = calculate();
  els.weekRows.innerHTML = "";
  els.weekCountBadge.textContent = `${rows.length} tuần`;
  const teachingWeeks = rows.filter((row) => row.status === "teaching").length;
  els.weekHint.textContent = `${monthLabel(state.month)} có ${rows.length} tuần; đang kê ${teachingWeeks} tuần giảng dạy.`;

  rows.forEach((row, index) => {
    const tr = document.createElement("tr");
    tr.className = row.status === "holiday" ? "status-holiday" : row.status === "no_report" ? "status-no-report" : "";

    const endOptions = getWeekEndOptions(row.start, row.end);
    const optionsHtml = endOptions
      .map((opt) => `<option value="${opt.value}"${opt.value === row.end ? " selected" : ""}>${opt.label}</option>`)
      .join("");

    const timeLabel = `
      <div class="week-time-cell">
        <strong>${row.n ? `Tuần ${row.n}` : "Nghỉ"}</strong>
        <span class="time-from">Từ ${formatShortDate(row.start)}</span>
        <div class="time-to-row">
          <span>Đến</span>
          <select class="week-end-select" data-week-index="${index}" title="Chọn ngày kết thúc tuần">
            ${optionsHtml}
          </select>
        </div>
      </div>
    `;

    const surplusDisplay = row.diff > 0 ? formatNumber(row.diff) : "";
    const shortageDisplay = row.diff < 0 ? formatNumber(Math.abs(row.diff)) : "";

    tr.innerHTML = `
      <td>${timeLabel}</td>
      <td>
        <input class="wide-input" data-field="content" value="${escapeAttr(row.content || "")}" placeholder="Dạy thay ai, lớp, tiết, ngày..." style="text-align: left;" />
      </td>
      <td>
        <input data-field="regular" type="number" min="0" step="0.5" value="${escapeAttr(row.regular || "")}" placeholder="0" />
      </td>
      <td>
        <input data-field="extra" type="number" min="0" step="0.5" value="${escapeAttr(row.extra || "")}" placeholder="0" />
      </td>
      <td class="col-calculated">${row.actual ? formatNumber(row.actual) : (row.status === "teaching" ? "0" : "")}</td>
      <td class="col-calculated">${row.status === "teaching" ? formatNumber(row.norm) : ""}</td>
      <td>
        <input data-field="reduction" type="number" min="0" step="0.5" value="${escapeAttr(row.reduction || "")}" placeholder="0" />
      </td>
      <td class="col-calculated">${row.status === "teaching" ? formatNumber(row.remainingNorm) : ""}</td>
      <td class="col-surplus">${surplusDisplay}</td>
      <td class="col-shortage">${shortageDisplay}</td>
      <td>
        <select data-field="status">
          <option value="teaching"${row.status === "teaching" ? " selected" : ""}>Kê giờ</option>
          <option value="no_report"${row.status === "no_report" ? " selected" : ""}>Không kê</option>
          <option value="holiday"${row.status === "holiday" ? " selected" : ""}>Nghỉ khung</option>
        </select>
      </td>
    `;

    tr.querySelectorAll("[data-field]").forEach((input) => {
      const updateEntry = () => {
        state.entries[index][input.dataset.field] = input.value;
        if (input.dataset.field === "status" && input.value !== "teaching") {
          state.entries[index].regular = 0;
          state.entries[index].extra = 0;
        }
      };
      input.addEventListener("input", () => {
        updateEntry();
        if (input.dataset.field === "status") {
          renderAll();
          return;
        }
        refreshLiveOutputs();
      });
      input.addEventListener("change", () => {
        updateEntry();
        renderAll();
      });
    });

    tr.querySelectorAll(".week-end-select").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        const idx = Number(e.target.dataset.weekIndex);
        if (state.entries[idx]) {
          state.entries[idx].end = e.target.value;
          saveCurrentRecord();
          renderPreview();
        }
      });
    });

    els.weekRows.appendChild(tr);
  });

  // Render Total Foot row
  const foot = document.querySelector("#weekTotalsFoot");
  if (foot) {
    const totalSurplus = rows.reduce((sum, row) => sum + Math.max(row.diff, 0), 0);
    const totalShortage = rows.reduce((sum, row) => sum + Math.max(-row.diff, 0), 0);
    const totalRegular = rows.reduce((sum, row) => sum + row.regular, 0);
    const totalExtra = rows.reduce((sum, row) => sum + row.extra, 0);

    foot.innerHTML = `
      <tr class="total-row">
        <td colspan="2" style="text-align: center; font-weight: 800;">CỘNG</td>
        <td>${totalRegular ? formatNumber(totalRegular) : "0"}</td>
        <td>${totalExtra ? formatNumber(totalExtra) : "0"}</td>
        <td>${totals.actual ? formatNumber(totals.actual) : "0"}</td>
        <td>${totals.norm ? formatNumber(totals.norm) : "0"}</td>
        <td>${totals.reduction ? formatNumber(totals.reduction) : "0"}</td>
        <td>${totals.remainingNorm ? formatNumber(totals.remainingNorm) : "0"}</td>
        <td class="col-surplus">${totalSurplus ? formatNumber(totalSurplus) : "0"}</td>
        <td class="col-shortage">${totalShortage ? formatNumber(totalShortage) : "0"}</td>
        <td></td>
      </tr>
    `;
  }
}

function renderPreview() {
  const { rows, totals } = calculate();
  const signers = state.signers || defaultSigners;
  const [year, mm] = state.month.split("-");
  const monthNumber = Number(mm);
  const lastDay = new Date(Number(year), monthNumber, 0);
  const totalSurplus = rows.reduce((sum, row) => sum + Math.max(row.diff, 0), 0);
  const totalShortage = rows.reduce((sum, row) => sum + Math.max(-row.diff, 0), 0);
  const signedTotal = totals.diff > 0 ? `+${formatNumber(totals.diff)}` : totals.diff < 0 ? `-${formatNumber(Math.abs(totals.diff))}` : "0";
  const totalText = resultText(totals.diff);
  const signatureText = signatureResultText(totals.diff);
  const allowances = [...state.allowances, {}, {}, {}].slice(0, 3);

  // Lấy tổng số tiết thực dạy (dạy thường xuyên, không tính kiêm nhiệm) của tuần cuối trong tháng
  const activeTeachingRows = rows.filter((r) => r.status === "teaching");
  const lastTeachingRow = activeTeachingRows.length > 0 ? activeTeachingRows[activeTeachingRows.length - 1] : (rows[rows.length - 1] || {});
  const lastWeekRegularTeaching = numberValue(lastTeachingRow.regular || 0);

  els.printArea.innerHTML = `
    <div class="print-page page-one">
      <div class="mau-header">
        <div>
          <p>UBND XÃ TÂY PHÚ</p>
          <strong>TRƯỜNG THCS TÂY PHÚ</strong>
        </div>
        <div>
          <strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong>
          <p class="underline">Độc lập - Tự do - Hạnh phúc</p>
        </div>
      </div>

      <div class="mau-title">
        <strong>BẢNG KÊ CHI TIẾT</strong>
        <strong>XÁC ĐỊNH SỐ GIỜ THỪA-THIẾU THÁNG ${String(monthNumber).padStart(2, "0")} NĂM ${year}</strong>
      </div>

      <div class="mau-meta">
        <span class="meta-teacher-label">Họ tên giáo viên :</span><strong class="meta-teacher-name">${escapeHtml(state.profile.name)}</strong>
        <span class="meta-subject-label">Môn :</span><strong class="meta-subject-name">${escapeHtml(state.profile.subject)}</strong>
        <span class="meta-assignment-label">Phân công lớp dạy (cột 3) :</span><span class="meta-assignment-value">${escapeHtml(state.profile.assignment)}</span>
        <span class="meta-total-label">Tổng số tiết dạy :</span><span class="meta-total-value">${formatNumber(totals.actual)}</span>
      </div>

      <div class="mau-line">Kiêm nhiệm : (cột 7)</div>
      <table class="mau-table allowance-table">
        <colgroup>
          <col class="allowance-no">
          <col class="allowance-duty">
          <col class="allowance-from">
          <col class="allowance-to">
          <col class="allowance-periods">
          <col class="allowance-note">
        </colgroup>
        <thead>
          <tr>
            <th rowspan="2">TT</th>
            <th rowspan="2">Công tác kiêm nhiệm</th>
            <th colspan="2">Thời gian hưởng</th>
            <th rowspan="2">Số tiết</th>
            <th rowspan="2">Ghi chú<br>(Kèm QĐ, chứng từ...)</th>
          </tr>
          <tr>
            <th>Từ...</th>
            <th>đến....</th>
          </tr>
        </thead>
        <tbody>
          ${allowances
            .map(
              (item, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>${escapeHtml(item.name || (index === 2 ? "............" : ""))}</td>
                  <td>${escapeHtml(item.from || "")}</td>
                  <td>${escapeHtml(item.to || "")}</td>
                  <td>${item.periods ? formatNumber(numberValue(item.periods)) : ""}</td>
                  <td></td>
                </tr>`
            )
            .join("")}
          <tr>
            <td></td>
            <td>Cộng</td>
            <td></td>
            <td></td>
            <td>${totalAllowanceReduction() ? formatNumber(totalAllowanceReduction()) : ""}</td>
            <td></td>
          </tr>
        </tbody>
      </table>

      <div class="mau-rank">
        <div><span>Mã ngạch:</span> <strong>${escapeHtml(state.profile.rankCode)}</strong></div>
        <div><span>Bậc:</span> <strong>${escapeHtml(state.profile.salaryLevel)}</strong></div>
        <div><span>HSL-cơ bản:</span> <strong>${escapeHtml(state.profile.salaryCoeff)}</strong></div>
        <div><span>Phụ cấp chức vụ:</span> <strong>${escapeHtml(state.profile.positionAllowance)}</strong></div>
      </div>
      <div class="mau-line">Qui định : <strong>${formatNumber(numberValue(state.profile.weeklyNorm))}</strong>&nbsp; tiết/ tuần</div>

      <table class="mau-table main-report-table">
        <thead>
          <tr>
            <th rowspan="2">Thời gian</th>
            <th rowspan="2">Dạy thường xuyên ( dạy đột xuất : dạy thay ai , lớp , tiết , ngày,ghi nơi cột đột xuất )</th>
            <th colspan="3">Tổng số tiết thực dạy</th>
            <th rowspan="2">Số tiết định mức</th>
            <th rowspan="2">Số tiết được giảm định mức</th>
            <th rowspan="2">Số tiết định mức còn lại</th>
            <th colspan="2">Số tiết thừa , thiếu</th>
          </tr>
          <tr>
            <th>Thường xuyên</th>
            <th>Dạy đột xuất</th>
            <th>Cộng</th>
            <th>Thừa</th>
            <th>Thiếu</th>
          </tr>
          <tr class="col-numbers">
            <th>(1)</th><th>(2)</th><th>(3)</th><th>(4)</th><th>(5)</th><th>(6)</th><th>(7)</th><th>(8)</th><th>(9)</th><th>(10)</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => reportRowHtml(row)).join("")}
          <tr class="total-row">
            <td colspan="2">CỘNG</td>
            <td>${formatNumber(totals.actual - rows.reduce((s, row) => s + row.extra, 0))}</td>
            <td>${formatNumber(rows.reduce((s, row) => s + row.extra, 0))}</td>
            <td>${formatNumber(totals.actual)}</td>
            <td>${formatNumber(totals.norm)}</td>
            <td>${formatNumber(totals.reduction)}</td>
            <td>${formatNumber(totals.remainingNorm)}</td>
            <td>${formatNumber(totalSurplus)}</td>
            <td>${formatNumber(totalShortage)}</td>
          </tr>
        </tbody>
      </table>

      <div class="mau-total">
        <strong>Tổng số tiết thừa, thiếu :</strong>
        <span>${signedTotal}</span>
        <strong>Bằng chữ:</strong>
        <span>${escapeHtml(totalText)}</span>
      </div>
    </div>

    <div class="print-page page-two">
      <h3>Thời khóa biểu</h3>
      ${scheduleTableHtml()}
      <p class="date-line">Tây Phú, ngày ${String(lastDay.getDate()).padStart(2, "0")} tháng ${String(monthNumber).padStart(2, "0")} năm ${year}</p>
      <div class="signature-grid">
        <div>
          <strong>Duyệt Ban Giám hiệu</strong>
          <strong>${escapeHtml(signers.principalTitle)}</strong>
          <strong class="signature-name">${escapeHtml(signers.principalName)}</strong>
        </div>
        <div>
          <strong>Xác nhận tổ trưởng</strong>
          <span>${escapeHtml(signatureText)}</span>
          <strong class="signature-name">${escapeHtml(signers.teamLeaderName)}</strong>
        </div>
        <div>
          <strong>Người dạy</strong>
          <strong class="signature-name">${escapeHtml(state.profile.name)}</strong>
        </div>
      </div>
      <div class="notes">
        <strong><em><u>Ghi chú :</u></em></strong>
        <p>- GV phải kê khai đầy đủ các thông tin trong bảng kê, nếu có dạy thay ai hoặc dạy bù phải ghi bên cột đột xuất (cột 4) và ghi đầy đủ thông tin diễn giải (cột 2), Thời khóa biểu phải khoanh tròn tiết dạy thay hoặc dạy bù đó.</p>
        <p>- Tất cả GV đều phải kê khai giờ buổi.</p>
        <p>- Các chức danh mà giáo viên kiêm nhiệm được giảm định mức tiết dạy hoặc quy đổi thành tiết dạy được quy định tại thông tư 05/2025/TT-BGDĐT, phải kèm theo minh chứng (quyết định, chứng từ... hợp pháp). Các chức danh mà giáo viên kiêm nhiệm không được quy</p>
        <p>- BGH, Tổ trưởng có trách nhiệm kiểm tra việc kê khai của GV.</p>
        <p>- Số tiết thừa phải ghi dấu "+" phía trước, số tiết thiếu phải ghi dấu "-" phía trước.</p>
        <p>- Cột (5) = cột (3) + cột (4); cột (8) = cột (6) - cột (7); cột (9) = cột (5) - cột (8); cột (10) = cột (5) - cột (8).</p>
      </div>
    </div>
  `;
}

function reportRowHtml(row) {
  const content = row.status === "teaching" ? row.content : statusLabel(row.status);
  const surplus = Math.max(row.diff, 0);
  const shortage = Math.max(-row.diff, 0);
  return `
    <tr class="week-report-row">
      <td>
        ${row.n ? `Tuần ${row.n}<br>` : "Nghỉ<br>"}
        Từ ${formatShortDate(row.start)}<br>
        Đến ${formatShortDate(row.end)}
      </td>
      <td class="lesson-cell">
        <div>${escapeHtml(content || "")}</div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
        <div class="dotted-line"></div>
      </td>
      <td>${row.regular ? formatNumber(row.regular) : ""}</td>
      <td>${row.extra ? formatNumber(row.extra) : ""}</td>
      <td>${row.actual ? formatNumber(row.actual) : ""}</td>
      <td>${row.norm ? formatNumber(row.norm) : ""}</td>
      <td>${row.reduction ? formatNumber(row.reduction) : ""}</td>
      <td>${row.remainingNorm ? formatNumber(row.remainingNorm) : ""}</td>
      <td>${surplus ? formatNumber(surplus) : ""}</td>
      <td>${shortage ? formatNumber(shortage) : ""}</td>
    </tr>
  `;
}


function countPeriodValue(val) {
  if (!val) return 0;
  const num = Number(val);
  if (!isNaN(num) && num > 0) return num;
  return String(val).trim().length > 0 ? 1 : 0;
}

function calculateTimetableTotals() {
  if (!state.timetable || !Array.isArray(state.timetable)) {
    state.timetable = JSON.parse(JSON.stringify(defaultTimetable));
  }
  let morningTotal = 0;
  let afternoonTotal = 0;

  const rows = state.timetable.map((row) => {
    const morningCount = (row.morning || []).reduce((sum, v) => sum + countPeriodValue(v), 0);
    const afternoonCount = (row.afternoon || []).reduce((sum, v) => sum + countPeriodValue(v), 0);
    morningTotal += morningCount;
    afternoonTotal += afternoonCount;
    return {
      day: row.day,
      morning: row.morning || ["", "", "", "", ""],
      afternoon: row.afternoon || ["", "", "", "", ""],
      morningCount,
      afternoonCount,
      dayTotal: morningCount + afternoonCount
    };
  });

  return {
    rows,
    morningTotal,
    afternoonTotal,
    grandTotal: morningTotal + afternoonTotal
  };
}

function renderTimetable() {
  const tbody = document.querySelector("#timetableRows");
  const tfoot = document.querySelector("#timetableFoot");
  const badge = document.querySelector("#timetableTotalBadge");
  if (!tbody) return;

  const { rows, morningTotal, afternoonTotal, grandTotal } = calculateTimetableTotals();
  if (badge) badge.textContent = `Tổng: ${grandTotal} tiết/tuần`;

  tbody.innerHTML = "";
  rows.forEach((row, dayIndex) => {
    const tr = document.createElement("tr");

    let morningInputs = "";
    for (let p = 0; p < 5; p++) {
      morningInputs += `<td><input data-day="${dayIndex}" data-session="morning" data-period="${p}" value="${escapeAttr(row.morning[p] || "")}" placeholder="-" /></td>`;
    }

    let afternoonInputs = "";
    for (let p = 0; p < 5; p++) {
      afternoonInputs += `<td><input data-day="${dayIndex}" data-session="afternoon" data-period="${p}" value="${escapeAttr(row.afternoon[p] || "")}" placeholder="-" /></td>`;
    }

    tr.innerHTML = `
      <td style="font-weight: 700; background: #faf5ff;">${row.day}</td>
      ${morningInputs}
      <td class="timetable-col-count">${row.morningCount || ""}</td>
      <td style="font-weight: 700; background: #fdf4ff;">${row.day}</td>
      ${afternoonInputs}
      <td class="timetable-col-count">${row.afternoonCount || ""}</td>
    `;

    tr.querySelectorAll("input").forEach((input) => {
      input.addEventListener("input", () => {
        const d = Number(input.dataset.day);
        const s = input.dataset.session;
        const p = Number(input.dataset.period);
        state.timetable[d][s][p] = input.value;
        const currentTotals = calculateTimetableTotals();
        if (badge) badge.textContent = `Tổng: ${currentTotals.grandTotal} tiết/tuần`;
        renderTimetableCountsOnly();
        renderPreview();
      });
      input.addEventListener("change", () => {
        saveCurrentRecord();
        renderAll();
      });
    });

    tbody.appendChild(tr);
  });

  if (tfoot) {
    tfoot.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: right; font-weight: 800;">Tổng sáng:</td>
        <td class="timetable-col-count">${morningTotal || "0"}</td>
        <td colspan="6" style="text-align: right; font-weight: 800;">Tổng chiều:</td>
        <td class="timetable-col-count">${afternoonTotal || "0"}</td>
      </tr>
      <tr>
        <td colspan="14" style="text-align: center; font-weight: 800; font-size: 15px; color: var(--accent-dark); background: #f5f3ff;">
          TỔNG CỘNG SỐ TIẾT DẠY TRONG TUẦN: ${grandTotal} TIẾT
        </td>
      </tr>
    `;
  }
}

function renderTimetableCountsOnly() {
  const { rows, morningTotal, afternoonTotal, grandTotal } = calculateTimetableTotals();
  const trs = document.querySelectorAll("#timetableRows tr");
  trs.forEach((tr, i) => {
    if (rows[i]) {
      const counts = tr.querySelectorAll(".timetable-col-count");
      if (counts[0]) counts[0].textContent = rows[i].morningCount || "";
      if (counts[1]) counts[1].textContent = rows[i].afternoonCount || "";
    }
  });
}

function scheduleTableHtml() {
  const { rows } = calculateTimetableTotals();
  const dayRows = rows
    .map(
      (row) => `
        <tr>
          <td>${row.day}</td>
          <td>${escapeHtml(row.morning[0] || "")}</td>
          <td>${escapeHtml(row.morning[1] || "")}</td>
          <td>${escapeHtml(row.morning[2] || "")}</td>
          <td>${escapeHtml(row.morning[3] || "")}</td>
          <td>${escapeHtml(row.morning[4] || "")}</td>
          <td>${row.morningCount ? formatNumber(row.morningCount) : ""}</td>
          <td>${row.day}</td>
          <td>${escapeHtml(row.afternoon[0] || "")}</td>
          <td>${escapeHtml(row.afternoon[1] || "")}</td>
          <td>${escapeHtml(row.afternoon[2] || "")}</td>
          <td>${escapeHtml(row.afternoon[3] || "")}</td>
          <td>${escapeHtml(row.afternoon[4] || "")}</td>
          <td>${row.afternoonCount ? formatNumber(row.afternoonCount) : ""}</td>
        </tr>`
    )
    .join("");
  return `
    <table class="mau-table schedule-table">
      <thead>
        <tr><th colspan="7">Sáng</th><th colspan="7">Chiều</th></tr>
        <tr>
          <th>Tiết</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>Cộng</th>
          <th>Tiết</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>Cộng</th>
        </tr>
      </thead>
      <tbody>${dayRows}</tbody>
    </table>
  `;
}

function renderAll() {
  syncProfileFromInputs();
  syncSignerInputs();
  setBrandTeacherName();
  renderAllowances();
  renderWeeks();
  renderTimetable();
  renderPreview();
  if (cloud) cloud.refreshControls();
}

function resetForSelection() {
  const teacher = teachers.find((item) => item.id === state.teacherId) || teachers[0];
  state.profile = { ...teacher };
  loadCurrentRecord();
  setProfileInputs();
  updateCurrentTeacherMetadata();
  renderAll();
}

async function exportExcel() {
  saveCurrentRecord();
  const blob = await buildXlsxBlob();
  downloadBlob(blob, `ke-gio-${state.profile.name || "giao-vien"}-${state.month}.xlsx`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.replace(/\s+/g, "-");
  a.click();
  URL.revokeObjectURL(url);
}

async function exportTeacherSummary() {
  saveCurrentRecord();
  const teacher = cloud ? (await cloud.summary(false))[0] : { ...state.profile, id: state.teacherId };
  const blob = await buildSummaryXlsxBlob([teacher], `THỐNG KÊ GIÁO VIÊN - ${state.profile.name || ""}`);
  downloadBlob(blob, `thong-ke-${state.profile.name || "giao-vien"}.xlsx`);
}

async function exportLeaderSummary() {
  saveCurrentRecord();
  const googleSheetTeachers = cloud ? await cloud.summary(true) : await loadLeaderSummaryFromGoogleSheet();
  if (!googleSheetTeachers) {
    alert(lastLeaderSummaryError || "Chưa tải được dữ liệu tổng hợp từ Google Sheet. Vui lòng kiểm tra Apps Script hoặc đăng nhập bằng tài khoản admin.");
    return;
  }
  const blob = await buildSummaryXlsxBlob(googleSheetTeachers, "TỔNG HỢP KÊ GIỜ GIÁO VIÊN");
  downloadBlob(blob, "tong-hop-ke-gio-lanh-dao.xlsx");
}

async function buildXlsxBlob() {
  const files = {
    "[Content_Types].xml": contentTypesXml(),
    "_rels/.rels": rootRelsXml(),
    "xl/workbook.xml": workbookXml("Bảng kê"),
    "xl/_rels/workbook.xml.rels": workbookRelsXml(),
    "xl/styles.xml": stylesXml(),
    "xl/worksheets/sheet1.xml": worksheetXml()
  };
  return new Blob([zipFiles(files)], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
}

async function buildSummaryXlsxBlob(teacherList, title) {
  const files = {
    "[Content_Types].xml": contentTypesXml(),
    "_rels/.rels": rootRelsXml(),
    "xl/workbook.xml": workbookXml("Tổng hợp"),
    "xl/_rels/workbook.xml.rels": workbookRelsXml(),
    "xl/styles.xml": stylesXml(),
    "xl/worksheets/sheet1.xml": summaryWorksheetXml(teacherList, title)
  };
  return new Blob([zipFiles(files)], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
}

function summaryWorksheetXml(teacherList, title) {
  const months = summaryMonths();
  const totalCols = 3 + months.length * 3;
  const lastCol = colName(totalCols);
  const cells = new Map();
  const merges = [`A1:${lastCol}1`, "A3:A4", "B3:B4", "C3:C4"];
  const set = (addr, value, style = 0) => cells.set(addr, { value, style });
  const setN = (addr, value, style = 0) => cells.set(addr, { value, style, type: "n" });
  const setStyle = (addr, style) => {
    const cell = cells.get(addr) || { value: "" };
    cell.style = style;
    cells.set(addr, cell);
  };
  const styleRange = (ref, style) => {
    const [start, end] = ref.split(":");
    const a = parseCellRef(start);
    const b = parseCellRef(end || start);
    for (let row = a.row; row <= b.row; row += 1) {
      for (let col = a.col; col <= b.col; col += 1) {
        setStyle(`${colName(col)}${row}`, style);
      }
    }
  };

  set("A1", title, 4);
  set("A3", "Số tt", 9);
  set("B3", "Họ tên GV", 9);
  set("C3", "Môn", 9);
  months.forEach((month, monthIndex) => {
    const col = 4 + monthIndex * 3;
    const start = colName(col);
    const end = colName(col + 2);
    merges.push(`${start}3:${end}3`);
    set(`${start}3`, `THÁNG ${Number(month.slice(5, 7))}`, 9);
    ["Tổng", "Thừa", "Thiếu"].forEach((label, offset) => set(`${colName(col + offset)}4`, label, 10));
  });

  teacherList.forEach((teacher, index) => {
    const row = 5 + index;
    setN(`A${row}`, index + 1, 8);
    set(`B${row}`, teacher.name || "", 25);
    set(`C${row}`, teacher.subject || "", 25);
    months.forEach((month, monthIndex) => {
      const monthly = teacher.monthly?.[month];
      const record = monthly || cloud ? null : storedRecord(teacher.id, month);
      const totals = monthly
        ? {
            actual: numberValue(monthly.actual),
            surplus: numberValue(monthly.surplus),
            shortage: numberValue(monthly.shortage)
          }
        : record
          ? calculateRecord(record).totals
          : { actual: 0, diff: 0 };
      const col = 4 + monthIndex * 3;
      setN(`${colName(col)}${row}`, monthly ? totals.actual : totals.actual || "", 8);
      setN(`${colName(col + 1)}${row}`, monthly ? totals.surplus || "" : Math.max(totals.diff, 0) || "", 8);
      setN(`${colName(col + 2)}${row}`, monthly ? totals.shortage || "" : Math.max(-totals.diff, 0) || "", 8);
    });
  });

  const totalRow = 5 + teacherList.length;
  set(`B${totalRow}`, "TỔNG", 16);
  months.forEach((month, monthIndex) => {
    const col = 4 + monthIndex * 3;
    for (let offset = 0; offset < 3; offset += 1) {
      const letter = colName(col + offset);
      cells.set(`${letter}${totalRow}`, {
        value: `SUM(${letter}5:${letter}${Math.max(5, totalRow - 1)})`,
        style: 16,
        type: "f"
      });
    }
  });

  const rowCount = Math.max(5, totalRow);
  styleRange(`A3:${lastCol}4`, 9);
  styleRange(`A5:${lastCol}${rowCount}`, 8);
  styleRange(`B5:C${rowCount}`, 25);
  styleRange(`A${totalRow}:${lastCol}${totalRow}`, 16);
  const rows = Array.from({ length: rowCount }, (_, i) => {
    const r = i + 1;
    const rowCells = [];
    for (let c = 1; c <= totalCols; c += 1) {
      const addr = `${colName(c)}${r}`;
      if (cells.has(addr)) rowCells.push(cellXml(addr, cells.get(addr)));
    }
    const height = r === 1 ? 30 : r === 3 || r === 4 ? 28 : 22;
    return `<row r="${r}" ht="${height}" customHeight="1">${rowCells.join("")}</row>`;
  }).join("");

  const widths = ["8", "28", "22", ...months.flatMap(() => ["9", "9", "9"])];
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <dimension ref="A1:${lastCol}${rowCount}"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>
  <sheetData>${rows}</sheetData>
  <mergeCells count="${merges.length}">${merges.map((ref) => `<mergeCell ref="${ref}"/>`).join("")}</mergeCells>
  <printOptions horizontalCentered="1" verticalCentered="0"/>
  <pageMargins left="0.35" right="0.25" top="0.5" bottom="0.45" header="0.2" footer="0.2"/>
  <pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>
</worksheet>`;
}

function worksheetXml() {
  const { rows, totals } = calculate();
  const signers = state.signers || defaultSigners;
  const [year, mm] = state.month.split("-");
  const monthNumber = Number(mm);
  const lastDay = new Date(Number(year), monthNumber, 0);
  const totalExtra = rows.reduce((sum, row) => sum + row.extra, 0);
  const totalRegular = totals.actual - totalExtra;
  const totalSurplus = rows.reduce((sum, row) => sum + Math.max(row.diff, 0), 0);
  const totalShortage = rows.reduce((sum, row) => sum + Math.max(-row.diff, 0), 0);
  const signedTotal = totals.diff > 0 ? `+${formatNumber(totals.diff)}` : totals.diff < 0 ? `-${formatNumber(Math.abs(totals.diff))}` : "0";
  const totalText = resultText(totals.diff);
  const signatureText = signatureResultText(totals.diff);
  const activeRows = rows.slice(0, 5);
  const weekStarts = [20, 24, 28, 32, 36];
  const cells = new Map();

  const set = (addr, value, style = 0) => cells.set(addr, { value, style });
  const setN = (addr, value, style = 0) => cells.set(addr, { value, style, type: "n" });
  const setStyle = (addr, style) => {
    const cell = cells.get(addr) || { value: "" };
    cell.style = style;
    cells.set(addr, cell);
  };
  const styleRange = (ref, style) => {
    const [start, end] = ref.split(":");
    const a = parseCellRef(start);
    const b = parseCellRef(end || start);
    for (let row = a.row; row <= b.row; row += 1) {
      for (let col = a.col; col <= b.col; col += 1) {
        setStyle(`${colName(col)}${row}`, style);
      }
    }
  };

  set("A1", "UBND XÃ TÂY PHÚ", 1);
  set("G1", "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", 2);
  set("A2", "TRƯỜNG THCS TÂY PHÚ", 2);
  set("G2", "Độc lập - Tự do - Hạnh phúc", 3);
  set("A4", `BẢNG KÊ CHI TIẾT \nXÁC ĐỊNH SỐ GIỜ THỪA-THIẾU THÁNG ${String(monthNumber).padStart(2, "0")} NĂM ${year}`, 4);

  set("A6", "Họ tên giáo viên :      ", 5);
  set("D6", state.profile.name, 6);
  set("J6", "Môn :", 5);
  set("K6", state.profile.subject, 6);
  // Lấy tổng số tiết thực dạy (dạy thường xuyên, không tính kiêm nhiệm) của tuần cuối trong tháng
  const activeTeachingRows = rows.filter((r) => r.status === "teaching");
  const lastTeachingRow = activeTeachingRows.length > 0 ? activeTeachingRows[activeTeachingRows.length - 1] : (activeRows[activeRows.length - 1] || {});
  const lastWeekRegularTeaching = numberValue(lastTeachingRow.regular || 0);

  set("A7", "Phân công lớp dạy (cột 3) :", 5);
  set("E7", state.profile.assignment, 5);
  set("L7", "Tổng số tiết dạy :", 5);
  setN("N7", cloud ? totals.actual : lastWeekRegularTeaching, 5);
  set("A8", "Kiêm nhiệm :  (cột 7)", 5);

  set("B9", "TT", 7);
  set("C9", "Công tác kiêm nhiệm", 7);
  set("J9", "Thời gian hưởng", 7);
  set("L9", "Số tiết", 7);
  set("M9", "Ghi chú \n(Kèm QĐ, chứng từ...)", 7);
  set("J10", "Từ...", 7);
  set("K10", "đến....", 7);
  const allowances = [...state.allowances, {}, {}, {}].slice(0, 3);
  allowances.forEach((item, i) => {
    const r = 11 + i;
    setN(`B${r}`, i + 1, 8);
    set(`C${r}`, item.name || (i === 2 ? "............" : ""), 8);
    set(`J${r}`, item.from || "", 8);
    set(`K${r}`, item.to || "", 8);
    set(`L${r}`, item.periods ? numberValue(item.periods) : "", 8);
  });
  set("C14", "Cộng", 8);
  set("L14", totalAllowanceReduction() || "", 8);

  set("A15", "Mã ngạch :", 5);
  set("C15", state.profile.rankCode, 5);
  set("G15", "Bậc :", 5);
  set("H15", state.profile.salaryLevel, 5);
  set("I15", "HSL-cơ bản :", 5);
  set("K15", state.profile.salaryCoeff, 5);
  set("L15", "Phụ cấp chức vụ :", 5);
  set("N15", state.profile.positionAllowance, 5);
  set("A16", "Qui định :", 5);
  setN("B16", numberValue(state.profile.weeklyNorm), 5);
  set("C16", "tiết/ tuần", 5);

  set("A17", "Thời gian", 9);
  set("B17", "Dạy thường xuyên ( dạy đột xuất : dạy thay ai , lớp , tiết , ngày,ghi nơi cột đột xuất )", 9);
  set("G17", "Tổng số tiết thực dạy", 9);
  set("J17", "Số tiết định mức", 9);
  set("K17", "Số tiết được giảm định mức", 9);
  set("L17", "Số tiết định mức còn lại", 9);
  set("M17", "Số tiết thừa , thiếu", 9);
  set("G18", "Thường xuyên", 9);
  set("H18", "Dạy đột xuất", 9);
  set("I18", "Cộng", 9);
  set("M18", "Thừa", 9);
  set("N18", "Thiếu", 9);
  ["(1)", "(2)", "", "", "", "", "(3)", "(4)", "(5)", "(6)", "(7)", "(8)", "(9)", "(10)"].forEach((v, i) => set(`${colName(i + 1)}19`, v, 10));

  weekStarts.forEach((start, index) => {
    const row = activeRows[index];
    const blank = !row;
    const label = row ? `${row.n ? `Tuần ${row.n}` : "Nghỉ"}\nTừ ${formatShortDate(row.start)}\nĐến ${formatShortDate(row.end)}` : "";
    set(`A${start}`, label, 11);
    set(`B${start}`, row ? (row.status === "teaching" ? row.content : statusLabel(row.status)) : "", 12);
    set(`B${start + 1}`, "", 13);
    set(`B${start + 2}`, "", 13);
    set(`B${start + 3}`, "", 14);
    if (!blank) {
      setN(`G${start}`, row.regular || "", 15);
      setN(`H${start}`, row.extra || "", 15);
      setN(`I${start}`, row.actual || "", 15);
      setN(`J${start}`, row.norm || "", 15);
      setN(`K${start}`, row.reduction || "", 15);
      setN(`L${start}`, row.remainingNorm || "", 15);
      setN(`M${start}`, Math.max(row.diff, 0) || "", 15);
      setN(`N${start}`, Math.max(-row.diff, 0) || "", 15);
    }
  });

  set("A40", "       CỘNG", 16);
  setN("G40", totalRegular, 16);
  setN("H40", totalExtra, 16);
  setN("I40", totals.actual, 16);
  setN("J40", totals.norm, 16);
  setN("K40", totals.reduction, 16);
  setN("L40", totals.remainingNorm, 16);
  setN("M40", totalSurplus, 16);
  setN("N40", totalShortage, 16);
  set("A41", " Tổng số tiết thừa, thiếu :  ", 17);
  set("D41", signedTotal, 5);
  set("G41", "Bằng chữ:", 18);
  set("I41", resultText(totals.diff), 5);
  setStyle("A41", 5);
  setStyle("L41", 5);

  set("A45", "Thời khóa biểu", 2);
  set("A46", "Sáng", 19);
  set("H46", "Chiều", 19);
  ["Tiết", "1", "2", "3", "4", "5", "Cộng", "Tiết", "1", "2", "3", "4", "5", "Cộng"].forEach((v, i) => set(`${colName(i + 1)}47`, v, 19));
  ["Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"].forEach((day, i) => {
    const r = 48 + i;
    set(`A${r}`, day, 20);
    set(`H${r}`, day, 20);
  });
  set("J54", `Tây Phú, ngày ${String(lastDay.getDate()).padStart(2, "0")} tháng ${String(monthNumber).padStart(2, "0")} năm ${year}`, 21);
  set("A55", "   Duyệt Ban Giám hiệu", 2);
  set("F55", "Xác nhận tổ trưởng", 2);
  set("J55", "Người dạy", 2);
  set("A56", signers.principalTitle, 2);
  set("F56", signatureText, 5);
  set("A61", signers.principalName, 2);
  set("F61", signers.teamLeaderName, 2);
  set("J61", state.profile.name, 2);
  set("A73", "Ghi chú :", 22);
  set("A74", "- GV phải kê khai đầy đủ các thông tin trong bảng kê, nếu có dạy thay ai hoặc dạy bù phải ghi bên cột đột xuất (cột 4) và ghi đầy đủ thông tin diễn giải (cột 2), Thời khóa biểu phải khoanh tròn tiết dạy thay hoặc dạy bù đó.", 23);
  set("A75", "- Tất cả GV đều phải kê khai giờ buổi.", 23);
  set("A76", "- Các chức danh mà giáo viên kiêm nhiệm được giảm định mức tiết dạy hoặc quy đổi thành tiết dạy được quy định tại thông tư 05/2025/TT-BGDĐT, phải kèm theo minh chứng (quyết định, chứng từ... hợp pháp). Các chức danh mà giáo viên kiêm nhiệm không được quy", 23);
  set("A77", "- BGH, Tổ trưởng có trách nhiệm kiểm tra việc kê khai của GV.", 23);
  set("A78", '- Số tiết thừa phải ghi dấu "+" phía trước, số tiết thiếu phải ghi dấu "-" phía trước.', 23);
  set("A79", "- Cột (5) = cột (3) + cột (4); cột (8) = cột (6) - cột (7); cột (9) = cột (5) - cột (8); cột (10) = cột (5) - cột (8).", 23);

  styleRange("B9:N10", 7);
  styleRange("B11:N14", 8);
  styleRange("A17:N18", 9);
  styleRange("A19:N19", 10);
  weekStarts.forEach((start) => {
    styleRange(`A${start}:N${start + 3}`, 15);
    styleRange(`A${start}:A${start + 3}`, 11);
    styleRange(`B${start}:F${start}`, 12);
    styleRange(`B${start + 1}:F${start + 2}`, 13);
    styleRange(`B${start + 3}:F${start + 3}`, 14);
  });
  styleRange("A40:N40", 16);
  styleRange("A46:N47", 19);
  styleRange("A48:N53", 20);
  styleRange("A53:N53", 24);

  const rowHeights = {
    1: 16.8, 2: 17.25, 3: 12.75, 4: 18.75, 5: 23.25, 6: 24.75, 7: 20.55, 8: 22.95, 9: 15.75, 10: 29.25,
    15: 16.5, 16: 17.25, 17: 21.75, 18: 42, 40: 16.5, 41: 18.75, 42: 18.75, 43: 18.75, 44: 13.5,
    55: 17.25, 56: 17.25, 61: 17.25, 74: 35.25, 75: 15.45, 76: 66.75, 78: 18.75, 79: 15.45
  };
  for (let r = 20; r <= 39; r += 1) rowHeights[r] = 13.05;

  const sheetData = Array.from({ length: 79 }, (_, i) => {
    const r = i + 1;
    const rowCells = [];
    for (let c = 1; c <= 14; c += 1) {
      const addr = `${colName(c)}${r}`;
      if (cells.has(addr)) rowCells.push(cellXml(addr, cells.get(addr)));
    }
    const attrs = rowHeights[r] ? ` r="${r}" ht="${rowHeights[r]}" customHeight="1"` : ` r="${r}"`;
    return `<row${attrs}>${rowCells.join("")}</row>`;
  }).join("");

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <dimension ref="A1:N79"/>
  <sheetViews><sheetView workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>${["8.7265625","4.7265625","13","5.26953125","4.81640625","6.1796875","7","8.50","5.7265625","7.89","8.11","8.11","6.89","9.5"]
    .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>
  <sheetData>${sheetData}</sheetData>
  <mergeCells count="${xlsxMerges().length}">${xlsxMerges().map((ref) => `<mergeCell ref="${ref}"/>`).join("")}</mergeCells>
  <printOptions horizontalCentered="0" verticalCentered="0"/>
  <pageMargins left="0.62" right="0.21" top="0.59" bottom="0.5" header="0.47" footer="0.38"/>
  <pageSetup paperSize="1" orientation="portrait" fitToWidth="1" fitToHeight="0"/>
  <rowBreaks count="1" manualBreakCount="1"><brk id="43" min="0" max="16383" man="1"/></rowBreaks>
</worksheet>`;
}

function xlsxMerges() {
  return [
    "A1:E1", "G1:N1", "A2:E2", "G2:N2", "A4:N5", "D6:I6", "K6:N6", "E7:K7", "L7:M7",
    "B9:B10", "C9:I10", "J9:K9", "M9:N10", "C11:I11", "M11:N11", "C12:I12", "M12:N12", "C13:I13", "M13:N13", "C14:I14", "M14:N14",
    "C15:E15", "L15:M15", "C16:F16", "A17:A18", "B17:F18", "G17:I17", "J17:J18", "K17:K18", "L17:L18", "M17:N17", "B19:F19",
    "A20:A23", "B20:F20", "B21:F21", "B22:F22", "B23:F23", "G20:G23", "H20:H23", "I20:I23", "J20:J23", "K20:K23", "L20:L23", "M20:M23", "N20:N23",
    "A24:A27", "B24:F24", "B25:F25", "B26:F26", "B27:F27", "G24:G27", "H24:H27", "I24:I27", "J24:J27", "K24:K27", "L24:L27", "M24:M27", "N24:N27",
    "A28:A31", "B28:F28", "B29:F29", "B30:F30", "B31:F31", "G28:G31", "H28:H31", "I28:I31", "J28:J31", "K28:K31", "L28:L31", "M28:M31", "N28:N31",
    "A32:A35", "B32:F32", "B33:F33", "B34:F34", "B35:F35", "G32:G35", "H32:H35", "I32:I35", "J32:J35", "K32:K35", "L32:L35", "M32:M35", "N32:N35",
    "A36:A39", "B36:F36", "B37:F37", "B38:F38", "B39:F39", "G36:G39", "H36:H39", "I36:I39", "J36:J39", "K36:K39", "L36:L39", "M36:M39", "N36:N39",
    "A40:F40", "D41:E41", "G41:H41", "I41:N41", "A44:N44", "A45:N45", "A46:G46", "H46:N46", "J54:N54", "A55:E55", "F55:I55", "J55:N55", "A56:E56", "F56:I56", "J56:N56", "A61:E61", "F61:I61", "J61:N61",
    "A73:N73", "A74:N74", "A75:N75", "A76:N76", "A77:N77", "A78:N78", "A79:N79"
  ];
}

function cellXml(addr, cell) {
  const style = cell.style ? ` s="${cell.style}"` : "";
  if (cell.value === "" || cell.value === null || cell.value === undefined) return `<c r="${addr}"${style}/>`;
  if (cell.type === "f") return `<c r="${addr}"${style}><f>${escapeXml(String(cell.value))}</f></c>`;
  if (cell.type === "n" && cell.value !== "") return `<c r="${addr}"${style}><v>${Number(cell.value)}</v></c>`;
  return `<c r="${addr}" t="inlineStr"${style}><is><t xml:space="preserve">${escapeXml(String(cell.value))}</t></is></c>`;
}

function colName(index) {
  let name = "";
  let n = index;
  while (n > 0) {
    const rem = (n - 1) % 26;
    name = String.fromCharCode(65 + rem) + name;
    n = Math.floor((n - 1) / 26);
  }
  return name;
}

function parseCellRef(ref) {
  const match = /^([A-Z]+)(\d+)$/.exec(ref);
  if (!match) throw new Error(`Invalid cell reference: ${ref}`);
  const col = [...match[1]].reduce((sum, ch) => sum * 26 + ch.charCodeAt(0) - 64, 0);
  return { col, row: Number(match[2]) };
}

function stylesXml() {
  const fonts = [
    `<font><sz val="11"/><name val="Times New Roman"/></font>`,
    `<font><b/><sz val="12"/><name val="Times New Roman"/></font>`,
    `<font><b/><sz val="14"/><name val="Times New Roman"/></font>`,
    `<font><sz val="12"/><name val="Times New Roman"/></font>`,
    `<font><b/><i/><sz val="10"/><name val="Times New Roman"/></font>`,
    `<font><b/><sz val="10"/><name val="Times New Roman"/></font>`,
    `<font><sz val="10"/><name val="Times New Roman"/></font>`
  ];
  const borders = [
    `<border><left/><right/><top/><bottom/><diagonal/></border>`,
    borderXml("thin"),
    borderXml("medium"),
    borderXml("thin", "thin", "medium", "dashed"),
    borderXml("thin", "thin", "dashed", "dashed"),
    borderXml("thin", "thin", "dashed", "medium"),
    borderXml("medium"),
    borderXml("medium", "medium", "medium", "dashed"),
    borderXml("medium", "medium", "dashed", "dashed"),
    borderXml("medium", "medium", "dashed", "medium"),
    borderXml("thin", "thin", "medium", "medium"),
    borderXml("thin", "thin", "dashed", "dashed"),
    borderXml("thin", "thin", "dashed", "medium")
  ];
  const xf = (fontId, borderId = 0, align = "") => `<xf numFmtId="0" fontId="${fontId}" fillId="0" borderId="${borderId}" xfId="0" applyFont="1" applyBorder="${borderId ? 1 : 0}" applyAlignment="${align ? 1 : 0}">${align}</xf>`;
  const center = `<alignment horizontal="center" vertical="center"/>`;
  const centerWrap = `<alignment horizontal="center" vertical="center" wrapText="1"/>`;
  const left = `<alignment horizontal="left" vertical="center"/>`;
  const justifyWrap = `<alignment horizontal="left" vertical="justify" wrapText="1"/>`;
  const cellXfs = [
    xf(0),
    xf(3, 0, center),
    xf(1, 0, center),
    xf(1, 0, `<alignment horizontal="center"/><protection/>`),
    xf(2, 0, `<alignment horizontal="center" wrapText="1"/>`),
    xf(3, 0, left),
    xf(0, 0, center),
    xf(0, 1, centerWrap),
    xf(0, 1, center),
    xf(5, 10, centerWrap),
    xf(5, 10, center),
    xf(6, 6, centerWrap),
    xf(6, 3, centerWrap),
    xf(6, 4, centerWrap),
    xf(6, 5, centerWrap),
    xf(3, 10, center),
    xf(5, 10, center),
    xf(3, 0, center),
    xf(1, 0, center),
    xf(1, 1, center),
    xf(3, 11, left),
    xf(3, 0, `<alignment horizontal="center"/><protection/>`),
    xf(4, 0, left),
    xf(3, 0, justifyWrap),
    xf(3, 12, left),
    xf(3, 1, left)
  ];
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="${fonts.length}">${fonts.join("")}</fonts>
  <fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
  <borders count="${borders.length}">${borders.join("")}</borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="${cellXfs.length}">${cellXfs.join("")}</cellXfs>
  <cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
  <dxfs count="0"/>
  <tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleLight16"/>
</styleSheet>`;
}

function borderXml(style, right = style, top = style, bottom = style) {
  const side = (s) => s ? `<color auto="1"/>` : "";
  return `<border><left style="${style}">${side(style)}</left><right style="${right}">${side(right)}</right><top style="${top}">${side(top)}</top><bottom style="${bottom}">${side(bottom)}</bottom><diagonal/></border>`;
}

function workbookXml(sheetName = "Bảng kê") {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <bookViews><workbookView xWindow="0" yWindow="0" windowWidth="16000" windowHeight="9000"/></bookViews>
  <sheets><sheet name="${escapeXml(sheetName)}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;
}

function workbookRelsXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
}

function rootRelsXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;
}

function contentTypesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;
}

function zipFiles(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  Object.entries(files).forEach(([name, text]) => {
    const nameBytes = encoder.encode(name.replaceAll("\\", "/"));
    const data = encoder.encode(text);
    const crc = crc32(data);
    const local = new Uint8Array(30 + nameBytes.length);
    const view = new DataView(local.buffer);
    view.setUint32(0, 0x04034b50, true);
    view.setUint16(4, 20, true);
    view.setUint16(6, 0, true);
    view.setUint16(8, 0, true);
    view.setUint16(10, 0, true);
    view.setUint16(12, 0, true);
    view.setUint32(14, crc, true);
    view.setUint32(18, data.length, true);
    view.setUint32(22, data.length, true);
    view.setUint16(26, nameBytes.length, true);
    local.set(nameBytes, 30);
    chunks.push(local, data);

    const cd = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(cd.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint16(12, 0, true);
    cdv.setUint16(14, 0, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, data.length, true);
    cdv.setUint32(24, data.length, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint32(42, offset, true);
    cd.set(nameBytes, 46);
    central.push(cd);
    offset += local.length + data.length;
  });
  const centralOffset = offset;
  const centralSize = central.reduce((sum, item) => sum + item.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, central.length, true);
  endView.setUint16(10, central.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, centralOffset, true);
  return new Blob([...chunks, ...central, end]);
}

function crc32(bytes) {
  let crc = -1;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[i]) & 0xff];
  }
  return (crc ^ -1) >>> 0;
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}


async function changePasswordHandler() {
  if (cloud) return cloud.changePassword();
  const url = googleScriptUrl();
  saveGoogleSheetUrl();
  if (!url) {
    showChangePasswordStatus("Chưa có Apps Script URL.", "error");
    return;
  }

  const session = getLoginSession();
  const loginIdentifier = session?.teacher?.email || session?.email || session?.teacher?.teacherCode || session?.teacherCode || state.profile?.email || state.profile?.teacherCode;
  if (!loginIdentifier) {
    showChangePasswordStatus("Chưa đăng nhập. Vui lòng đăng nhập lại.", "error");
    return;
  }

  const currentPassword = document.querySelector("#currentPasswordInput")?.value.trim();
  const newPassword = document.querySelector("#newPasswordInput")?.value.trim();
  const confirmPassword = document.querySelector("#confirmPasswordInput")?.value.trim();

  if (!currentPassword) {
    showChangePasswordStatus("Vui lòng nhập mật khẩu hiện tại.", "error");
    return;
  }
  if (!/^\d{6}$/.test(newPassword)) {
    showChangePasswordStatus("Mật khẩu mới phải gồm đúng 6 chữ số.", "error");
    return;
  }
  if (newPassword !== confirmPassword) {
    showChangePasswordStatus("Mật khẩu xác nhận không khớp.", "error");
    return;
  }
  if (currentPassword === newPassword) {
    showChangePasswordStatus("Mật khẩu mới không được trùng mật khẩu cũ.", "error");
    return;
  }

  const submitBtn = document.querySelector("#submitChangePasswordBtn");
  const originalLabel = submitBtn ? submitBtn.textContent : "Lưu";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang đổi...";
  }

  showChangePasswordStatus("Đang gửi yêu cầu đổi mật khẩu...", "");

  try {
    const result = await requestGoogleScript(url, {
      action: "changePassword",
      email: loginIdentifier,
      currentPassword,
      newPassword
    });

    if (result.ok) {
      // Cập nhật lại session lưu mật khẩu mới
      if (session) {
        session.securityCode = newPassword;
        saveLoginSession(session);
      }
      showChangePasswordStatus("Đổi mật khẩu thành công!", "success");
      setTimeout(() => {
        closeChangePasswordModal();
        alert("Đã đổi mật khẩu thành công! Mật khẩu mới của bạn là: " + newPassword);
      }, 700);
    } else {
      showChangePasswordStatus(friendlyGoogleError(result.error) || "Không đổi được mật khẩu.", "error");
    }
  } catch (err) {
    showChangePasswordStatus("Không kết nối được Google Sheet. Kiểm tra lại mạng.", "error");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }
}

function showChangePasswordStatus(msg, type) {
  const statusEl = document.querySelector("#changePasswordStatus");
  if (!statusEl) return;
  statusEl.textContent = msg;
  statusEl.className = "modal-status " + (type === "error" ? "show-error" : type === "success" ? "show-success" : "");
}

function openChangePasswordModal() {
  const overlay = document.querySelector("#changePasswordOverlay");
  if (!overlay) return;
  document.querySelector("#currentPasswordInput").value = "";
  document.querySelector("#newPasswordInput").value = "";
  document.querySelector("#confirmPasswordInput").value = "";
  const statusEl = document.querySelector("#changePasswordStatus");
  if (statusEl) {
    statusEl.textContent = "";
    statusEl.className = "modal-status";
  }
  overlay.classList.remove("hidden");
}

function closeChangePasswordModal() {
  const overlay = document.querySelector("#changePasswordOverlay");
  if (overlay) overlay.classList.add("hidden");
}


function refreshElements() {
  els.loginOverlay = document.querySelector("#loginOverlay");
  els.brandTeacherName = document.querySelector("#brandTeacherName");
  els.monthSelect = document.querySelector("#monthSelect");
  els.teacherSelect = document.querySelector("#teacherSelect");
  els.teacherName = document.querySelector("#teacherName");
  els.subject = document.querySelector("#subject");
  els.assignment = document.querySelector("#assignment");
  els.rankCode = document.querySelector("#rankCode");
  els.salaryLevel = document.querySelector("#salaryLevel");
  els.salaryCoeff = document.querySelector("#salaryCoeff");
  els.positionAllowance = document.querySelector("#positionAllowance");
  els.weeklyNorm = document.querySelector("#weeklyNorm");
  els.principalTitle = document.querySelector("#principalTitle");
  els.principalName = document.querySelector("#principalName");
  els.teamLeaderName = document.querySelector("#teamLeaderName");
  els.googleSheetUrl = document.querySelector("#googleSheetUrl");
  els.adminConfigPanel = document.querySelector("#adminConfigPanel");
  els.loginEmail = document.querySelector("#loginEmail");
  els.loginCode = document.querySelector("#loginCode");
  els.syncStatus = document.querySelector("#syncStatus");
  els.allowanceList = document.querySelector("#allowanceList");
  els.weekRows = document.querySelector("#weekRows");
  els.weekHint = document.querySelector("#weekHint");
  els.weekCountBadge = document.querySelector("#weekCountBadge");
  els.printArea = document.querySelector("#printArea");
  els.tabButtons = document.querySelectorAll(".tab-button");
  els.tabPanels = document.querySelectorAll(".tab-panel");
}

function init() {

  const weekEndRuleSelect = document.querySelector("#weekEndRuleSelect");
  const savedWeekEndRule = localStorage.getItem("ke-gio:week-end-rule") || "sun";
  if (weekEndRuleSelect) {
    weekEndRuleSelect.value = savedWeekEndRule;
    weekEndRuleSelect.addEventListener("change", () => {
      const rule = weekEndRuleSelect.value;
      localStorage.setItem("ke-gio:week-end-rule", rule);
      const daysToAdd = rule === "sat" ? 5 : rule === "fri" ? 4 : 6;
      state.entries.forEach((entry) => {
        const dStart = dateOnly(entry.start);
        const dEnd = new Date(dStart);
        dEnd.setDate(dEnd.getDate() + daysToAdd);
        entry.end = `${dEnd.getFullYear()}-${String(dEnd.getMonth() + 1).padStart(2, "0")}-${String(dEnd.getDate()).padStart(2, "0")}`;
      });
      saveCurrentRecord();
      renderAll();
    });
  }

  const schoolYearSelect = document.querySelector("#schoolYearSelect");
  const savedSchoolYear = localStorage.getItem("ke-gio:school-year") || "2026-2027";
  if (schoolYearSelect) {
    schoolYearSelect.value = savedSchoolYear;
    schoolYearSelect.addEventListener("change", () => {
      localStorage.setItem("ke-gio:school-year", schoolYearSelect.value);
      const startYear = schoolYearSelect.value.split("-")[0];
      state.month = `${startYear}-09`;
      if (els.monthSelect) {
        els.monthSelect.innerHTML = "";
        monthsFromWeeks().forEach((month) => {
          const option = document.createElement("option");
          option.value = month;
          option.textContent = monthLabel(month);
          els.monthSelect.appendChild(option);
        });
        els.monthSelect.value = state.month;
      }
      loadCurrentRecord();
      renderAll();
    });
  }

  refreshElements();
  monthsFromWeeks().forEach((month) => {
    const option = document.createElement("option");
    option.value = month;
    option.textContent = monthLabel(month);
    els.monthSelect.appendChild(option);
  });
  els.monthSelect.value = state.month;
  state.signers = loadSignerSettings();
  setSignerInputs();
  els.googleSheetUrl.value = normalizedGoogleScriptUrl(localStorage.getItem(googleSheetUrlKey()));
  localStorage.setItem(googleSheetUrlKey(), els.googleSheetUrl.value);
  const session = cloud ? null : getLoginSession();
  if (session?.teacher && session?.securityCode) {
    els.loginEmail.value = session.email || session.teacher.email || "";
    els.loginCode.value = session.securityCode || "";
    applyLoggedInTeacher(session.teacher, session.securityCode);
    setLoginOverlayVisible(false);
    setSyncStatus(`Đã đăng nhập: ${session.teacher.name}.`, "success");
  } else {
    showLoggedOutTeacherSelect();
    updateAdminConfigVisibility(false);
    setLoginOverlayVisible(true);
    setSyncStatus(els.googleSheetUrl.value ? "Vui lòng đăng nhập bằng email và mật khẩu." : "Chưa cấu hình đồng bộ.");
    renderAll();
  }

  if (cloud) cloud.setup();
  els.monthSelect.addEventListener("change", () => {
    saveCurrentRecord();
    state.month = els.monthSelect.value;
    if (cloud) return cloud.load();
    loadCurrentRecord();
    renderAll();
  });
  els.teacherSelect.addEventListener("change", () => {
    if (els.teacherSelect.disabled) return;
    saveCurrentRecord();
    state.teacherId = els.teacherSelect.value;
    resetForSelection();
  });
  ["teacherName", "subject", "assignment", "rankCode", "salaryLevel", "salaryCoeff", "positionAllowance", "weeklyNorm"].forEach((key) => {
    els[key].addEventListener("input", refreshLiveOutputs);
    els[key].addEventListener("change", renderAll);
  });
  ["principalTitle", "principalName", "teamLeaderName"].forEach((key) => {
    els[key].addEventListener("input", refreshLiveOutputs);
    els[key].addEventListener("change", renderAll);
  });
  document.querySelector("#addAllowance").addEventListener("click", () => {
    state.allowances.push({ name: "", from: "", to: "", periods: 0 });
    renderAll();
  });
  els.googleSheetUrl.addEventListener("input", () => {
    saveGoogleSheetUrl();
    setSyncStatus(els.googleSheetUrl.value.trim() ? "Đã cấu hình Google Sheet." : "Chưa cấu hình đồng bộ.");
  });
  els.tabButtons.forEach((button) => {
    button.addEventListener("click", () => switchViewTab(button.dataset.tab));
  });
  const saveBtn = document.querySelector("#saveBtn");
  saveBtn.addEventListener("click", async () => {
    if (saveBtn.disabled) return;
    const originalText = saveBtn.textContent;
    saveBtn.disabled = true;
    saveBtn.classList.add("is-loading");
    saveBtn.textContent = "Đang lưu…";
    try {
      saveCurrentRecord();
      if (cloud) return await cloud.save();
      const synced = await syncMonthlySummaryToGoogleSheet();
      alert(synced ? "Đã lưu bảng kê tháng này." : "Đã lưu trên máy, nhưng chưa gửi được lên Google Sheet.");
    } finally {
      saveBtn.disabled = false;
      saveBtn.classList.remove("is-loading");
      saveBtn.textContent = originalText;
      if (cloud) cloud.refreshControls();
    }
  });
  document.querySelector("#printBtn").addEventListener("click", () => {
    saveCurrentRecord();
    switchViewTab("preview");
    const originalTitle = document.title;
    const restoreTitle = () => {
      document.title = originalTitle;
      window.removeEventListener("afterprint", restoreTitle);
    };
    document.title = " ";
    window.addEventListener("afterprint", restoreTitle);
    window.print();
    window.setTimeout(restoreTitle, 1000);
  });
  document.querySelector("#exportBtn").addEventListener("click", exportExcel);
  document.querySelector("#teacherSummaryBtn").addEventListener("click", exportTeacherSummary);
  document.querySelector("#leaderSummaryBtn").addEventListener("click", exportLeaderSummary);
  const loginBtn = document.querySelector("#loginBtn");
  loginBtn.addEventListener("click", async () => {
    if (loginBtn.disabled) return;
    const loginLabel = loginBtn.querySelector(".button-label");
    const originalText = loginLabel ? loginLabel.textContent : loginBtn.textContent;
    loginBtn.disabled = true;
    loginBtn.classList.add("is-loading");
    if (loginLabel) {
      loginLabel.textContent = "Đang đăng nhập...";
    } else {
      loginBtn.textContent = "Đang đăng nhập...";
    }
    try {
      await loginTeacher();
    } finally {
      loginBtn.disabled = false;
      loginBtn.classList.remove("is-loading");
      if (loginLabel) {
        loginLabel.textContent = originalText;
      } else {
        loginBtn.textContent = originalText;
      }
    }
  });
  document.querySelector("#forgotLoginCodeBtn").addEventListener("click", requestLoginSecurityCode);
  document.querySelector("#logoutBtn").addEventListener("click", logoutTeacher);
}

window.__keGio = {
  buildXlsxBlob,
  buildSummaryXlsxBlob,
  exportExcel,
  exportTeacherSummary,
  exportLeaderSummary
};

init();


window.openChangePasswordModal = openChangePasswordModal;
window.closeChangePasswordModal = closeChangePasswordModal;
window.changePasswordHandler = changePasswordHandler;

window.openForgotPasswordModal = openForgotPasswordModal;
window.closeForgotPasswordModal = closeForgotPasswordModal;
window.sendForgotPasswordHandler = sendForgotPasswordHandler;
