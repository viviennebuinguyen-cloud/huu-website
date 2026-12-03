(function () {
  const DATA = window.HUU_DATA;
  const CONFIG = window.HUU_CONFIG || {};

  const form = document.getElementById("ticketForm");
  const submitBtn = document.getElementById("submitBtn");
  const submitBtnLabel = document.getElementById("submitBtnLabel");
  const submitFootnote = document.getElementById("submitFootnote");

  const headerGatePill = document.getElementById("headerGatePill");
  const headerGateText = document.getElementById("headerGateText");
  const gateBanner = document.getElementById("gateBanner");
  const gateBadge = document.getElementById("gateBadge");
  const gateBannerTitle = document.getElementById("gateBannerTitle");
  const gateBannerDesc = document.getElementById("gateBannerDesc");
  const countdownBox = document.getElementById("countdownBox");
  const countdownValue = document.getElementById("countdownValue");
  const ownerTestToggleWrap = document.getElementById("ownerTestToggleWrap");
  const ownerTestToggle = document.getElementById("ownerTestToggle");

  const awakeSubWrap = document.getElementById("awakeSubWrap");
  const normalRoomNote = document.getElementById("normalRoomNote");
  const dreamContextWrap = document.getElementById("dreamContextWrap");
  const dreamContextInput = document.getElementById("dreamContext");
  const dreamContextHint = document.getElementById("dreamContextHint");

  const boundariesInput = document.getElementById("boundaries");
  const boundariesReqMark = document.getElementById("boundariesReqMark");
  const boundariesHint = document.getElementById("boundariesHint");

  const LunaPickerWrap = document.getElementById("LunaPickerWrap");
  const LunaPickerGrid = document.getElementById("LunaPickerGrid");
  const wheelNote = document.getElementById("wheelNote");

  const startTimeInput = document.getElementById("startTime");
  const endTimeInput = document.getElementById("endTime");
  const timeDurationStatus = document.getElementById("timeDurationStatus");

  const boardingPass = document.getElementById("boardingPass");
  const ticketSuccessCard = document.getElementById("ticketSuccessCard");
  const successMetaBox = document.getElementById("successMetaBox");
  const newTicketBtn = document.getElementById("newTicketBtn");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxActions = document.getElementById("lightboxActions");
  const lightboxClose = document.getElementById("lightboxClose");

  let isSubmitting = false;

  // --- Helper: Scroll smoothly to form ---
  function scrollToTicket() {
    document.getElementById("ve-thong-hanh").scrollIntoView({ behavior: "smooth" });
  }

  // --- Helper: Select a room programmatically ---
  function selectRoom(roomId) {
    const radio = form.querySelector(`input[name="roomType"][value="${CSS.escape(roomId)}"]`);
    if (radio) {
      radio.checked = true;
      updateConditionalFields();
      updateLivePreview();
      scrollToTicket();
    }
  }

  // --- Helper: Select a conversation mode programmatically ---
  function selectConversationMode(modeId) {
    const radio = form.querySelector(`input[name="conversationMode"][value="${CSS.escape(modeId)}"]`);
    if (radio) {
      radio.checked = true;
      updateConditionalFields();
      updateLivePreview();
      scrollToTicket();
    }
  }

  // --- Helper: Select a specific Luna programmatically ---
  function selectLuna(carSole) {
    const lang = form.querySelector('input[name="language"]:checked')?.value || "Tiếng Việt";
    if (lang === "Tiếng Việt") {
      const methodSpecific = form.querySelector('input[name="LunaMethod"][value="specific"]');
      if (methodSpecific) methodSpecific.checked = true;
      const LunaRadio = form.querySelector(`input[name="LunaChoice"][value="${CSS.escape(carSole)}"]`);
      if (LunaRadio) LunaRadio.checked = true;
    }
    updateConditionalFields();
    updateLivePreview();
    scrollToTicket();
  }

  // --- Render Rooms ---
  function renderRooms() {
    const container = document.getElementById("roomsGrid");
    DATA.rooms.forEach((room) => {
      const card = document.createElement("article");
      card.className = "room-card";

      const media = document.createElement("div");
      media.className = "room-media";

      const img = document.createElement("img");
      img.src = room.image;
      img.alt = room.title;
      img.loading = "lazy";
      img.addEventListener("click", () => openLightbox(room.image, `${room.title} — ${room.subtitle}`));

      const badge = document.createElement("span");
      badge.className = "room-badge";
      badge.textContent = room.badge;

      media.append(img, badge);

      const body = document.createElement("div");
      body.className = "room-body";

      const h3 = document.createElement("h3");
      h3.textContent = room.title;

      const sub = document.createElement("p");
      sub.className = "room-subtitle";
      sub.textContent = room.subtitle;

      const desc = document.createElement("p");
      desc.className = "room-desc";
      desc.textContent = room.description;

      body.append(h3, sub, desc);

      if (room.subOptions && room.subOptions.length) {
        const list = document.createElement("div");
        list.className = "room-sublist";
        room.subOptions.forEach((opt) => {
          const item = document.createElement("div");
          const strong = document.createElement("strong");
          strong.textContent = opt.label + ": ";
          const span = document.createElement("span");
          span.textContent = opt.detail;
          item.append(strong, span);
          list.appendChild(item);
        });
        body.appendChild(list);
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-ghost btn-sm";
      btn.textContent = `Chọn ${room.title} vào Vé`;
      btn.addEventListener("click", () => selectRoom(room.id));
      body.appendChild(btn);

      card.append(media, body);
      container.appendChild(card);
    });
  }

  // --- Render Conversation Modes ---
  function renderModes() {
    const container = document.getElementById("modesGrid");
    DATA.conversationModes.forEach((mode) => {
      const card = document.createElement("article");
      card.className = "mode-card";

      const img = document.createElement("img");
      img.src = mode.image;
      img.alt = mode.title;
      img.loading = "lazy";
      img.addEventListener("click", () => openLightbox(mode.image, mode.title));

      const body = document.createElement("div");
      body.className = "mode-body";

      const head = document.createElement("div");
      head.className = "mode-head";
      const h4 = document.createElement("h4");
      h4.textContent = mode.title;
      head.appendChild(h4);

      if (mode.tag) {
        const tag = document.createElement("span");
        tag.className = "mode-tag";
        tag.textContent = mode.tag;
        head.appendChild(tag);
      }

      const p = document.createElement("p");
      p.textContent = mode.description;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-ghost btn-sm";
      btn.textContent = `Chọn ${mode.title}`;
      btn.addEventListener("click", () => selectConversationMode(mode.id));

      body.append(head, p, btn);
      card.append(img, body);
      container.appendChild(card);
    });
  }

  // --- Render Gallery Strip ---
  function renderGallery() {
    const strip = document.getElementById("galleryStrip");
    DATA.galleryScenes.forEach((scene) => {
      const fig = document.createElement("div");
      fig.className = "scene-thumb";
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", `Phóng to ảnh: ${scene.caption}`);

      const img = document.createElement("img");
      img.src = scene.image;
      img.alt = scene.caption;
      img.loading = "lazy";

      const cap = document.createElement("span");
      cap.textContent = scene.caption;

      const trigger = () => openLightbox(scene.image, scene.caption);
      fig.addEventListener("click", trigger);
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });

      fig.append(img, cap);
      strip.appendChild(fig);
    });
  }

  // --- Render Luna Showcase + Mini Picker ---
  function renderLunas() {
    const showcase = document.getElementById("LunasGrid");

    DATA.Lunas.forEach((Luna, index) => {
      // 1. Showcase Card
      const card = document.createElement("article");
      card.className = "Luna-card";

      const posterWrap = document.createElement("div");
      posterWrap.className = "Luna-poster-wrap";

      const img = document.createElement("img");
      img.src = Luna.image;
      img.alt = `Luna ${Luna.name}`;
      img.loading = "lazy";
      img.addEventListener("click", () =>
        openLightbox(Luna.image, `${Luna.name} — “${Luna.quote}”`, Luna.name)
      );

      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "Luna-zoom-btn";
      zoomBtn.textContent = "Phóng to";
      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox(Luna.image, `${Luna.name} — “${Luna.quote}”`, Luna.name);
      });

      posterWrap.append(img, zoomBtn);

      const footer = document.createElement("div");
      footer.className = "Luna-card-footer";

      const info = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = Luna.name;
      const small = document.createElement("small");
      small.textContent = Luna.tone;
      info.append(h3, small);

      const chooseBtn = document.createElement("button");
      chooseBtn.type = "button";
      chooseBtn.className = "btn btn-ghost btn-sm";
      chooseBtn.textContent = "Chọn";
      chooseBtn.addEventListener("click", () => selectLuna(Luna.name));

      footer.append(info, chooseBtn);
      card.append(posterWrap, footer);
      showcase.appendChild(card);

      // 2. Mini Picker Option inside Ticket Form
      const label = document.createElement("label");
      label.className = "Luna-mini-option";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "LunaChoice";
      radio.value = Luna.name;
      if (index === 0) radio.checked = true;

      const miniCard = document.createElement("div");
      miniCard.className = "Luna-mini-card";

      const miniImg = document.createElement("img");
      miniImg.src = Luna.image;
      miniImg.alt = Luna.name;
      miniImg.loading = "lazy";

      const nameBar = document.createElement("div");
      nameBar.className = "Luna-mini-name";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = Luna.name;

      const miniZoom = document.createElement("button");
      miniZoom.type = "button";
      miniZoom.className = "mini-zoom-trigger";
      miniZoom.textContent = "Xem";
      miniZoom.title = `Xem thẻ của ${Luna.name}`;
      miniZoom.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openLightbox(Luna.image, `${Luna.name} — “${Luna.quote}”`, Luna.name);
      });

      nameBar.append(nameSpan, miniZoom);
      miniCard.append(miniImg, nameBar);
      label.append(radio, miniCard);
      LunaPickerGrid.appendChild(label);
    });
  }

  // --- Lightbox ---
  function openLightbox(src, caption, selectCarSole) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCaption.textContent = caption || "";
    lightboxActions.innerHTML = "";

    if (selectCarSole) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold btn-sm";
      btn.textContent = `Chọn ${selectCarSole} đồng hành`;
      btn.addEventListener("click", () => {
        closeLightbox();
        selectLuna(selectCarSole);
      });
      lightboxActions.appendChild(btn);
    }

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // --- Vietnam Timezone & Friday (18:00 - 23:59) Gatekeeping ---
  function getOpenWindowHours() {
    const start = Number.isFinite(CONFIG.OPEN_START_HOUR) ? CONFIG.OPEN_START_HOUR : 18;
    const end = Number.isFinite(CONFIG.OPEN_END_HOUR) ? CONFIG.OPEN_END_HOUR : 23;
    return { start, end };
  }

  function getVietnamNowParts() {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Ho_Chi_Minh",
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const parts = {};
    formatter.formatToParts(now).forEach((p) => {
      if (p.type !== "literal") parts[p.type] = p.value;
    });
    return {
      now,
      weekday: parts.weekday, // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      hour: Number(parts.hour) % 24,
      minute: Number(parts.minute),
      second: Number(parts.second),
      dateStr: `${parts.day}/${parts.month}/${parts.year}`,
    };
  }

  const WEEKDAY_VI = {
    Mon: "Thứ Hai",
    Tue: "Thứ Ba",
    Wed: "Thứ Tư",
    Thu: "Thứ Năm",
    Fri: "Thứ Sáu",
    Sat: "Thứ Bảy",
    Sun: "Chủ Nhật",
  };

  function isWithinFridayWindow(vn) {
    const { start, end } = getOpenWindowHours();
    return vn.weekday === "Fri" && vn.hour >= start && vn.hour <= end;
  }

  function getMsUntilNextOpenVN(vn) {
    const { start } = getOpenWindowHours();
    const dayIndexMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    const currentDay = dayIndexMap[vn.weekday];
    let daysUntil = (5 - currentDay + 7) % 7;
    if (daysUntil === 0 && vn.hour >= start) {
      daysUntil = 7;
    }
    const secondsIntoDay = vn.hour * 3600 + vn.minute * 60 + vn.second;
    const totalSeconds = daysUntil * 86400 + start * 3600 - secondsIntoDay;
    return Math.max(0, totalSeconds * 1000);
  }

  function formatDuration(ms) {
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${days} ngày ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  }

  function canSubmitToday() {
    if (!CONFIG.STRICT_FRIDAY_ONLY) return true;
    const vn = getVietnamNowParts();
    if (isWithinFridayWindow(vn)) return true;
    return Boolean(CONFIG.SHOW_OWNER_TEST_TOGGLE && ownerTestToggle.checked);
  }

  function updateGateUI() {
    const vn = getVietnamNowParts();
    const inWindow = isWithinFridayWindow(vn);
    const strict = Boolean(CONFIG.STRICT_FRIDAY_ONLY);
    const testUnlocked = Boolean(CONFIG.SHOW_OWNER_TEST_TOGGLE && ownerTestToggle.checked);
    const open = !strict || inWindow || testUnlocked;

    // Show or hide owner test toggle
    ownerTestToggleWrap.hidden = !(strict && !inWindow && CONFIG.SHOW_OWNER_TEST_TOGGLE);

    gateBanner.classList.toggle("is-open", open);
    gateBanner.classList.toggle("is-closed", !open);
    headerGatePill.classList.toggle("is-open", open);
    headerGatePill.classList.toggle("is-closed", !open);

    const todayVi = `${WEEKDAY_VI[vn.weekday]} (${vn.dateStr})`;

    if (inWindow) {
      headerGateText.textContent = "Đang mở cổng · 18:00 – 23:59";
      gateBadge.textContent = "CỔNG ĐANG MỞ";
      gateBannerTitle.textContent = `Hôm nay là ${todayVi} — Cổng nhận Vé thông hành đang mở (18:00 – 23:59)`;
      gateBannerDesc.textContent =
        "Hãy điền và gửi tấm vé của bạn trước 23:59 tối nay để Hưu sắp xếp lịch trình và trả đơn vào ngày mai (Thứ Bảy).";
      countdownBox.hidden = true;
    } else if (!strict || testUnlocked) {
      headerGateText.textContent = "Mở cửa";
      gateBadge.textContent = "MỞ CỬA ĐÓN KHÁCH";
      gateBannerTitle.textContent = `Hôm nay là ${todayVi} — Chào mừng bạn đến với【 HƯU — 休 】`;
      gateBannerDesc.textContent =
        "【 HƯU — 休 】nhận đơn vào Thứ Sáu (18:00 – 23:59) và trả đơn vào Thứ bảy.";
      countdownBox.hidden = false;
      countdownValue.textContent = formatDuration(getMsUntilNextOpenVN(vn));
    } else {
      headerGateText.textContent = "Mở 18:00 – 23:59 Thứ Sáu";
      gateBadge.textContent = "ĐANG TẠM KHÓA";
      if (vn.weekday === "Fri" && vn.hour < getOpenWindowHours().start) {
        gateBannerTitle.textContent = `Hôm nay là ${todayVi} — Cổng sẽ mở lúc 18:00 tối nay`;
        gateBannerDesc.textContent =
          "Khung giờ nhận Vé thông hành của Hưu vào Thứ Sáu là từ 18:00 đến 23:59 (giờ Việt Nam). Bạn có thể chuẩn bị sẵn nội dung trên vé từ bây giờ nhé.";
      } else if (vn.weekday === "Sat") {
        gateBannerTitle.textContent = `Hôm nay là ${todayVi} — Ngày Hưu trả đơn`;
        gateBannerDesc.textContent =
          "Thứ Bảy là ngày Hưu trả đơn và bắt đầu những cuộc gặp gỡ trong mộng cảnh. Cổng nhận vé sẽ mở lại vào 18:00 – 23:59 Thứ Sáu tuần tới.";
      } else {
        gateBannerTitle.textContent = `Hôm nay là ${todayVi} — Cổng nhận Vé tạm khép lại`;
        gateBannerDesc.textContent =
          "【 HƯU — 休 】 chỉ mở nhận đăng ký Vé thông hành vào Thứ Sáu hằng tuần từ 18:00 đến 23:59 (trả đơn vào Thứ Bảy). Bạn có thể tham khảo trước và quay lại vào khung giờ này nhé.";
      }
      countdownBox.hidden = false;
      countdownValue.textContent = formatDuration(getMsUntilNextOpenVN(vn));
    }

    submitBtn.disabled = !open || isSubmitting;
    if (!open) {
      submitBtnLabel.textContent = "Nút gửi mở lúc 18:00 – 23:59 Thứ Sáu (GMT+7)";
      submitFootnote.textContent = "Hẹn gặp Sol vào khung giờ 18:00 – 23:59 Thứ Sáu để gửi Vé thông hành giấc mơ.";
    } else if (isSubmitting) {
      submitBtnLabel.textContent = "Đang gửi tấm vé vào cõi mộng…";
    } else {
      submitBtnLabel.textContent = "Gửi Vé Thông Hành Giấc Mơ";
      if (!CONFIG.GOOGLE_SCRIPT_URL) {
        submitFootnote.textContent =
          "Lưu ý cài đặt: Bạn chưa dán link Google Apps Script vào config.js (đang chạy ở chế độ xem thử cục bộ).";
      } else {
        submitFootnote.textContent =
          "Vé của bạn sẽ được ghi nhận ngay và Hưu sẽ nhắn trả đơn qua Facebook vào Thứ Bảy.";
      }
    }
  }

  ownerTestToggle.addEventListener("change", updateGateUI);

  // --- Time range helpers (max 120 minutes) ---
  function parseTimeToMinutes(timeStr) {
    if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return null;
    const [h, m] = timeStr.split(":").map(Number);
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;
    return h * 60 + m;
  }

  function minutesToTimeStr(totalMin) {
    const normalized = ((totalMin % 1440) + 1440) % 1440;
    const h = Math.floor(normalized / 60);
    const m = normalized % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  function formatMinutesVi(totalMin) {
    const hours = Math.floor(totalMin / 60);
    const mins = totalMin % 60;
    if (hours > 0 && mins > 0) return `${hours} tiếng ${mins} phút`;
    if (hours > 0) return `${hours} tiếng`;
    return `${mins} phút`;
  }

  function evaluateTimeRange(startStr, endStr) {
    const startMin = parseTimeToMinutes(startStr);
    const endMin = parseTimeToMinutes(endStr);
    if (startMin === null || endMin === null) {
      return { complete: false, valid: false, diffMinutes: 0, label: "" };
    }
    if (startMin === endMin) {
      return {
        complete: true,
        valid: false,
        diffMinutes: 0,
        label: "0 phút",
        error: "Giờ kết thúc không thể trùng với giờ bắt đầu.",
      };
    }
    const diffMinutes = endMin > startMin ? endMin - startMin : endMin + 1440 - startMin;
    const label = formatMinutesVi(diffMinutes);
    const crossesMidnight = endMin < startMin;
    if (diffMinutes > 120) {
      return {
        complete: true,
        valid: false,
        diffMinutes,
        label,
        crossesMidnight,
        error: `Mỗi phòng kéo dài tối đa 2 tiếng (khoảng bạn chọn đang là ${label}).`,
      };
    }
    return {
      complete: true,
      valid: true,
      diffMinutes,
      label,
      crossesMidnight,
    };
  }

  // --- Conditional Fields Logic ---
  function getFormValues() {
    const roomType = form.querySelector('input[name="roomType"]:checked')?.value || "Phòng Tỉnh Thức";
    const awakeMode = form.querySelector('input[name="awakeMode"]:checked')?.value || "";
    const conversationMode =
      form.querySelector('input[name="conversationMode"]:checked')?.value || "Phòng Chuyện";
    const language =
      form.querySelector('input[name="language"]:checked')?.value || "Tiếng Việt";
    const hdaIntensity =
      form.querySelector('input[name="hdaIntensity"]:checked')?.value || "Hạn chế HĐA";
    const LunaMethod = form.querySelector('input[name="LunaMethod"]:checked')?.value || "specific";
    const specificLuna = form.querySelector('input[name="LunaChoice"]:checked')?.value || "";
    const startTime = startTimeInput.value.trim();
    const endTime = endTimeInput.value.trim();
    const timeInfo = evaluateTimeRange(startTime, endTime);

    return {
      SolName: document.getElementById("SolName").value.trim(),
      facebookLink: document.getElementById("facebookLink").value.trim(),
      startTime,
      endTime,
      timeInfo,
      roomType,
      awakeMode: roomType === "Phòng Tỉnh Thức" ? awakeMode : "",
      dreamContext: dreamContextInput.value.trim(),
      conversationMode,
      language,
      hdaIntensity,
      boundaries: boundariesInput.value.trim(),
      LunaMethod,
      LunaChoice: LunaMethod === "wheel" ? "Bánh xe số phận (Hưu ghép đôi)" : specificLuna,
    };
  }

  function updateConditionalFields() {
    const values = getFormValues();
    const isNormal = values.roomType === "Phòng Thường";
    const isAwake = values.roomType === "Phòng Tỉnh Thức";
    const isTxmt = values.conversationMode.includes("TXTM");

    awakeSubWrap.hidden = !isAwake;
    normalRoomNote.hidden = !isNormal;
    dreamContextWrap.hidden = isNormal;

    if (values.roomType === "Phòng Vô Định Hướng") {
      dreamContextInput.placeholder =
        "Hãy phác họa đôi nét về một khung cảnh bạn nhung nhớ, một thế giới yên tĩnh nơi thời gian ngừng trôi…";
      dreamContextHint.textContent =
        "Không cần kịch bản hay cao trào — chỉ cần những hình ảnh, âm thanh hoặc cảm giác êm đềm bạn muốn chìm vào.";
    } else if (isAwake) {
      dreamContextInput.placeholder =
        "Hãy miêu tả bối cảnh, thời gian, không gian, nhân vật bạn muốn hóa thân hoặc hướng câu chuyện bạn mong muốn…";
      dreamContextHint.textContent =
        "Khoảng trống trên vé là vô tận — Luna sẽ bước vào với tâm thế tờ giấy trắng để đồng hành cùng kịch bản của bạn.";
    }

    boundariesReqMark.hidden = !isTxmt;
    boundariesHint.textContent = isTxmt
      ? "Bắt buộc với Phòng TXTM (Không H): vui lòng vạch rõ giới hạn để đôi bên có một chuyến đi trọn vẹn."
      : "Không bắt buộc với Phòng Chuyện, nhưng bạn vẫn có thể ghi chú điều cần tránh nếu muốn.";

    const specificPill = document.getElementById("specificLunaPill");
    const specificLunaDesc = document.getElementById("specificLunaDesc");
    const methodSpecific = form.querySelector('input[name="LunaMethod"][value="specific"]');
    const methodWheel = form.querySelector('input[name="LunaMethod"][value="wheel"]');
    const isVietnamese = values.language === "Tiếng Việt";

    if (!isVietnamese) {
      if (methodSpecific) methodSpecific.disabled = true;
      if (methodWheel) methodWheel.checked = true;
      if (specificPill) specificPill.classList.add("is-disabled");
      if (specificLunaDesc) {
        specificLunaDesc.textContent = "Đang khóa — chỉ dành cho phòng tiếp bằng Tiếng Việt";
      }
      LunaPickerWrap.hidden = true;
      wheelNote.hidden = false;
      wheelNote.innerHTML = "";
      const lead = document.createTextNode("Với phòng tiếp chuyện bằng ");
      const langStrong = document.createElement("strong");
      langStrong.textContent = values.language;
      const mid = document.createTextNode(", Hưu tự động chuyển sang hình thức ");
      const wheelStrong = document.createElement("strong");
      wheelStrong.textContent = "Bánh xe số phận";
      const tail = document.createTextNode(
        " để duyên phận sắp đặt vị Luna đồng hành phù hợp nhất cho bạn. (Nếu muốn tự chọn Luna cụ thể, vui lòng chọn Tiếng Việt ở Mục IV.)"
      );
      wheelNote.append(lead, langStrong, mid, wheelStrong, tail);
    } else {
      if (methodSpecific) methodSpecific.disabled = false;
      if (specificPill) specificPill.classList.remove("is-disabled");
      if (specificLunaDesc) {
        specificLunaDesc.textContent = "Chỉ dành cho phòng tiếp bằng Tiếng Việt (tùy duyên phận & lịch của Luna)";
      }
      const isWheel = values.LunaMethod === "wheel";
      LunaPickerWrap.hidden = isWheel;
      wheelNote.hidden = !isWheel;
      wheelNote.innerHTML = "";
      const lead = document.createTextNode("Bạn đã chọn ");
      const wheelStrong = document.createElement("strong");
      wheelStrong.textContent = "Bánh xe số phận";
      const tail = document.createTextNode(
        " — dựa trên giấc mơ và nhịp điệu của bạn, Hưu sẽ se duyên vị Luna phù hợp nhất và trả đơn vào Thứ Bảy."
      );
      wheelNote.append(lead, wheelStrong, tail);
    }
  }

  // --- Live Boarding Pass Preview ---
  function updateLivePreview() {
    const v = getFormValues();
    document.getElementById("previewStartTime").textContent = v.startTime || "…………";
    document.getElementById("previewEndTime").textContent = v.endTime || "…………";

    const previewDuration = document.getElementById("previewDuration");
    timeDurationStatus.classList.remove("is-valid", "is-invalid");
    if (!v.timeInfo.complete) {
      previewDuration.textContent = "Tối đa 2 tiếng";
      timeDurationStatus.innerHTML =
        "Lưu ý: Mỗi phòng kéo dài <strong>tối đa 2 tiếng</strong> (hỗ trợ khung giờ qua nửa đêm, ví dụ 23:00 → 01:00).";
    } else if (v.timeInfo.valid) {
      const midnightNote = v.timeInfo.crossesMidnight ? " (qua nửa đêm)" : "";
      previewDuration.textContent = v.timeInfo.label;
      timeDurationStatus.classList.add("is-valid");
      timeDurationStatus.textContent = `Thời lượng đã chọn: ${v.timeInfo.label}${midnightNote} — hợp lệ (tối đa 2 tiếng).`;
    } else {
      previewDuration.textContent = v.timeInfo.label || "Chưa hợp lệ";
      timeDurationStatus.classList.add("is-invalid");
      timeDurationStatus.textContent = v.timeInfo.error;
    }

    document.getElementById("previewSol").textContent = v.SolName || "Chưa điền tên";
    document.getElementById("previewRoom").textContent = v.roomType;

    const previewAwakeRow = document.getElementById("previewAwakeRow");
    if (v.roomType === "Phòng Tỉnh Thức") {
      previewAwakeRow.hidden = false;
      document.getElementById("previewAwake").textContent = v.awakeMode;
    } else {
      previewAwakeRow.hidden = true;
    }

    document.getElementById("previewMode").textContent = v.conversationMode;
    document.getElementById("previewLanguage").textContent = v.language;
    document.getElementById("previewHda").textContent = v.hdaIntensity;
    document.getElementById("previewLuna").textContent = v.LunaChoice || "Chưa chọn Luna";

    const previewContext = document.getElementById("previewContext");
    if (v.roomType === "Phòng Thường") {
      previewContext.textContent = "Để trống (Phòng Thường không cần phác họa bối cảnh)";
    } else {
      previewContext.textContent = v.dreamContext || "Khoảng trống đang chờ được dệt nên…";
    }
  }

  // --- Validation ---
  function clearErrors() {
    form.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
  }

  function isValidFacebookUrl(raw) {
    if (!raw) return false;
    const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const url = new URL(candidate);
      const host = url.hostname.toLowerCase();
      return (
        host === "facebook.com" ||
        host.endsWith(".facebook.com") ||
        host === "fb.com" ||
        host.endsWith(".fb.com") ||
        host === "fb.me"
      );
    } catch {
      return false;
    }
  }

  function normalizeUrl(raw) {
    return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  }

  function validateForm(values) {
    clearErrors();
    let valid = true;
    let firstErrorEl = null;

    const markError = (id, msg, focusEl) => {
      const errEl = document.getElementById(`err-${id}`);
      if (errEl) errEl.textContent = msg;
      if (!firstErrorEl && focusEl) firstErrorEl = focusEl;
      valid = false;
    };

    if (!values.SolName) {
      markError("SolName", "Vui lòng cho Hưu biết tên hoặc biệt danh của bạn.", document.getElementById("SolName"));
    }

    if (!values.facebookLink) {
      markError("facebookLink", "Vui lòng nhập link Facebook để Hưu trả đơn vào Thứ Bảy.", document.getElementById("facebookLink"));
    } else if (!isValidFacebookUrl(values.facebookLink)) {
      markError(
        "facebookLink",
        "Link chưa đúng định dạng Facebook (ví dụ: https://www.facebook.com/ten.cua.ban).",
        document.getElementById("facebookLink")
      );
    }

    if (!values.startTime) {
      markError("startTime", "Vui lòng chọn thời gian bắt đầu trên vé.", startTimeInput);
    }

    if (!values.endTime) {
      markError("endTime", "Vui lòng chọn thời gian kết thúc trên vé.", endTimeInput);
    } else if (values.startTime && !values.timeInfo.valid) {
      markError("endTime", values.timeInfo.error, endTimeInput);
    }

    if (values.roomType !== "Phòng Thường" && !values.dreamContext) {
      markError(
        "dreamContext",
        "Vui lòng phác họa đôi nét về bối cảnh giấc mơ trên vé của bạn.",
        dreamContextInput
      );
    }

    if (values.conversationMode.includes("TXTM") && !values.boundaries) {
      markError(
        "boundaries",
        "Với Phòng TXTM (Không H), vui lòng vạch rõ giới hạn của bạn trước khi bước vào.",
        boundariesInput
      );
    }

    if (values.LunaMethod === "specific" && !values.LunaChoice) {
      markError("LunaChoice", "Vui lòng chọn một vị Luna đồng hành.", LunaPickerGrid);
    }

    if (firstErrorEl && typeof firstErrorEl.focus === "function") {
      firstErrorEl.focus();
    }

    return valid;
  }

  // --- Submit Handler ---
  async function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmitToday() || isSubmitting) return;

    const values = getFormValues();
    if (!validateForm(values)) return;

    const payload = {
      anamName: values.SolName,
      facebookLink: normalizeUrl(values.facebookLink),
      startTime: values.startTime,
      endTime: values.endTime,
      durationLabel: values.timeInfo.label,
      roomType: values.roomType,
      awakeMode: values.awakeMode || "-",
      conversationMode: values.conversationMode,
      language: values.language,
      hdaIntensity: values.hdaIntensity,
      boundaries: values.boundaries || "Không ghi chú thêm",
      caraChoice: values.LunaChoice,
      dreamContext:
        values.roomType === "Phòng Thường"
          ? "Không yêu cầu (Phòng Thường)"
          : values.dreamContext,
    };

    isSubmitting = true;
    updateGateUI();

    try {
      const endpoint = (CONFIG.GOOGLE_SCRIPT_URL || "").trim();
      let modeNote = "";

     if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          mode: "no-cors",
          body: new URLSearchParams(payload),
        });
      } else {
        // Mô phỏng độ trễ nhẹ khi chưa gắn URL Apps Script
        await new Promise((r) => setTimeout(r, 450));
        modeNote =
          " (Bản xem thử cục bộ — dữ liệu chưa gửi lên Google Sheet vì config.js chưa có GOOGLE_SCRIPT_URL.)";
      }

      showSuccessCard(payload, modeNote);
    } catch (err) {
      submitFootnote.textContent = `Có lỗi khi gửi đơn: ${err.message}. Vui lòng thử lại sau ít phút.`;
      submitFootnote.style.color = "var(--danger)";
    } finally {
      isSubmitting = false;
      updateGateUI();
    }
  }

  function showSuccessCard(payload, modeNote) {
    boardingPass.hidden = true;
    ticketSuccessCard.hidden = false;

    const summaryEl = document.getElementById("successSummaryText");
    summaryEl.textContent =
      `Hưu đã tiếp nhận Vé thông hành của ${payload.anamName}. Hẹn bạn vào Thứ Bảy, Hưu sẽ nhắn tin trả đơn qua Facebook bạn đã để lại.` +
      (modeNote || "");

    successMetaBox.innerHTML = "";
    const rows = [
      ["Sol", payload.anamName],
      ["Facebook", payload.facebookLink],
      ["Khung giờ", `${payload.startTime} ⟶ ${payload.endTime} (${payload.durationLabel})`],
      ["Cõi phòng", payload.awakeMode !== "-" ? `${payload.roomType} (${payload.awakeMode})` : payload.roomType],
      ["Hình thức", payload.conversationMode],
      ["Ngôn ngữ", payload.language],
      ["Cường độ HĐA", payload.hdaIntensity],
      ["Luna", payload.caraChoice],
    ];
    rows.forEach(([k, val]) => {
      const line = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = `${k}: `;
      const span = document.createElement("span");
      span.textContent = val;
      line.append(strong, span);
      successMetaBox.appendChild(line);
    });

    ticketSuccessCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  newTicketBtn.addEventListener("click", () => {
    form.reset();
    clearErrors();
    updateConditionalFields();
    updateLivePreview();
    ticketSuccessCard.hidden = true;
    boardingPass.hidden = false;
    submitFootnote.style.color = "";
    updateGateUI();
  });

  // --- Zoomable standalone images ---
  document.querySelectorAll(".zoomable-img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.src, img.dataset.caption || img.alt));
  });

  // --- Quick duration chips (+30p, +1g, +1g30, +2g) ---
  document.querySelectorAll(".duration-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const addMins = Number(chip.dataset.minutes);
      if (!startTimeInput.value) {
        startTimeInput.value = "21:00";
      }
      const startMin = parseTimeToMinutes(startTimeInput.value);
      if (startMin !== null) {
        endTimeInput.value = minutesToTimeStr(startMin + addMins);
        document.getElementById("err-startTime").textContent = "";
        document.getElementById("err-endTime").textContent = "";
        updateLivePreview();
      }
    });
  });

  // --- Bind form live events ---
  form.addEventListener("input", updateLivePreview);
  form.addEventListener("change", () => {
    updateConditionalFields();
    updateLivePreview();
  });
  form.addEventListener("submit", handleSubmit);

  // --- Welcome Threshold + Randomized Instant Background Music ---
  function initDreamThresholdAndMusic() {
    const audio = document.getElementById("bgMusic");
    const threshold = document.getElementById("dreamThreshold");
    const enterBtn = document.getElementById("enterHuuBtn");
    const tracks = Array.isArray(DATA.musicTracks) && DATA.musicTracks.length
      ? DATA.musicTracks
      : ["assets/audio/ambient-dream.aac"];

    const STORAGE_KEY = "huu_last_track_idx";
    function readLastTrackIdx() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw === null) return null;
        const parsed = Number(raw);
        return Number.isInteger(parsed) && parsed >= 0 && parsed < tracks.length ? parsed : null;
      } catch {
        return null;
      }
    }

    function saveLastTrackIdx(idx) {
      try {
        localStorage.setItem(STORAGE_KEY, String(idx));
      } catch {
        // Ignore storage errors in private mode
      }
    }

    function pickInitialTrackIdx() {
      if (tracks.length <= 1) return 0;
      const lastIdx = readLastTrackIdx();
      if (lastIdx === null) {
        return Math.floor(Math.random() * tracks.length);
      }
      const others = [];
      for (let i = 0; i < tracks.length; i++) {
        if (i !== lastIdx) others.push(i);
      }
      return others[Math.floor(Math.random() * others.length)];
    }

    let currentTrackIdx = pickInitialTrackIdx();

    function loadTrack(idx) {
      if (!audio) return;
      currentTrackIdx = idx;
      saveLastTrackIdx(idx);
      audio.src = tracks[currentTrackIdx];
      audio.load();
    }

    function pickNextRandomTrackIdx() {
      if (tracks.length <= 1) return 0;
      const others = [];
      for (let i = 0; i < tracks.length; i++) {
        if (i !== currentTrackIdx) others.push(i);
      }
      return others[Math.floor(Math.random() * others.length)];
    }

    if (audio) {
      audio.volume = 0.55;
      audio.loop = false;
      audio.muted = false;
      loadTrack(currentTrackIdx);

      audio.addEventListener("ended", () => {
        loadTrack(pickNextRandomTrackIdx());
        playAudioNow();
      });
    }

    function playAudioNow() {
      if (!audio) return;
      try {
        const p = audio.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {
        // Ignore if browser rejects before gesture
      }
    }

    // Attempt immediate autoplay in case browser already permits sound
    playAudioNow();

    if (!threshold) return;

    let entered = false;
    function enterDream() {
      if (entered) return;
      entered = true;

      // Call play() synchronously inside user gesture so sound starts immediately
      playAudioNow();

      threshold.classList.add("is-leaving");
      document.body.classList.remove("is-threshold-locked");
      setTimeout(() => {
        threshold.hidden = true;
      }, 880);
    }

    threshold.addEventListener("click", enterDream);
    if (enterBtn) {
      enterBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        enterDream();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (!entered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        enterDream();
      }
    });
  }

  // --- Glowing Stardust on Form Input Keystrokes ---
  function initTypingStardust() {
    const canvas = document.getElementById("stardustCanvas");
    if (!canvas || !form) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const STAR_COLORS = ["#fff8e7", "#ecd5ad", "#d9be92", "#f3cad3", "#cfe2ff"];
    const particles = [];
    let rafId = null;

    function getSpawnOrigin(target) {
      const rect = target.getBoundingClientRect();
      if (target.tagName === "TEXTAREA") {
        const val = target.value || "";
        const caret = typeof target.selectionStart === "number" ? target.selectionStart : val.length;
        const linesBefore = val.slice(0, caret).split("\n");
        const lastLine = linesBefore[linesBefore.length - 1] || "";
        const approxX = Math.min(rect.right - 18, rect.left + 18 + (lastLine.length % 48) * 7.5);
        const approxY = Math.min(rect.bottom - 12, rect.top + 20 + (linesBefore.length - 1) * 20);
        return { x: approxX, y: approxY };
      }
      if (target.tagName === "INPUT" && (target.type === "text" || target.type === "url")) {
        const val = target.value || "";
        const caret = typeof target.selectionStart === "number" ? target.selectionStart : val.length;
        const approxX = Math.min(rect.right - 18, rect.left + 16 + Math.min(caret, 36) * 7.2);
        const approxY = rect.top + rect.height * 0.55;
        return { x: approxX, y: approxY };
      }
      return {
        x: rect.left + rect.width * (0.25 + Math.random() * 0.5),
        y: rect.top + rect.height * 0.5,
      };
    }

    function spawnStardust(x, y, count) {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.35 + Math.random() * 0.95,
          gravity: 0.032 + Math.random() * 0.03,
          swayAmp: 0.25 + Math.random() * 0.45,
          swayFreq: 0.05 + Math.random() * 0.05,
          size: 1.2 + Math.random() * 2.1,
          sparkle: Math.random() < 0.42,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          age: 0,
          maxAge: 55 + Math.random() * 42,
        });
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function drawSparkle(p, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.size * 5;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      if (p.sparkle) {
        const arm = p.size * 2.8;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(p.x - arm, p.y);
        ctx.lineTo(p.x + arm, p.y);
        ctx.moveTo(p.x, p.y - arm);
        ctx.lineTo(p.x, p.y + arm);
        ctx.stroke();
      }
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += 1;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.x += p.vx + Math.sin(p.age * p.swayFreq) * p.swayAmp;
        p.y += p.vy;

        const progress = p.age / p.maxAge;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
        drawSparkle(p, Math.max(0, alpha * 0.92));
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    form.addEventListener("input", (e) => {
      const target = e.target;
      if (!target || (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA")) return;
      const origin = getSpawnOrigin(target);
      spawnStardust(origin.x, origin.y, 6);
    });

    form.addEventListener("change", (e) => {
      const target = e.target;
      if (!target || target.type !== "radio") return;
      const holder = target.closest("label") || target;
      const origin = getSpawnOrigin(holder);
      spawnStardust(origin.x, origin.y, 9);
    });
  }

  // --- Init ---
  renderRooms();
  renderModes();
  renderGallery();
  renderLunas();
  updateConditionalFields();
  updateLivePreview();
  updateGateUI();
  setInterval(updateGateUI, 1000);
  initDreamThresholdAndMusic();
  initTypingStardust();
})();
// --- Hiệu ứng tuyết rơi Giáng Sinh ---
  (function initNoelSnow() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const snowCanvas = document.createElement("canvas");
    snowCanvas.className = "noel-snow-canvas";
    document.body.appendChild(snowCanvas);

    const ctx = snowCanvas.getContext("2d");
    if (!ctx) return;

    let w = (snowCanvas.width = window.innerWidth);
    let h = (snowCanvas.height = window.innerHeight);
    window.addEventListener("resize", () => {
      w = snowCanvas.width = window.innerWidth;
      h = snowCanvas.height = window.innerHeight;
    });

    const flakeCount = w < 640 ? 32 : 55;
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.2,
      vy: 0.35 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.35,
      sway: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.5,
    }));

    function drawSnow() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.sway += 0.015;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.sway) * 0.25;

        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x > w + 6) f.x = -6;
        if (f.x < -6) f.x = w + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(drawSnow);
    }
    drawSnow();
  })();
