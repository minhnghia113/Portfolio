const THEME_KEY = "lmn_portfolio_theme";

const PROJECTS = {
  portfolio: {
    title: "Portfolio Cá Nhân (Bài tập cuối kì)",
    problem: "Cần một trang giới thiệu 8 khu vực bằng HTML5, CSS3 và JS thuần, không dùng framework.",
    features: "Menu mobile, lọc dự án, hộp thoại chi tiết, chuyển sáng/tối, kiểm tra form phía client.",
    role: "Thiết kế bố cục, lập trình toàn bộ và kiểm thử responsive.",
    issue: "Tránh header che tiêu đề khi cuộn và đồng bộ localStorage.",
    result: "Hoàn thiện trang tĩnh đúng yêu cầu đề bài; rút kinh nghiệm kiểm tra liên kết và tài nguyên trước khi nộp."
  },
  library: {
    title: "Quản Lý Thư Viện & Sách",
    problem: "Bài tập học phần quản lý đầu sách và theo dõi thông tin mượn trả.",
    features: "Thêm, sửa, xóa, tra cứu và quản lý danh sách sách theo cấu trúc rõ ràng.",
    role: "Xây dựng mô hình dữ liệu và các thao tác cơ bản.",
    issue: "Kiểm soát dữ liệu đầu vào tránh trùng lặp hoặc thiếu trường.",
    result: "Nắm vững cách tổ chức dự án học phần và quản lý mã nguồn trên GitHub."
  },
  ui: {
    title: "Bộ Thẻ & Bố Cục Học Liệu",
    problem: "Thiếu đồng bộ màu sắc, thẻ nội dung và trạng thái điều hướng bàn phím.",
    features: "Biến CSS, Flexbox, Grid, thẻ dự án đồng nhất chiều cao và focus-visible.",
    role: "Thiết kế quy tắc giao diện áp dụng cho portfolio.",
    issue: "Cân bằng khoảng cách trên màn hình 390px, 768px và 1280px.",
    result: "Rút gọn CSS nhưng vẫn giữ độ tương phản dễ đọc; hiểu rõ cách chia biến giao diện."
  }
};

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "dark" || saved === "light") document.documentElement.setAttribute("data-theme", saved);
  const sync = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = dark ? "☀️" : "🌙";
  };
  sync();
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    sync();
  });
}

function initMenu() {
  const btn = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  }));
}

function initFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project");
  btns.forEach((btn) => btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    btns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    cards.forEach((c) => c.classList.toggle("is-hidden", filter !== "all" && c.dataset.category !== filter));
  }));
}

function initDialog() {
  const dialog = document.getElementById("project-dialog");
  const title = document.getElementById("dialog-title");
  const body = document.getElementById("dialog-body");
  const closeBtn = document.getElementById("close-dialog");
  if (!dialog || !title || !body || !closeBtn) return;

  let lastTrigger = null;

  document.querySelectorAll("[data-project]").forEach((btn) => btn.addEventListener("click", () => {
    const d = PROJECTS[btn.dataset.project];
    if (!d) return;
    lastTrigger = btn;
    title.textContent = d.title;
    body.innerHTML = `
      <h4>Bài toán cần giải quyết</h4><p>${d.problem}</p>
      <h4>Các chức năng chính</h4><p>${d.features}</p>
      <h4>Đóng góp cá nhân</h4><p>${d.role}</p>
      <h4>Khó khăn và cách xử lý</h4><p>${d.issue}</p>
      <h4>Kết quả hoặc bài học rút ra</h4><p>${d.result}</p>
    `;
    dialog.showModal();
  }));

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  });
}

function initForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  const rules = [
    ["name", "err-name", (v) => v.trim() ? "" : "Không được để trống hoặc chỉ có khoảng trắng."],
    ["email", "err-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Email chưa đúng định dạng."],
    ["subject", "err-subject", (v) => v.trim().length >= 5 ? "" : "Chủ đề tối thiểu 5 ký tự."],
    ["message", "err-message", (v) => v.trim().length >= 20 ? "" : "Nội dung tối thiểu 20 ký tự."]
  ];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    for (const [id, errId, check] of rules) {
      const msg = check(document.getElementById(id).value);
      document.getElementById(errId).textContent = msg;
      if (msg) ok = false;
    }
    if (!ok) { status.textContent = ""; return; }
    status.textContent = "Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.";
    form.reset();
  });
}

function initFooter() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  const topBtn = document.getElementById("back-to-top");
  if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMenu();
  initFilters();
  initDialog();
  initForm();
  initFooter();
});