/**
 * Google Antigravity Beginner Guide — Interactive Scripts
 * Features:
 * 1. Lucide Icons rendering
 * 2. Sticky navbar active link highlight, mobile drawer & reading progress bar
 * 3. Step 3 Interactive UI Guide (4 clickable hotspots synced with tabs & callout)
 * 4. One-click Prompt Copy with green "Đã sao chép!" feedback & toast
 * 5. Smooth FAQ Accordion
 * 6. Scroll Reveal & Back-to-top button
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenu || !mobileMenuBtn) return;
    const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
    const shouldOpen = forceClose ? false : !isCurrentlyOpen;

    mobileMenu.classList.toggle('hidden', !shouldOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', shouldOpen);
      iconClose.classList.toggle('hidden', !shouldOpen);
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu(false));
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  // 3. Scroll Progress Bar, Navbar State & Back-to-Top Button
  const progressBar = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (backToTopBtn) {
      const showTop = scrollTop > 480;
      backToTopBtn.classList.toggle('opacity-0', !showTop);
      backToTopBtn.classList.toggle('pointer-events-none', !showTop);
      backToTopBtn.classList.toggle('translate-y-3', !showTop);
    }

    // Highlight active section in desktop navbar
    let currentId = '';
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 140) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', targetId === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth anchor scrolling compatible with Google Apps Script HtmlService iframe
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href')?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 4. Step 3 — Interactive UI Guide
  const hotspotData = {
    '1': {
      title: 'Chọn thư mục Projects',
      shortcut: 'Projects ▾',
      desc: 'Khu vực chọn và chuyển đổi thư mục dự án đang làm việc. Luôn kiểm tra tên dự án tại đây trước khi ra lệnh để chắc chắn AI đang thao tác đúng thư mục đã cô lập.',
      tip: 'Mẹo: Nếu thấy chữ "No Project", hãy bấm vào để mở thư mục dự án riêng trước khi bắt đầu.',
    },
    '2': {
      title: 'Ô nhập lệnh tiếng Việt',
      shortcut: 'Enter để gửi',
      desc: 'Nơi bạn mô tả công việc bằng tiếng Việt tự nhiên như đang giao việc cho đồng nghiệp. Hãy nêu rõ dữ liệu đầu vào, yêu cầu xử lý và kết quả mong muốn.',
      tip: 'Mẹo: Dùng Shift + Enter để xuống dòng khi viết danh sách yêu cầu gồm nhiều bước.',
    },
    '3': {
      title: 'Gõ @ gọi tên file & / dùng lệnh nhanh',
      shortcut: '@file  •  /command',
      desc: 'Gõ ký tự @ để gắn đích danh một file hoặc thư mục trong dự án (ví dụ: @bao_cao_thang_10.xlsx) giúp AI đọc đúng dữ liệu. Gõ dấu / để mở menu lệnh nhanh như /plan (lập kế hoạch) hoặc /browser (kiểm thử trình duyệt).',
      tip: 'Mẹo: Kết hợp cả hai trong một câu lệnh, ví dụ: "/plan đọc @data.xlsx và tạo báo cáo tổng hợp".',
    },
    '4': {
      title: 'Nút + đính kèm ảnh chụp màn hình',
      shortcut: 'Nút + hoặc Ctrl+V',
      desc: 'Cho phép đính kèm nhanh ảnh chụp màn hình giao diện mẫu, biểu đồ tham khảo hoặc ảnh chụp thông báo lỗi để AI quan sát trực quan và xử lý chính xác hơn gấp nhiều lần.',
      tip: 'Mẹo: Khi giao diện web bị lệch hoặc báo lỗi, chỉ cần chụp màn hình rồi bấm + (hoặc dán thẳng) và hỏi "Sửa lỗi này giúp tôi".',
    },
  };

  const hotspots = document.querySelectorAll('.ui-hotspot');
  const guideTabs = document.querySelectorAll('.guide-tab');
  const detailBadge = document.getElementById('detail-badge');
  const detailTitle = document.getElementById('detail-title');
  const detailShortcut = document.getElementById('detail-shortcut');
  const detailDesc = document.getElementById('detail-desc');
  const detailTip = document.getElementById('detail-tip');

  function activateHotspot(id) {
    const info = hotspotData[id];
    if (!info) return;

    hotspots.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.hotspot === id);
    });

    guideTabs.forEach((tab) => {
      const isActive = tab.dataset.hotspot === id;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    if (detailBadge) detailBadge.textContent = id;
    if (detailTitle) detailTitle.textContent = info.title;
    if (detailShortcut) detailShortcut.textContent = info.shortcut;
    if (detailDesc) detailDesc.textContent = info.desc;
    if (detailTip) {
      const tipSpan = detailTip.querySelector('span');
      if (tipSpan) tipSpan.textContent = info.tip;
    }
  }

  hotspots.forEach((btn) => {
    btn.addEventListener('click', () => activateHotspot(btn.dataset.hotspot));
  });

  guideTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateHotspot(tab.dataset.hotspot));
  });

  // 5. Interactive Prompt Builder (Shared + Per-Card Real-Time Interpolation & localStorage)
  const STORAGE_KEY = 'ag_workspace_prompt_builder_v1';
  const scriptIdInput = document.getElementById('param-script-id');
  const sheetIdInput = document.getElementById('param-sheet-id');
  const sheetTabInput = document.getElementById('param-sheet-tab');
  const sheetIdHelper = document.getElementById('sheet-id-helper');
  const quickFillTabBtn = document.getElementById('quick-fill-tab');
  const saveParamsBtn = document.getElementById('save-shared-params');
  const clearParamsBtn = document.getElementById('clear-shared-params');
  const syncStatusBadge = document.getElementById('params-sync-status');
  const cardParamInputs = document.querySelectorAll('[data-card-param]');

  const plainPromptCache = new Map();

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractSheetId(rawInput) {
    const trimmed = (rawInput || '').trim();
    if (!trimmed) return { value: '', extractedFromUrl: false };
    const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (urlMatch && urlMatch[1]) {
      return { value: urlMatch[1], extractedFromUrl: true };
    }
    return { value: trimmed, extractedFromUrl: false };
  }

  function getBuilderState() {
    const sheetParsed = extractSheetId(sheetIdInput ? sheetIdInput.value : '');
    const state = {
      scriptId: (scriptIdInput ? scriptIdInput.value : '').trim(),
      sheetIdRaw: (sheetIdInput ? sheetIdInput.value : '').trim(),
      sheetId: sheetParsed.value,
      sheetIdFromUrl: sheetParsed.extractedFromUrl,
      sheetTab: (sheetTabInput ? sheetTabInput.value : '').trim(),
    };

    cardParamInputs.forEach((input) => {
      const key = input.dataset.cardParam;
      if (key) state[key] = input.value.trim();
    });

    return state;
  }

  // Helper to build a token-based prompt (returns both highlighted HTML and pure clean text)
  function renderPromptTokens(parts) {
    let plain = '';
    let html = '';

    parts.forEach((part) => {
      if (typeof part === 'string') {
        plain += part;
        html += escapeHtml(part);
      } else {
        const isFilled = Boolean(part.value);
        const text = isFilled ? part.value : part.fallback;
        plain += text;
        const cls = isFilled ? 'prompt-var is-filled' : 'prompt-var is-placeholder';
        const tag = isFilled ? 'mark' : 'span';
        html += `<${tag} class="${cls}">${escapeHtml(text)}</${tag}>`;
      }
    });

    return { plain, html };
  }

  function buildAllPrompts() {
    const s = getBuilderState();

    // Update Sheet URL helper hint
    if (sheetIdHelper) {
      if (s.sheetIdFromUrl) {
        sheetIdHelper.innerHTML = `<span class="text-emerald-400 font-medium">✓ Đã tự trích xuất Sheet ID: <code class="font-mono">${escapeHtml(s.sheetId)}</code></span>`;
      } else {
        sheetIdHelper.textContent = 'Hỗ trợ dán nguyên URL — hệ thống tự tách chuẩn Sheet ID.';
      }
    }

    const vScript = { value: s.scriptId, fallback: '[Dán_Script_ID]' };
    const vSheet = { value: s.sheetId, fallback: '[Dán_ID_Google_Sheet]' };
    const vTab = { value: s.sheetTab, fallback: '[Tên_Tab_Gốc]' };
    const vTabP1 = { value: s.sheetTab, fallback: 'DuLieu_Goc' };

    const promptDefs = {
      '1': [
        'Hãy kết nối với dự án Google Apps Script có Script ID là ',
        vScript,
        ' thông qua công cụ `clasp` (tự cài đặt `@google/clasp` và chạy `clasp login` nếu chưa kết nối). Sau đó xây dựng trọn gói Web App gồm `Code.gs` và `Index.html`:\n1. Giao diện (`Index.html`): Thiết kế hiện đại bằng Tailwind CSS, tối ưu hiển thị trên cả điện thoại và máy tính. Gồm 2 tab:\n   - Tab Nhập liệu: Form nhập thông tin (',
        { value: s.p1_fields, fallback: 'Họ tên, Bộ phận/Khu vực, Hạng mục/Chỉ số, Ghi chú' },
        '), có trạng thái loading khi bấm Gửi để chống trùng lặp dữ liệu.\n   - Tab Quản trị (Admin): Bảo vệ bằng mật khẩu lưu trong `PropertiesService` (không ghi cứng mật khẩu trong code), hiển thị bảng dữ liệu thời gian thực, bộ lọc theo ngày/bộ phận và nút Xóa dòng theo mã ID.\n2. Backend (`Code.gs`): Viết `doGet()` trả về giao diện responsive và các hàm xử lý dữ liệu dùng `LockService` để ghi/xóa an toàn trên tab `',
        vTabP1,
        '` của Google Sheet ',
        vSheet,
        ', tự động sinh mã ID duy nhất và dấu thời gian (Timestamp).\n3. Kiểm thử & Xuất bản: Chạy `clasp push` và `clasp deploy` để cập nhật bản Web App mới nhất, sau đó mở link trên trình duyệt Chrome kiểm tra thử chức năng gửi dữ liệu mẫu và xóa dòng giúp tôi.',
      ],
      '2': [
        'Đóng vai Chuyên gia Google Workspace & Apps Script. Hãy viết và chạy script (qua `clasp` cho Script ID: ',
        vScript,
        ') để xây dựng một tab Dashboard trực quan tên là `Dashboard_TongQuan` từ dữ liệu nguồn ở tab ',
        vTab,
        ' trong Google Sheet ',
        vSheet,
        ':\n1. Không gian trình bày: Ẩn đường lưới mặc định (`setHiddenGridlines(true)`), đặt nền xám nhạt (`#F3F4F6`) để làm nổi bật các khối thẻ trắng có viền mảnh. Dòng 1–2 tạo thanh tiêu đề xanh dương đậm (`#1E3A8A`) chữ trắng in đậm, hiển thị tên báo cáo và thời gian cập nhật.\n2. Thanh bộ lọc động: Tạo 2 ô Dropdown (Data Validation) ở góc trên: Chọn Kỳ báo cáo (Tuần/Tháng) và Chọn ',
        { value: s.p2_group, fallback: '[Khu vực/Xưởng]' },
        ' (có tùy chọn "Tất cả"). Toàn bộ công thức KPI và biểu đồ phải liên kết động với 2 ô này.\n3. 4 Thẻ chỉ số KPI (KPI Cards): Hiển thị 4 chỉ số cốt lõi (',
        { value: s.p2_kpis, fallback: '[4 chỉ số KPI chính]' },
        ') cỡ chữ 24pt in đậm, kèm dòng phụ so sánh tăng/giảm so với kỳ trước (tô xanh nếu cải thiện, tô đỏ nếu giảm).\n4. Hệ thống biểu đồ (`EmbeddedChartBuilder`): Tạo vùng tính toán phụ nuôi dữ liệu và vẽ 2 biểu đồ: Biểu đồ 1 (Combo Chart - xu hướng theo thời gian) và Biểu đồ 2 (Bar Chart ngang - xếp hạng theo ',
        { value: s.p2_group, fallback: '[Xưởng/Chuyền]' },
        '). Bật hiển thị nhãn số liệu (Data Labels) trên từng cột/điểm.\n5. An toàn: Tuyệt đối không chỉnh sửa hay ghi đè dữ liệu trên tab ',
        vTab,
        '.',
      ],
      '3': [
        'Đóng vai Chuyên gia Trình bày Dữ liệu trên Google Sheets. Hãy viết hàm Apps Script `chuanHoaBangBieu()` (đẩy qua `clasp` cho Script ID: ',
        vScript,
        ') để biến dữ liệu tại tab ',
        vTab,
        ' của Google Sheet ',
        vSheet,
        ' thành bảng báo cáo hoàn chỉnh trên tab mới tên `Bang_Bao_Cao`:\n1. Cấu trúc & Công thức động: Gom nhóm dữ liệu theo ',
        { value: s.p3_group, fallback: '[Cột nhóm - VD: Xưởng/Chuyền]' },
        ' và tính toán các cột chỉ số bằng công thức sống (`COUNTIFS`, `SUMIFS`, `AVERAGEIFS`). Thêm dòng TỔNG CỘNG / TRUNG BÌNH ở cuối bảng in đậm, nền xám xanh nhạt (`#E2E8F0`).\n2. Định dạng chuẩn doanh nghiệp: Tiêu đề nền xanh dương đậm (`#1E3A8A`), chữ trắng in đậm, ngắt dòng tự động, đóng băng hàng tiêu đề. Dữ liệu phông Arial/Roboto 10pt, màu nền xen kẽ (Banding) trắng và xanh nhạt (`#F8FAFC`), kẻ viền mảnh (`#CBD5E1`). Căn trái chữ, căn giữa mã/ngày, căn phải số (`#,##0` và `0.0%`), tự động nới rộng cột +20px.\n3. Định dạng có điều kiện (Đèn giao thông): Với cột ',
        { value: s.p3_metric, fallback: '[Tỷ lệ/Điểm số]' },
        ', tô xanh lá nhạt (`#DCFCE7`) nếu >= 90%, vàng nhạt (`#FEF9C3`) nếu từ 75% - 89%, và đỏ nhạt chữ đỏ đậm (`#FEE2E2`) nếu < 75%.',
      ],
      '4': [
        'Đóng vai Chuyên gia Phân tích Dữ liệu trong sản xuất. Hãy viết công thức Google Sheets (ưu tiên `QUERY`, `FILTER`, `UNIQUE`) hoặc hàm Apps Script cho Google Sheet ',
        vSheet,
        ' (dữ liệu nguồn ở tab ',
        vTab,
        ', Script ID: ',
        vScript,
        ') để tạo tab `PhanTich_DuLieu` gồm 3 phần:\n1. Khu vực Lọc đa điều kiện: Tạo 4 ô nhập điều kiện lọc (Từ ngày, Đến ngày, Khu vực/Xưởng, Trạng thái/Từ khóa). Dùng công thức `QUERY` hoặc `FILTER` tự động trích xuất các dòng thỏa mãn đồng thời (nếu ô nào để trống thì tự bỏ qua, không báo lỗi `#N/A`).\n2. Phân tích Pareto (80/20): Thống kê tần suất xuất hiện của từng loại ',
        { value: s.p4_defect, fallback: '[Hạng mục lỗi / Lãng phí]' },
        ', sắp xếp giảm dần, tính thêm 2 cột Tỷ trọng (%) và Tỷ trọng tích lũy (%) để chỉ ra Top 20% nguyên nhân gây ra 80% vấn đề.\n3. Phát hiện bất thường & Tóm tắt: Liệt kê Top 3 đơn vị tốt nhất và Top 3 đơn vị tồn đọng cao nhất. So sánh với kỳ trước và tự gắn cờ cảnh báo ("⚠️ Biến động bất thường") nếu số lỗi tăng đột biến trên ',
        { value: s.p4_threshold, fallback: '20%' },
        ' hoặc hiệu suất sụt giảm mạnh.',
      ],
      '5': [
        'Hãy viết hàm `taoSlideBaoCao()` trong file `Code.gs` (dự án Apps Script Script ID: ',
        vScript,
        ') và đẩy lên qua `clasp` để tự động tạo một file Google Slides (ggppt) hoàn chỉnh từ dữ liệu của Google Sheet ',
        vSheet,
        ' (nguồn tab ',
        vTab,
        ' / `Dashboard_TongQuan`):\n1. Khởi tạo bài thuyết trình mới tên `',
        { value: s.p5_title, fallback: 'Bao_Cao_Dieu_Hanh_Tu_Dong' },
        '` (tỷ lệ 16:9), nền trắng sạch sẽ, thanh tiêu đề xanh dương doanh nghiệp.\n2. Tự động dàn trang 4 Slide chuẩn báo cáo:\n   - Slide 1 (Trang bìa): Tiêu đề báo cáo, kỳ báo cáo (lấy tự động theo ngày/tuần hiện tại) và đơn vị thực hiện: ',
        { value: s.p5_unit, fallback: '[Đơn vị thực hiện]' },
        '.\n   - Slide 2 (Tổng quan KPI): Lấy 4 chỉ số tổng hợp quan trọng nhất từ tab `Dashboard_TongQuan` đưa vào 4 thẻ KPI nổi bật kèm khung nhận xét xu hướng.\n   - Slide 3 (Bảng & Biểu đồ): Tự động vẽ bảng tóm tắt số liệu ở nửa bên trái và nhúng trực tiếp biểu đồ từ Google Sheets sang nửa bên phải, căn chỉnh vừa khít khung không tràn lề.\n   - Slide 4 (Trọng tâm cải tiến): Lọc tự động Top 3 khu vực/hạng mục tồn đọng cao nhất đưa vào danh sách hành động kèm khung trống chèn ảnh Before - After.\n3. Ghi đường link mở trực tiếp file Google Slides vừa tạo vào ô `A1` của tab `Dashboard_TongQuan` và in ra Logger để tôi mở xem ngay.',
      ],
    };

    Object.entries(promptDefs).forEach(([id, parts]) => {
      const { plain, html } = renderPromptTokens(parts);
      plainPromptCache.set(id, plain);
      const box = document.getElementById(`prompt-text-${id}`);
      if (box) {
        box.innerHTML = html;
      }
    });
  }

  function loadSavedParams() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (scriptIdInput && saved.scriptId) scriptIdInput.value = saved.scriptId;
      if (sheetIdInput && saved.sheetIdRaw) sheetIdInput.value = saved.sheetIdRaw;
      if (sheetTabInput && saved.sheetTab) sheetTabInput.value = saved.sheetTab;

      cardParamInputs.forEach((input) => {
        const key = input.dataset.cardParam;
        if (key && saved[key]) input.value = saved[key];
      });

      if (syncStatusBadge) {
        const label = syncStatusBadge.querySelector('span:last-child');
        if (label) label.textContent = 'Đã khôi phục thông số đã lưu';
      }
    } catch (err) {
      console.warn('Không thể đọc dữ liệu lưu tạm:', err);
    }
  }

  function saveParamsToStorage() {
    const s = getBuilderState();
    const payload = {
      scriptId: s.scriptId,
      sheetIdRaw: s.sheetIdRaw,
      sheetTab: s.sheetTab,
    };
    cardParamInputs.forEach((input) => {
      const key = input.dataset.cardParam;
      if (key) payload[key] = input.value.trim();
    });

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      if (saveParamsBtn) {
        saveParamsBtn.classList.add('is-saved');
        const lbl = saveParamsBtn.querySelector('.save-label');
        if (lbl) lbl.textContent = 'Đã lưu trên máy!';
        setTimeout(() => {
          saveParamsBtn.classList.remove('is-saved');
          if (lbl) lbl.textContent = 'Lưu tạm trên máy';
        }, 2000);
      }
      if (syncStatusBadge) {
        const label = syncStatusBadge.querySelector('span:last-child');
        if (label) label.textContent = 'Đã lưu vào máy ✓';
      }
      showCopyToast('Đã lưu thông số dự án vào trình duyệt!');
    } catch (err) {
      console.error('Không thể lưu vào localStorage:', err);
    }
  }

  function clearAllParams() {
    if (scriptIdInput) scriptIdInput.value = '';
    if (sheetIdInput) sheetIdInput.value = '';
    if (sheetTabInput) sheetTabInput.value = '';
    cardParamInputs.forEach((input) => {
      input.value = '';
    });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // ignore
    }
    buildAllPrompts();
    if (syncStatusBadge) {
      const label = syncStatusBadge.querySelector('span:last-child');
      if (label) label.textContent = 'Đã xóa trắng thông số';
    }
    showCopyToast('Đã xóa trắng toàn bộ thông số!');
  }

  // Bind live input listeners
  [scriptIdInput, sheetIdInput, sheetTabInput, ...cardParamInputs].forEach((input) => {
    if (!input) return;
    input.addEventListener('input', () => {
      buildAllPrompts();
      if (syncStatusBadge) {
        const label = syncStatusBadge.querySelector('span:last-child');
        if (label) label.textContent = 'Đang đồng bộ real-time';
      }
    });
  });

  if (quickFillTabBtn && sheetTabInput) {
    quickFillTabBtn.addEventListener('click', () => {
      sheetTabInput.value = 'DuLieu_Goc';
      buildAllPrompts();
      sheetTabInput.focus();
    });
  }

  if (saveParamsBtn) {
    saveParamsBtn.addEventListener('click', saveParamsToStorage);
  }

  if (clearParamsBtn) {
    clearParamsBtn.addEventListener('click', clearAllParams);
  }

  // 6. Prompt Library Category Filter Tabs
  const filterTabs = document.querySelectorAll('#prompt-filter-bar .filter-tab');
  const promptCards = document.querySelectorAll('#prompt-grid .prompt-card');

  function applyPromptFilter(category) {
    filterTabs.forEach((tab) => {
      const isActive = tab.dataset.filter === category;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    promptCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow = category === 'all' || cardCategory === category;

      if (shouldShow) {
        card.classList.remove('is-filtered-out', 'is-filtering-in');
        card.classList.add('is-visible');
        // Trigger clean entrance animation on filter switch
        void card.offsetWidth;
        card.classList.add('is-filtering-in');
      } else {
        card.classList.add('is-filtered-out');
        card.classList.remove('is-filtering-in');
      }
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyPromptFilter(tab.dataset.filter || 'all');
    });
  });

  // 7. Copy Prompt Buttons (Pure Plain Text — ZERO HTML tags) & Green Toast Notification
  const copyButtons = document.querySelectorAll('.copy-prompt-btn');
  const copyToast = document.getElementById('copy-toast');
  let toastTimer = null;

  function showCopyToast(message = 'Đã sao chép Prompt hoàn chỉnh vào bộ nhớ tạm!') {
    if (!copyToast) return;
    const textSpan = copyToast.querySelector('span');
    if (textSpan) textSpan.textContent = message;

    copyToast.classList.remove('opacity-0', 'translate-y-4');
    copyToast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.classList.add('opacity-0', 'translate-y-4');
      copyToast.classList.remove('opacity-100', 'translate-y-0');
    }, 2000);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below when Clipboard API is restricted inside Apps Script iframe
      }
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  }

  copyButtons.forEach((btn) => {
    let resetTimer = null;

    btn.addEventListener('click', async () => {
      const promptId = btn.dataset.promptId;
      const cleanText = promptId ? plainPromptCache.get(promptId) : null;
      if (!cleanText) return;

      try {
        await copyTextToClipboard(cleanText);

        const labelEl = btn.querySelector('.btn-label');
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Đã sao chép!';

        showCopyToast('Đã sao chép Prompt hoàn chỉnh vào bộ nhớ tạm!');

        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = 'Copy Prompt';
        }, 2000);
      } catch (err) {
        console.error('Không thể sao chép Prompt:', err);
      }
    });
  });

  // Initial load from localStorage & render all 5 prompts
  loadSavedParams();
  buildAllPrompts();

  // 6. Smooth FAQ Accordion
  const faqItems = document.querySelectorAll('#faq-accordion .faq-item');

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close other items for cleaner reading experience
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('is-open');
          const otherTrigger = other.querySelector('.faq-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // 7. Scroll Reveal Animation (also reveals any passed sections after hash jumps)
  const revealElements = document.querySelectorAll('.reveal');

  function revealVisibleOrPassed() {
    const thresholdY = window.innerHeight + 40;
    revealElements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          el.classList.add('is-visible');
        }
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
    revealVisibleOrPassed();
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});