// --- Trang trí Cây thông Noel ánh kim thực tế & Nền tối sâu (Chuẩn ảnh mẫu) ---
  (function initAllNoelDecorations() {
    function createRealisticTreeHtml(uid) {
      // Tạo các nhánh lá kim xù tự nhiên theo từng tầng để giống cây thật
      const branches = [];
      const tiers = 16;
      for (let t = 0; t < tiers; t++) {
        const progress = t / (tiers - 1);
        const y = 30 + progress * 108;
        const halfWidth = 8 + progress * 56;
        const needlesCount = 7 + Math.floor(progress * 14);
        for (let n = 0; n < needlesCount; n++) {
          const ratio = needlesCount === 1 ? 0 : (n / (needlesCount - 1)) * 2 - 1;
          const x = 100 + ratio * halfWidth;
          const droop = Math.abs(ratio) * 6 + (n % 2) * 2.5;
          const len = 7 + progress * 5;
          const angle = ratio * 38;
          const isInner = Math.abs(ratio) < 0.45;
          const strokeColor = isInner ? "#f7dca1" : n % 2 === 0 ? "#8c7a53" : "#4a5943";
          const opacity = isInner ? 0.85 : 0.72;
          branches.push(
            `<path d="M${x.toFixed(1)} ${y.toFixed(1)} Q${(x + ratio * 4).toFixed(1)} ${(y + droop * 0.6).toFixed(1)} ${(x + Math.sin((angle * Math.PI) / 180) * len).toFixed(1)} ${(y + droop + 4).toFixed(1)}" stroke="${strokeColor}" stroke-width="${(1.5 + progress * 0.7).toFixed(1)}" stroke-linecap="round" opacity="${opacity}"/>`
          );
        }
      }

      // Tạo hàng trăm đốm đèn vàng li ti ấm áp len lỏi trong tán thông
      const lights = [];
      for (let i = 0; i < 68; i++) {
        const p = (i * 0.6180339) % 1;
        const row = i / 68;
        const ly = 32 + row * 106;
        const maxW = 5 + row * 50;
        const lx = 100 + (p * 2 - 1) * maxW;
        const r = i % 5 === 0 ? 2.1 : i % 2 === 0 ? 1.4 : 1.0;
        const color = i % 3 === 0 ? "#fff9e6" : "#ffd678";
        const cls = i % 3 === 0 ? "noel-bauble-1" : i % 3 === 1 ? "noel-bauble-2" : "";
        lights.push(`<circle class="${cls}" cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="${r}" fill="${color}"/>`);
      }

      return `
      <div class="noel-divider-row">
        <span class="noel-line-left"></span>
        <div class="noel-glow-tree-box">
          <svg width="164" height="136" viewBox="0 0 200 165" fill="none" style="display:block;margin:0 auto;">
            <defs>
              <!-- Hào quang vàng ấm rực rỡ tỏa từ lõi cây -->
              <radialGradient id="core-aura-${uid}" cx="50%" cy="56%" r="50%">
                <stop offset="0%" stop-color="#ffe7a8" stop-opacity="0.72"/>
                <stop offset="38%" stop-color="#d49e48" stop-opacity="0.32"/>
                <stop offset="75%" stop-color="#5e431c" stop-opacity="0.08"/>
                <stop offset="100%" stop-color="#0b0e12" stop-opacity="0"/>
              </radialGradient>

              <!-- Nền tuyết trắng xốp đọng dưới chân cây -->
              <radialGradient id="snow-base-${uid}" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f5efe6" stop-opacity="0.95"/>
                <stop offset="55%" stop-color="#a89f91" stop-opacity="0.55"/>
                <stop offset="85%" stop-color="#3b3834" stop-opacity="0.18"/>
                <stop offset="100%" stop-color="#0b0e12" stop-opacity="0"/>
              </radialGradient>

              <!-- Hộp quà đỏ nhung & vàng đồng -->
              <linearGradient id="box-red-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#d9534f"/>
                <stop offset="100%" stop-color="#6e1919"/>
              </linearGradient>
              <linearGradient id="box-gold-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f2d291"/>
                <stop offset="100%" stop-color="#8a6224"/>
              </linearGradient>

              <filter id="soft-bloom-${uid}" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.2" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <!-- Quầng hào quang lõi cây & nền tuyết chân cây -->
            <ellipse cx="100" cy="88" rx="82" ry="72" fill="url(#core-aura-${uid})"/>
            <ellipse cx="100" cy="154" rx="86" ry="11" fill="url(#snow-base-${uid})"/>

            <!-- Khối bóng tối tán cây tạo độ dày 3D -->
            <polygon points="100,26 42,142 158,142" fill="#181f17" opacity="0.88"/>

            <!-- Các lớp cành lá kim xù phủ ánh vàng -->
            <g>${branches.join("")}</g>

            <!-- Dải ánh sáng vàng quấn quanh thân cây -->
            <path d="M76 56 Q100 66 124 57" stroke="#ffe7a8" stroke-width="1.4" stroke-opacity="0.65" fill="none" filter="url(#soft-bloom-${uid})"/>
            <path d="M62 84 Q100 97 138 85" stroke="#ffe7a8" stroke-width="1.6" stroke-opacity="0.65" fill="none" filter="url(#soft-bloom-${uid})"/>
            <path d="M48 113 Q100 129 152 114" stroke="#ffe7a8" stroke-width="1.8" stroke-opacity="0.65" fill="none" filter="url(#soft-bloom-${uid})"/>

            <!-- Hàng chục đốm đèn vàng li ti tỏa sáng -->
            <g filter="url(#soft-bloom-${uid})">${lights.join("")}</g>

            <!-- Cụm hộp quà nhỏ xếp quanh gốc cây trên nền tuyết -->
            <!-- Bên trái -->
            <rect x="40" y="140" width="14" height="12" rx="1" fill="url(#box-red-${uid})" stroke="#f7e1b5" stroke-width="0.5"/>
            <line x1="47" y1="140" x2="47" y2="152" stroke="#f7e1b5" stroke-width="1.2"/>
            <rect x="55" y="137" width="15" height="15" rx="1" fill="url(#box-gold-${uid})" stroke="#fff3d6" stroke-width="0.5"/>
            <line x1="62.5" y1="137" x2="62.5" y2="152" stroke="#851d24" stroke-width="1.3"/>
            <line x1="55" y1="144" x2="70" y2="144" stroke="#851d24" stroke-width="1.3"/>
            <rect x="72" y="143" width="11" height="9" rx="1" fill="url(#box-red-${uid})"/>

            <!-- Bên phải -->
            <rect x="118" y="142" width="12" height="10" rx="1" fill="url(#box-gold-${uid})"/>
            <rect x="131" y="138" width="16" height="14" rx="1" fill="url(#box-red-${uid})" stroke="#f7e1b5" stroke-width="0.5"/>
            <line x1="139" y1="138" x2="139" y2="152" stroke="#f7e1b5" stroke-width="1.3"/>
            <line x1="131" y1="145" x2="147" y2="145" stroke="#f7e1b5" stroke-width="1.3"/>
            <rect x="148" y="141" width="13" height="11" rx="1" fill="url(#box-gold-${uid})" stroke="#fff3d6" stroke-width="0.5"/>
            <line x1="154.5" y1="141" x2="154.5" y2="152" stroke="#851d24" stroke-width="1.2"/>

            <!-- Ngôi sao đỉnh cây tỏa sáng trắng vàng -->
            <g class="noel-star-pulse" filter="url(#soft-bloom-${uid})">
              <circle cx="100" cy="18" r="14" fill="#fff7d6" opacity="0.48"/>
              <polygon points="100,5 103.2,13.5 112.5,14.2 105.4,19.8 107.6,28.5 100,23.5 92.4,28.5 94.6,19.8 87.5,14.2 96.8,13.5"
                fill="#fffdf5" stroke="#ffe19c" stroke-width="0.6"/>
            </g>
          </svg>
        </div>
        <span class="noel-line-right"></span>
      </div>`;
    }

    // 1. Màn 1 (Nền tối sâu + Bố cục chuẩn ảnh mẫu)
    const thresholdCard = document.querySelector(".threshold-card");
    if (thresholdCard) {
      const topLabel = thresholdCard.querySelector(".threshold-label, .eyebrow");
      if (topLabel) {
        topLabel.textContent = "MÙA GIÁNG SINH AN LÀNH";
      } else {
        const label = document.createElement("p");
        label.className = "noel-top-subtitle";
        label.textContent = "MÙA GIÁNG SINH AN LÀNH";
      thresholdCard.prepend(label);
    }

    const titleEl = thresholdCard.querySelector(".threshold-title");
    if (titleEl) {
      const treeDivider = document.createElement("div");
      treeDivider.className = "noel-m1-tree-holder";
      treeDivider.innerHTML = createRealisticTreeHtml("m1");
      titleEl.insertAdjacentElement("afterend", treeDivider);
    }
  }

  // 2. Giao diện chính (Hero)
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    const heroTitle = heroContent.querySelector("h1, .hero-title");
    if (heroTitle) {
      const heroDivider = document.createElement("div");
      heroDivider.className = "noel-hero-tree-holder";
      heroDivider.innerHTML = createRealisticTreeHtml("hero");
      heroTitle.insertAdjacentElement("afterend", heroDivider);
    }
  }

  // 3. Huy hiệu Giáng Sinh trên Vé Thông Hành
  const passStamp = document.querySelector(".pass-stamp");
  if (passStamp) passStamp.textContent = "🎄 NOEL · VÉ MỘNG";
})();
