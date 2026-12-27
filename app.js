// ============================================================
// Ứng dụng ôn thi Toán 12 — cô Nguyễn Thị Thuý
// Các chế độ: Bài giảng | Luyện tập | Làm bài | Trình chiếu
// Dữ liệu đề nằm trong data.js (mảng window.EXAMS)
// Dạng câu: mcq (nhiều phương án) | tf (đúng/sai)
//           short (trả lời ngắn) | essay (tự luận)
// Chấm điểm: Phần I mỗi câu 0,25; Phần II đúng 1/2/3/4 ý được
// 0,1/0,25/0,5/1; Phần III mỗi câu 0,5; Phần IV tự luận do
// giáo viên chấm (mỗi câu 1 điểm).
// ============================================================

(function () {
  "use strict";

  var app = document.getElementById("app");
  var LETTERS = ["A", "B", "C", "D"];
  var TF_LETTERS = ["a", "b", "c", "d"];
  var timerId = null;

  // ---------- Tiện ích ----------
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function boDau(s) {
    return String(s || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d").replace(/Đ/g, "D")
      .toLowerCase();
  }

  function typeset() {
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise([app]).catch(function () {});
    }
  }

  function findExam(id) {
    for (var i = 0; i < window.EXAMS.length; i++) {
      if (window.EXAMS[i].id === id) return window.EXAMS[i];
    }
    return null;
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function qType(q) { return q.type || "mcq"; }

  function qLabel(q, idx) {
    if (q.phan && q.so) return "Phần " + q.phan + " · Câu " + q.so;
    return "Câu " + (idx + 1);
  }

  function partHeading(phan, exam) {
    var names = {
      "I": "PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN",
      "II": "PHẦN II. TRẮC NGHIỆM ĐÚNG – SAI",
      "III": "PHẦN III. TRẮC NGHIỆM TRẢ LỜI NGẮN",
      "IV": "PHẦN IV. TỰ LUẬN"
    };
    if (!names[phan]) return "PHẦN " + phan;
    var pts;
    if (exam) {
      var auto = exam.questions.reduce(function (s, q) { return s + maxScore(q); }, 0);
      pts = phan === "IV"
        ? Math.max(0, Math.round((10 - auto) * 100) / 100)
        : exam.questions.filter(function (q) { return q.phan === phan; })
            .reduce(function (s, q) { return s + maxScore(q); }, 0);
    }
    return names[phan] + (pts !== undefined ? " (" + fmtDiem(pts) + " điểm)" : "");
  }

  // Chuẩn hóa đáp án trả lời ngắn: bỏ khoảng trắng, phẩy -> chấm
  function chuanHoaSo(s) {
    return String(s == null ? "" : s).trim().replace(/\s+/g, "").replace(/,/g, ".");
  }

  function shortCorrect(q, val) {
    var a = chuanHoaSo(val), b = chuanHoaSo(q.dapAn);
    if (!a) return false;
    var na = parseFloat(a), nb = parseFloat(b);
    if (!isNaN(na) && !isNaN(nb) && /^-?\d*\.?\d+$/.test(a)) {
      return Math.abs(na - nb) < 1e-9;
    }
    return a.toLowerCase() === b.toLowerCase();
  }

  // Điểm tối đa của một câu (phần tự luận trả về 0 vì giáo viên chấm).
  // Câu có trường diem riêng (ví dụ đề Phú Thọ Phần I mỗi câu 0,35)
  // thì dùng diem đó thay cho thang mặc định.
  function maxScore(q) {
    var t = qType(q);
    if (t === "essay") return 0;
    if (typeof q.diem === "number") return q.diem;
    if (t === "mcq") return 0.25;
    if (t === "tf") return typeof q.diemY === "number" ? q.diemY * q.statements.length : 1;
    if (t === "short") return 0.5;
    return 0;
  }

  // Chấm một câu theo bài làm: mcq -> số, tf -> mảng bool/null,
  // short -> chuỗi, essay -> chuỗi (không chấm tự động)
  function scoreQuestion(q, ans) {
    var t = qType(q);
    if (t === "mcq") return ans === q.answer ? maxScore(q) : 0;
    if (t === "short") return shortCorrect(q, ans) ? maxScore(q) : 0;
    if (t === "tf") {
      if (!ans) return 0;
      var dung = 0;
      q.statements.forEach(function (st, i) { if (ans[i] === st.answer) dung++; });
      // Đề GDTX có thể chấm tuyến tính theo ý (trường diemY, ví dụ 0,25/ý)
      if (typeof q.diemY === "number") return dung * q.diemY;
      // Thang 0 / 0,1 / 0,25 / 0,5 / 1 cho câu 1 điểm, tỉ lệ theo diem nếu khác
      return ([0, 0.1, 0.25, 0.5, 1][dung] || 0) * maxScore(q);
    }
    return 0;
  }

  function fmtDiem(x) {
    return (Math.round(x * 100) / 100).toString().replace(".", ",");
  }

  // ---------- Hiển thị từng dạng câu ----------
  function optionsHTML(q, opts) {
    var html = '<div class="options">';
    q.options.forEach(function (opt, i) {
      var cls = "option";
      if (opts.reveal && i === q.answer) cls += " correct";
      else if (opts.reveal && opts.selected === i && i !== q.answer) cls += " wrong";
      else if (!opts.reveal && opts.selected === i) cls += " selected";
      html += '<button type="button" class="' + cls + '"' +
        (opts.disabled ? " disabled" : "") +
        (opts.onClickAttr ? " " + opts.onClickAttr + '="' + i + '"' : "") +
        '><span class="opt-letter">' + LETTERS[i] + "</span><span>" + opt + "</span></button>";
    });
    return html + "</div>";
  }

  // Ý đúng/sai. opts: {answers:[bool|null], reveal, disabled, attrPrefix}
  function tfHTML(q, opts) {
    var html = '<div class="tf-list">';
    q.statements.forEach(function (st, i) {
      var ans = opts.answers ? opts.answers[i] : null;
      var rowCls = "tf-row";
      if (opts.reveal && ans !== null && ans !== undefined) {
        rowCls += ans === st.answer ? " tf-ok" : " tf-no";
      }
      html += '<div class="' + rowCls + '">' +
        '<div class="tf-text"><b>' + TF_LETTERS[i] + ")</b> " + st.text + "</div>" +
        '<div class="tf-btns">';
      [true, false].forEach(function (val) {
        var cls = "tf-btn" + (val ? " tf-true" : " tf-false");
        if (ans === val) cls += " selected";
        if (opts.reveal && st.answer === val) cls += " correct";
        if (opts.reveal && ans === val && ans !== st.answer) cls += " wrong";
        html += '<button type="button" class="' + cls + '"' +
          (opts.disabled ? " disabled" : "") +
          (opts.attrPrefix ? " " + opts.attrPrefix + '="' + i + ":" + (val ? 1 : 0) + '"' : "") +
          ">" + (val ? "Đúng" : "Sai") + "</button>";
      });
      html += "</div></div>";
    });
    return html + "</div>";
  }

  function shortHTML(q, opts) {
    // opts: {value, reveal, disabled, inputId, checkId}
    var html = '<div class="short-row"><label>Đáp án của em:</label>' +
      '<input type="text" class="short-input" id="' + opts.inputId + '" value="' +
      esc(opts.value || "") + '" placeholder="Nhập đáp số" autocomplete="off"' +
      (opts.disabled ? " disabled" : "") + ">";
    if (opts.checkId) {
      html += '<button type="button" class="btn btn-baigiang" id="' + opts.checkId + '">Kiểm tra</button>';
    }
    html += "</div>";
    if (opts.reveal) {
      html += '<div class="answer-box">Đáp số đúng: <b>' + esc(q.dapAn) + "</b></div>";
    }
    return html;
  }

  function essayHTML(opts) {
    // opts: {value, disabled, areaId}
    return '<textarea class="essay-area" id="' + opts.areaId + '" rows="6" ' +
      'placeholder="Viết bài làm của em vào đây (phần tự luận do cô chấm)..."' +
      (opts.disabled ? " disabled" : "") + ">" + esc(opts.value || "") + "</textarea>";
  }

  function answerHeadHTML(q) {
    var t = qType(q);
    if (t === "mcq") return "Đáp án đúng: " + LETTERS[q.answer];
    if (t === "tf") {
      return "Đáp án: " + q.statements.map(function (st, i) {
        return TF_LETTERS[i] + ") " + (st.answer ? "Đúng" : "Sai");
      }).join(" · ");
    }
    if (t === "short") return "Đáp số: " + esc(q.dapAn);
    return "Đáp án: " + (q.dapAn || "");
  }

  function giaiThichHTML(q) {
    if (q.giaiThich) return '<div class="fb-body">' + q.giaiThich + "</div>";
    return '<div class="fb-body note-thieu-loigiai">Lời giải chi tiết sẽ được bổ sung. ' +
      "Các em xem đáp án chi tiết trong file PDF “Xem đáp án” ở trang chủ nhé.</div>";
  }

  function solutionBoxHTML(q, head) {
    return '<div class="feedback ok"><div class="fb-head">' +
      (head || answerHeadHTML(q)) + "</div>" + giaiThichHTML(q) + "</div>";
  }

  // Thân câu hỏi ở trạng thái xem đáp án (Bài giảng / Trình chiếu)
  function revealBodyHTML(q) {
    var t = qType(q);
    if (t === "mcq") return optionsHTML(q, { reveal: true, disabled: true });
    if (t === "tf") {
      return tfHTML(q, {
        answers: q.statements.map(function (st) { return st.answer; }),
        reveal: true, disabled: true
      });
    }
    return "";
  }

  function topBar(exam, modeName, rightHTML) {
    return '<div class="top-bar"><div>' +
      '<a href="#/" class="back-link">← Trang chủ</a>' +
      '<span class="mode-title">' + esc(modeName) + ": " + esc(exam.title) + "</span></div>" +
      (rightHTML || "") + "</div>";
  }

  // ---------- Trang chủ ----------
  var GROUPS = [
    { key: "thpt", title: "Đề ôn thi cuối học kỳ I – Toán 12" },
    { key: "gdtx", title: "Đề kiểm tra cuối học kỳ I – GDTX (Giáo dục thường xuyên)" }
  ];

  function examCardHTML(ex, idx) {
    var base = "#/de/" + encodeURIComponent(ex.id) + "/";
    var buttons =
      '<a class="btn btn-baigiang" href="' + base + 'bai-giang">📖 Bài giảng</a>' +
      '<a class="btn btn-luyentap" href="' + base + 'luyen-tap">✏️ Luyện tập</a>' +
      '<a class="btn btn-lambai" href="' + base + 'lam-bai">📝 Làm bài</a>' +
      '<a class="btn btn-trinhchieu" href="' + base + 'trinh-chieu">🖥️ Trình chiếu</a>';
    if (ex.pdfDe) {
      buttons += '<a class="btn btn-pdf" target="_blank" rel="noopener" href="' +
        encodeURI(ex.pdfDe) + '">📄 Xem đề (PDF)</a>';
    }
    if (ex.pdfDapAn) {
      buttons += '<a class="btn btn-dapan" target="_blank" rel="noopener" href="' +
        encodeURI(ex.pdfDapAn) + '">✅ Xem đáp án</a>';
    }
    var meta = esc(ex.moTa || "");
    if (ex.questions) meta += (meta ? " · " : "") + ex.questions.length + " câu";
    if (ex.thoiGianPhut) meta += " · " + ex.thoiGianPhut + " phút";
    return '<div class="exam-card"><div class="exam-info">' +
      '<div class="badge">' + idx + "</div><div>" +
      '<div class="exam-title">' + esc(ex.title) + "</div>" +
      '<div class="exam-meta">' + meta + "</div></div></div>" +
      '<div class="btn-group">' + buttons + "</div></div>";
  }

  function renderHome() {
    stopTimer();
    document.body.classList.remove("presenting");
    var html = '<input class="search-box" id="searchBox" type="text" placeholder="Tìm đề theo tên..." autocomplete="off">' +
      '<div id="examList"></div>';
    app.innerHTML = html;

    var listEl = document.getElementById("examList");
    var searchEl = document.getElementById("searchBox");

    function drawList(keyword) {
      var kw = boDau(keyword || "");
      var out = "";
      GROUPS.forEach(function (g) {
        var items = window.EXAMS.filter(function (ex) {
          if ((ex.nhom || "thpt") !== g.key) return false;
          var hay = ex.title + " " + (ex.moTa || "") + " " + g.title +
            (g.key === "gdtx" ? " gdtx giao duc thuong xuyen" : " thpt");
          if (!kw) return true;
          var hayBd = boDau(hay);
          return kw.split(/\s+/).every(function (w) { return hayBd.indexOf(w) !== -1; });
        });
        if (!items.length) return;
        out += '<h2 class="section-title">' + esc(g.title) + "</h2>";
        out += items.map(function (ex, i) { return examCardHTML(ex, i + 1); }).join("");
      });
      listEl.innerHTML = out ||
        '<div class="empty-note">Không tìm thấy đề nào khớp với từ khóa.</div>';
    }

    drawList("");
    searchEl.addEventListener("input", function () { drawList(searchEl.value); });
  }

  // ---------- Bài giảng ----------
  function renderBaiGiang(exam) {
    stopTimer();
    document.body.classList.remove("presenting");
    var html = topBar(exam, "Bài giảng", "");
    var lastPhan = null;
    exam.questions.forEach(function (q, i) {
      if (q.phan && q.phan !== lastPhan) {
        lastPhan = q.phan;
        html += '<h3 class="part-title">' + partHeading(q.phan, exam) + "</h3>";
      }
      html += '<div class="question-card">' +
        '<div class="q-title">' + qLabel(q, i) + "</div>" +
        '<div class="q-body">' + q.q + "</div>" +
        revealBodyHTML(q) +
        solutionBoxHTML(q) + "</div>";
    });
    app.innerHTML = html;
    typeset();
    window.scrollTo(0, 0);
  }

  // ---------- Luyện tập ----------
  function renderLuyenTap(exam) {
    stopTimer();
    document.body.classList.remove("presenting");
    var idx = 0;
    var state = {}; // idx -> {ans, done, ok} ; tf: ans là mảng, done từng ý

    function draw() {
      var q = exam.questions[idx];
      var t = qType(q);
      var st = state[idx] || {};
      var doneCount = Object.keys(state).filter(function (k) { return state[k].done; }).length;
      var okCount = Object.keys(state).filter(function (k) { return state[k].done && state[k].ok; }).length;
      var html = topBar(exam, "Luyện tập",
        '<span class="score-chip">Đúng ' + okCount + "/" + doneCount + " câu đã làm</span>");
      html += '<div class="progress-wrap"><div class="progress-bar" style="width:' +
        Math.round(((idx + 1) / exam.questions.length) * 100) + '%"></div></div>';
      html += '<div class="question-card">' +
        '<div class="q-title">' + qLabel(q, idx) + " (" + (idx + 1) + "/" + exam.questions.length + ")</div>" +
        '<div class="q-body">' + q.q + "</div>";

      if (t === "mcq") {
        html += optionsHTML(q, {
          reveal: !!st.done,
          selected: st.done ? st.ans : -1,
          disabled: !!st.done,
          onClickAttr: st.done ? "" : "data-opt"
        });
        if (st.done) {
          html += '<div class="feedback ' + (st.ok ? "ok" : "no") + '">' +
            '<div class="fb-head">' + (st.ok ? "✅ Chính xác!" :
              "❌ Chưa đúng. Đáp án đúng là " + LETTERS[q.answer] + ".") + "</div>" +
            giaiThichHTML(q) + "</div>";
        }
      } else if (t === "tf") {
        var ansArr = st.ans || [null, null, null, null];
        html += tfHTML(q, { answers: ansArr, reveal: true, disabled: false, attrPrefix: "data-tf" });
        if (st.done) {
          var dungY = q.statements.filter(function (s2, i) { return ansArr[i] === s2.answer; }).length;
          html += '<div class="feedback ' + (dungY === 4 ? "ok" : "no") + '">' +
            '<div class="fb-head">' + (dungY === 4 ? "✅ Chính xác cả 4 ý!" :
              "Em đúng " + dungY + "/4 ý. " + answerHeadHTML(q)) + "</div>" +
            giaiThichHTML(q) + "</div>";
        } else {
          html += '<div class="hint-note">Chọn Đúng/Sai cho từng ý, kết quả hiện ngay sau mỗi ý.</div>';
        }
      } else if (t === "short") {
        html += shortHTML(q, {
          value: st.ans || "", reveal: !!st.done, disabled: !!st.done,
          inputId: "shortInput", checkId: st.done ? "" : "btnCheckShort"
        });
        if (st.done) {
          html += '<div class="feedback ' + (st.ok ? "ok" : "no") + '">' +
            '<div class="fb-head">' + (st.ok ? "✅ Chính xác!" :
              "❌ Chưa đúng. Đáp số đúng là " + esc(q.dapAn) + ".") + "</div>" +
            giaiThichHTML(q) + "</div>";
        }
      } else { // essay
        html += essayHTML({ value: st.ans || "", disabled: !!st.done, areaId: "essayArea" });
        if (!st.done) {
          html += '<div class="nav-row"><button class="btn btn-baigiang" id="btnShowSolution">Xem đáp án và lời giải</button></div>';
        } else {
          html += solutionBoxHTML(q);
        }
      }
      html += "</div>";
      html += '<div class="nav-row">' +
        '<button class="btn btn-xam" id="btnPrev"' + (idx === 0 ? " disabled" : "") + ">← Câu trước</button>" +
        '<button class="btn btn-baigiang" id="btnNext"' +
        (idx === exam.questions.length - 1 ? " disabled" : "") + ">Câu sau →</button></div>";
      app.innerHTML = html;
      typeset();

      app.querySelectorAll("[data-opt]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = parseInt(btn.getAttribute("data-opt"), 10);
          state[idx] = { ans: v, done: true, ok: v === q.answer };
          draw();
        });
      });
      app.querySelectorAll("[data-tf]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var parts = btn.getAttribute("data-tf").split(":");
          var i = parseInt(parts[0], 10), val = parts[1] === "1";
          var cur = state[idx] || { ans: [null, null, null, null], done: false, ok: false };
          if (cur.ans[i] !== null && cur.ans[i] !== undefined) return; // đã chốt ý này
          cur.ans[i] = val;
          if (cur.ans.every(function (a) { return a !== null && a !== undefined; })) {
            cur.done = true;
            cur.ok = q.statements.every(function (s2, j) { return cur.ans[j] === s2.answer; });
          }
          state[idx] = cur;
          draw();
        });
      });
      var checkBtn = document.getElementById("btnCheckShort");
      if (checkBtn) {
        var doCheck = function () {
          var v = document.getElementById("shortInput").value;
          state[idx] = { ans: v, done: true, ok: shortCorrect(q, v) };
          draw();
        };
        checkBtn.addEventListener("click", doCheck);
        document.getElementById("shortInput").addEventListener("keydown", function (e) {
          if (e.key === "Enter") doCheck();
        });
      }
      var showBtn = document.getElementById("btnShowSolution");
      if (showBtn) showBtn.addEventListener("click", function () {
        state[idx] = {
          ans: document.getElementById("essayArea").value,
          done: true, ok: true
        };
        draw();
      });
      var prev = document.getElementById("btnPrev");
      var next = document.getElementById("btnNext");
      if (prev) prev.addEventListener("click", function () { if (idx > 0) { idx--; draw(); } });
      if (next) next.addEventListener("click", function () {
        if (idx < exam.questions.length - 1) { idx++; draw(); }
      });
    }
    draw();
    window.scrollTo(0, 0);
  }

  // ---------- Làm bài ----------
  function renderLamBai(exam) {
    stopTimer();
    document.body.classList.remove("presenting");
    var answers = {};   // idx -> bài làm
    var submitted = false;
    var remain = (exam.thoiGianPhut || 90) * 60;
    var essayCount = exam.questions.filter(function (q) { return qType(q) === "essay"; }).length;
    var autoMax = exam.questions.reduce(function (s, q) { return s + maxScore(q); }, 0);
    var essayMax = Math.max(0, Math.round((10 - autoMax) * 100) / 100);

    function fmtTime(s) {
      var m = Math.floor(s / 60), ss = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss;
    }

    function collectInputs() {
      exam.questions.forEach(function (q, i) {
        var t = qType(q);
        if (t === "short") {
          var el = document.getElementById("short-" + i);
          if (el) answers[i] = el.value;
        } else if (t === "essay") {
          var ta = document.getElementById("essay-" + i);
          if (ta) answers[i] = ta.value;
        }
      });
    }

    function draw() {
      var html = topBar(exam, "Làm bài",
        '<span class="timer" id="timer">' + fmtTime(Math.max(remain, 0)) + "</span>");
      html += '<div id="resultSlot"></div>';
      var lastPhan = null;
      exam.questions.forEach(function (q, i) {
        var t = qType(q);
        if (q.phan && q.phan !== lastPhan) {
          lastPhan = q.phan;
          html += '<h3 class="part-title">' + partHeading(q.phan, exam) + "</h3>";
        }
        html += '<div class="question-card" id="qcard-' + i + '">' +
          '<div class="q-title">' + qLabel(q, i) + "</div>" +
          '<div class="q-body">' + q.q + "</div>";
        if (t === "mcq") {
          html += optionsHTML(q, {
            reveal: submitted,
            selected: answers[i] !== undefined ? answers[i] : -1,
            disabled: submitted,
            onClickAttr: submitted ? "" : "data-q" + i
          });
        } else if (t === "tf") {
          html += tfHTML(q, {
            answers: answers[i] || [null, null, null, null],
            reveal: submitted, disabled: submitted,
            attrPrefix: submitted ? "" : "data-tfq" + i
          });
        } else if (t === "short") {
          html += shortHTML(q, {
            value: answers[i] || "", reveal: submitted, disabled: submitted,
            inputId: "short-" + i, checkId: ""
          });
        } else {
          html += essayHTML({ value: answers[i] || "", disabled: submitted, areaId: "essay-" + i });
        }
        if (submitted) {
          if (t === "essay") {
            html += '<div class="feedback ok"><div class="fb-head">Phần tự luận do cô chấm (tối đa ' +
              fmtDiem(essayCount ? essayMax / essayCount : 0) + ' điểm). ' +
              answerHeadHTML(q) + "</div>" + giaiThichHTML(q) + "</div>";
          } else {
            var diem = scoreQuestion(q, answers[i]);
            var toiDa = maxScore(q);
            var full = diem >= toiDa - 1e-9;
            var head;
            if (full) head = "✅ Đúng (" + fmtDiem(diem) + "/" + fmtDiem(toiDa) + " điểm)";
            else if (diem > 0) head = "🟡 Đúng một phần (" + fmtDiem(diem) + "/" + fmtDiem(toiDa) + " điểm). " + answerHeadHTML(q);
            else head = "❌ Chưa đúng (0/" + fmtDiem(toiDa) + " điểm). " + answerHeadHTML(q);
            html += '<div class="feedback ' + (full ? "ok" : "no") + '">' +
              '<div class="fb-head">' + head + "</div>" + giaiThichHTML(q) + "</div>";
          }
        }
        html += "</div>";
      });
      if (!submitted) {
        html += '<button class="btn-submit" id="btnSubmit">NỘP BÀI VÀ CHẤM ĐIỂM</button>';
      } else {
        html += '<div class="nav-row"><a class="btn btn-xam" href="#/">← Về trang chủ</a>' +
          '<a class="btn btn-luyentap" href="#/de/' + encodeURIComponent(exam.id) +
          '/luyen-tap">✏️ Luyện tập lại</a></div>';
      }
      app.innerHTML = html;
      typeset();

      exam.questions.forEach(function (q, i) {
        app.querySelectorAll("[data-q" + i + "]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            answers[i] = parseInt(btn.getAttribute("data-q" + i), 10);
            var card = document.getElementById("qcard-" + i);
            card.querySelectorAll(".option").forEach(function (b, j) {
              b.classList.toggle("selected", j === answers[i]);
            });
          });
        });
        app.querySelectorAll("[data-tfq" + i + "]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var parts = btn.getAttribute("data-tfq" + i).split(":");
            var j = parseInt(parts[0], 10), val = parts[1] === "1";
            if (!answers[i]) answers[i] = [null, null, null, null];
            answers[i][j] = val;
            collectInputs();
            draw();
            var card = document.getElementById("qcard-" + i);
            if (card) card.scrollIntoView({ block: "center" });
          });
        });
      });

      var submitBtn = document.getElementById("btnSubmit");
      if (submitBtn) submitBtn.addEventListener("click", function () { submit(false); });
    }

    function submit(hetGio) {
      if (submitted) return;
      collectInputs();
      submitted = true;
      stopTimer();
      var diem = 0, toiDa = 0, coTuLuan = false;
      exam.questions.forEach(function (q, i) {
        if (qType(q) === "essay") { coTuLuan = true; return; }
        diem += scoreQuestion(q, answers[i]);
        toiDa += maxScore(q);
      });
      draw();
      var slot = document.getElementById("resultSlot");
      slot.innerHTML = '<div class="result-box"><h3>Điểm của em: ' + fmtDiem(diem) +
        " / " + fmtDiem(toiDa) + " điểm" + (coTuLuan ? " (Phần I–III)" : "") + "</h3>" +
        "<p>" + (hetGio ? "Đã hết giờ, hệ thống tự nộp bài. " : "") +
        (coTuLuan
          ? "Phần IV tự luận (" + fmtDiem(essayMax) + " điểm) do cô chấm, tổng điểm toàn bài tối đa 10 điểm. "
          : "") +
        "Xem lại từng câu và lời giải ở bên dưới nhé.</p></div>";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    draw();
    window.scrollTo(0, 0);
    timerId = setInterval(function () {
      remain--;
      var el = document.getElementById("timer");
      if (el) el.textContent = fmtTime(Math.max(remain, 0));
      if (remain <= 0) submit(true);
    }, 1000);
  }

  // ---------- Trình chiếu ----------
  function renderTrinhChieu(exam) {
    stopTimer();
    document.body.classList.add("presenting");
    var idx = 0;
    var showAnswer = false;

    function draw() {
      var q = exam.questions[idx];
      app.innerHTML =
        '<div class="slide-counter">' + qLabel(q, idx) + " (" + (idx + 1) + "/" + exam.questions.length + ")</div>" +
        '<div class="slide">' +
        '<div class="slide-kicker">' + esc(exam.title) + "</div>" +
        '<div class="q-body"><strong>' + qLabel(q, idx) + ".</strong> " + q.q + "</div>" +
        (qType(q) === "mcq" || qType(q) === "tf"
          ? (showAnswer ? revealBodyHTML(q)
                        : (qType(q) === "mcq"
                            ? optionsHTML(q, { disabled: true })
                            : tfHTML(q, { answers: [null, null, null, null], disabled: true })))
          : "") +
        (showAnswer
          ? '<div class="feedback ok slide-solution"><div class="fb-head">' +
            answerHeadHTML(q) + "</div>" + giaiThichHTML(q) + "</div>"
          : "") +
        "</div>" +
        '<div class="slide-controls">' +
        '<button class="btn btn-xam" id="sPrev">← Trước</button>' +
        '<button class="btn btn-dapan" id="sAnswer">' +
        (showAnswer ? "Ẩn đáp án" : "Hiện đáp án") + "</button>" +
        '<button class="btn btn-baigiang" id="sNext">Sau →</button>' +
        '<button class="btn btn-lambai" id="sExit">✕ Thoát (Esc)</button>' +
        "</div>";
      typeset();

      document.getElementById("sPrev").addEventListener("click", prev);
      document.getElementById("sNext").addEventListener("click", next);
      document.getElementById("sAnswer").addEventListener("click", function () {
        showAnswer = !showAnswer; draw();
      });
      document.getElementById("sExit").addEventListener("click", exit);
    }
    function prev() { if (idx > 0) { idx--; showAnswer = false; draw(); } }
    function next() {
      if (idx < exam.questions.length - 1) { idx++; showAnswer = false; draw(); }
    }
    function exit() {
      document.removeEventListener("keydown", onKey);
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      location.hash = "#/";
    }
    function onKey(e) {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "Escape") { exit(); }
      else if (e.key === "Enter") { showAnswer = !showAnswer; draw(); }
    }
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", function cleanup() {
      if (location.hash.indexOf("trinh-chieu") === -1) {
        document.removeEventListener("keydown", onKey);
        window.removeEventListener("hashchange", cleanup);
      }
    });

    draw();
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  // ---------- Điều hướng ----------
  function route() {
    var hash = location.hash || "#/";
    var m = hash.match(/^#\/de\/([^/]+)\/(bai-giang|luyen-tap|lam-bai|trinh-chieu)$/);
    if (m) {
      var exam = findExam(decodeURIComponent(m[1]));
      if (exam) {
        if (m[2] === "bai-giang") return renderBaiGiang(exam);
        if (m[2] === "luyen-tap") return renderLuyenTap(exam);
        if (m[2] === "lam-bai") return renderLamBai(exam);
        if (m[2] === "trinh-chieu") return renderTrinhChieu(exam);
      }
    }
    renderHome();
  }

  window.addEventListener("hashchange", route);
  route();
})();
