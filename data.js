// ============================================================
// DỮ LIỆU CÁC ĐỀ ÔN TẬP
// Muốn thêm đề mới: sao chép một khối { ... } trong mảng EXAMS,
// sửa id, title, tên file PDF và danh sách questions.
// Xem hướng dẫn chi tiết trong file HUONG_DAN_THEM_DE.md
//
// Mỗi câu hỏi gồm:
//   phan:       "I" | "II" | "III" | "IV"
//   so:         số câu trong phần
//   type:       "mcq" (nhiều phương án) | "tf" (đúng/sai)
//               | "short" (trả lời ngắn) | "essay" (tự luận)
//   q:          nội dung câu hỏi (LaTeX trong $...$, có thể kèm HTML/SVG)
//   options:    4 phương án (chỉ type "mcq"), answer: 0=A,1=B,2=C,3=D
//   statements: [{text, answer:true/false}] (chỉ type "tf")
//   dapAn:      đáp án hiển thị (type "short"/"essay")
//   giaiThich:  lời giải chi tiết
// ============================================================

// ---------- Hình/bảng dựng lại bằng HTML/SVG ----------
var BBT1 = `<div class="fig"><table class="bbt">
<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr>
<tr><td>$y'$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>
<tr><td>$y$</td><td>$+\\infty$</td><td class="arrow">↘</td><td>$-1$</td><td class="arrow">↗</td><td>$3$</td><td class="arrow">↘</td><td>$-\\infty$</td></tr>
</table></div>`;

var BBT2 = `<div class="fig"><table class="bbt">
<tr><td>$x$</td><td>$-2$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$3$</td></tr>
<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>
<tr><td>$y$</td><td>$-3$</td><td class="arrow">↗</td><td>$2$</td><td class="arrow">↘</td><td>$-2$</td><td class="arrow">↗</td><td>$4$</td></tr>
</table></div>`;

var DO_THI_CAU4 = `<div class="fig"><svg viewBox="0 0 320 250" class="svg-fig" role="img" aria-label="Đồ thị hàm phân thức">
<line x1="120" y1="8" x2="120" y2="242" stroke="#94a3b8" stroke-dasharray="5 5"/>
<line x1="8" y1="80" x2="312" y2="80" stroke="#94a3b8" stroke-dasharray="5 5"/>
<line x1="8" y1="120" x2="312" y2="120" stroke="#334155" stroke-width="1.6"/>
<line x1="160" y1="8" x2="160" y2="242" stroke="#334155" stroke-width="1.6"/>
<path d="M6,74 C45,64 82,40 104,8" fill="none" stroke="#16796f" stroke-width="3"/>
<path d="M137,242 C146,196 153,172 160,160 C172,140 186,126 200,120 C232,110 278,96 314,86" fill="none" stroke="#16796f" stroke-width="3"/>
<circle cx="200" cy="120" r="4" fill="#b91c1c"/><circle cx="160" cy="160" r="4" fill="#b91c1c"/>
<text x="108" y="138" font-size="15">-1</text><text x="166" y="138" font-size="15">O</text>
<text x="196" y="112" font-size="15">1</text><text x="168" y="76" font-size="15">1</text>
<text x="168" y="166" font-size="15">-1</text>
<text x="300" y="112" font-size="16" font-style="italic">x</text>
<text x="168" y="22" font-size="16" font-style="italic">y</text>
</svg></div>`;

var HINH_HOP = `<div class="fig"><svg viewBox="0 0 330 250" class="svg-fig" role="img" aria-label="Hình hộp ABCD.A'B'C'D'">
<polygon points="70,190 220,190 270,140 120,140" fill="none" stroke="#94a3b8" stroke-dasharray="5 5"/>
<polygon points="70,80 220,80 270,30 120,30" fill="rgba(82,183,136,.12)" stroke="#16796f" stroke-width="2"/>
<line x1="70" y1="190" x2="70" y2="80" stroke="#16796f" stroke-width="2"/>
<line x1="220" y1="190" x2="220" y2="80" stroke="#16796f" stroke-width="2"/>
<line x1="270" y1="140" x2="270" y2="30" stroke="#16796f" stroke-width="2"/>
<line x1="120" y1="140" x2="120" y2="30" stroke="#94a3b8" stroke-dasharray="5 5"/>
<line x1="70" y1="190" x2="220" y2="190" stroke="#16796f" stroke-width="2"/>
<line x1="220" y1="190" x2="270" y2="140" stroke="#16796f" stroke-width="2"/>
<text x="52" y="208" font-size="17">A</text><text x="224" y="208" font-size="17">B</text>
<text x="276" y="148" font-size="17">C</text><text x="100" y="152" font-size="17">D</text>
<text x="48" y="78" font-size="17">A′</text><text x="224" y="78" font-size="17">B′</text>
<text x="276" y="32" font-size="17">C′</text><text x="98" y="28" font-size="17">D′</text>
</svg></div>`;

function bangSoLieu(cot1, hang, cot2, so) {
  var h = '<div class="fig"><table class="data-table"><tr><th>' + cot1 + "</th>";
  hang.forEach(function (v) { h += "<td>" + v + "</td>"; });
  h += "</tr><tr><th>" + cot2 + "</th>";
  so.forEach(function (v) { h += "<td>" + v + "</td>"; });
  return h + "</tr></table></div>";
}

var BANG_CAU9 = bangSoLieu("Thời gian (phút)",
  ["[5; 10)", "[10; 15)", "[15; 20)", "[20; 25)", "[25; 30)"],
  "Số học sinh", [6, 12, 9, 5, 3]);

var BANG_II2 = bangSoLieu("Thời gian (phút)",
  ["[0; 20)", "[20; 40)", "[40; 60)", "[60; 80)", "[80; 100)"],
  "Số học sinh", [4, 10, 14, 8, 4]);

var BIEU_DO_II2 = `<div class="fig"><svg viewBox="0 0 360 230" class="svg-fig" role="img" aria-label="Biểu đồ tần số ghép nhóm">
<line x1="45" y1="195" x2="345" y2="195" stroke="#334155" stroke-width="1.6"/>
<line x1="45" y1="195" x2="45" y2="15" stroke="#334155" stroke-width="1.6"/>
<rect x="55" y="151" width="48" height="44" fill="#52b788"/><rect x="113" y="85" width="48" height="110" fill="#52b788"/>
<rect x="171" y="41" width="48" height="154" fill="#2d6a4f"/><rect x="229" y="107" width="48" height="88" fill="#52b788"/>
<rect x="287" y="151" width="48" height="44" fill="#52b788"/>
<text x="72" y="143" font-size="15">4</text><text x="128" y="77" font-size="15">10</text>
<text x="186" y="33" font-size="15">14</text><text x="249" y="99" font-size="15">8</text>
<text x="304" y="143" font-size="15">4</text>
<text x="40" y="215" font-size="14">0</text><text x="98" y="215" font-size="14">20</text>
<text x="156" y="215" font-size="14">40</text><text x="214" y="215" font-size="14">60</text>
<text x="272" y="215" font-size="14">80</text><text x="322" y="215" font-size="14">100</text>
<text x="8" y="30" font-size="14">Số HS</text><text x="315" y="215" font-size="14"></text>
<text x="300" y="185" font-size="14">phút</text>
</svg></div>`;

var HINH_THUNG = `<div class="fig"><svg viewBox="0 0 330 240" class="svg-fig" role="img" aria-label="Thùng hộp chữ nhật không nắp đáy vuông">
<polygon points="80,200 220,200 265,155 125,155" fill="rgba(82,183,136,.15)" stroke="#16796f" stroke-width="2"/>
<polygon points="80,200 80,80 125,35 125,155" fill="rgba(82,183,136,.25)" stroke="#16796f" stroke-width="2"/>
<polygon points="80,200 220,200 220,80 80,80" fill="rgba(82,183,136,.08)" stroke="#16796f" stroke-width="2"/>
<polygon points="220,200 265,155 265,35 220,80" fill="rgba(82,183,136,.18)" stroke="#16796f" stroke-width="2"/>
<line x1="80" y1="80" x2="125" y2="35" stroke="#16796f" stroke-width="2"/>
<line x1="125" y1="35" x2="265" y2="35" stroke="#16796f" stroke-width="2"/>
<line x1="220" y1="80" x2="265" y2="35" stroke="#16796f" stroke-width="2"/>
<text x="140" y="222" font-size="17" font-style="italic">x</text>
<text x="232" y="222" font-size="17" font-style="italic">x</text>
<text x="58" y="145" font-size="17" font-style="italic">h</text>
</svg></div>`;

var HINH_FLYCAM = `<div class="fig"><svg viewBox="0 0 340 250" class="svg-fig" role="img" aria-label="Flycam trong không gian Oxyz">
<line x1="90" y1="205" x2="300" y2="205" stroke="#334155" stroke-width="1.6"/>
<line x1="90" y1="205" x2="35" y2="240" stroke="#334155" stroke-width="1.6"/>
<line x1="90" y1="205" x2="90" y2="25" stroke="#334155" stroke-width="1.6"/>
<line x1="150" y1="150" x2="250" y2="95" stroke="#b91c1c" stroke-width="2.5" stroke-dasharray="6 4"/>
<circle cx="150" cy="150" r="6" fill="#16796f"/><circle cx="250" cy="95" r="6" fill="#b91c1c"/>
<path d="M150,150 L205,120" stroke="#2f6db3" stroke-width="3" marker-end="url(#muiTen)"/>
<defs><marker id="muiTen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#2f6db3"/></marker></defs>
<text x="132" y="140" font-size="17">A</text><text x="258" y="92" font-size="17">M</text>
<text x="205" y="112" font-size="16" font-style="italic">u⃗</text>
<text x="76" y="222" font-size="16">O</text><text x="304" y="210" font-size="16" font-style="italic">y</text>
<text x="22" y="248" font-size="16" font-style="italic">x</text><text x="96" y="30" font-size="16" font-style="italic">z</text>
</svg></div>`;

var BANG_III4 = bangSoLieu("Thời gian (giờ)",
  ["[2; 4)", "[4; 6)", "[6; 8)", "[8; 10)"],
  "Số điện thoại", [5, 10, 15, 10]);

var BANG_IV2 = bangSoLieu("Cân nặng (kg)",
  ["[40; 45)", "[45; 50)", "[50; 55)", "[55; 60)", "[60; 65)"],
  "Số học sinh", [4, 8, 12, 10, 6]);

var HINH_CAP_TREO = `<div class="fig"><svg viewBox="0 0 350 260" class="svg-fig" role="img" aria-label="Tuyến cáp treo AB trong không gian Oxyz">
<polygon points="70,215 310,215 270,245 30,245" fill="rgba(82,183,136,.15)" stroke="#94a3b8" stroke-dasharray="5 5"/>
<line x1="70" y1="215" x2="310" y2="215" stroke="#334155" stroke-width="1.4"/>
<line x1="70" y1="215" x2="30" y2="245" stroke="#334155" stroke-width="1.4"/>
<line x1="70" y1="215" x2="70" y2="35" stroke="#334155" stroke-width="1.4"/>
<line x1="105" y1="215" x2="105" y2="175" stroke="#94a3b8" stroke-dasharray="4 4"/>
<line x1="285" y1="215" x2="285" y2="55" stroke="#94a3b8" stroke-dasharray="4 4"/>
<line x1="105" y1="175" x2="285" y2="55" stroke="#b91c1c" stroke-width="3"/>
<circle cx="105" cy="175" r="6" fill="#16796f"/><circle cx="177" cy="127" r="6" fill="#2f6db3"/>
<circle cx="285" cy="55" r="6" fill="#b91c1c"/>
<text x="88" y="168" font-size="17">A</text><text x="168" y="116" font-size="17">M</text>
<text x="292" y="52" font-size="17">B</text><text x="56" y="232" font-size="16">O</text>
<text x="312" y="220" font-size="16" font-style="italic">y</text>
<text x="14" y="252" font-size="16" font-style="italic">x</text>
<text x="76" y="40" font-size="16" font-style="italic">z</text>
</svg></div>`;

window.EXAMS = [
  {
    id: "de-so-1",
    title: "Đề ôn tập HKI Toán 12 (Đề số 1)",
    moTa: "Sở GD&ĐT TP. Đồng Nai · Trường PTDTNT THPT Bình Phước · Cuối học kỳ I, năm học 2026–2027",
    thoiGianPhut: 90,
    pdfDe: "ĐỀ ÔN TẬP HKI (ĐỀ SỐ 1).pdf",
    pdfDapAn: "ĐÁP ÁN ĐỀ ÔN TẬP SỐ 1.pdf",
    questions: [
      // ================= PHẦN I (12 câu, mỗi câu 0,25 điểm) =================
      { phan: "I", so: 1, type: "mcq",
        q: "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:" + BBT1 +
           "Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
        options: ["$(0;\\ 2)$", "$(-1;\\ 3)$", "$(2;\\ +\\infty)$", "$(-\\infty;\\ 0)$"],
        answer: 0,
        giaiThich: "Từ bảng biến thiên, $y' > 0$ với mọi $x \\in (0;\\ 2)$ nên hàm số đồng biến trên khoảng $(0;\\ 2)$." },
      { phan: "I", so: 2, type: "mcq",
        q: "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2;\\ 3]$ và có bảng biến thiên như sau:" + BBT2 +
           "Giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-2;\\ 3]$ bằng",
        options: ["$-2$", "$-3$", "$4$", "$2$"],
        answer: 1,
        giaiThich: "Từ bảng biến thiên, trên đoạn $[-2;\\ 3]$ ta có $f(-2) = -3$, $f(2) = -2$ nên $\\min\\limits_{[-2;\\,3]} f(x) = f(-2) = -3$." },
      { phan: "I", so: 3, type: "mcq",
        q: "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x + 1}{2x - 3}$ là đường thẳng",
        options: ["$x = \\dfrac{3}{2}$", "$y = 4$", "$y = 2$", "$y = -\\dfrac{1}{3}$"],
        answer: 2,
        giaiThich: "Vì $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x + 1}{2x - 3} = \\dfrac{4}{2} = 2$ nên đường thẳng $y = 2$ là tiệm cận ngang của đồ thị hàm số." },
      { phan: "I", so: 4, type: "mcq",
        q: "Đường cong trong hình vẽ sau là đồ thị của hàm số nào dưới đây?" + DO_THI_CAU4,
        options: ["$y = \\dfrac{x + 1}{x - 1}$", "$y = \\dfrac{x - 1}{x - 2}$",
                  "$y = x^3 - 3x - 1$", "$y = \\dfrac{x - 1}{x + 1}$"],
        answer: 3,
        giaiThich: "Đồ thị có tiệm cận đứng $x = -1$, tiệm cận ngang $y = 1$ và đi qua các điểm $(1;\\ 0)$, $(0;\\ -1)$. Hàm số $y = \\dfrac{x - 1}{x + 1}$ thỏa mãn các điều kiện trên." },
      { phan: "I", so: 5, type: "mcq",
        q: "Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Vectơ $\\overrightarrow{AB} + \\overrightarrow{AD}$ bằng" + HINH_HOP,
        options: ["$\\overrightarrow{AC}$", "$\\overrightarrow{BD}$",
                  "$\\overrightarrow{AC'}$", "$\\overrightarrow{CA}$"],
        answer: 0,
        giaiThich: "$ABCD$ là hình bình hành nên theo quy tắc hình bình hành $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$." },
      { phan: "I", so: 6, type: "mcq",
        q: "Trong không gian $Oxyz$, cho điểm $M$ thỏa mãn $\\overrightarrow{OM} = 2\\vec{i} + 5\\vec{k}$. Tọa độ của điểm $M$ là",
        options: ["$(2;\\ 5;\\ 0)$", "$(2;\\ 0;\\ 5)$", "$(0;\\ 2;\\ 5)$", "$(2;\\ 5;\\ 1)$"],
        answer: 1,
        giaiThich: "$\\overrightarrow{OM} = 2\\vec{i} + 0\\vec{j} + 5\\vec{k}$ nên $M(2;\\ 0;\\ 5)$." },
      { phan: "I", so: 7, type: "mcq",
        q: "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(4;\\ -2;\\ 7)$ trên trục $Oy$ là điểm",
        options: ["$M_1(4;\\ 0;\\ 7)$", "$M_2(0;\\ -2;\\ 7)$",
                  "$M_3(0;\\ -2;\\ 0)$", "$M_4(4;\\ -2;\\ 0)$"],
        answer: 2,
        giaiThich: "Hình chiếu vuông góc của điểm $M(a;\\ b;\\ c)$ trên trục $Oy$ là điểm $(0;\\ b;\\ 0)$, nên ta được $M_3(0;\\ -2;\\ 0)$." },
      { phan: "I", so: 8, type: "mcq",
        q: "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2;\\ -1;\\ 0)$ và $\\vec{b} = (1;\\ 3;\\ -2)$. Tọa độ của vectơ $2\\vec{a} - \\vec{b}$ là",
        options: ["$(1;\\ -4;\\ 2)$", "$(3;\\ 2;\\ -2)$", "$(5;\\ 1;\\ -2)$", "$(3;\\ -5;\\ 2)$"],
        answer: 3,
        giaiThich: "$2\\vec{a} = (4;\\ -2;\\ 0)$ nên $2\\vec{a} - \\vec{b} = (4 - 1;\\ -2 - 3;\\ 0 - (-2)) = (3;\\ -5;\\ 2)$." },
      { phan: "I", so: 9, type: "mcq",
        q: "Thời gian (phút) đi từ nhà đến trường của một nhóm học sinh được cho trong bảng sau:" + BANG_CAU9 +
           "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
        options: ["$25$", "$20$", "$12$", "$30$"],
        answer: 0,
        giaiThich: "Đầu mút trái của nhóm đầu tiên là $5$, đầu mút phải của nhóm cuối cùng là $30$. Khoảng biến thiên: $R = 30 - 5 = 25$ (phút)." },
      { phan: "I", so: 10, type: "mcq",
        q: "Một mẫu số liệu ghép nhóm có phương sai bằng $6{,}25$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đó bằng",
        options: ["$3{,}125$", "$2{,}5$", "$39{,}0625$", "$12{,}5$"],
        answer: 1,
        giaiThich: "Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{6{,}25} = 2{,}5$." },
      { phan: "I", so: 11, type: "mcq",
        q: "Hàm số $y = -x^3 + 3x^2 + 1$ đồng biến trên khoảng nào dưới đây?",
        options: ["$(-\\infty;\\ 0)$", "$(2;\\ +\\infty)$", "$(0;\\ 2)$", "$(1;\\ 5)$"],
        answer: 2,
        giaiThich: "$y' = -3x^2 + 6x = -3x(x - 2)$; $y' > 0 \\Leftrightarrow 0 < x < 2$. Vậy hàm số đồng biến trên khoảng $(0;\\ 2)$." },
      { phan: "I", so: 12, type: "mcq",
        q: "Trong không gian $Oxyz$, cho hai điểm $A(1;\\ 0;\\ 2)$ và $B(3;\\ 2;\\ 1)$. Độ dài đoạn thẳng $AB$ bằng",
        options: ["$9$", "$\\sqrt{5}$", "$1$", "$3$"],
        answer: 3,
        giaiThich: "$\\overrightarrow{AB} = (2;\\ 2;\\ -1)$ nên $AB = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3$." },

      // ================= PHẦN II (2 câu đúng/sai, mỗi câu 1 điểm) =================
      { phan: "II", so: 1, type: "tf",
        q: "Số lượt khách tham quan một khu du lịch sinh thái tại thời điểm $t$ (tháng) kể từ đầu năm " +
           "($0 \\le t \\le 12$) được ước tính bởi hàm số $N(t) = -t^3 + 18t^2 - 60t + 400$ (trăm lượt khách). " +
           "Tốc độ thay đổi số lượt khách tại thời điểm $t$ là $N'(t)$ (trăm lượt khách/tháng).",
        statements: [
          { text: "$N'(t) = -3t^2 + 36t - 60$.", answer: true },
          { text: "Số lượt khách giảm trong khoảng thời gian từ $t = 2$ đến $t = 10$.", answer: false },
          { text: "Trong 12 tháng, số lượt khách lớn nhất là $600$ trăm lượt khách.", answer: true },
          { text: "Tốc độ tăng số lượt khách lớn nhất bằng $48$ trăm lượt khách/tháng, đạt tại thời điểm $t = 6$.", answer: true }
        ],
        giaiThich: "<b>a) Đúng.</b> $N'(t) = -3t^2 + 36t - 60$.<br>" +
          "<b>b) Sai.</b> $N'(t) = -3(t^2 - 12t + 20) = -3(t - 2)(t - 10)$; $N'(t) > 0$ với mọi $t \\in (2;\\ 10)$ nên số lượt khách <b>tăng</b> trong khoảng thời gian đó.<br>" +
          "<b>c) Đúng.</b> Trên đoạn $[0;\\ 12]$: $N'(t) = 0 \\Leftrightarrow t = 2$ hoặc $t = 10$; $N(0) = 400$, $N(2) = 344$, $N(10) = 600$, $N(12) = 544$. Vậy $\\max\\limits_{[0;\\,12]} N(t) = N(10) = 600$.<br>" +
          "<b>d) Đúng.</b> Xét $g(t) = N'(t) = -3t^2 + 36t - 60$ trên $[0;\\ 12]$: $g'(t) = -6t + 36 = 0 \\Leftrightarrow t = 6$; $g(0) = -60$, $g(6) = 48$, $g(12) = -60$. Vậy tốc độ tăng lớn nhất bằng $48$ trăm lượt khách/tháng, đạt tại $t = 6$." },
      { phan: "II", so: 2, type: "tf",
        q: "Thời gian tự học mỗi ngày (phút) của 40 học sinh lớp 12A được thống kê trong bảng sau và biểu diễn bằng biểu đồ tần số ghép nhóm bên dưới:" +
           BANG_II2 + BIEU_DO_II2,
        statements: [
          { text: "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $100$ phút.", answer: true },
          { text: "Nhóm chứa tứ phân vị thứ nhất là nhóm $[40;\\ 60)$.", answer: false },
          { text: "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $33$ phút.", answer: true },
          { text: "Độ lệch chuẩn của mẫu số liệu ghép nhóm trên xấp xỉ bằng $22{,}3$ phút (làm tròn kết quả đến hàng phần mười).", answer: true }
        ],
        giaiThich: "<b>a) Đúng.</b> $R = 100 - 0 = 100$ (phút).<br>" +
          "<b>b) Sai.</b> Cỡ mẫu $n = 40$; $\\dfrac{n}{4} = 10$. Tần số tích lũy: $4;\\ 14;\\ 28;\\ 36;\\ 40$. Vì $4 < 10 \\le 14$ nên nhóm chứa tứ phân vị thứ nhất là $[20;\\ 40)$.<br>" +
          "<b>c) Đúng.</b> $Q_1 = 20 + \\dfrac{10 - 4}{10} \\cdot 20 = 32$. $\\dfrac{3n}{4} = 30$, $28 < 30 \\le 36$ nên nhóm chứa $Q_3$ là $[60;\\ 80)$: $Q_3 = 60 + \\dfrac{30 - 28}{8} \\cdot 20 = 65$. Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 65 - 32 = 33$ (phút).<br>" +
          "<b>d) Đúng.</b> Giá trị đại diện các nhóm: $10;\\ 30;\\ 50;\\ 70;\\ 90$. $\\bar{x} = \\dfrac{4 \\cdot 10 + 10 \\cdot 30 + 14 \\cdot 50 + 8 \\cdot 70 + 4 \\cdot 90}{40} = 49$. " +
          "$s^2 = \\dfrac{4 \\cdot 10^2 + 10 \\cdot 30^2 + 14 \\cdot 50^2 + 8 \\cdot 70^2 + 4 \\cdot 90^2}{40} - 49^2 = 2900 - 2401 = 499$ nên $s = \\sqrt{499} \\approx 22{,}3$ (phút)." },

      // ================= PHẦN III (4 câu trả lời ngắn, mỗi câu 0,5 điểm) =================
      { phan: "III", so: 1, type: "short",
        q: "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;\\ 2;\\ 3)$, $B(3;\\ 0;\\ -1)$, $C(-1;\\ 4;\\ 1)$. " +
           "Gọi $G(a;\\ b;\\ c)$ là trọng tâm của tam giác $ABC$. Tính $a + b + c$.",
        dapAn: "4",
        giaiThich: "$G\\left(\\dfrac{1 + 3 - 1}{3};\\ \\dfrac{2 + 0 + 4}{3};\\ \\dfrac{3 - 1 + 1}{3}\\right) = (1;\\ 2;\\ 1)$. Vậy $a + b + c = 1 + 2 + 1 = 4$." },
      { phan: "III", so: 2, type: "short",
        q: "Một xưởng cơ khí làm thùng chứa nước bằng tôn có dạng hình hộp chữ nhật không nắp, đáy là hình vuông, " +
           "dung tích $500$ lít (xem hình vẽ). Bỏ qua độ dày của tôn và phần mép nối. " +
           "Hỏi diện tích tôn nhỏ nhất cần dùng để làm một chiếc thùng là bao nhiêu đềximét vuông?" + HINH_THUNG,
        dapAn: "300",
        giaiThich: "Gọi cạnh đáy là $x$ (dm), chiều cao là $h$ (dm), $x > 0$. Dung tích $500$ lít $= 500$ dm$^3$ nên $x^2 h = 500$, suy ra $h = \\dfrac{500}{x^2}$.<br>" +
          "Diện tích tôn: $S(x) = x^2 + 4xh = x^2 + \\dfrac{2000}{x}$ với $x \\in (0;\\ +\\infty)$; $S'(x) = 2x - \\dfrac{2000}{x^2} = \\dfrac{2(x^3 - 1000)}{x^2}$; " +
          "$S'(x) = 0 \\Leftrightarrow x = 10$; $S'(x) < 0$ khi $0 < x < 10$, $S'(x) > 0$ khi $x > 10$.<br>" +
          "Vậy $\\min\\limits_{(0;\\,+\\infty)} S(x) = S(10) = 100 + 200 = 300$ (dm$^2$)." },
      { phan: "III", so: 3, type: "short",
        q: "Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét), một flycam đang ở vị trí $A(10;\\ 20;\\ 30)$ và " +
           "bay thẳng đều theo hướng của vectơ $\\vec{u} = (2;\\ -1;\\ 2)$ với tốc độ $6$ m/s (xem hình vẽ). " +
           "Sau $5$ giây, flycam ở vị trí $M(a;\\ b;\\ c)$. Tính $a + b + c$." + HINH_FLYCAM,
        dapAn: "90",
        giaiThich: "Quãng đường flycam bay được sau $5$ giây là $AM = 6 \\cdot 5 = 30$ (m). " +
          "$\\overrightarrow{AM}$ cùng hướng với $\\vec{u}$ và $|\\vec{u}| = \\sqrt{2^2 + (-1)^2 + 2^2} = 3$ nên " +
          "$\\overrightarrow{AM} = \\dfrac{30}{3}\\vec{u} = 10\\vec{u} = (20;\\ -10;\\ 20)$. " +
          "Suy ra $M(30;\\ 10;\\ 50)$. Vậy $a + b + c = 30 + 10 + 50 = 90$." },
      { phan: "III", so: 4, type: "short",
        q: "Một cửa hàng kiểm tra thời gian sử dụng liên tục (giờ) sau mỗi lần sạc đầy pin của 40 chiếc điện thoại " +
           "cùng loại và thu được kết quả như sau. Tính phương sai của mẫu số liệu ghép nhóm này." + BANG_III4,
        dapAn: "3,75",
        giaiThich: "Giá trị đại diện các nhóm: $3;\\ 5;\\ 7;\\ 9$; cỡ mẫu $n = 40$.<br>" +
          "$\\bar{x} = \\dfrac{5 \\cdot 3 + 10 \\cdot 5 + 15 \\cdot 7 + 10 \\cdot 9}{40} = \\dfrac{260}{40} = 6{,}5$.<br>" +
          "$s^2 = \\dfrac{5 \\cdot 3^2 + 10 \\cdot 5^2 + 15 \\cdot 7^2 + 10 \\cdot 9^2}{40} - 6{,}5^2 = \\dfrac{1840}{40} - 42{,}25 = 3{,}75$." },

      // ================= PHẦN IV (3 câu tự luận, mỗi câu 1 điểm) =================
      { phan: "IV", so: 1, type: "essay",
        q: "<b>a)</b> Trong không gian $Oxyz$, cho điểm $M(2;\\ -3;\\ 5)$. Tìm tọa độ hình chiếu vuông góc của điểm $M$ " +
           "trên mặt phẳng $(Oxz)$ và trên trục $Oz$.<br>" +
           "<b>b)</b> Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;\\ -2;\\ 2)$ và $\\vec{b} = (3;\\ 0;\\ -4)$. " +
           "Tính $\\vec{a} \\cdot \\vec{b}$ và $\\cos(\\vec{a},\\ \\vec{b})$.",
        dapAn: "a) $M_1(2;\\ 0;\\ 5)$, $M_2(0;\\ 0;\\ 5)$ &nbsp;·&nbsp; b) $\\vec{a} \\cdot \\vec{b} = -5$, $\\cos(\\vec{a},\\ \\vec{b}) = -\\dfrac{1}{3}$",
        giaiThich: "<b>a)</b> Hình chiếu vuông góc của $M(2;\\ -3;\\ 5)$ trên mặt phẳng $(Oxz)$ là $M_1(2;\\ 0;\\ 5)$; trên trục $Oz$ là $M_2(0;\\ 0;\\ 5)$.<br>" +
          "<b>b)</b> $\\vec{a} \\cdot \\vec{b} = 1 \\cdot 3 + (-2) \\cdot 0 + 2 \\cdot (-4) = -5$.<br>" +
          "$|\\vec{a}| = \\sqrt{1 + 4 + 4} = 3$, $|\\vec{b}| = \\sqrt{9 + 0 + 16} = 5$ nên " +
          "$\\cos(\\vec{a},\\ \\vec{b}) = \\dfrac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|} = \\dfrac{-5}{3 \\cdot 5} = -\\dfrac{1}{3}$." },
      { phan: "IV", so: 2, type: "essay",
        q: "<b>a)</b> Trong không gian $Oxyz$, cho ba điểm $A(1;\\ -1;\\ 2)$, $B(2;\\ 1;\\ 0)$, $C(0;\\ 3;\\ 4)$. " +
           "Tìm tọa độ điểm $D$ sao cho $ABCD$ là hình bình hành.<br>" +
           "<b>b)</b> Cân nặng (kg) của 40 học sinh lớp 12B được cho trong bảng sau. " +
           "Tính khoảng tứ phân vị của mẫu số liệu ghép nhóm này." + BANG_IV2,
        dapAn: "a) $D(-1;\\ 1;\\ 6)$ &nbsp;·&nbsp; b) $\\Delta_Q = 9{,}25$ kg",
        giaiThich: "<b>a)</b> $\\overrightarrow{AB} = (1;\\ 2;\\ -2)$, $\\overrightarrow{AC} = (-1;\\ 4;\\ 2)$ không cùng phương " +
          "($\\dfrac{-1}{1} \\ne \\dfrac{4}{2}$) nên $A,\\ B,\\ C$ không thẳng hàng.<br>" +
          "Gọi $D(x;\\ y;\\ z)$. $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC}$ " +
          "$\\Leftrightarrow (x - 1;\\ y + 1;\\ z - 2) = (-2;\\ 2;\\ 4)$ $\\Leftrightarrow x = -1,\\ y = 1,\\ z = 6$. Vậy $D(-1;\\ 1;\\ 6)$.<br>" +
          "<b>b)</b> Cỡ mẫu $n = 40$. Tần số tích lũy: $4;\\ 12;\\ 24;\\ 34;\\ 40$.<br>" +
          "$\\dfrac{n}{4} = 10$, $4 < 10 \\le 12$ nên nhóm chứa $Q_1$ là $[45;\\ 50)$: $Q_1 = 45 + \\dfrac{10 - 4}{8} \\cdot 5 = 48{,}75$.<br>" +
          "$\\dfrac{3n}{4} = 30$, $24 < 30 \\le 34$ nên nhóm chứa $Q_3$ là $[55;\\ 60)$: $Q_3 = 55 + \\dfrac{30 - 24}{10} \\cdot 5 = 58$.<br>" +
          "Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 58 - 48{,}75 = 9{,}25$ (kg)." },
      { phan: "IV", so: 3, type: "essay",
        q: "Một tuyến cáp treo được thiết kế trong hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét, " +
           "mặt phẳng $(Oxy)$ là mặt đất) với ga đi tại $A(0;\\ 0;\\ 20)$ và ga đến tại $B(120;\\ 160;\\ 170)$. " +
           "Coi đường cáp là đoạn thẳng $AB$ và cabin chuyển động thẳng đều từ $A$ đến $B$ với tốc độ $5$ m/s (xem hình vẽ)." +
           HINH_CAP_TREO +
           "<b>a)</b> Tính chiều dài đường cáp $AB$ và thời gian cabin đi từ ga $A$ đến ga $B$.<br>" +
           "<b>b)</b> Tìm tọa độ vị trí $M$ của cabin sau $20$ giây kể từ khi rời ga $A$ và cho biết khi đó cabin cách mặt đất bao nhiêu mét.",
        dapAn: "a) $AB = 250$ m, $50$ giây &nbsp;·&nbsp; b) $M(48;\\ 64;\\ 80)$, cách mặt đất $80$ m",
        giaiThich: "<b>a)</b> $\\overrightarrow{AB} = (120;\\ 160;\\ 150)$ nên " +
          "$AB = \\sqrt{120^2 + 160^2 + 150^2} = \\sqrt{62500} = 250$ (m).<br>" +
          "Thời gian cabin đi từ $A$ đến $B$: $\\dfrac{250}{5} = 50$ (giây).<br>" +
          "<b>b)</b> Sau $20$ giây, cabin đi được $AM = 5 \\cdot 20 = 100$ (m). Vì $\\overrightarrow{AM}$ cùng hướng với $\\overrightarrow{AB}$ nên " +
          "$\\overrightarrow{AM} = \\dfrac{100}{250}\\overrightarrow{AB} = \\dfrac{2}{5}(120;\\ 160;\\ 150) = (48;\\ 64;\\ 60)$. " +
          "Suy ra $M(48;\\ 64;\\ 80)$. Khi đó cabin cách mặt đất $80$ m (bằng cao độ của điểm $M$)." }
    ]
  },
  // ===== Đề các Sở GD&ĐT cuối HK1 2026–2027 (thêm 27/12/2026) =====
  {
    "id": "tphcm-2601",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT TP.HCM (mã 2601)",
    "moTa": "Sở GD&ĐT TP.HCM · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 2601",
    "thoiGianPhut": 90,
    "pdfDe": "de-tphcm-2601.pdf",
    "pdfDapAn": "dap-an-tphcm-2601.pdf",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr><tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$-2$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr></table></div>Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
        "options": [
          "$(-1;\\ 2)$",
          "$(2;\\ +\\infty)$",
          "$(-\\infty;\\ 3)$",
          "$(-2;\\ 3)$"
        ],
        "answer": 1,
        "giaiThich": "Trên khoảng $(2;\\ +\\infty)$ ta có $y' > 0$ nên hàm số đồng biến trên khoảng này. (Hàm số còn đồng biến trên $(-\\infty;\\ -1)$ và nghịch biến trên $(-1;\\ 2)$.)"
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ xác định và liên tục trên $\\mathbb{R}$, có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr><td>$y$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$-1$</td><td class=\"arrow\">↗</td><td>$4$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr></table></div>Giá trị cực tiểu của hàm số đã cho bằng:",
        "options": [
          "$1$",
          "$4$",
          "$-1$",
          "$3$"
        ],
        "answer": 2,
        "giaiThich": "$y'$ đổi dấu từ $-$ sang $+$ khi $x$ qua $1$ nên hàm số đạt cực tiểu tại $x = 1$, giá trị cực tiểu là $f(1) = -1$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Hàm số $y = x^3 - 3x + 2$ đạt cực đại tại:",
        "options": [
          "$x = 1$",
          "$x = 4$",
          "$x = -1$",
          "$x = 0$"
        ],
        "answer": 2,
        "giaiThich": "$y' = 3x^2 - 3 = 3(x - 1)(x + 1)$; $y' = 0 \\Leftrightarrow x = \\pm 1$. $y'$ đổi dấu từ $+$ sang $-$ khi qua $x = -1$ nên hàm số đạt cực đại tại $x = -1$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Đường tiệm cận đứng của đồ thị hàm số $y = \\dfrac{2x - 1}{x + 2}$ có phương trình là:",
        "options": [
          "$x = 2$",
          "$x = -2$",
          "$y = 2$",
          "$y = -2$"
        ],
        "answer": 1,
        "giaiThich": "Mẫu số bằng $0$ tại $x = -2$ và tử số tại đó bằng $-5 \\ne 0$ nên đường thẳng $x = -2$ là tiệm cận đứng."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ xác định, liên tục trên $[-2;\\ 2]$ và có đồ thị như hình bên. Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số đã cho trên $[-2;\\ 2]$. Giá trị của $M - m$ bằng:<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn [-2;2]\"><line x1=\"20\" y1=\"170\" x2=\"330\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"170\" y1=\"10\" x2=\"170\" y2=\"262\" stroke=\"#334155\" stroke-width=\"1.6\"/><path d=\"M54,56 C78,120 92,196 112,208 C130,218 142,150 170,132 C196,116 208,238 228,246 C252,254 272,150 286,94\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><circle cx=\"54\" cy=\"56\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"228\" cy=\"246\" r=\"4\" fill=\"#b91c1c\"/><text x=\"42\" y=\"188\" font-size=\"15\">-2</text><text x=\"104\" y=\"188\" font-size=\"15\">-1</text><text x=\"176\" y=\"188\" font-size=\"15\">O</text><text x=\"224\" y=\"188\" font-size=\"15\">1</text><text x=\"282\" y=\"188\" font-size=\"15\">2</text><text x=\"150\" y=\"60\" font-size=\"15\">3</text><text x=\"150\" y=\"136\" font-size=\"15\">1</text><text x=\"140\" y=\"212\" font-size=\"15\">-1</text><text x=\"140\" y=\"250\" font-size=\"15\">-2</text><text x=\"316\" y=\"162\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"178\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>",
        "options": [
          "$5$",
          "$1$",
          "$3$",
          "$4$"
        ],
        "answer": 0,
        "giaiThich": "Từ đồ thị, trên đoạn $[-2;\\ 2]$ điểm cao nhất là $(-2;\\ 3)$ và điểm thấp nhất là $(1;\\ -2)$, tức là $M = 3$, $m = -2$. Vậy $M - m = 3 - (-2) = 5$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;\\ -2;\\ 3)$ và $\\vec{b} = (2;\\ 1;\\ -1)$. Tọa độ của vectơ $\\vec{u} = \\vec{a} + 2\\vec{b}$ là:",
        "options": [
          "$(5;\\ 0;\\ 1)$",
          "$(3;\\ -1;\\ 2)$",
          "$(5;\\ 0;\\ 5)$",
          "$(3;\\ 0;\\ 1)$"
        ],
        "answer": 0,
        "giaiThich": "$2\\vec{b} = (4;\\ 2;\\ -2)$ nên $\\vec{u} = (1 + 4;\\ -2 + 2;\\ 3 - 2) = (5;\\ 0;\\ 1)$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Đồ thị của hàm số nào dưới đây có dạng như đường cong trong hình sau.<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x = -1, tiệm cận ngang y = 2\"><line x1=\"140\" y1=\"8\" x2=\"140\" y2=\"262\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"8\" y1=\"90\" x2=\"332\" y2=\"90\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"8\" y1=\"150\" x2=\"332\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"180\" y1=\"8\" x2=\"180\" y2=\"262\" stroke=\"#334155\" stroke-width=\"1.6\"/><path d=\"M20,60 C60,54 100,38 132,6\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><path d=\"M148,258 C158,208 172,186 200,150 C232,126 282,104 330,96\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><circle cx=\"200\" cy=\"150\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"180\" cy=\"180\" r=\"4\" fill=\"#b91c1c\"/><text x=\"126\" y=\"168\" font-size=\"15\">-1</text><text x=\"186\" y=\"168\" font-size=\"15\">O</text><text x=\"196\" y=\"142\" font-size=\"15\">1/2</text><text x=\"188\" y=\"86\" font-size=\"15\">2</text><text x=\"188\" y=\"186\" font-size=\"15\">-1</text><text x=\"318\" y=\"142\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"188\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>",
        "options": [
          "$y = \\dfrac{2x - 1}{2x + 1}$",
          "$y = \\dfrac{2x + 1}{x + 1}$",
          "$y = \\dfrac{x - 1}{2x + 1}$",
          "$y = \\dfrac{2x - 1}{x + 1}$"
        ],
        "answer": 3,
        "giaiThich": "Đường cong có tiệm cận đứng $x = -1$, tiệm cận ngang $y = 2$, cắt trục tung tại điểm có tung độ âm và cắt trục hoành tại điểm có hoành độ dương. Hàm số $y = \\dfrac{2x - 1}{x + 1}$ thỏa mãn tất cả: tiệm cận đứng $x = -1$, tiệm cận ngang $y = 2$, $y(0) = -1 < 0$ và $y = 0 \\Leftrightarrow x = \\dfrac{1}{2}$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Cho hình hộp $ABCD.A'B'C'D'$ (minh họa như hình bên). Mệnh đề nào sau đây <b>sai</b>?<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\"><polygon points=\"70,190 220,190 270,140 120,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><polygon points=\"70,80 220,80 270,30 120,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"270\" y1=\"140\" x2=\"270\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"70\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"220\" y1=\"190\" x2=\"270\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/><text x=\"52\" y=\"208\" font-size=\"17\">A</text><text x=\"224\" y=\"208\" font-size=\"17\">B</text><text x=\"276\" y=\"148\" font-size=\"17\">C</text><text x=\"100\" y=\"152\" font-size=\"17\">D</text><text x=\"48\" y=\"78\" font-size=\"17\">A′</text><text x=\"224\" y=\"78\" font-size=\"17\">B′</text><text x=\"276\" y=\"32\" font-size=\"17\">C′</text><text x=\"98\" y=\"28\" font-size=\"17\">D′</text></svg></div>",
        "options": [
          "$\\overrightarrow{AB} = \\overrightarrow{CD}$",
          "$\\left|\\overrightarrow{AB}\\right| = \\left|\\overrightarrow{CD}\\right|$",
          "$\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$",
          "$\\overrightarrow{AC} = \\overrightarrow{B'C'} + \\overrightarrow{D'C'}$"
        ],
        "answer": 0,
        "giaiThich": "Mặt đáy $ABCD$ là hình bình hành nên $\\overrightarrow{AB} = \\overrightarrow{DC}$, tức là $\\overrightarrow{AB}$ và $\\overrightarrow{CD}$ ngược hướng; mệnh đề A sai. Các mệnh đề còn lại đều đúng, chẳng hạn $\\overrightarrow{B'C'} = \\overrightarrow{AD}$ và $\\overrightarrow{D'C'} = \\overrightarrow{AB}$ nên tổng của chúng bằng $\\overrightarrow{AC}$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;\\ -2;\\ 3)$ và $\\vec{b} = (4;\\ -5;\\ -1)$. Tích vô hướng của $\\vec{a}$ và $\\vec{b}$ là:",
        "options": [
          "$17$",
          "$-3$",
          "$-9$",
          "$11$"
        ],
        "answer": 3,
        "giaiThich": "$\\vec{a} \\cdot \\vec{b} = 1 \\cdot 4 + (-2) \\cdot (-5) + 3 \\cdot (-1) = 4 + 10 - 3 = 11$."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Thống kê thời gian tự học trong ngày (tính bằng giờ) của 40 học sinh được cho trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (giờ)</th><td>[0; 1)</td><td>[1; 2)</td><td>[2; 3)</td><td>[3; 4)</td><td>[4; 5)</td></tr><tr><th>Số học sinh</th><td>5</td><td>12</td><td>15</td><td>6</td><td>2</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên là:",
        "options": [
          "$5$",
          "$4$",
          "$1$",
          "$40$"
        ],
        "answer": 0,
        "giaiThich": "Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $R = 5 - 0 = 5$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Cho mẫu số liệu ghép nhóm về chiều cao của 50 cây giống sau 1 tháng gieo trồng có các tứ phân vị $Q_1 = 12{,}5$ và $Q_3 = 18{,}2$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu trên là:",
        "options": [
          "$5{,}5$",
          "$30{,}7$",
          "$15{,}35$",
          "$5{,}7$"
        ],
        "answer": 3,
        "giaiThich": "$\\Delta_Q = Q_3 - Q_1 = 18{,}2 - 12{,}5 = 5{,}7$."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Khảo sát khối lượng của 30 quả cam trong một lô hàng thu được phương sai của mẫu số liệu ghép nhóm là $s^2 = 6{,}25$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đó bằng:",
        "options": [
          "$2{,}5$",
          "$39{,}1$",
          "$12{,}5$",
          "$6{,}3$"
        ],
        "answer": 0,
        "giaiThich": "Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{6{,}25} = 2{,}5$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = x^3 - 3x^2 + 2$ có đồ thị $(C)$. Xét tính đúng/sai của các khẳng định sau:",
        "statements": [
          {
            "text": "Đạo hàm của hàm số là $y' = 3x^2 - 6x$.",
            "answer": true
          },
          {
            "text": "Hàm số nghịch biến trên khoảng $(0;\\ 2)$.",
            "answer": true
          },
          {
            "text": "Đồ thị hàm số $(C)$ có điểm cực tiểu là $A(2;\\ -2)$ và điểm cực đại là $B(0;\\ 2)$.",
            "answer": true
          },
          {
            "text": "Phương trình $x^3 - 3x^2 + 2 = m$ có 3 nghiệm phân biệt khi và chỉ khi $m < 2$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $(x^3 - 3x^2 + 2)' = 3x^2 - 6x$.<br><b>b) Đúng.</b> $y' = 3x(x - 2) < 0$ với mọi $x \\in (0;\\ 2)$ nên hàm số nghịch biến trên khoảng đó.<br><b>c) Đúng.</b> $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$; $y'$ đổi dấu $+$ sang $-$ tại $x = 0$ và $-$ sang $+$ tại $x = 2$, với $f(0) = 2$, $f(2) = -2$. Vậy điểm cực đại là $B(0;\\ 2)$, điểm cực tiểu là $A(2;\\ -2)$.<br><b>d) Sai.</b> Đường thẳng $y = m$ cắt $(C)$ tại ba điểm phân biệt khi và chỉ khi $-2 < m < 2$ (nằm giữa hai giá trị cực trị), không phải chỉ $m < 2$."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Khảo sát điểm kiểm tra môn Toán của hai lớp 12A và 12B thu được kết quả ở bảng số liệu ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Khoảng điểm</th><td>[5; 6)</td><td>[6; 7)</td><td>[7; 8)</td><td>[8; 9)</td><td>[9; 10]</td></tr><tr><th>Lớp 12A (số học sinh)</th><td>4</td><td>10</td><td>16</td><td>8</td><td>2</td></tr><tr><th>Lớp 12B (số học sinh)</th><td>2</td><td>6</td><td>14</td><td>12</td><td>6</td></tr></table></div>",
        "statements": [
          {
            "text": "Cỡ mẫu dữ liệu khảo sát của lớp 12A là $n_A = 40$.",
            "answer": true
          },
          {
            "text": "Khoảng biến thiên của mẫu số liệu lớp 12B là $R_B = 5$.",
            "answer": true
          },
          {
            "text": "Điểm trung bình kiểm tra của lớp 12A lớn hơn điểm trung bình kiểm tra của lớp 12B.",
            "answer": false
          },
          {
            "text": "Độ lệch chuẩn của mẫu số liệu lớp 12A nhỏ hơn độ lệch chuẩn của mẫu số liệu lớp 12B.",
            "answer": true
          }
        ],
        "giaiThich": "Giá trị đại diện của năm nhóm lần lượt là $5{,}5;\\ 6{,}5;\\ 7{,}5;\\ 8{,}5;\\ 9{,}5$.<br><b>a) Đúng.</b> $n_A = 4 + 10 + 16 + 8 + 2 = 40$ (lớp 12B cũng có $n_B = 40$).<br><b>b) Đúng.</b> $R_B = 10 - 5 = 5$.<br><b>c) Sai.</b> $\\bar{x}_A = \\dfrac{4 \\cdot 5{,}5 + 10 \\cdot 6{,}5 + 16 \\cdot 7{,}5 + 8 \\cdot 8{,}5 + 2 \\cdot 9{,}5}{40} = 7{,}35$; $\\bar{x}_B = \\dfrac{2 \\cdot 5{,}5 + 6 \\cdot 6{,}5 + 14 \\cdot 7{,}5 + 12 \\cdot 8{,}5 + 6 \\cdot 9{,}5}{40} = 7{,}85$. Vì $7{,}35 < 7{,}85$ nên điểm trung bình của lớp 12A <b>nhỏ hơn</b>.<br><b>d) Đúng.</b> $s_A^2 = \\dfrac{4 \\cdot 5{,}5^2 + 10 \\cdot 6{,}5^2 + 16 \\cdot 7{,}5^2 + 8 \\cdot 8{,}5^2 + 2 \\cdot 9{,}5^2}{40} - 7{,}35^2 = 1{,}0275$ nên $s_A \\approx 1{,}01$; $s_B^2 = \\dfrac{2 \\cdot 5{,}5^2 + 6 \\cdot 6{,}5^2 + 14 \\cdot 7{,}5^2 + 12 \\cdot 8{,}5^2 + 6 \\cdot 9{,}5^2}{40} - 7{,}85^2 = 1{,}1275$ nên $s_B \\approx 1{,}06$. Vậy $s_A < s_B$."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(1;\\ 1;\\ 0)$, $B(3;\\ 1;\\ -2)$, $C(2;\\ 4;\\ 1)$.",
        "statements": [
          {
            "text": "Tọa độ của vectơ $\\overrightarrow{AB} = (2;\\ 0;\\ -2)$ và độ dài $\\left|\\overrightarrow{AB}\\right| = 2\\sqrt{2}$.",
            "answer": true
          },
          {
            "text": "Tọa độ trọng tâm $G$ của tam giác $ABC$ là $G(2;\\ 2;\\ -1)$.",
            "answer": false
          },
          {
            "text": "Tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành là $D(0;\\ 4;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Điểm $M(a;\\ b;\\ c)$ nằm trên mặt phẳng $(Oxy)$ sao cho $MA^2 + MB^2$ đạt giá trị nhỏ nhất, khi đó $a + b + c = 3$.",
            "answer": true
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $\\overrightarrow{AB} = (3 - 1;\\ 1 - 1;\\ -2 - 0) = (2;\\ 0;\\ -2)$, độ dài $\\sqrt{2^2 + 0^2 + (-2)^2} = 2\\sqrt{2}$.<br><b>b) Sai.</b> Trọng tâm là $G\\left(\\dfrac{1 + 3 + 2}{3};\\ \\dfrac{1 + 1 + 4}{3};\\ \\dfrac{0 - 2 + 1}{3}\\right) = \\left(2;\\ 2;\\ -\\dfrac{1}{3}\\right)$, cao độ bằng $-\\dfrac{1}{3}$ chứ không phải $-1$.<br><b>c) Đúng.</b> $ABCD$ là hình bình hành khi $\\overrightarrow{AB} = \\overrightarrow{DC}$; với $D(x;\\ y;\\ z)$ ta được $2 - x = 2$, $4 - y = 0$, $1 - z = -2$, tức là $D(0;\\ 4;\\ 3)$.<br><b>d) Đúng.</b> $M \\in (Oxy)$ nên $M(a;\\ b;\\ 0)$ và $MA^2 + MB^2 = (a - 1)^2 + (b - 1)^2 + (a - 3)^2 + (b - 1)^2 + 4 = 2(a - 2)^2 + 2(b - 1)^2 + 6 \\ge 6$. Giá trị nhỏ nhất đạt tại $a = 2$, $b = 1$, $c = 0$, khi đó $a + b + c = 3$."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Một vật chuyển động theo quy luật $S(t) = -\\dfrac{2}{3}t^3 + 6t^2 + 8t$ $(t \\ge 0)$, với $t$ (giây) là khoảng thời gian tính từ lúc vật bắt đầu chuyển động và $S$ (mét) là quãng đường vật chuyển động trong thời gian đó.",
        "statements": [
          {
            "text": "Vận tốc của chất điểm tại thời điểm $t = 3$ (s) là $26$ (m/s).",
            "answer": true
          },
          {
            "text": "Vật chuyển động sau $6$ (s) thì đứng yên.",
            "answer": false
          },
          {
            "text": "Gia tốc của chất điểm tại thời điểm $t = 2$ (s) là $4$ (m/s$^2$).",
            "answer": true
          },
          {
            "text": "Trong khoảng thời gian $5$ giây, kể từ lúc bắt đầu chuyển động, vận tốc lớn nhất của chất điểm là $24$ (m/s).",
            "answer": false
          }
        ],
        "giaiThich": "Vận tốc $v(t) = S'(t) = -2t^2 + 12t + 8$ (m/s); gia tốc $a(t) = v'(t) = -4t + 12$ (m/s$^2$).<br><b>a) Đúng.</b> $v(3) = -18 + 36 + 8 = 26$ (m/s).<br><b>b) Sai.</b> $v(6) = -72 + 72 + 8 = 8 \\ne 0$ nên sau $6$ giây vật vẫn đang chuyển động.<br><b>c) Đúng.</b> $a(2) = -8 + 12 = 4$ (m/s$^2$).<br><b>d) Sai.</b> Trên đoạn $[0;\\ 5]$, $v'(t) = 0 \\Leftrightarrow t = 3$; $v(0) = 8$, $v(3) = 26$, $v(5) = 18$. Vận tốc lớn nhất trong $5$ giây đầu là $26$ m/s, không phải $24$ m/s."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Cho hàm số bậc ba $y = ax^3 + bx^2 + cx + d$ $(a \\ne 0)$ có đồ thị đi qua điểm $A(0;\\ 2)$ và đạt cực trị tại các điểm $x_1 = 1$, $x_2 = 3$. Tính $y(3)$.",
        "dapAn": "2",
        "giaiThich": "Đồ thị qua $A(0;\\ 2)$ nên $d = 2$. $y' = 3ax^2 + 2bx + c$ nhận $x = 1$ và $x = 3$ làm hai nghiệm nên theo định lí Vi-ét: $-\\dfrac{2b}{3a} = 1 + 3$ và $\\dfrac{c}{3a} = 1 \\cdot 3$, suy ra $b = -6a$, $c = 9a$. Khi đó $y = ax^3 - 6ax^2 + 9ax + 2$ và $y(3) = 27a - 54a + 27a + 2 = 2$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Một bể chứa nước dạng hình hộp chữ nhật không nắp có thể tích bằng $36$ m$^3$. Đáy bể là hình chữ nhật có chiều dài gấp đôi chiều rộng. Tính chiều rộng của đáy bể (theo đơn vị mét) để diện tích bề mặt của bể (bao gồm diện tích xung quanh và diện tích đáy) đạt giá trị nhỏ nhất.",
        "dapAn": "3",
        "giaiThich": "Gọi chiều rộng đáy là $x$ (m), $x > 0$; chiều dài là $2x$, chiều cao $h = \\dfrac{36}{2x^2} = \\dfrac{18}{x^2}$ (m).<br>Diện tích bề mặt: $S(x) = 2x^2 + 2(x + 2x)h = 2x^2 + \\dfrac{108}{x}$ với $x > 0$; $S'(x) = 4x - \\dfrac{108}{x^2} = \\dfrac{4(x^3 - 27)}{x^2}$; $S'(x) = 0 \\Leftrightarrow x = 3$; $S'$ đổi dấu từ $-$ sang $+$ tại $x = 3$.<br>Vậy diện tích bề mặt nhỏ nhất khi chiều rộng đáy bằng $3$ m."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho hàm số $y = \\dfrac{x^2}{x - 1}$ có đồ thị $(C)$ và parabol $(P)$: $y = ax^2 + bx + c$ đi qua điểm cực đại của $(C)$ và có đỉnh là điểm cực tiểu của $(C)$. Tính $a + b + c$.",
        "dapAn": "3",
        "giaiThich": "$y' = \\dfrac{x^2 - 2x}{(x - 1)^2}$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Từ dấu của $y'$, $(C)$ có điểm cực đại $(0;\\ 0)$ và điểm cực tiểu $(2;\\ 4)$.<br>Parabol có đỉnh $(2;\\ 4)$ nên viết được dưới dạng $y = a(x - 2)^2 + 4$; nó đi qua $(0;\\ 0)$ nên $4a + 4 = 0$, tức là $a = -1$. Vậy $(P)$: $y = -(x - 2)^2 + 4 = -x^2 + 4x$, suy ra $a + b + c = -1 + 4 + 0 = 3$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Trong không gian $Oxyz$ (đơn vị đo kilômét), một thiết bị bay không người lái (drone) cất cánh từ điểm $A(1;\\ 2;\\ 0)$ và bay thẳng đều đến điểm $B(7;\\ 10;\\ 4)$ trong vòng $4$ phút. Giữ nguyên vận tốc và hướng bay, sau $2$ phút tiếp theo drone sẽ đến vị trí điểm $C(x_0;\\ y_0;\\ z_0)$. Tính giá trị của biểu thức $x_0 + y_0 + z_0$.",
        "dapAn": "30",
        "giaiThich": "Bay thẳng đều nên trong $2$ phút drone đi được nửa quãng đường của $4$ phút: $\\overrightarrow{BC} = \\dfrac{1}{2}\\overrightarrow{AB}$. $\\overrightarrow{AB} = (6;\\ 8;\\ 4)$ nên $\\overrightarrow{BC} = (3;\\ 4;\\ 2)$ và $C(10;\\ 14;\\ 6)$. Vậy $x_0 + y_0 + z_0 = 10 + 14 + 6 = 30$."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Trong không gian $Oxyz$, tam giác $ABC$ có các đỉnh $A(2;\\ 0;\\ 1)$, $B(-7;\\ -11;\\ -4)$ và $C(5;\\ 0;\\ 10)$. Điểm $M(a;\\ b;\\ c)$ thuộc miền trong tam giác $ABC$ sao cho tam giác $MAB$ có diện tích bằng $2$ lần diện tích tam giác $MBC$ và bằng $3$ lần diện tích tam giác $MCA$. Tính $a + b + c$.",
        "dapAn": "5",
        "giaiThich": "Đặt $S_{MCA} = 2k$ thì $S_{MAB} = 6k$, $S_{MBC} = 3k$ và $S_{ABC} = 11k$. Gọi $D$ là giao điểm của $AM$ với $BC$.<br>Hai tam giác $MAB$, $MCA$ chung cạnh $AM$ nên $\\dfrac{BD}{CD} = \\dfrac{S_{MAB}}{S_{MCA}} = 3$, suy ra $\\overrightarrow{BD} = \\dfrac{3}{4}\\overrightarrow{BC} = \\left(9;\\ \\dfrac{33}{4};\\ \\dfrac{21}{2}\\right)$ và $D\\left(2;\\ -\\dfrac{11}{4};\\ \\dfrac{13}{2}\\right)$.<br>Hai tam giác $MBC$, $ABC$ chung cạnh $BC$ nên $\\dfrac{MD}{AD} = \\dfrac{S_{MBC}}{S_{ABC}} = \\dfrac{3}{11}$, suy ra $\\overrightarrow{AM} = \\dfrac{8}{11}\\overrightarrow{AD} = (0;\\ -2;\\ 4)$ và $M(2;\\ -2;\\ 5)$. Vậy $a + b + c = 2 - 2 + 5 = 5$."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Thống kê thời gian di chuyển từ nhà đến trường (phút) của 50 học sinh được cho bởi bảng số liệu ghép nhóm:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><td>[10; 15)</td><td>[15; 20)</td><td>[20; 25)</td><td>[25; 30)</td><td>[30; 35)</td></tr><tr><th>Số học sinh</th><td>6</td><td>14</td><td>18</td><td>8</td><td>4</td></tr></table></div>Tính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).",
        "dapAn": "7,54",
        "giaiThich": "Cỡ mẫu $n = 50$; tần số tích lũy của các nhóm lần lượt là $6;\\ 20;\\ 38;\\ 46;\\ 50$.<br>$\\dfrac{n}{4} = 12{,}5$ thuộc khoảng tích lũy của nhóm $[15;\\ 20)$ nên $Q_1 = 15 + \\dfrac{12{,}5 - 6}{14} \\cdot 5 = \\dfrac{485}{28} \\approx 17{,}32$.<br>$\\dfrac{3n}{4} = 37{,}5$ thuộc khoảng tích lũy của nhóm $[20;\\ 25)$ nên $Q_3 = 20 + \\dfrac{37{,}5 - 20}{18} \\cdot 5 = \\dfrac{895}{36} \\approx 24{,}86$.<br>Vậy $\\Delta_Q = Q_3 - Q_1 = \\dfrac{895}{36} - \\dfrac{485}{28} \\approx 7{,}54$ (phút)."
      }
    ]
  },
  {
    "id": "ha-noi",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Hà Nội (mã đề 1205)",
    "moTa": "Sở GD&ĐT Hà Nội · Kiểm tra cuối học kỳ I, năm học 2026–2027",
    "thoiGianPhut": 90,
    "pdfDe": "ha-noi-de-va-dap-an.pdf",
    "pdfDapAn": "ha-noi-de-va-dap-an.pdf",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hàm số $y=f(x)$ có đồ thị như hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 320 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba cực đại (-1;2) cực tiểu (1;-2)\">\n<line x1=\"20\" y1=\"130\" x2=\"305\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"245\" x2=\"170\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M55,240 C75,170 90,80 120,70 C150,60 165,110 180,150 C195,190 215,195 230,185 C250,170 265,80 280,25\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<line x1=\"120\" y1=\"70\" x2=\"170\" y2=\"70\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"120\" y1=\"70\" x2=\"120\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"220\" y1=\"190\" x2=\"170\" y2=\"190\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<text x=\"105\" y=\"150\" font-size=\"16\">-1</text><text x=\"176\" y=\"150\" font-size=\"16\">O</text>\n<text x=\"214\" y=\"122\" font-size=\"16\">1</text><text x=\"178\" y=\"74\" font-size=\"16\">2</text>\n<text x=\"140\" y=\"196\" font-size=\"16\">-2</text>\n<text x=\"298\" y=\"122\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"178\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$(-\\infty;-1)$",
          "$(-1;1)$",
          "$(-2;2)$",
          "$(1;+\\infty)$"
        ],
        "answer": 1,
        "giaiThich": "Đồ thị đi lên tới điểm cực đại $(-1;2)$ rồi đi xuống tới điểm cực tiểu $(1;-2)$, nên hàm số nghịch biến trên khoảng $(-1;1)$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Khảo sát thời gian (đơn vị phút) truy cập internet trong một ngày của 100 học sinh lớp 12, người ta thu được mẫu số liệu ghép nhóm như sau.<div class=\"fig\"><table class=\"data-table\">\n<tr><th>Thời gian (phút)</th><td>[30; 40)</td><td>[40; 50)</td><td>[50; 60)</td><td>[60; 70)</td><td>[70; 80)</td></tr>\n<tr><th>Số học sinh</th><td>6</td><td>22</td><td>25</td><td>34</td><td>13</td></tr>\n</table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
        "options": [
          "$10$",
          "$60$",
          "$50$",
          "$80$"
        ],
        "answer": 2,
        "giaiThich": "Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $R=80-30=50$ (phút)."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Cho hàm số $y=f(x)$ có đồ thị như hình bên. Trên đoạn $[-1;2]$, hàm số đã cho đạt giá trị nhỏ nhất tại<div class=\"fig\"><svg viewBox=\"0 0 320 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số qua (-1;3), cực tiểu (0;-1), cực đại (2;3)\">\n<line x1=\"20\" y1=\"200\" x2=\"305\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"245\" x2=\"110\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M45,20 C55,90 65,140 80,170 C95,200 105,215 120,210 C145,200 165,120 190,85 C215,55 235,55 250,80 C265,105 275,180 285,240\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<line x1=\"60\" y1=\"70\" x2=\"230\" y2=\"70\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"60\" y1=\"70\" x2=\"60\" y2=\"200\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"230\" y1=\"70\" x2=\"230\" y2=\"200\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"110\" y1=\"215\" x2=\"140\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<text x=\"42\" y=\"220\" font-size=\"16\">-1</text><text x=\"92\" y=\"220\" font-size=\"16\">O</text>\n<text x=\"224\" y=\"220\" font-size=\"16\">2</text><text x=\"118\" y=\"66\" font-size=\"16\">3</text>\n<text x=\"142\" y=\"220\" font-size=\"16\">-1</text>\n<text x=\"298\" y=\"192\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"118\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$x=-1$",
          "$x=1$",
          "$x=0$",
          "$x=3$"
        ],
        "answer": 2,
        "giaiThich": "Trên đoạn $[-1;2]$ điểm thấp nhất của đồ thị là $(0;-1)$, nên giá trị nhỏ nhất đạt tại $x=0$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau.<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-3$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>||</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$-5$</td><td class=\"arrow\">↘</td><td>$-\\infty$ || $+\\infty$</td><td class=\"arrow\">↘</td><td>$3$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Giá trị cực tiểu của hàm số đã cho bằng",
        "options": [
          "$3$",
          "$-5$",
          "$-3$",
          "$1$"
        ],
        "answer": 0,
        "giaiThich": "$f'(x)$ đổi dấu từ âm sang dương khi qua $x=1$ nên hàm số đạt cực tiểu tại $x=1$, giá trị cực tiểu là $f(1)=3$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hình lăng trụ $ABC.A'B'C'$ (tham khảo hình vẽ). Vectơ nào sau đây bằng vectơ $\\overrightarrow{BC}$?<div class=\"fig\"><svg viewBox=\"0 0 300 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lăng trụ ABC.A'B'C'\">\n<polygon points=\"90,50 170,75 250,45\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"50\" x2=\"105\" y2=\"185\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"75\" x2=\"185\" y2=\"210\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"250\" y1=\"45\" x2=\"260\" y2=\"180\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"105\" y1=\"185\" x2=\"185\" y2=\"210\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"210\" x2=\"260\" y2=\"180\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"105\" y1=\"185\" x2=\"260\" y2=\"180\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"72\" y=\"48\" font-size=\"17\">A</text><text x=\"162\" y=\"66\" font-size=\"17\">B</text>\n<text x=\"256\" y=\"42\" font-size=\"17\">C</text><text x=\"76\" y=\"192\" font-size=\"17\">A′</text>\n<text x=\"176\" y=\"232\" font-size=\"17\">B′</text><text x=\"264\" y=\"188\" font-size=\"17\">C′</text>\n</svg></div>",
        "options": [
          "$\\overrightarrow{B'C}$",
          "$\\overrightarrow{B'C'}$",
          "$\\overrightarrow{A'B'}$",
          "$\\overrightarrow{AB'}$"
        ],
        "answer": 1,
        "giaiThich": "Tứ giác $BCC'B'$ là hình bình hành nên $\\overrightarrow{BC}=\\overrightarrow{B'C'}$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Cho một mẫu số liệu ghép nhóm có phương sai bằng $0{,}25$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đã cho bằng",
        "options": [
          "$0{,}125$",
          "$0{,}0625$",
          "$0{,}5$",
          "$0{,}05$"
        ],
        "answer": 2,
        "giaiThich": "Độ lệch chuẩn là căn bậc hai của phương sai: $s=\\sqrt{0{,}25}=0{,}5$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Cho mẫu số liệu ghép nhóm có các tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $Q_1, Q_2, Q_3$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đã cho bằng",
        "options": [
          "$Q_2-Q_1$",
          "$Q_1-Q_3$",
          "$Q_3+Q_1-Q_2$",
          "$Q_3-Q_1$"
        ],
        "answer": 3,
        "giaiThich": "Theo định nghĩa, khoảng tứ phân vị là $\\Delta_Q=Q_3-Q_1$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho vectơ $\\overrightarrow{OM}=2\\vec{i}+3\\vec{j}-\\vec{k}$. Tọa độ của điểm $M$ là",
        "options": [
          "$(2;3;1)$",
          "$(-2;3;1)$",
          "$(2;-3;-1)$",
          "$(2;3;-1)$"
        ],
        "answer": 3,
        "giaiThich": "Tọa độ của $M$ chính là tọa độ của $\\overrightarrow{OM}$, tức $M(2;3;-1)$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}(2;3;1)$ và $\\vec{b}(1;1;0)$. Tọa độ của vectơ $\\vec{a}-\\vec{b}$ là",
        "options": [
          "$(3;4;1)$",
          "$(-3;-4;-1)$",
          "$(1;2;1)$",
          "$(-1;-2;-1)$"
        ],
        "answer": 2,
        "giaiThich": "$\\vec{a}-\\vec{b}=(2-1;\\ 3-1;\\ 1-0)=(1;2;1)$."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Đường tiệm cận xiên của đồ thị hàm số $y=x+1-\\dfrac{1}{x}$ có phương trình là",
        "options": [
          "$y=-x$",
          "$y=x+1$",
          "$y=x-1$",
          "$y=x$"
        ],
        "answer": 1,
        "giaiThich": "Vì $y-(x+1)=-\\dfrac{1}{x}\\to 0$ khi $x\\to\\pm\\infty$ nên đường thẳng $y=x+1$ là tiệm cận xiên."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai điểm $M(1;-2;2)$ và $N(1;0;4)$. Gọi $I$ là trung điểm của đoạn thẳng $MN$, tọa độ của điểm $I$ là",
        "options": [
          "$(0;2;2)$",
          "$(1;-1;3)$",
          "$(2;-2;6)$",
          "$(1;0;3)$"
        ],
        "answer": 1,
        "giaiThich": "$I\\left(\\dfrac{1+1}{2};\\ \\dfrac{-2+0}{2};\\ \\dfrac{2+4}{2}\\right)=(1;-1;3)$."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Cho hàm số $y=\\dfrac{ax+b}{cx+d}$ ($c\\ne 0$, $ad-bc\\ne 0$) có đồ thị như hình vẽ. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là<div class=\"fig\"><svg viewBox=\"0 0 320 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức tiệm cận đứng x=1 tiệm cận ngang y=2\">\n<line x1=\"20\" y1=\"180\" x2=\"305\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"130\" y1=\"245\" x2=\"130\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"180\" y1=\"10\" x2=\"180\" y2=\"250\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"20\" y1=\"100\" x2=\"305\" y2=\"100\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M25,118 C70,122 115,140 135,175 C155,210 168,235 172,248\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<path d=\"M190,15 C200,70 225,95 260,102 C280,106 295,104 305,103\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<text x=\"112\" y=\"200\" font-size=\"16\">O</text><text x=\"174\" y=\"200\" font-size=\"16\">1</text>\n<text x=\"112\" y=\"96\" font-size=\"16\">2</text>\n<text x=\"298\" y=\"172\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"138\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$x=1$",
          "$y=2$",
          "$y=1$",
          "$x=2$"
        ],
        "answer": 0,
        "giaiThich": "Khi $x\\to 1$ đồ thị tiến ra vô cực (đường đứt nét đứng $x=1$), còn $y=2$ là tiệm cận ngang. Vậy tiệm cận đứng là $x=1$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Một cơ sở X chuyên lắp ráp một loại sản phẩm và bán ra thị trường với giá 40 triệu đồng cho mỗi sản phẩm. Chi phí mỗi tháng của cơ sở X là $C(x)=0{,}0005x^3+0{,}015x^2+22x+600$ (triệu đồng), với $x$ là số sản phẩm lắp ráp được trong tháng đó. Biết rằng mỗi tháng cơ sở X lắp ráp được không quá 150 sản phẩm và số sản phẩm lắp ráp đều được bán hết trong tháng đó. Gọi $P(x)$ là lợi nhuận trong một tháng của cơ sở X (đơn vị triệu đồng).",
        "statements": [
          {
            "text": "Doanh thu trong một tháng của cơ sở X là $40x$ (triệu đồng).",
            "answer": true
          },
          {
            "text": "$P(x)=-0{,}0005x^3-0{,}015x^2+18x-600$.",
            "answer": true
          },
          {
            "text": "$P'(x)=-0{,}0015x^2-0{,}03x+18$.",
            "answer": true
          },
          {
            "text": "Lợi nhuận trong một tháng mà cơ sở X đạt được có thể lớn hơn 550 triệu đồng.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Bán hết $x$ sản phẩm giá 40 triệu đồng/sản phẩm nên doanh thu là $40x$ triệu đồng.<br><b>b) Đúng.</b> $P(x)=40x-C(x)=-0{,}0005x^3-0{,}015x^2+18x-600$.<br><b>c) Đúng.</b> Đạo hàm từng hạng tử: $P'(x)=-0{,}0015x^2-0{,}03x+18$.<br><b>d) Sai.</b> Trên $[0;150]$, $P'(x)=0\\Leftrightarrow x=100$ (loại $x=-120$); $P(0)=-600$, $P(100)=550$, $P(150)=75$. Lợi nhuận lớn nhất đúng bằng 550 triệu đồng nên không thể lớn hơn 550."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Kiểm tra khối lượng 50 gói cà phê của một dây chuyền đóng gói, người ta thu được mẫu số liệu ghép nhóm như sau.<div class=\"fig\"><table class=\"data-table\">\n<tr><th>Khối lượng (gam)</th><td>[496; 498)</td><td>[498; 500)</td><td>[500; 502)</td><td>[502; 504)</td><td>[504; 506)</td><td>[506; 508)</td></tr>\n<tr><th>Số gói</th><td>2</td><td>5</td><td>17</td><td>15</td><td>8</td><td>3</td></tr>\n</table></div>",
        "statements": [
          {
            "text": "Số gói cà phê có khối lượng nhỏ hơn 500 gam là 7 gói.",
            "answer": true
          },
          {
            "text": "Giá trị đại diện của nhóm $[500;502)$ là 500.",
            "answer": false
          },
          {
            "text": "Trong mẫu số liệu ghép nhóm trên, khối lượng trung bình của các gói cà phê là 502,24 gam.",
            "answer": true
          },
          {
            "text": "Phương sai của mẫu số liệu ghép nhóm trên lớn hơn 5,5.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Hai nhóm đầu có $2+5=7$ gói.<br><b>b) Sai.</b> Giá trị đại diện là trung điểm $\\dfrac{500+502}{2}=501$.<br><b>c) Đúng.</b> Với giá trị đại diện $497;499;501;503;505;507$: $\\bar{x}=\\dfrac{2\\cdot497+5\\cdot499+17\\cdot501+15\\cdot503+8\\cdot505+3\\cdot507}{50}=\\dfrac{25112}{50}=502{,}24$ gam.<br><b>d) Sai.</b> $s^2=\\dfrac{12612522}{50}-502{,}24^2=5{,}4224<5{,}5$."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $A$. Biết $AB=6$, $AC=3$ và $AA'=3$. Xét hệ tọa độ $Oxyz$ với gốc tọa độ $O$ trùng với điểm $A$ và các tia $Ox, Oy, Oz$ lần lượt trùng với các tia $AB, AC, AA'$ (tham khảo hình vẽ). Gọi $G$ là trọng tâm của tam giác $A'BC$.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Lăng trụ đứng ABC.A'B'C' trong hệ tọa độ Oxyz gốc A\">\n<line x1=\"170\" y1=\"130\" x2=\"90\" y2=\"225\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"130\" x2=\"310\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"25\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<polygon points=\"170,55 285,55 285,130\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"55\" x2=\"75\" y2=\"110\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"75\" y1=\"110\" x2=\"285\" y2=\"55\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"75\" y1=\"110\" x2=\"90\" y2=\"225\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"225\" x2=\"285\" y2=\"130\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"130\" x2=\"285\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"170\" y1=\"130\" x2=\"90\" y2=\"225\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"150\" y=\"50\" font-size=\"17\">A′</text><text x=\"290\" y=\"50\" font-size=\"17\">C′</text>\n<text x=\"48\" y=\"112\" font-size=\"17\">B′</text><text x=\"152\" y=\"126\" font-size=\"17\">A</text>\n<text x=\"288\" y=\"148\" font-size=\"17\">C</text><text x=\"84\" y=\"246\" font-size=\"17\">B</text>\n<text x=\"60\" y=\"240\" font-size=\"15\" font-style=\"italic\">x</text><text x=\"314\" y=\"136\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"176\" y=\"24\" font-size=\"15\" font-style=\"italic\">z</text>\n<text x=\"222\" y=\"122\" font-size=\"15\">3</text><text x=\"112\" y=\"192\" font-size=\"15\">6</text>\n</svg></div>",
        "statements": [
          {
            "text": "Tọa độ của điểm $B$ là $(6;0;0)$.",
            "answer": true
          },
          {
            "text": "Tọa độ của điểm $G$ là $(6;3;3)$.",
            "answer": false
          },
          {
            "text": "$\\overrightarrow{AB'}=(6;0;3)$.",
            "answer": true
          },
          {
            "text": "Gọi $\\alpha$ là số đo của góc giữa hai vectơ $\\overrightarrow{AG}$ và $\\overrightarrow{AB'}$. Khi đó $\\cos\\alpha=\\dfrac{\\sqrt{30}}{6}$.",
            "answer": true
          }
        ],
        "giaiThich": "Ta có $A(0;0;0)$, $B(6;0;0)$, $C(0;3;0)$, $A'(0;0;3)$, $B'(6;0;3)$.<br><b>a) Đúng.</b> $B$ nằm trên tia $Ox$, $AB=6$.<br><b>b) Sai.</b> $G$ là trung bình cộng tọa độ của $A',B,C$ nên $G(2;1;1)$.<br><b>c) Đúng.</b> $\\overrightarrow{AB'}=B'-A=(6;0;3)$.<br><b>d) Đúng.</b> $\\overrightarrow{AG}=(2;1;1)$ nên $\\cos\\alpha=\\dfrac{2\\cdot6+1\\cdot0+1\\cdot3}{\\sqrt{6}\\,\\sqrt{45}}=\\dfrac{15}{3\\sqrt{30}}=\\dfrac{\\sqrt{30}}{6}$."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Cho hàm số $y=f(x)=\\dfrac{x+1}{x-5}$.",
        "statements": [
          {
            "text": "Tập xác định của hàm số $y=f(x)$ là $\\mathbb{R}\\setminus\\{5\\}$.",
            "answer": true
          },
          {
            "text": "Hàm số $y=f(x)$ có đạo hàm là $y'=\\dfrac{-6}{(x-5)^2}$.",
            "answer": true
          },
          {
            "text": "Hàm số $y=f(x)$ đồng biến trên khoảng $(-\\infty;+\\infty)$.",
            "answer": false
          },
          {
            "text": "Đồ thị của hàm số $y=f(x)$ không có điểm cực trị.",
            "answer": true
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Hàm số xác định khi $x\\ne5$.<br><b>b) Đúng.</b> $y'=\\dfrac{(x-5)-(x+1)}{(x-5)^2}=\\dfrac{-6}{(x-5)^2}$.<br><b>c) Sai.</b> $y'<0$ với mọi $x\\ne5$ nên hàm số nghịch biến trên từng khoảng $(-\\infty;5)$ và $(5;+\\infty)$.<br><b>d) Đúng.</b> Đạo hàm không đổi dấu, không triệt tiêu nên đồ thị không có điểm cực trị."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Trong không gian với một hệ trục tọa độ $Oxyz$ cho trước có một đơn vị dài trên mỗi trục tương ứng với 1 km trên thực tế. Một chiếc máy bay di chuyển theo hướng và tốc độ không đổi từ điểm $B(240;250;8)$ đến điểm $C(170;225;8)$ trong 5 phút. Máy bay tiếp tục giữ nguyên hướng và tốc độ bay trong 2 phút tiếp theo thì đến điểm $D(x;y;z)$. Khi đó, máy bay (ở vị trí $D$) cách đài kiểm soát không lưu đặt tại điểm $A\\left(0;0;\\dfrac{3}{100}\\right)$ bao nhiêu ki-lô-mét (làm tròn kết quả đến hàng đơn vị)?",
        "dapAn": "258",
        "giaiThich": "$\\overrightarrow{BC}=(-70;-25;0)$. Bay tiếp 2 phút bằng $\\dfrac{2}{5}$ quãng đường 5 phút nên $\\overrightarrow{CD}=\\dfrac{2}{5}\\overrightarrow{BC}=(-28;-10;0)$, suy ra $D(142;215;8)$. Khoảng cách $AD=\\sqrt{142^2+215^2+(8-0{,}03)^2}\\approx257{,}8\\approx258$ km."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=x(x^2-25)$, $\\forall x\\in\\mathbb{R}$. Hàm số $y=f(x)$ có tất cả bao nhiêu điểm cực trị?",
        "dapAn": "3",
        "giaiThich": "$f'(x)=x(x-5)(x+5)$ có ba nghiệm đơn $-5;0;5$, đạo hàm đổi dấu qua mỗi nghiệm nên hàm số có 3 điểm cực trị."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho hàm số $y=f(x)=\\dfrac{x^2-x+m}{x-n}$ (với $m, n$ là hằng số) có đồ thị như hình vẽ. Giá trị của $m+n$ bằng bao nhiêu?<div class=\"fig\"><svg viewBox=\"0 0 320 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức bậc hai trên bậc nhất, tiệm cận đứng x=1, cực đại (0;-1)\">\n<line x1=\"20\" y1=\"195\" x2=\"305\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"140\" y1=\"255\" x2=\"140\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"175\" y1=\"10\" x2=\"175\" y2=\"260\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"35\" y1=\"255\" x2=\"290\" y2=\"70\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M40,248 C80,225 110,215 140,218 C160,220 168,235 171,255\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<path d=\"M182,15 C188,70 200,105 225,112 C255,120 280,95 300,72\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<text x=\"122\" y=\"214\" font-size=\"16\">O</text><text x=\"146\" y=\"214\" font-size=\"16\">-1</text>\n<text x=\"178\" y=\"214\" font-size=\"16\">1</text>\n<text x=\"298\" y=\"187\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"148\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "dapAn": "2",
        "giaiThich": "Từ đồ thị, tiệm cận đứng là $x=1$ nên $n=1$; đồ thị có điểm cực đại $(0;-1)$ nên $f(0)=\\dfrac{m}{-1}=-1$, tức $m=1$. Vậy $m+n=2$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Cho tứ diện $OABC$ có các cạnh $OA, OB, OC$ đôi một vuông góc và $OA=OB=OC=6$. Gọi $M$ là trung điểm của cạnh $AC$. Tích vô hướng $\\overrightarrow{OA}\\cdot\\overrightarrow{BM}$ bằng bao nhiêu?",
        "dapAn": "18",
        "giaiThich": "Đặt hệ trục với $Ox,Oy,Oz$ trùng $OA,OB,OC$: $A(6;0;0)$, $B(0;6;0)$, $C(0;0;6)$, $M(3;0;3)$. Khi đó $\\overrightarrow{OA}=(6;0;0)$, $\\overrightarrow{BM}=(3;-6;3)$ nên tích vô hướng bằng $6\\cdot3=18$."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Từ đoạn dây thép thẳng dài 280 cm, bạn Khuê dự định làm khung của một mô hình có dạng khối chóp cụt tứ giác đều với độ dài cạnh của đáy lớn gấp ba lần độ dài cạnh của đáy nhỏ. Đoạn dây thép này được sử dụng vừa đủ để làm tất cả 12 cạnh của khung gồm 4 cạnh đáy lớn, 4 cạnh đáy nhỏ và 4 cạnh bên (tham khảo hình vẽ). Bạn Khuê cần chọn độ dài cạnh của đáy nhỏ bằng bao nhiêu xăng-ti-mét để thể tích mô hình khối chóp cụt đều lớn nhất (phần hao hụt ở các mối cắt và mối nối coi là không đáng kể)?<div class=\"fig\"><svg viewBox=\"0 0 320 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Khung khối chóp cụt tứ giác đều\">\n<polygon points=\"130,35 195,35 215,60 150,60\" fill=\"rgba(82,183,136,.15)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"60,200 225,200 290,140 125,140\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"130\" y1=\"35\" x2=\"60\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"195\" y1=\"35\" x2=\"290\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"215\" y1=\"60\" x2=\"225\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"60\" x2=\"125\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"125\" y1=\"140\" x2=\"290\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"60\" y1=\"200\" x2=\"125\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n</svg></div>",
        "dapAn": "10",
        "giaiThich": "Gọi cạnh đáy nhỏ là $x$ (cm), cạnh đáy lớn là $3x$, cạnh bên là $\\ell$. Tổng 12 cạnh: $4x+12x+4\\ell=280$ nên $\\ell=70-4x$. Chiều cao $h=\\sqrt{\\ell^2-(x\\sqrt{2})^2}=\\sqrt{(70-4x)^2-2x^2}=\\sqrt{14(x^2-40x+350)}$, với $0<x<20-5\\sqrt{2}$. Thể tích $V=\\dfrac{h}{3}(9x^2+x^2+3x^2)=\\dfrac{13x^2h}{3}$, lớn nhất khi $f(x)=x^4(x^2-40x+350)$ lớn nhất. $f'(x)=2x^3(x-10)(3x-70)$; trên khoảng đang xét $f'$ đổi dấu từ dương sang âm tại $x=10$. Vậy chọn cạnh đáy nhỏ bằng 10 cm."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}(1;1;2)$ và $\\vec{v}(2;y;z)$. Biết rằng, vectơ $\\vec{u}$ cùng phương với vectơ $\\vec{v}$. Giá trị của $y^2+z^2$ bằng bao nhiêu?",
        "dapAn": "20",
        "giaiThich": "$\\vec{v}=k\\vec{u}$; so sánh hoành độ được $k=2$, nên $y=2$, $z=4$ và $y^2+z^2=4+16=20$."
      }
    ]
  },
  {
    "id": "vinh-long-1201",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Vĩnh Long (mã 1201)",
    "moTa": "Sở GD&ĐT Vĩnh Long · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 1201",
    "thoiGianPhut": 90,
    "pdfDe": "",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hàm $f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$2$</td><td class=\"arrow\">↘</td><td>$-5$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Cực tiểu của hàm số đã cho bằng",
        "options": [
          "$2$",
          "$0$",
          "$3$",
          "$-5$"
        ],
        "answer": 3,
        "giaiThich": "Đạo hàm đổi dấu từ âm sang dương khi $x$ qua $3$, tại đó $f(3) = -5$. Vậy cực tiểu (giá trị cực tiểu) của hàm số bằng $-5$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho các vectơ $\\vec{a} = (5;\\ 3;\\ -2)$ và $\\vec{b} = (m;\\ -1;\\ m + 3)$. Có bao nhiêu giá trị nguyên dương của $m$ để góc giữa hai vectơ $\\vec{a}$ và $\\vec{b}$ bằng $90^\\circ$?",
        "options": [
          "$3$",
          "$1$",
          "$2$",
          "$0$"
        ],
        "answer": 1,
        "giaiThich": "Hai vectơ vuông góc khi tích vô hướng bằng $0$: $5m + 3 \\cdot (-1) - 2(m + 3) = 0 \\Leftrightarrow 3m = 9 \\Leftrightarrow m = 3$. Có đúng $1$ giá trị nguyên dương."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Giá trị nhỏ nhất của hàm số $y = \\dfrac{x - 1}{x + 1}$ trên đoạn $[0;\\ 3]$ là",
        "options": [
          "$\\min\\limits_{[0;\\,3]} y = -3$",
          "$\\min\\limits_{[0;\\,3]} y = -1$",
          "$\\min\\limits_{[0;\\,3]} y = 1$",
          "$\\min\\limits_{[0;\\,3]} y = \\dfrac{1}{2}$"
        ],
        "answer": 1,
        "giaiThich": "$y' = \\dfrac{2}{(x + 1)^2} > 0$ trên $[0;\\ 3]$ nên hàm số đồng biến trên đoạn này. Giá trị nhỏ nhất đạt tại đầu trái: $y(0) = -1$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Trong các hàm số sau, hàm số nào đồng biến trên $\\mathbb{R}$?",
        "options": [
          "$y = -x^2 + 2x$",
          "$y = \\dfrac{x + 3}{x + 1}$",
          "$y = -x^3 - 3x + 1$",
          "$y = x^3 + 2x + 1$"
        ],
        "answer": 3,
        "giaiThich": "Hàm $y = x^3 + 2x + 1$ xác định trên $\\mathbb{R}$ và có $y' = 3x^2 + 2 > 0$ với mọi $x$ nên đồng biến trên $\\mathbb{R}$. Các hàm còn lại lần lượt có đạo hàm đổi dấu, không xác định tại $x = -1$, và luôn nghịch biến."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Điểm cực đại của hàm số $y = x^3 - 3x^2 + 1$ bằng",
        "options": [
          "$0$",
          "$(0;\\ 1)$",
          "$2$",
          "$(2;\\ -3)$"
        ],
        "answer": 0,
        "giaiThich": "$y' = 3x^2 - 6x = 3x(x - 2)$; $y'$ đổi dấu từ dương sang âm khi $x$ qua $0$ nên điểm cực đại của hàm số là $x = 0$ (còn $(0;\\ 1)$ là điểm cực đại của đồ thị)."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho $\\vec{a} = (2;\\ -1;\\ 3)$ và $\\vec{b} = \\vec{i} - 2\\vec{j} + 3\\vec{k}$. Tọa độ của vectơ $\\vec{u} = 2\\vec{a} - 3\\vec{b}$ là",
        "options": [
          "$(1;\\ 4;\\ 12)$",
          "$(5;\\ -8;\\ 12)$",
          "$(1;\\ 4;\\ -3)$",
          "$(1;\\ -8;\\ -3)$"
        ],
        "answer": 2,
        "giaiThich": "$\\vec{b} = (1;\\ -2;\\ 3)$ nên $2\\vec{a} - 3\\vec{b} = (4 - 3;\\ -2 + 6;\\ 6 - 9) = (1;\\ 4;\\ -3)$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hình bình hành $ABCD$ có $A(1;\\ 0;\\ 1)$, $B(2;\\ 1;\\ 2)$, $D(1;\\ -1;\\ 1)$. Tính tọa độ đỉnh $C$.",
        "options": [
          "$C(3;\\ 4;\\ -6)$",
          "$C(4;\\ 6;\\ -5)$",
          "$C(3;\\ 5;\\ -6)$",
          "$C(2;\\ 0;\\ 2)$"
        ],
        "answer": 3,
        "giaiThich": "$ABCD$ là hình bình hành nên $\\overrightarrow{DC} = \\overrightarrow{AB} = (1;\\ 1;\\ 1)$. Cộng vào tọa độ $D(1;\\ -1;\\ 1)$ được $C(2;\\ 0;\\ 2)$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có $\\lim\\limits_{x \\to +\\infty} f(x) = 1$, $\\lim\\limits_{x \\to -\\infty} f(x) = -1$. Khẳng định nào sau đây là khẳng định đúng?",
        "options": [
          "Đồ thị hàm số đã cho có đúng một tiệm cận ngang.",
          "Đồ thị hàm số đã cho có hai tiệm cận ngang là các đường thẳng $x = 1$ và $x = -1$.",
          "Đồ thị hàm số đã cho có hai tiệm cận ngang là các đường thẳng $y = 1$ và $y = -1$.",
          "Đồ thị hàm số đã cho không có tiệm cận ngang."
        ],
        "answer": 2,
        "giaiThich": "Giới hạn của $f(x)$ khi $x \\to +\\infty$ bằng $1$ cho tiệm cận ngang $y = 1$; khi $x \\to -\\infty$ bằng $-1$ cho tiệm cận ngang $y = -1$. Đồ thị có hai tiệm cận ngang."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Hàm số nào sau đây có đồ thị là đường cong như hình dưới?<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số có tiệm cận đứng x bằng 1 và tiệm cận xiên y bằng x\">\n<line x1=\"190\" y1=\"15\" x2=\"190\" y2=\"245\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"30\" y1=\"203\" x2=\"310\" y2=\"75\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"20\" y1=\"148\" x2=\"325\" y2=\"148\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"245\" x2=\"150\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M30,207 C80,185 128,166 150,166 C168,166 180,192 185,232\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M196,30 C200,78 214,94 230,94 C262,94 292,80 310,69\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"230\" y1=\"94\" x2=\"230\" y2=\"148\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"150\" y1=\"94\" x2=\"230\" y2=\"94\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"230\" cy=\"94\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"150\" cy=\"166\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"136\" y=\"164\" font-size=\"15\">O</text><text x=\"186\" y=\"164\" font-size=\"15\">1</text>\n<text x=\"226\" y=\"164\" font-size=\"15\">2</text><text x=\"132\" y=\"98\" font-size=\"15\">3</text>\n<text x=\"130\" y=\"132\" font-size=\"15\">1</text><text x=\"122\" y=\"172\" font-size=\"15\">-1</text>\n<text x=\"318\" y=\"143\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"157\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = -x + \\dfrac{1}{x - 1}$",
          "$y = x + \\dfrac{1}{x - 1}$",
          "$y = x - \\dfrac{1}{x - 1}$",
          "$y = -x - \\dfrac{1}{x - 1}$"
        ],
        "answer": 1,
        "giaiThich": "Đồ thị có tiệm cận đứng $x = 1$ và tiệm cận xiên đi qua gốc tọa độ, đi lên nên là $y = x$; vậy chỉ còn hai khả năng $y = x \\pm \\dfrac{1}{x - 1}$. Đồ thị qua $(2;\\ 3)$ và $(0;\\ -1)$, khớp với $y = x + \\dfrac{1}{x - 1}$."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Cho hình hộp $ABCD.EFGH$. Kết quả phép toán $\\overrightarrow{AB} + \\overrightarrow{HE}$ là<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.EFGH\">\n<polygon points=\"70,190 220,190 270,140 120,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,80 220,80 270,30 120,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"140\" x2=\"270\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"270\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"52\" y=\"208\" font-size=\"17\">A</text><text x=\"224\" y=\"208\" font-size=\"17\">B</text>\n<text x=\"276\" y=\"148\" font-size=\"17\">C</text><text x=\"100\" y=\"152\" font-size=\"17\">D</text>\n<text x=\"52\" y=\"78\" font-size=\"17\">E</text><text x=\"224\" y=\"78\" font-size=\"17\">F</text>\n<text x=\"276\" y=\"32\" font-size=\"17\">G</text><text x=\"102\" y=\"28\" font-size=\"17\">H</text>\n</svg></div>",
        "options": [
          "$\\overrightarrow{DB}$",
          "$\\overrightarrow{BH}$",
          "$\\overrightarrow{BD}$",
          "$\\overrightarrow{AE}$"
        ],
        "answer": 0,
        "giaiThich": "$ADHE$ là một mặt của hình hộp nên là hình bình hành, do đó $\\overrightarrow{HE} = \\overrightarrow{DA}$. Vậy $\\overrightarrow{AB} + \\overrightarrow{HE} = \\overrightarrow{DA} + \\overrightarrow{AB} = \\overrightarrow{DB}$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$1$</td><td class=\"arrow\">↘</td><td>$-3$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Hàm số đã cho đồng biến trên khoảng nào sau đây?",
        "options": [
          "$(3;\\ +\\infty)$",
          "$(-1;\\ 3)$",
          "$(-\\infty;\\ 1)$",
          "$(-3;\\ +\\infty)$"
        ],
        "answer": 0,
        "giaiThich": "Từ bảng biến thiên, $y' > 0$ trên $(-\\infty;\\ -1)$ và $(3;\\ +\\infty)$. Trong các phương án chỉ có khoảng $(3;\\ +\\infty)$ nằm trọn trong một khoảng đồng biến."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Bảng biến thiên dưới đây là bảng biến thiên của hàm số nào trong các hàm số sau?<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>\n<tr><td>$y$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$-5$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr>\n</table></div>",
        "options": [
          "$y = -x^3 - 3x + 5$",
          "$y = x^3 - 3x^2 + 5$",
          "$y = -2x^3 + 6x - 1$",
          "$y = 2x^3 + 6x - 4$"
        ],
        "answer": 2,
        "giaiThich": "Bảng cho hai điểm cực trị $x = -1$ (giá trị $-5$) và $x = 1$ (giá trị $3$), đồng thời $y \\to -\\infty$ khi $x \\to +\\infty$ nên hệ số bậc ba âm. Hàm $y = -2x^3 + 6x - 1$ có $y' = -6x^2 + 6$, triệt tiêu tại $x = \\pm 1$ và $y(-1) = -5$, $y(1) = 3$, khớp với bảng."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Một chiếc máy bay $H$ cất cánh từ một sân bay. Xét hệ trục tọa độ $Oxyz$ có gốc tọa độ $O$ là chân tháp điều khiển sân bay; trục $Ox$ là hướng đông, trục $Oy$ là hướng bắc và trục $Oz$ là trục thẳng đứng, đơn vị trên mỗi trục là kilômét. Máy bay cất cánh từ điểm $G$ trên mặt đất (mặt phẳng $(Oxy)$). Gọi $M$ là vị trí của máy bay $H$ tại thời điểm $t$ phút sau khi cất cánh $(t \\ge 0)$. Biết rằng vectơ $\\vec{u} = \\overrightarrow{OM}$ và $\\vec{u} = \\left(1 + t;\\ \\dfrac{1}{2} + 2t;\\ 2t\\right)$, một hòn đảo ở vị trí $D(150;\\ 115;\\ 0)$.",
        "statements": [
          {
            "text": "Tọa độ điểm $M$ tại thời điểm $t$ phút sau khi máy bay $H$ cất cánh là $M\\left(1 + t;\\ \\dfrac{1}{2} + 2t;\\ 2t\\right)$.",
            "answer": true
          },
          {
            "text": "Tọa độ điểm $G$ là $\\left(1;\\ \\dfrac{1}{2};\\ 0\\right)$.",
            "answer": true
          },
          {
            "text": "Tọa độ của vectơ $\\overrightarrow{MD}$ là $\\left(149 - t;\\ \\dfrac{129}{2} - 2t;\\ -2t\\right)$.",
            "answer": false
          },
          {
            "text": "Máy bay $H$ bay đến vị trí $M(x_0;\\ y_0;\\ z_0)$ thì khoảng cách từ máy bay đến $D$ là nhỏ nhất. Khi đó $20(x_0 + y_0 + z_0) = 4320$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Tọa độ của $M$ chính là tọa độ của $\\overrightarrow{OM} = \\vec{u}$.<br><b>b) Đúng.</b> Điểm cất cánh ứng với $t = 0$: $G\\left(1;\\ \\dfrac{1}{2};\\ 0\\right)$, nằm trên mặt đất $(Oxy)$.<br><b>c) Sai.</b> $\\overrightarrow{MD} = \\left(150 - 1 - t;\\ 115 - \\dfrac{1}{2} - 2t;\\ -2t\\right) = \\left(149 - t;\\ \\dfrac{229}{2} - 2t;\\ -2t\\right)$; tung độ là $\\dfrac{229}{2} - 2t$, không phải $\\dfrac{129}{2} - 2t$.<br><b>d) Sai.</b> $MD^2 = (149 - t)^2 + \\left(\\dfrac{229}{2} - 2t\\right)^2 + 4t^2$ là tam thức bậc hai theo $t$ với đạo hàm $18t - 756$, triệt tiêu tại $t = 42$ (phút). Khi đó $M(43;\\ 84{,}5;\\ 84)$ và $20(x_0 + y_0 + z_0) = 20 \\cdot 211{,}5 = 4230 \\ne 4320$."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Cho hàm số $y = \\dfrac{ax^2 + bx + c}{x - d}$ có đồ thị như hình vẽ dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 2 và tiệm cận xiên y bằng x cộng 2\">\n<line x1=\"198\" y1=\"15\" x2=\"198\" y2=\"245\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"30\" y1=\"230\" x2=\"310\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"20\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"142\" y1=\"245\" x2=\"142\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M30,227 C82,198 130,155 155,130 C175,110 188,68 193,30\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M204,232 C210,152 232,104 262,74 C282,55 300,42 310,35\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"170\" y1=\"110\" x2=\"170\" y2=\"190\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"170\" cy=\"110\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"198\" cy=\"190\" r=\"4\" fill=\"#334155\"/>\n<text x=\"128\" y=\"208\" font-size=\"15\">O</text><text x=\"80\" y=\"208\" font-size=\"15\">-2</text>\n<text x=\"166\" y=\"208\" font-size=\"15\">1</text><text x=\"194\" y=\"208\" font-size=\"15\">2</text>\n<text x=\"124\" y=\"155\" font-size=\"15\">2</text><text x=\"124\" y=\"115\" font-size=\"15\">4</text>\n<text x=\"318\" y=\"185\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"149\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "statements": [
          {
            "text": "Tâm đối xứng của đồ thị hàm số là $I = (2;\\ 4)$.",
            "answer": true
          },
          {
            "text": "Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 2$.",
            "answer": true
          },
          {
            "text": "Giá trị lớn nhất của hàm số trên đoạn $[-2;\\ 1]$ là $5$.",
            "answer": false
          },
          {
            "text": "Các hệ số $a,\\ b,\\ c,\\ d$ thỏa mãn $a^2 + b^2 + c^2 + d^2 = 30$.",
            "answer": true
          }
        ],
        "giaiThich": "Từ đồ thị: tiệm cận đứng $x = 2$; tiệm cận xiên đi qua $(-2;\\ 0)$ và $(0;\\ 2)$ nên là $y = x + 2$; đồ thị qua điểm $(1;\\ 4)$.<br><b>a) Đúng.</b> Tâm đối xứng là giao điểm hai tiệm cận: $x = 2$ cho $y = 4$, tức $I(2;\\ 4)$.<br><b>b) Đúng.</b> Như đã đọc từ đồ thị.<br><b>c) Sai.</b> Trên $[-2;\\ 1]$ đồ thị đi lên nên hàm đồng biến; giá trị lớn nhất là $y(1) = 4$, không phải $5$.<br><b>d) Đúng.</b> Viết $y = x + 2 + \\dfrac{k}{x - 2}$; qua $(1;\\ 4)$ nên $4 = 3 - k$, tức $k = -1$. Vậy $y = \\dfrac{x^2 - 5}{x - 2}$, suy ra $a = 1$, $b = 0$, $c = -5$, $d = 2$ và $a^2 + b^2 + c^2 + d^2 = 1 + 0 + 25 + 4 = 30$."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ có đồ thị như hình vẽ dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba qua các điểm trừ 2 phẩy 1, trừ 1 phẩy 2 và 0 phẩy 1\">\n<line x1=\"20\" y1=\"198\" x2=\"325\" y2=\"198\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"224\" y1=\"245\" x2=\"224\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M46,232 C58,165 84,106 116,86 C136,76 152,96 176,121 C200,145 216,146 224,146 C248,146 282,72 293,30\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"69\" y1=\"146\" x2=\"224\" y2=\"146\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"69\" y1=\"146\" x2=\"69\" y2=\"198\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"147\" y1=\"93\" x2=\"224\" y2=\"93\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"147\" y1=\"93\" x2=\"147\" y2=\"198\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"69\" cy=\"146\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"147\" cy=\"93\" r=\"4\" fill=\"#b91c1c\"/>\n<circle cx=\"224\" cy=\"146\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"58\" y=\"216\" font-size=\"15\">-2</text><text x=\"136\" y=\"216\" font-size=\"15\">-1</text>\n<text x=\"208\" y=\"216\" font-size=\"15\">O</text><text x=\"232\" y=\"150\" font-size=\"15\">1</text>\n<text x=\"232\" y=\"97\" font-size=\"15\">2</text>\n<text x=\"318\" y=\"193\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"231\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "statements": [
          {
            "text": "Hàm số đạt cực tiểu tại $x = 0$.",
            "answer": true
          },
          {
            "text": "Đồ thị hàm số cắt trục $Oy$ tại điểm có tọa độ $(0;\\ 1)$.",
            "answer": true
          },
          {
            "text": "Hàm số đồng biến trên khoảng $(-\\infty;\\ -1)$.",
            "answer": false
          },
          {
            "text": "Giá trị lớn nhất của hàm số trên đoạn $[-1;\\ 3]$ bằng $20$.",
            "answer": false
          }
        ],
        "giaiThich": "Đồ thị qua $(-2;\\ 1)$, $(-1;\\ 2)$, $(0;\\ 1)$ và có điểm cực tiểu $(0;\\ 1)$.<br><b>a) Đúng.</b> Đồ thị chạm đáy tại $x = 0$.<br><b>b) Đúng.</b> Giao điểm với $Oy$ là $(0;\\ 1)$.<br><b>c) Sai.</b> Từ $(0;\\ 1)$ là điểm cực tiểu có $d = 1$ và $f'(0) = c = 0$; hai điểm còn lại cho hệ $-a + b = 1$, $-8a + 4b = 0$, giải được $a = 1$, $b = 2$. Vậy $f(x) = x^3 + 2x^2 + 1$, $f'(x) = 3x^2 + 4x < 0$ trên $\\left(-\\dfrac{4}{3};\\ 0\\right)$ nên hàm không đồng biến trên toàn khoảng $(-\\infty;\\ -1)$.<br><b>d) Sai.</b> Trên $[-1;\\ 3]$: $f(-1) = 2$, $f(0) = 1$, $f(3) = 46$ nên giá trị lớn nhất bằng $46$, không phải $20$."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(1;\\ 1;\\ 2)$, $B(3;\\ 3;\\ 0)$, $C(2;\\ 0;\\ 1)$.",
        "statements": [
          {
            "text": "Tọa độ trung điểm của $AB$ là $(2;\\ 2;\\ 1)$.",
            "answer": true
          },
          {
            "text": "$\\overrightarrow{OA} + \\overrightarrow{OB} - 2\\overrightarrow{OC} = (0;\\ -4;\\ 0)$.",
            "answer": false
          },
          {
            "text": "Cosin góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng $\\dfrac{1}{3}$.",
            "answer": true
          },
          {
            "text": "Điểm $M(a;\\ 0;\\ 0)$ sao cho biểu thức $P = MA^2 + MB^2$ đạt giá trị nhỏ nhất. Khi đó $a = -1$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Trung điểm của $AB$ là $\\left(\\dfrac{1 + 3}{2};\\ \\dfrac{1 + 3}{2};\\ \\dfrac{2 + 0}{2}\\right) = (2;\\ 2;\\ 1)$.<br><b>b) Sai.</b> $\\overrightarrow{OA} + \\overrightarrow{OB} - 2\\overrightarrow{OC} = (1 + 3 - 4;\\ 1 + 3 - 0;\\ 2 + 0 - 2) = (0;\\ 4;\\ 0)$.<br><b>c) Đúng.</b> $\\overrightarrow{AB} = (2;\\ 2;\\ -2)$, $\\overrightarrow{AC} = (1;\\ -1;\\ -1)$ nên $\\cos\\left(\\overrightarrow{AB},\\ \\overrightarrow{AC}\\right) = \\dfrac{2 - 2 + 2}{2\\sqrt{3} \\cdot \\sqrt{3}} = \\dfrac{1}{3}$.<br><b>d) Sai.</b> $P = (a - 1)^2 + 1 + 4 + (a - 3)^2 + 9 = 2a^2 - 8a + 24 = 2(a - 2)^2 + 16 \\ge 16$; nhỏ nhất khi $a = 2$, không phải $a = -1$."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Một xưởng đúc cấu kiện bê tông cung cấp cho các công trình xây dựng hai loại sản phẩm: cột bê tông cốt thép và ống cống bê tông. Mỗi cột có chi phí vật liệu và nhân công là 900000 đồng, được bán cho công trình với giá 1200000 đồng; mỗi ống cống có chi phí vật liệu và nhân công là 160000 đồng, được bán với giá 200000 đồng. Theo hợp đồng dài hạn, mỗi tháng xưởng luôn sản xuất và bán hết 20 cột, còn số ống cống thì sản xuất và bán hết theo đơn đặt hàng. Chi phí cố định mỗi tháng của xưởng (thuê bãi đúc, khấu hao khuôn và máy trộn, lương quản lí, ...) là 18000000 đồng. Tìm số thực $a$ nhỏ nhất sao cho dù xưởng bán được bao nhiêu ống cống trong tháng thì tiền lãi trung bình trên mỗi cấu kiện bán ra (tính chung cả hai loại, đã trừ chi phí cố định) vẫn luôn nhỏ hơn $a$ nghìn đồng.",
        "dapAn": "40",
        "giaiThich": "Gọi $x$ là số ống cống bán trong tháng ($x \\ge 0$). Mỗi cột lãi $300$ nghìn đồng, mỗi ống cống lãi $40$ nghìn đồng. Lãi cả tháng sau chi phí cố định: $20 \\cdot 300 + 40x - 18000 = 40x - 12000$ (nghìn đồng), trên tổng số $x + 20$ cấu kiện. Lãi trung bình $f(x) = \\dfrac{40x - 12000}{x + 20}$ có $f'(x) = \\dfrac{12800}{(x + 20)^2} > 0$ nên tăng dần tới giới hạn $\\lim\\limits_{x \\to +\\infty} f(x) = 40$ mà không bao giờ chạm tới. Vậy $f(x) < 40$ với mọi $x$ và $40$ là cận trên nhỏ nhất, tức $a = 40$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình vẽ dưới. Tính tổng giá trị cực đại và cực tiểu của hàm số $y = f(x)$.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có cực tiểu tại 0 phẩy trừ 4 và cực đại tại 2 phẩy 0\">\n<line x1=\"20\" y1=\"68\" x2=\"325\" y2=\"68\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"103\" y1=\"245\" x2=\"103\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M35,28 C52,105 78,186 103,193 C142,193 182,108 225,68 C258,68 280,142 293,230\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"164\" y1=\"130\" x2=\"103\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"164\" y1=\"130\" x2=\"164\" y2=\"68\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"286\" y1=\"193\" x2=\"103\" y2=\"193\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"286\" y1=\"193\" x2=\"286\" y2=\"68\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"103\" cy=\"193\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"225\" cy=\"68\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"38\" y=\"62\" font-size=\"15\">-1</text><text x=\"86\" y=\"62\" font-size=\"15\">O</text>\n<text x=\"159\" y=\"62\" font-size=\"15\">1</text><text x=\"220\" y=\"62\" font-size=\"15\">2</text>\n<text x=\"281\" y=\"62\" font-size=\"15\">3</text><text x=\"76\" y=\"135\" font-size=\"15\">-2</text>\n<text x=\"76\" y=\"198\" font-size=\"15\">-4</text>\n<text x=\"318\" y=\"63\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"110\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "dapAn": "-4",
        "giaiThich": "Từ đồ thị, hàm số đạt cực tiểu tại $x = 0$ với giá trị $-4$ và cực đại tại $x = 2$ với giá trị $0$. Tổng hai giá trị cực trị là $0 + (-4) = -4$."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Có ba lực cùng tác động vào một vật. Trong đó hai lực $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ tạo với nhau một góc $100^\\circ$ và có độ lớn lần lượt là $9$ N và $4$ N, lực $\\overrightarrow{F_3}$ vuông góc với hai lực $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ và có độ lớn $7$ N. Độ lớn hợp lực của ba lực trên là $a$ N, tìm giá trị của $a$ (làm tròn số đến hàng đơn vị).",
        "dapAn": "12",
        "giaiThich": "Hợp lực $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}$. Vì $\\overrightarrow{F_3}$ vuông góc với cả hai lực còn lại, các tích vô hướng chứa $\\overrightarrow{F_3}$ đều bằng $0$, nên $|\\overrightarrow{F}|^2 = 9^2 + 4^2 + 7^2 + 2 \\cdot 9 \\cdot 4 \\cos 100^\\circ \\approx 133{,}5$. Vậy $|\\overrightarrow{F}| \\approx 11{,}55$ N, làm tròn đến hàng đơn vị được $a = 12$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Cho một tấm nhôm hình vuông $ABCD$ cạnh bằng $6$ cm. Người ta muốn cắt một hình thang $EFGH$ $(EH \\parallel FG)$ như hình vẽ, trong đó $AE = 2$ cm, $AH = x$ cm, $CF = 3$ cm, $CG = y$ cm. Tìm tổng $x + y$ (đơn vị: cm) để diện tích hình thang $EFGH$ đạt giá trị nhỏ nhất (làm tròn kết quả đến hàng phần trăm).<div class=\"fig\"><svg viewBox=\"0 0 340 300\" class=\"svg-fig\" role=\"img\" aria-label=\"Tấm nhôm hình vuông ABCD cắt hình thang EFGH\">\n<rect x=\"70\" y=\"35\" width=\"210\" height=\"210\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/>\n<polygon points=\"140,35 280,145 176,245 70,113\" fill=\"rgba(82,183,136,.15)\" stroke=\"#16796f\" stroke-width=\"2.5\"/>\n<circle cx=\"70\" cy=\"35\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"280\" cy=\"35\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"280\" cy=\"245\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"70\" cy=\"245\" r=\"3.5\" fill=\"#334155\"/>\n<path d=\"M70,50 L85,50 L85,35\" fill=\"none\" stroke=\"#334155\"/>\n<path d=\"M265,35 L265,50 L280,50\" fill=\"none\" stroke=\"#334155\"/>\n<path d=\"M280,230 L265,230 L265,245\" fill=\"none\" stroke=\"#334155\"/>\n<path d=\"M85,245 L85,230 L70,230\" fill=\"none\" stroke=\"#334155\"/>\n<text x=\"52\" y=\"40\" font-size=\"17\">A</text><text x=\"286\" y=\"40\" font-size=\"17\">B</text>\n<text x=\"286\" y=\"252\" font-size=\"17\">C</text><text x=\"52\" y=\"252\" font-size=\"17\">D</text>\n<text x=\"134\" y=\"26\" font-size=\"17\">E</text><text x=\"286\" y=\"150\" font-size=\"17\">F</text>\n<text x=\"170\" y=\"266\" font-size=\"17\">G</text><text x=\"50\" y=\"118\" font-size=\"17\">H</text>\n<text x=\"100\" y=\"26\" font-size=\"16\">2</text><text x=\"50\" y=\"78\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"288\" y=\"202\" font-size=\"16\">3</text><text x=\"224\" y=\"266\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "dapAn": "4,95",
        "giaiThich": "Vì $EH \\parallel FG$ nên hai tam giác vuông $AEH$ và $CGF$ đồng dạng (các cạnh tương ứng song song), cho $\\dfrac{AE}{CG} = \\dfrac{AH}{CF}$, tức $\\dfrac{2}{y} = \\dfrac{x}{3}$ hay $xy = 6$. Diện tích hình thang bằng diện tích hình vuông trừ bốn tam giác góc: $S = 36 - \\left(x + 6 + \\dfrac{3y}{2} + \\dfrac{(6 - x)(6 - y)}{2}\\right) = 9 + 2x + \\dfrac{3y}{2} = 9 + 2x + \\dfrac{9}{x}$. Theo AM–GM, $2x + \\dfrac{9}{x} \\ge 6\\sqrt{2}$, dấu bằng khi $x = \\dfrac{3\\sqrt{2}}{2}$, khi đó $y = 2\\sqrt{2}$. Vậy $x + y = \\dfrac{7\\sqrt{2}}{2} \\approx 4{,}95$ cm."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Đồ thị hàm số $y = \\dfrac{2x^2 - 3x + 5}{3x - 3}$ có đường tiệm cận xiên là $y = ax + b$. Tính $a \\cdot b$ (làm tròn kết quả đến hàng phần chục).",
        "dapAn": "-0,2",
        "giaiThich": "Chia đa thức: $y = \\dfrac{2}{3}x - \\dfrac{1}{3} + \\dfrac{4}{3x - 3}$. Phần dư $\\dfrac{4}{3x - 3} \\to 0$ khi $x \\to \\pm\\infty$ nên tiệm cận xiên là $y = \\dfrac{2}{3}x - \\dfrac{1}{3}$. Vậy $a \\cdot b = \\dfrac{2}{3} \\cdot \\left(-\\dfrac{1}{3}\\right) = -\\dfrac{2}{9} \\approx -0{,}2$."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho $A(2;\\ 2;\\ 0)$, $B(3;\\ 2;\\ 0)$, $C(3;\\ 5;\\ -1)$, $D(-2;\\ -1;\\ 1)$. Với $M$ thuộc $(Oyz)$, tìm giá trị nhỏ nhất của biểu thức $T = \\dfrac{4MA^2 + 4MB^2 - 4MC^2 + 105}{MD^2} + MD^2$.",
        "dapAn": "14",
        "giaiThich": "Đặt $M(0;\\ y;\\ z)$. Khai triển các bình phương khoảng cách: $MA^2 + MB^2 - MC^2 = (y + 1)^2 + (z - 1)^2 - 16$, trong khi $MD^2 = 4 + (y + 1)^2 + (z - 1)^2$, nên tử số bằng $4(MD^2 - 20) + 105 = 4MD^2 + 25$. Đặt $u = MD^2 \\ge 4$ thì $T = 4 + \\dfrac{25}{u} + u \\ge 4 + 2\\sqrt{25} = 14$ theo AM–GM. Dấu bằng khi $u = 5$, chẳng hạn $M(0;\\ 0;\\ 1)$ thuộc $(Oyz)$. Giá trị nhỏ nhất của $T$ là $14$."
      }
    ]
  },
  {
    "id": "khanh-hoa-1201",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Khánh Hòa (mã 1201)",
    "moTa": "Sở GD&ĐT Khánh Hòa · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 1201",
    "thoiGianPhut": 90,
    "pdfDe": "de-khanh-hoa-1201.pdf",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Khảo sát thời gian tập thể dục trong một ngày của $40$ học sinh khối $12$, thu được kết quả như sau:<div class=\"fig\"><table class=\"data-table\">\n<tr><th>Thời gian (phút)</th><td>[10; 25)</td><td>[25; 40)</td><td>[40; 55)</td><td>[55; 70)</td><td>[70; 85)</td></tr>\n<tr><th>Số học sinh</th><td>6</td><td>8</td><td>13</td><td>9</td><td>4</td></tr>\n</table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm là",
        "options": [
          "$10$",
          "$75$",
          "$85$",
          "$15$"
        ],
        "answer": 1,
        "giaiThich": "Nhóm đầu tiên là $[10;\\ 25)$ và nhóm cuối cùng là $[70;\\ 85)$, cả hai đều có số liệu. Khoảng biến thiên: $R = 85 - 10 = 75$ (phút)."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Trong không gian, cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $1$.<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.A'B'C'D'\">\n<polygon points=\"70,190 220,190 270,140 120,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,80 220,80 270,30 120,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"140\" x2=\"270\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"270\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"52\" y=\"208\" font-size=\"17\">A</text><text x=\"224\" y=\"208\" font-size=\"17\">B</text>\n<text x=\"276\" y=\"148\" font-size=\"17\">C</text><text x=\"100\" y=\"152\" font-size=\"17\">D</text>\n<text x=\"48\" y=\"78\" font-size=\"17\">A′</text><text x=\"224\" y=\"78\" font-size=\"17\">B′</text>\n<text x=\"276\" y=\"32\" font-size=\"17\">C′</text><text x=\"98\" y=\"28\" font-size=\"17\">D′</text>\n</svg></div>Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{A'D'}$ bằng",
        "options": [
          "$1$",
          "$\\sqrt{2}$",
          "$2$",
          "$0$"
        ],
        "answer": 3,
        "giaiThich": "$\\overrightarrow{A'D'} = \\overrightarrow{AD}$ mà $AB \\perp AD$ (hai cạnh kề của hình vuông $ABCD$) nên $\\overrightarrow{AB} \\cdot \\overrightarrow{A'D'} = \\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-1;\\ 2]$ và có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-1$</td><td></td><td>$0$</td><td></td><td>$1$</td><td></td><td>$2$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$1$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$-2$</td><td class=\"arrow\">↗</td><td>$5$</td></tr>\n</table></div>Giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-1;\\ 2]$ bằng",
        "options": [
          "$2$",
          "$-2$",
          "$1$",
          "$3$"
        ],
        "answer": 1,
        "giaiThich": "Từ bảng biến thiên: $f(-1) = 1$, $f(0) = 3$, $f(1) = -2$, $f(2) = 5$. Giá trị nhỏ nhất trên đoạn $[-1;\\ 2]$ là $-2$, đạt tại $x = 1$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho vectơ $\\vec{a} = (3;\\ -1;\\ 2)$. Phát biểu nào dưới đây đúng?",
        "options": [
          "$\\vec{a} = -2\\vec{i} + \\vec{j} - 3\\vec{k}$",
          "$\\vec{a} = 2\\vec{i} - \\vec{j} + 3\\vec{k}$",
          "$\\vec{a} = -3\\vec{i} + \\vec{j} - 2\\vec{k}$",
          "$\\vec{a} = 3\\vec{i} - \\vec{j} + 2\\vec{k}$"
        ],
        "answer": 3,
        "giaiThich": "Vectơ $\\vec{a} = (x;\\ y;\\ z)$ được viết là $\\vec{a} = x\\vec{i} + y\\vec{j} + z\\vec{k}$. Với $\\vec{a} = (3;\\ -1;\\ 2)$ ta có $\\vec{a} = 3\\vec{i} - \\vec{j} + 2\\vec{k}$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R}$ và có đồ thị là đường cong <i>(như hình vẽ)</i>.<div class=\"fig\"><svg viewBox=\"0 0 320 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số có cực đại (0;1), cực tiểu (2;-1)\">\n<line x1=\"8\" y1=\"125\" x2=\"312\" y2=\"125\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"8\" x2=\"110\" y2=\"242\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M15,235 C55,180 80,95 110,75 C140,55 165,95 190,175 C215,255 260,180 305,25\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<circle cx=\"110\" cy=\"75\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"190\" cy=\"175\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"118\" y=\"142\" font-size=\"15\">O</text><text x=\"186\" y=\"142\" font-size=\"15\">2</text>\n<text x=\"118\" y=\"72\" font-size=\"15\">1</text><text x=\"196\" y=\"180\" font-size=\"15\">-1</text>\n<text x=\"300\" y=\"118\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"22\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
        "options": [
          "$(0;\\ 2)$",
          "$(-1;\\ 1)$",
          "$(-1;\\ 2)$",
          "$(1;\\ 3)$"
        ],
        "answer": 0,
        "giaiThich": "Đồ thị có điểm cực đại $(0;\\ 1)$ và điểm cực tiểu $(2;\\ -1)$; trên khoảng $(0;\\ 2)$ đồ thị đi xuống từ trái sang phải nên hàm số nghịch biến trên khoảng $(0;\\ 2)$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$. Biết $f(0) - f(1) = f(3) - f(2)$ và bảng xét dấu của đạo hàm $f'(x)$ như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>\n</table></div>Giá trị lớn nhất của hàm số $f(x)$ trên đoạn $[0;\\ 3]$ bằng",
        "options": [
          "$f(0)$",
          "$f(3)$",
          "$f(2)$",
          "$f(1)$"
        ],
        "answer": 0,
        "giaiThich": "Trên đoạn $[0;\\ 3]$, hàm số nghịch biến trên $(0;\\ 2)$ và đồng biến trên $(2;\\ 3)$ nên giá trị lớn nhất là số lớn hơn trong hai số $f(0)$ và $f(3)$.<br>Từ giả thiết $f(0) - f(3) = f(1) - f(2)$. Vì hàm số nghịch biến trên $[0;\\ 2]$ nên $f(1) > f(2)$, suy ra $f(0) > f(3)$. Vậy giá trị lớn nhất bằng $f(0)$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Trong không gian, cho hình hộp $ABCD.A'B'C'D'$.<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.A'B'C'D'\">\n<polygon points=\"70,190 220,190 270,140 120,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,80 220,80 270,30 120,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"140\" x2=\"270\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"270\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"52\" y=\"208\" font-size=\"17\">A</text><text x=\"224\" y=\"208\" font-size=\"17\">B</text>\n<text x=\"276\" y=\"148\" font-size=\"17\">C</text><text x=\"100\" y=\"152\" font-size=\"17\">D</text>\n<text x=\"48\" y=\"78\" font-size=\"17\">A′</text><text x=\"224\" y=\"78\" font-size=\"17\">B′</text>\n<text x=\"276\" y=\"32\" font-size=\"17\">C′</text><text x=\"98\" y=\"28\" font-size=\"17\">D′</text>\n</svg></div>Vectơ $\\vec{u} = \\overrightarrow{B'A'} + \\overrightarrow{B'C'} + \\overrightarrow{B'B}$ bằng vectơ nào dưới đây?",
        "options": [
          "$\\overrightarrow{D'B}$",
          "$\\overrightarrow{BD'}$",
          "$\\overrightarrow{B'D}$",
          "$\\overrightarrow{DB'}$"
        ],
        "answer": 2,
        "giaiThich": "Ba vectơ $\\overrightarrow{B'A'}$, $\\overrightarrow{B'C'}$, $\\overrightarrow{B'B}$ là ba cạnh của hình hộp cùng xuất phát từ đỉnh $B'$. Theo quy tắc hình hộp, tổng của chúng bằng vectơ đường chéo xuất phát từ $B'$, tức là $\\overrightarrow{B'D}$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai điểm $A(12;\\ 0;\\ 1)$ và $B(-12;\\ 0;\\ 11)$. Tìm tọa độ điểm $M$ trên trục $Oz$ sao cho $M$ cách đều hai điểm $A$ và $B$.",
        "options": [
          "$M(6;\\ 0;\\ 0)$",
          "$M(0;\\ 0;\\ 5)$",
          "$M(0;\\ 0;\\ -6)$",
          "$M(0;\\ 0;\\ 6)$"
        ],
        "answer": 3,
        "giaiThich": "Vì $M \\in Oz$ nên $M(0;\\ 0;\\ z)$. Ta có $MA^2 = 12^2 + (z - 1)^2$ và $MB^2 = 12^2 + (z - 11)^2$.<br>$MA = MB \\Leftrightarrow (z - 1)^2 = (z - 11)^2 \\Leftrightarrow z = 6$. Vậy $M(0;\\ 0;\\ 6)$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ $(ac \\ne 0,\\ ad - bc \\ne 0)$ có đồ thị là đường cong <i>(như hình vẽ)</i>.<div class=\"fig\"><svg viewBox=\"0 0 320 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức, tiệm cận đứng x=2, tiệm cận ngang y=1\">\n<line x1=\"190\" y1=\"8\" x2=\"190\" y2=\"242\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"8\" y1=\"75\" x2=\"312\" y2=\"75\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"8\" y1=\"125\" x2=\"312\" y2=\"125\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"8\" x2=\"110\" y2=\"242\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M8,88 C70,96 140,120 178,242\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M202,8 C215,55 235,68 312,72\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"118\" y=\"142\" font-size=\"15\">O</text><text x=\"184\" y=\"142\" font-size=\"15\">2</text>\n<text x=\"118\" y=\"72\" font-size=\"15\">1</text>\n<text x=\"300\" y=\"118\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"22\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là",
        "options": [
          "$y = 1$",
          "$x = 2$",
          "$y = 2$",
          "$x = 1$"
        ],
        "answer": 1,
        "giaiThich": "Từ hình vẽ, hai nhánh của đồ thị tiến sát đường thẳng đứng cắt trục $Ox$ tại điểm có hoành độ $2$: khi $x \\to 2^-$ thì $y \\to -\\infty$, khi $x \\to 2^+$ thì $y \\to +\\infty$. Vậy tiệm cận đứng là đường thẳng $x = 2$ (còn $y = 1$ là tiệm cận ngang)."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho điểm $M(-1;\\ 2;\\ 3)$. Gọi điểm $M'$ là hình chiếu vuông góc của $M$ lên mặt phẳng $(Oxy)$. Phát biểu nào dưới đây đúng?",
        "options": [
          "$\\overrightarrow{OM'} = (0;\\ 0;\\ 3)$",
          "$\\overrightarrow{OM'} = (-1;\\ 2;\\ 0)$",
          "$\\overrightarrow{OM'} = (-1;\\ 0;\\ 0)$",
          "$\\overrightarrow{OM'} = (0;\\ 2;\\ 3)$"
        ],
        "answer": 1,
        "giaiThich": "Chiếu vuông góc lên mặt phẳng $(Oxy)$ thì giữ nguyên hoành độ, tung độ và cho cao độ bằng $0$, nên $M'(-1;\\ 2;\\ 0)$, tức là $\\overrightarrow{OM'} = (-1;\\ 2;\\ 0)$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai điểm $M(-1;\\ 0;\\ -2)$ và $N(1;\\ 2;\\ -3)$. Độ dài của vectơ $\\overrightarrow{MN}$ bằng",
        "options": [
          "$29$",
          "$3$",
          "$\\sqrt{29}$",
          "$9$"
        ],
        "answer": 1,
        "giaiThich": "$\\overrightarrow{MN} = (2;\\ 2;\\ -1)$ nên $|\\overrightarrow{MN}| = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3$."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Thống kê thời gian dùng Facebook trong một ngày của $32$ học sinh lớp 12C1, thu được kết quả như sau:<div class=\"fig\"><table class=\"data-table\">\n<tr><th>Thời gian (phút)</th><td>[0; 10)</td><td>[10; 20)</td><td>[20; 30)</td><td>[30; 40)</td></tr>\n<tr><th>Số học sinh</th><td>5</td><td>20</td><td>5</td><td>2</td></tr>\n</table></div>Phương sai của mẫu số liệu ghép nhóm trên là $\\dfrac{a}{b}$, với $\\dfrac{a}{b}$ là phân số tối giản. Tính $a + b$.",
        "options": [
          "$706$",
          "$981$",
          "$607$",
          "$891$"
        ],
        "answer": 3,
        "giaiThich": "Giá trị đại diện của các nhóm lần lượt là $5;\\ 15;\\ 25;\\ 35$; cỡ mẫu $n = 32$.<br>Số trung bình: $\\bar{x} = \\dfrac{5 \\cdot 5 + 20 \\cdot 15 + 5 \\cdot 25 + 2 \\cdot 35}{32} = \\dfrac{520}{32} = 16{,}25$.<br>Phương sai: $s^2 = \\dfrac{5 \\cdot 5^2 + 20 \\cdot 15^2 + 5 \\cdot 25^2 + 2 \\cdot 35^2}{32} - 16{,}25^2 = \\dfrac{10200}{32} - 264{,}0625 = 54{,}6875 = \\dfrac{875}{16}$.<br>Vậy $a = 875$, $b = 16$ và $a + b = 891$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(-2;\\ 1;\\ 0)$, $B(6;\\ -2;\\ 4)$ và $C(2;\\ -3;\\ 6)$.",
        "statements": [
          {
            "text": "$AC = 2\\sqrt{17}$.",
            "answer": true
          },
          {
            "text": "$\\cos\\widehat{AOC} = \\dfrac{\\sqrt{5}}{5}$.",
            "answer": false
          },
          {
            "text": "Tâm đường tròn ngoại tiếp của tam giác $ABC$ là $I(a;\\ b;\\ c)$. Khi đó $a + 2b + c = 3$.",
            "answer": true
          },
          {
            "text": "Điểm $M(x_0;\\ y_0;\\ z_0)$ thuộc cạnh $BC$ sao cho diện tích tam giác $MAC$ gấp ba lần diện tích tam giác $MAB$. Khi đó $x_0 + 2y_0 + z_0 = -5$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $\\overrightarrow{AC} = (4;\\ -4;\\ 6)$ nên $AC = \\sqrt{16 + 16 + 36} = \\sqrt{68} = 2\\sqrt{17}$.<br><b>b) Sai.</b> $\\overrightarrow{OA} \\cdot \\overrightarrow{OC} = (-2) \\cdot 2 + 1 \\cdot (-3) + 0 \\cdot 6 = -7$; $|\\overrightarrow{OA}| = \\sqrt{5}$, $|\\overrightarrow{OC}| = 7$ nên $\\cos\\widehat{AOC} = \\dfrac{-7}{7\\sqrt{5}} = -\\dfrac{\\sqrt{5}}{5}$.<br><b>c) Đúng.</b> $AB^2 = 89$, $AC^2 = 68$, $BC^2 = 21$ và $68 + 21 = 89$ nên tam giác $ABC$ vuông tại $C$; tâm đường tròn ngoại tiếp là trung điểm của $AB$: $I\\left(2;\\ -\\dfrac{1}{2};\\ 2\\right)$. Khi đó $a + 2b + c = 2 - 1 + 2 = 3$.<br><b>d) Sai.</b> Hai tam giác $MAC$ và $MAB$ có chung đường cao kẻ từ $A$ xuống đường thẳng $BC$ nên $\\dfrac{S_{MAC}}{S_{MAB}} = \\dfrac{MC}{MB} = 3$. Vì $M$ thuộc cạnh $BC$ nên $\\overrightarrow{BM} = \\dfrac{1}{4}\\overrightarrow{BC}$, suy ra $M\\left(5;\\ -\\dfrac{9}{4};\\ \\dfrac{9}{2}\\right)$. Khi đó $x_0 + 2y_0 + z_0 = 5 - \\dfrac{9}{2} + \\dfrac{9}{2} = 5 \\ne -5$."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Mỗi lô hàng của một cơ sở sản xuất có chi phí trung bình trên một sản phẩm (đơn vị: triệu đồng) phụ thuộc vào số lượng sản phẩm $x$ $(x > 1)$ được mô tả bởi hàm số $f(x) = x + \\dfrac{1}{x - 1}$.",
        "statements": [
          {
            "text": "Giá trị nhỏ nhất của hàm số trên đoạn $[2;\\ 3]$ bằng $3$.",
            "answer": true
          },
          {
            "text": "Giá trị lớn nhất của hàm số trên đoạn $[2;\\ 3]$ bằng $3{,}5$.",
            "answer": true
          },
          {
            "text": "Đồ thị của hàm số có tiệm cận đứng là $x = 1$ và tiệm cận xiên là $y = x + 1$.",
            "answer": false
          },
          {
            "text": "Khi số lượng sản phẩm của lô hàng càng lớn thì chi phí trung bình càng giảm dần về mức $1$ triệu đồng.",
            "answer": false
          }
        ],
        "giaiThich": "$f'(x) = 1 - \\dfrac{1}{(x - 1)^2}$. Trên đoạn $[2;\\ 3]$ ta có $(x - 1)^2 \\ge 1$ nên $f'(x) \\ge 0$, hàm số đồng biến trên đoạn $[2;\\ 3]$.<br><b>a) Đúng.</b> Giá trị nhỏ nhất trên $[2;\\ 3]$ là $f(2) = 2 + 1 = 3$.<br><b>b) Đúng.</b> Giá trị lớn nhất trên $[2;\\ 3]$ là $f(3) = 3 + \\dfrac{1}{2} = 3{,}5$.<br><b>c) Sai.</b> $\\lim\\limits_{x \\to 1^+} f(x) = +\\infty$ nên tiệm cận đứng là $x = 1$. Vì $f(x) - x = \\dfrac{1}{x - 1} \\to 0$ khi $x \\to +\\infty$ nên tiệm cận xiên là $y = x$, không phải $y = x + 1$.<br><b>d) Sai.</b> Với $x > 2$ hàm số đồng biến và $f(x) \\to +\\infty$ khi $x \\to +\\infty$, nên khi số lượng sản phẩm càng lớn thì chi phí trung bình càng tăng."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Cho hàm số bậc ba $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$2$</td><td class=\"arrow\">↘</td><td>$-2$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>",
        "statements": [
          {
            "text": "Hàm số đã cho nghịch biến trên khoảng $(1;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Giá trị cực tiểu của hàm số đã cho bằng $-2$.",
            "answer": true
          },
          {
            "text": "Giá trị lớn nhất của hàm số $y = f(x)$ trên đoạn $[1;\\ 3]$ bằng $1$.",
            "answer": false
          },
          {
            "text": "Điểm $M(4;\\ -4)$ thuộc đường thẳng đi qua hai điểm cực trị của đồ thị hàm số $y = f(x)$.",
            "answer": true
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Trên khoảng $(1;\\ 3)$ ta có $f'(x) < 0$ nên hàm số nghịch biến.<br><b>b) Đúng.</b> $f'(x)$ đổi dấu từ âm sang dương khi qua $x = 3$ nên hàm số đạt cực tiểu tại $x = 3$, giá trị cực tiểu là $f(3) = -2$.<br><b>c) Sai.</b> Hàm số nghịch biến trên đoạn $[1;\\ 3]$ nên giá trị lớn nhất là $f(1) = 2$, không phải $1$.<br><b>d) Đúng.</b> Hai điểm cực trị là $(1;\\ 2)$ và $(3;\\ -2)$, đường thẳng đi qua hai điểm này có phương trình $y = -2x + 4$. Với $x = 4$ ta có $y = -4$ nên $M(4;\\ -4)$ thuộc đường thẳng đó."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(3;\\ 0;\\ 0)$, $B(0;\\ 0;\\ 4)$, $C(-5;\\ 2;\\ 4)$.",
        "statements": [
          {
            "text": "$\\overrightarrow{AB} = (-3;\\ 0;\\ 4)$.",
            "answer": true
          },
          {
            "text": "Hình chiếu của $C$ lên trục $Oy$ là $C'(-5;\\ 0;\\ 4)$.",
            "answer": false
          },
          {
            "text": "Biết tứ giác $ABCD$ là hình bình hành. Tọa độ điểm $D$ là $(-2;\\ 2;\\ 0)$.",
            "answer": true
          },
          {
            "text": "Điểm $M$ thuộc $(Oxz)$ sao cho tích vô hướng $\\overrightarrow{MA} \\cdot \\overrightarrow{MC}$ nhỏ nhất. Khi đó $M(-1;\\ 0;\\ 2)$.",
            "answer": true
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $\\overrightarrow{AB} = (0 - 3;\\ 0 - 0;\\ 4 - 0) = (-3;\\ 0;\\ 4)$.<br><b>b) Sai.</b> Hình chiếu vuông góc của $C(-5;\\ 2;\\ 4)$ lên trục $Oy$ là điểm $(0;\\ 2;\\ 0)$. Điểm $(-5;\\ 0;\\ 4)$ là hình chiếu của $C$ lên mặt phẳng $(Oxz)$.<br><b>c) Đúng.</b> $ABCD$ là hình bình hành khi và chỉ khi $\\overrightarrow{AD} = \\overrightarrow{BC}$. Ta có $\\overrightarrow{BC} = (-5;\\ 2;\\ 0)$ nên $D = A + \\overrightarrow{BC} = (-2;\\ 2;\\ 0)$.<br><b>d) Đúng.</b> Gọi $I(-1;\\ 1;\\ 2)$ là trung điểm của $AC$. Ta có $\\overrightarrow{MA} \\cdot \\overrightarrow{MC} = MI^2 - \\dfrac{AC^2}{4}$ nên tích vô hướng nhỏ nhất khi $MI$ ngắn nhất. Vì $M \\in (Oxz)$ nên khi đó $M$ là hình chiếu vuông góc của $I$ lên $(Oxz)$, tức là $M(-1;\\ 0;\\ 2)$."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Cho lăng trụ tam giác $ABC.A'B'C'$ có đáy là tam giác đều cạnh bằng $2$, góc giữa cạnh bên và mặt đáy bằng $30^\\circ$. Hình chiếu vuông góc của $A'$ lên mặt đáy $(ABC)$ trùng với trung điểm $O$ của cạnh $AB$. Xét hệ tọa độ $Oxyz$ với các tia $Ox,\\ Oy,\\ Oz$ lần lượt trùng với các tia $OB,\\ OC,\\ OA'$. Gọi $\\overrightarrow{BC'} = (a;\\ b;\\ c)$, tính giá trị của biểu thức $T = \\sqrt{3}(a + b + c)$.",
        "dapAn": "4",
        "giaiThich": "Tam giác $ABC$ đều cạnh $2$, $O$ là trung điểm của $AB$ nên $OB = 1$, $OC = \\sqrt{3}$ và $OC \\perp AB$.<br>Vì hình chiếu của $A'$ lên mặt đáy là $O$ nên góc giữa cạnh bên $AA'$ và mặt đáy là góc $\\widehat{A'AO} = 30^\\circ$, suy ra $OA' = OA \\tan 30^\\circ = \\dfrac{1}{\\sqrt{3}}$.<br>Tọa độ các điểm: $A(-1;\\ 0;\\ 0)$, $B(1;\\ 0;\\ 0)$, $C(0;\\ \\sqrt{3};\\ 0)$, $A'\\left(0;\\ 0;\\ \\dfrac{1}{\\sqrt{3}}\\right)$.<br>Ta có $\\overrightarrow{AA'} = \\left(1;\\ 0;\\ \\dfrac{1}{\\sqrt{3}}\\right)$ và $\\overrightarrow{CC'} = \\overrightarrow{AA'}$ nên $C'\\left(1;\\ \\sqrt{3};\\ \\dfrac{1}{\\sqrt{3}}\\right)$, do đó $\\overrightarrow{BC'} = \\left(0;\\ \\sqrt{3};\\ \\dfrac{1}{\\sqrt{3}}\\right)$.<br>Vậy $T = \\sqrt{3}\\left(0 + \\sqrt{3} + \\dfrac{1}{\\sqrt{3}}\\right) = 3 + 1 = 4$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Một công ty sử dụng thiết bị bay không người lái để giao hàng. Chi phí vận hành tính theo giờ bay $t$ $(0 \\le t \\le 5)$ được mô tả bởi hàm số $C(t) = at^3 + bt^2 + 30t$ (nghìn đồng). Chi phí vận hành sau $1$ giờ bay và sau $3$ giờ bay lần lượt là $40$ nghìn đồng và $144$ nghìn đồng. Chi phí vận hành sau $2$ giờ bay đầu tiên là bao nhiêu nghìn đồng?",
        "dapAn": "92",
        "giaiThich": "Theo đề bài: $C(1) = a + b + 30 = 40$ và $C(3) = 27a + 9b + 90 = 144$, suy ra $a + b = 10$ và $3a + b = 6$.<br>Do đó $a = -2$, $b = 12$ và $C(2) = -2 \\cdot 8 + 12 \\cdot 4 + 60 = 92$ (nghìn đồng)."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho tứ diện đều $ABCD$ có tất cả các cạnh bằng $a$. Gọi $M,\\ N$ lần lượt là trung điểm của $AB$ và $BD$. Tính cosin của góc giữa hai vectơ $\\overrightarrow{CM}$ và $\\overrightarrow{CN}$ <i>(kết quả làm tròn đến hàng phần trăm)</i>.",
        "dapAn": "0,83",
        "giaiThich": "Ta có $\\overrightarrow{CM} = \\dfrac{\\overrightarrow{CA} + \\overrightarrow{CB}}{2}$ và $\\overrightarrow{CN} = \\dfrac{\\overrightarrow{CB} + \\overrightarrow{CD}}{2}$.<br>Các tam giác $ABC$, $BCD$, $ACD$ đều cạnh $a$ nên $\\overrightarrow{CA} \\cdot \\overrightarrow{CB} = \\overrightarrow{CB} \\cdot \\overrightarrow{CD} = \\overrightarrow{CA} \\cdot \\overrightarrow{CD} = a^2 \\cos 60^\\circ = \\dfrac{a^2}{2}$. Suy ra<br>$|\\overrightarrow{CM}|^2 = |\\overrightarrow{CN}|^2 = \\dfrac{1}{4}\\left(a^2 + a^2 + 2 \\cdot \\dfrac{a^2}{2}\\right) = \\dfrac{3a^2}{4}$ và $\\overrightarrow{CM} \\cdot \\overrightarrow{CN} = \\dfrac{1}{4}\\left(\\dfrac{a^2}{2} + \\dfrac{a^2}{2} + a^2 + \\dfrac{a^2}{2}\\right) = \\dfrac{5a^2}{8}$.<br>Vậy $\\cos\\left(\\overrightarrow{CM},\\ \\overrightarrow{CN}\\right) = \\dfrac{5a^2/8}{3a^2/4} = \\dfrac{5}{6} \\approx 0{,}83$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1;\\ 0;\\ -1)$ và $\\vec{v} = (a;\\ 2;\\ 3)$. Tìm $a$ để $\\vec{u}$ vuông góc với $\\vec{v}$.",
        "dapAn": "3",
        "giaiThich": "$\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u} \\cdot \\vec{v} = 0 \\Leftrightarrow 1 \\cdot a + 0 \\cdot 2 + (-1) \\cdot 3 = 0 \\Leftrightarrow a = 3$."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Hình bên dưới mô tả mặt cắt của một tòa nhà cao tầng vuông góc với mặt đất. Một chiếc thang được đặt từ xe cứu hỏa lên đến mặt tường phía trước của tòa nhà phải bắt qua phần mái che cao $10$ m so với mặt đất, vùng mái này nhô ra $10$ m so với tường và song song với mặt đất. Biết vị trí đặt thang của xe cứu hỏa cao hơn mặt đất là $2$ m. Hỏi độ dài ngắn nhất của chiếc thang để các lính cứu hỏa có thể thực hiện nhiệm vụ này là bao nhiêu mét <i>(kết quả làm tròn đến hàng phần chục)</i>?<div class=\"fig\"><svg viewBox=\"0 0 350 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Thang cứu hỏa bắc qua mái che\">\n<line x1=\"20\" y1=\"230\" x2=\"330\" y2=\"230\" stroke=\"#334155\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"230\" x2=\"270\" y2=\"20\" stroke=\"#334155\" stroke-width=\"3\"/>\n<line x1=\"170\" y1=\"130\" x2=\"270\" y2=\"130\" stroke=\"#16796f\" stroke-width=\"4\"/>\n<line x1=\"170\" y1=\"130\" x2=\"170\" y2=\"230\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"70\" y1=\"210\" x2=\"270\" y2=\"55\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<circle cx=\"70\" cy=\"210\" r=\"5\" fill=\"#b91c1c\"/><circle cx=\"170\" cy=\"130\" r=\"5\" fill=\"#16796f\"/>\n<circle cx=\"270\" cy=\"55\" r=\"5\" fill=\"#b91c1c\"/>\n<text x=\"52\" y=\"228\" font-size=\"15\">xe cứu hỏa</text>\n<text x=\"150\" y=\"120\" font-size=\"15\">mép mái che</text>\n<text x=\"205\" y=\"122\" font-size=\"15\">10 m</text>\n<text x=\"278\" y=\"60\" font-size=\"15\">tường</text>\n<text x=\"120\" y=\"185\" font-size=\"15\">10 m</text>\n</svg></div>",
        "dapAn": "25,4",
        "giaiThich": "Thang ngắn nhất khi đặt chạm mép ngoài của mái che. Gọi $\\theta$ là góc giữa thang và phương ngang $(0 < \\theta < \\dfrac{\\pi}{2})$.<br>Mép mái che cao hơn vị trí đặt thang là $10 - 2 = 8$ (m) và cách tường $10$ m theo phương ngang, nên đoạn thang từ vị trí đặt đến mép mái che dài $\\dfrac{8}{\\sin\\theta}$, đoạn còn lại từ mép mái che đến tường dài $\\dfrac{10}{\\cos\\theta}$.<br>Độ dài thang: $L(\\theta) = \\dfrac{10}{\\cos\\theta} + \\dfrac{8}{\\sin\\theta}$; $L'(\\theta) = \\dfrac{10\\sin\\theta}{\\cos^2\\theta} - \\dfrac{8\\cos\\theta}{\\sin^2\\theta} = 0 \\Leftrightarrow 10\\sin^3\\theta = 8\\cos^3\\theta \\Leftrightarrow \\tan^3\\theta = \\dfrac{4}{5}$.<br>$L'(\\theta)$ đổi dấu từ âm sang dương khi qua nghiệm này nên $L$ đạt giá trị nhỏ nhất tại đó: $L_{\\min} = \\left(10^{2/3} + 8^{2/3}\\right)^{3/2} \\approx 25{,}4$ (m)."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Người ta đã dùng một radar để theo dõi hành trình của một chiếc máy bay. Trong không gian $Oxyz$ (đơn vị: kilômét), gốc $O$ trùng với vị trí đặt radar, mặt phẳng $(Oxy)$ trùng với mặt đất (được coi là phẳng) với trục $Ox$ hướng về phía nam, trục $Oy$ hướng về phía đông và trục $Oz$ hướng thẳng đứng lên trời. Một máy bay đang bay thẳng từ điểm $D$ đến điểm $E$. Điểm $D$ cách radar $12$ km về phía nam và $2$ km về phía đông, đồng thời cách mặt đất $11$ km. Điểm $E$ cách radar $2$ km về phía nam và $16$ km về phía đông, đồng thời cách mặt đất $18$ km. Gọi $M(x_0;\\ y_0;\\ z_0)$ là vị trí trên đoạn đường bay và gần radar nhất. Tính giá trị $T = x_0 + y_0 + z_0$ <i>(kết quả làm tròn đến hàng phần chục)</i>.<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Radar theo dõi máy bay trong không gian Oxyz\">\n<line x1=\"80\" y1=\"205\" x2=\"300\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"80\" y1=\"205\" x2=\"30\" y2=\"240\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"80\" y1=\"205\" x2=\"80\" y2=\"25\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"130\" y1=\"150\" x2=\"270\" y2=\"70\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<circle cx=\"130\" cy=\"150\" r=\"6\" fill=\"#16796f\"/><circle cx=\"270\" cy=\"70\" r=\"6\" fill=\"#b91c1c\"/>\n<circle cx=\"145\" cy=\"141\" r=\"5\" fill=\"#2f6db3\"/>\n<line x1=\"80\" y1=\"205\" x2=\"145\" y2=\"141\" stroke=\"#2f6db3\" stroke-dasharray=\"5 4\"/>\n<text x=\"112\" y=\"145\" font-size=\"17\">D</text><text x=\"278\" y=\"68\" font-size=\"17\">E</text>\n<text x=\"150\" y=\"132\" font-size=\"17\">M</text><text x=\"64\" y=\"222\" font-size=\"16\">O</text>\n<text x=\"304\" y=\"210\" font-size=\"16\" font-style=\"italic\">y (đông)</text>\n<text x=\"8\" y=\"248\" font-size=\"16\" font-style=\"italic\">x (nam)</text>\n<text x=\"86\" y=\"30\" font-size=\"16\" font-style=\"italic\">z</text>\n</svg></div>",
        "dapAn": "25,5",
        "giaiThich": "Theo đề bài $D(12;\\ 2;\\ 11)$, $E(2;\\ 16;\\ 18)$ nên $\\overrightarrow{DE} = (-10;\\ 14;\\ 7)$.<br>$M$ thuộc đoạn $DE$ nên $M = D + t\\overrightarrow{DE} = (12 - 10t;\\ 2 + 14t;\\ 11 + 7t)$ với $0 \\le t \\le 1$, suy ra $OM^2 = 345t^2 - 30t + 269$.<br>$OM$ nhỏ nhất khi $t = \\dfrac{30}{2 \\cdot 345} = \\dfrac{1}{23}$ (thỏa mãn $0 \\le t \\le 1$). Khi đó $T = x_0 + y_0 + z_0 = 25 + 11t = 25 + \\dfrac{11}{23} \\approx 25{,}5$."
      }
    ]
  },
  {
    "id": "dong-nai-1202",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Đồng Nai (mã 1202)",
    "moTa": "Sở GD&ĐT Đồng Nai · Kiểm tra cuối học kỳ I, năm học 2026–2027",
    "thoiGianPhut": 90,
    "pdfDe": "dong-nai-1202-de.pdf",
    "pdfDapAn": "dong-nai-1202-dap-an.pdf",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hình hộp chữ nhật $OABC.O'A'B'C'$. Biết $A$, $C$, $O'$ lần lượt nằm trên các tia $Ox$, $Oy$, $Oz$ và $OA = 3$, $OC = 4$, $OO' = 5$ (tham khảo hình vẽ kèm theo). Tọa độ của điểm $B'$ là<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật OABC.O'A'B'C' trong Oxyz\">\n<polygon points=\"90,200 230,200 285,150 145,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"90,70 230,70 285,20 145,20\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"200\" x2=\"90\" y2=\"70\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"200\" x2=\"230\" y2=\"70\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"285\" y1=\"150\" x2=\"285\" y2=\"20\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"145\" y1=\"150\" x2=\"145\" y2=\"20\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"90\" y1=\"200\" x2=\"230\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"200\" x2=\"285\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"200\" x2=\"55\" y2=\"240\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<text x=\"72\" y=\"222\" font-size=\"17\">O</text><text x=\"232\" y=\"222\" font-size=\"17\">A</text>\n<text x=\"290\" y=\"156\" font-size=\"17\">B</text><text x=\"122\" y=\"166\" font-size=\"17\">C</text>\n<text x=\"62\" y=\"68\" font-size=\"17\">O′</text><text x=\"232\" y=\"66\" font-size=\"17\">A′</text>\n<text x=\"290\" y=\"24\" font-size=\"17\">B′</text><text x=\"120\" y=\"18\" font-size=\"17\">C′</text>\n<text x=\"38\" y=\"252\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"252\" y=\"196\" font-size=\"16\" font-style=\"italic\">y</text>\n<text x=\"70\" y=\"40\" font-size=\"16\" font-style=\"italic\">z</text>\n</svg></div>",
        "options": [
          "$(3;\\ 4;\\ 0)$",
          "$(5;\\ 4;\\ 3)$",
          "$(3;\\ 4;\\ 5)$",
          "$(4;\\ 3;\\ 5)$"
        ],
        "answer": 2,
        "giaiThich": "Vì $A$ trên tia $Ox$ với $OA = 3$ nên $\\overrightarrow{OA} = 3\\vec{i}$; tương tự $\\overrightarrow{OC} = 4\\vec{j}$, $\\overrightarrow{OO'} = 5\\vec{k}$. Theo quy tắc hình hộp, $\\overrightarrow{OB'} = \\overrightarrow{OA} + \\overrightarrow{OC} + \\overrightarrow{OO'} = 3\\vec{i} + 4\\vec{j} + 5\\vec{k}$, vậy $B'(3;\\ 4;\\ 5)$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho điểm $M$ thỏa mãn $\\overrightarrow{OM} = -\\vec{i} + 4\\vec{k}$. Tọa độ của điểm $M$ là",
        "options": [
          "$(-1;\\ 0;\\ 4)$",
          "$(-1;\\ 1;\\ 4)$",
          "$(0;\\ -1;\\ 4)$",
          "$(-1;\\ 4;\\ 0)$"
        ],
        "answer": 0,
        "giaiThich": "Viết đầy đủ ba thành phần: $\\overrightarrow{OM} = -1\\vec{i} + 0\\vec{j} + 4\\vec{k}$ nên $M(-1;\\ 0;\\ 4)$ (thành phần theo $\\vec{j}$ vắng mặt nghĩa là bằng $0$)."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Điểm cực tiểu của hàm số $y = x^3 - 3x + 1$ là",
        "options": [
          "$x = 1$",
          "$x = -3$",
          "$x = 3$",
          "$x = -1$"
        ],
        "answer": 0,
        "giaiThich": "$y' = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$. Khi qua $x = -1$, $y'$ đổi dấu từ $+$ sang $-$ (cực đại); khi qua $x = 1$, $y'$ đổi dấu từ $-$ sang $+$ nên hàm số đạt cực tiểu tại $x = 1$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ kèm theo). Tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng vectơ nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật ABCD.A'B'C'D'\">\n<polygon points=\"70,190 220,190 270,140 120,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,80 220,80 270,30 120,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"190\" x2=\"70\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"220\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"140\" x2=\"270\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"120\" y1=\"140\" x2=\"120\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"190\" x2=\"220\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"190\" x2=\"270\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"52\" y=\"208\" font-size=\"17\">A</text><text x=\"224\" y=\"208\" font-size=\"17\">B</text>\n<text x=\"276\" y=\"148\" font-size=\"17\">C</text><text x=\"100\" y=\"152\" font-size=\"17\">D</text>\n<text x=\"48\" y=\"78\" font-size=\"17\">A′</text><text x=\"224\" y=\"78\" font-size=\"17\">B′</text>\n<text x=\"276\" y=\"32\" font-size=\"17\">C′</text><text x=\"98\" y=\"28\" font-size=\"17\">D′</text>\n</svg></div>",
        "options": [
          "$\\overrightarrow{AC'}$",
          "$\\overrightarrow{AC}$",
          "$\\overrightarrow{A'C}$",
          "$\\overrightarrow{CC'}$"
        ],
        "answer": 0,
        "giaiThich": "Ba vectơ $\\overrightarrow{AB}$, $\\overrightarrow{AD}$, $\\overrightarrow{AA'}$ là ba cạnh của hình hộp xuất phát từ $A$ nên theo quy tắc hình hộp tổng của chúng là vectơ đường chéo $\\overrightarrow{AC'}$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$4$</td><td class=\"arrow\">↘</td><td>$-2$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
        "options": [
          "$(1;\\ 3)$",
          "$(3;\\ +\\infty)$",
          "$(-\\infty;\\ 1)$",
          "$(-2;\\ 4)$"
        ],
        "answer": 0,
        "giaiThich": "Trên khoảng $(1;\\ 3)$ ta có $f'(x) < 0$ (mũi tên đi xuống từ $4$ xuống $-2$) nên hàm số nghịch biến trên $(1;\\ 3)$. Chú ý $-2$ và $4$ là giá trị của hàm số, không phải giá trị của $x$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Ghi lại số giờ tự học mỗi tuần của 40 học sinh, kết quả được cho trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Số giờ</th><td>[0; 4)</td><td>[4; 8)</td><td>[8; 12)</td><td>[12; 16)</td></tr><tr><th>Tần số</th><td>6</td><td>14</td><td>12</td><td>8</td></tr></table></div>Độ lệch chuẩn (đơn vị: giờ) của mẫu số liệu trên là giá trị nào sau đây (kết quả làm tròn đến hàng phần chục)?",
        "options": [
          "$3{,}9$",
          "$15{,}2$",
          "$8{,}2$",
          "$6{,}2$"
        ],
        "answer": 0,
        "giaiThich": "Giá trị đại diện của bốn nhóm là $2;\\ 6;\\ 10;\\ 14$. Số trung bình: $\\bar{x} = \\dfrac{6 \\cdot 2 + 14 \\cdot 6 + 12 \\cdot 10 + 8 \\cdot 14}{40} = 8{,}2$. Phương sai: $s^2 = \\dfrac{6 \\cdot 2^2 + 14 \\cdot 6^2 + 12 \\cdot 10^2 + 8 \\cdot 14^2}{40} - 8{,}2^2 = 15{,}16$. Độ lệch chuẩn $s = \\sqrt{15{,}16} \\approx 3{,}9$ giờ."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Cho hàm số $y = x - 1 + \\dfrac{1}{x + 1}$ có đồ thị $(C)$. Phương trình đường tiệm cận xiên của đồ thị $(C)$ là",
        "options": [
          "$y = x + 1$",
          "$y = x$",
          "$y = 1 - x$",
          "$y = x - 1$"
        ],
        "answer": 3,
        "giaiThich": "Hiệu $y - (x - 1) = \\dfrac{1}{x + 1} \\to 0$ khi $x \\to \\pm\\infty$, nên đường thẳng $y = x - 1$ là tiệm cận xiên của $(C)$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Đo chiều cao (đơn vị: cm) của một nhóm học sinh, kết quả được cho trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Chiều cao (cm)</th><td>[150; 155)</td><td>[155; 160)</td><td>[160; 165)</td><td>[165; 170)</td></tr><tr><th>Số học sinh</th><td>5</td><td>12</td><td>10</td><td>3</td></tr></table></div>Khoảng biến thiên (đơn vị: cm) của mẫu số liệu trên là",
        "options": [
          "$10$",
          "$15$",
          "$25$",
          "$20$"
        ],
        "answer": 3,
        "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $R = 170 - 150 = 20$ cm."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Cho hàm số $y = \\dfrac{x - 1}{x + 1}$. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là",
        "options": [
          "$y = 1$",
          "$x = -1$",
          "$x = 1$",
          "$y = -1$"
        ],
        "answer": 1,
        "giaiThich": "Hàm số không xác định tại $x = -1$ và $\\lim\\limits_{x \\to -1^+} \\dfrac{x - 1}{x + 1} = -\\infty$, nên $x = -1$ là tiệm cận đứng (còn $y = 1$ là tiệm cận ngang)."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-1;\\ 3]$ và có đồ thị như hình vẽ bên. Giá trị nhỏ nhất của hàm số $y = f(x)$ trên đoạn $[-1;\\ 3]$ bằng<div class=\"fig\"><svg viewBox=\"0 0 330 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn [-1;3], cao nhất 13/6 tại x=-1, thấp nhất -7/3 tại x=2\">\n<line x1=\"20\" y1=\"105\" x2=\"315\" y2=\"105\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M65,48 C95,52 120,80 145,120 C175,168 205,205 230,212 C255,205 272,175 285,140\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<line x1=\"65\" y1=\"48\" x2=\"65\" y2=\"105\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"65\" y1=\"48\" x2=\"110\" y2=\"48\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"230\" y1=\"212\" x2=\"230\" y2=\"105\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"230\" y1=\"212\" x2=\"110\" y2=\"212\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"285\" y1=\"140\" x2=\"285\" y2=\"105\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"65\" cy=\"48\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"230\" cy=\"212\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"50\" y=\"124\" font-size=\"15\">-1</text><text x=\"96\" y=\"124\" font-size=\"15\">O</text>\n<text x=\"224\" y=\"98\" font-size=\"15\">2</text><text x=\"279\" y=\"98\" font-size=\"15\">3</text>\n<text x=\"116\" y=\"52\" font-size=\"15\">13/6</text><text x=\"72\" y=\"218\" font-size=\"15\">-7/3</text>\n<text x=\"304\" y=\"98\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$-\\dfrac{7}{3}$",
          "$2$",
          "$-\\dfrac{7}{6}$",
          "$\\dfrac{13}{6}$"
        ],
        "answer": 0,
        "giaiThich": "Nhìn đồ thị trên đoạn $[-1;\\ 3]$: điểm thấp nhất là $\\left(2;\\ -\\dfrac{7}{3}\\right)$, còn $\\dfrac{13}{6}$ là giá trị lớn nhất tại $x = -1$. Vậy $\\min\\limits_{[-1;\\,3]} f(x) = -\\dfrac{7}{3}$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Đồ thị trong hình vẽ bên là của hàm số nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 330 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba cực đại (-1;2), cực tiểu (1;-2)\">\n<line x1=\"15\" y1=\"130\" x2=\"315\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"175\" y1=\"12\" x2=\"175\" y2=\"248\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M70,248 C92,180 105,95 125,72 C145,55 165,95 180,130 C198,168 212,196 230,192 C252,186 272,90 292,18\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"3\"/>\n<line x1=\"125\" y1=\"72\" x2=\"125\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"125\" y1=\"72\" x2=\"175\" y2=\"72\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"230\" y1=\"192\" x2=\"230\" y2=\"130\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"230\" y1=\"192\" x2=\"175\" y2=\"192\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"125\" cy=\"72\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"230\" cy=\"192\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"112\" y=\"150\" font-size=\"15\">-1</text><text x=\"160\" y=\"150\" font-size=\"15\">O</text>\n<text x=\"224\" y=\"122\" font-size=\"15\">1</text>\n<text x=\"182\" y=\"76\" font-size=\"15\">2</text><text x=\"146\" y=\"198\" font-size=\"15\">-2</text>\n<text x=\"304\" y=\"122\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"183\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = -x^3 - 3x$",
          "$y = x^3 + 3x$",
          "$y = x^3 - 3x$",
          "$y = -x^3 + 3x$"
        ],
        "answer": 2,
        "giaiThich": "Nhánh phải của đồ thị đi lên nên hệ số của $x^3$ dương, loại A và D. Đồ thị có cực đại $(-1;\\ 2)$ và cực tiểu $(1;\\ -2)$; hàm $y = x^3 + 3x$ không có cực trị, còn $y = x^3 - 3x$ có $y' = 3x^2 - 3$, $y(-1) = 2$, $y(1) = -2$, khớp với hình vẽ."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1;\\ -2;\\ 3)$ và $\\vec{v} = (2;\\ 1;\\ -1)$. Tọa độ của vectơ $\\vec{u} + \\vec{v}$ là",
        "options": [
          "$(3;\\ 1;\\ 2)$",
          "$(2;\\ -2;\\ -3)$",
          "$(-1;\\ -3;\\ 4)$",
          "$(3;\\ -1;\\ 2)$"
        ],
        "answer": 3,
        "giaiThich": "Cộng từng tọa độ tương ứng: $\\vec{u} + \\vec{v} = (1 + 2;\\ -2 + 1;\\ 3 + (-1)) = (3;\\ -1;\\ 2)$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Trong không gian $Oxyz$ với đơn vị trên mỗi trục là dm, một giá đỡ có ba chân tiếp xúc với mặt đất lần lượt tại các điểm $A(0;\\ 4;\\ 0)$, $B(-2\\sqrt{3};\\ -2;\\ 0)$ và $C(2\\sqrt{3};\\ -2;\\ 0)$, ba chân đồng quy tại điểm $P(0;\\ 0;\\ 16)$. Đặt một máy quay phim có trọng lượng $48$ N lên $P$ (tham khảo hình vẽ kèm theo).<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Giá đỡ ba chân PA, PB, PC\">\n<polygon points=\"60,205 300,205 255,235 105,235\" fill=\"rgba(82,183,136,.15)\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"180\" y1=\"55\" x2=\"130\" y2=\"222\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"180\" y1=\"55\" x2=\"95\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"180\" y1=\"55\" x2=\"268\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"180\" y1=\"55\" x2=\"180\" y2=\"208\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<rect x=\"152\" y=\"28\" width=\"56\" height=\"26\" rx=\"5\" fill=\"#2d6a4f\"/>\n<circle cx=\"180\" cy=\"55\" r=\"5\" fill=\"#b91c1c\"/>\n<text x=\"172\" y=\"78\" font-size=\"17\">P</text>\n<text x=\"118\" y=\"242\" font-size=\"17\">A</text><text x=\"78\" y=\"202\" font-size=\"17\">B</text>\n<text x=\"272\" y=\"202\" font-size=\"17\">C</text>\n</svg></div>",
        "statements": [
          {
            "text": "Chiều dài mỗi chân của giá đỡ đều bằng $4\\sqrt{17}$ dm.",
            "answer": true
          },
          {
            "text": "Khoảng cách giữa $A$ và $B$ bằng $4\\sqrt{3}$ dm.",
            "answer": true
          },
          {
            "text": "Tam giác $ABC$ là tam giác vuông.",
            "answer": false
          },
          {
            "text": "Giả sử lực do máy quay phim tác động lên giá đỡ phân bố đều dọc theo ba chân giá đỡ. Độ lớn của lực tác động dọc theo chân $PA$ bằng $16$ N.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $\\overrightarrow{PA} = (0;\\ 4;\\ -16)$ nên $PA = \\sqrt{16 + 256} = 4\\sqrt{17}$; tương tự $PB = PC = \\sqrt{12 + 4 + 256} = 4\\sqrt{17}$ dm.<br><b>b) Đúng.</b> $\\overrightarrow{AB} = (-2\\sqrt{3};\\ -6;\\ 0)$ nên $AB = \\sqrt{12 + 36} = 4\\sqrt{3}$ dm.<br><b>c) Sai.</b> Tương tự $AC = 4\\sqrt{3}$ và $BC = 4\\sqrt{3}$ nên $ABC$ là tam giác đều, không phải tam giác vuông.<br><b>d) Sai.</b> Gọi $F$ là độ lớn lực dọc mỗi chân. Mỗi chân nghiêng, thành phần thẳng đứng của một lực là $F \\cdot \\dfrac{16}{4\\sqrt{17}}$; ba thành phần này cộng lại cân bằng trọng lượng: $3 \\cdot \\dfrac{4F}{\\sqrt{17}} = 48$, suy ra $F = 4\\sqrt{17} \\approx 16{,}5$ N, khác $16$ N (số $16$ chỉ là phần thẳng đứng của mỗi lực)."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Một trung tâm thể thao thống kê độ tuổi của các học viên tham gia lớp bơi lội, kết quả được cho ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Độ tuổi</th><td>[10; 20)</td><td>[20; 30)</td><td>[30; 40)</td><td>[40; 50)</td></tr><tr><th>Số học viên</th><td>8</td><td>15</td><td>12</td><td>5</td></tr></table></div>",
        "statements": [
          {
            "text": "Cỡ mẫu $N = 40$.",
            "answer": true
          },
          {
            "text": "Nhóm chứa tứ phân vị thứ nhất $Q_1$ là nhóm $[10;\\ 20)$.",
            "answer": false
          },
          {
            "text": "Tứ phân vị thứ nhất $Q_1 = \\dfrac{64}{3}$.",
            "answer": true
          },
          {
            "text": "Khoảng tứ phân vị của mẫu số liệu trên là $\\Delta_Q = 10$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> $N = 8 + 15 + 12 + 5 = 40$.<br><b>b) Sai.</b> $\\dfrac{N}{4} = 10$; tần số tích lũy là $8;\\ 23;\\ 35;\\ 40$ và $8 < 10 \\le 23$ nên nhóm chứa $Q_1$ là $[20;\\ 30)$.<br><b>c) Đúng.</b> $Q_1 = 20 + \\dfrac{10 - 8}{15} \\cdot 10 = \\dfrac{64}{3}$.<br><b>d) Sai.</b> $\\dfrac{3N}{4} = 30$, $23 < 30 \\le 35$ nên $Q_3$ thuộc nhóm $[30;\\ 40)$: $Q_3 = 30 + \\dfrac{30 - 23}{12} \\cdot 10 = \\dfrac{215}{6}$. Khoảng tứ phân vị $\\Delta_Q = \\dfrac{215}{6} - \\dfrac{64}{3} = 14{,}5 \\ne 10$."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Cho hàm số $y = \\dfrac{2x + 1}{x - 1}$ có đồ thị là $(C)$.",
        "statements": [
          {
            "text": "Tập xác định của hàm số là $D = \\mathbb{R}$.",
            "answer": false
          },
          {
            "text": "$(C)$ có đường tiệm cận đứng là đường thẳng $x = 1$.",
            "answer": true
          },
          {
            "text": "Tiệm cận ngang của $(C)$ cắt trục tung tại điểm $(0;\\ 2)$.",
            "answer": true
          },
          {
            "text": "Tâm đối xứng của $(C)$ là điểm $I(2;\\ 1)$.",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Sai.</b> Mẫu số bằng $0$ tại $x = 1$ nên $D = \\mathbb{R} \\setminus \\{1\\}$.<br><b>b) Đúng.</b> $\\lim\\limits_{x \\to 1^+} \\dfrac{2x + 1}{x - 1} = +\\infty$ nên $x = 1$ là tiệm cận đứng.<br><b>c) Đúng.</b> $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2x + 1}{x - 1} = 2$ nên tiệm cận ngang là $y = 2$, cắt trục tung tại $(0;\\ 2)$.<br><b>d) Sai.</b> Tâm đối xứng là giao điểm của hai tiệm cận $x = 1$ và $y = 2$, tức là $I(1;\\ 2)$ (đề bài đã tráo hai tọa độ)."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Một người thợ cơ khí nhận làm một cái thùng bằng tôn dạng hình hộp chữ nhật không có nắp. Thùng có đáy là hình vuông cạnh $x$ (m), chiều cao là $h$ (m), thể tích là $4$ m³ và bỏ qua phần tôn dùng để gấp mép, ghép nối (tham khảo hình vẽ kèm theo).<div class=\"fig\"><svg viewBox=\"0 0 330 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Thùng tôn không nắp đáy vuông cạnh x, cao h\">\n<polygon points=\"80,200 220,200 265,155 125,155\" fill=\"rgba(82,183,136,.15)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"80,200 80,80 125,35 125,155\" fill=\"rgba(82,183,136,.25)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"80,200 220,200 220,80 80,80\" fill=\"rgba(82,183,136,.08)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"220,200 265,155 265,35 220,80\" fill=\"rgba(82,183,136,.18)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"80\" x2=\"125\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"125\" y1=\"35\" x2=\"265\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"220\" y1=\"80\" x2=\"265\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"140\" y=\"222\" font-size=\"16\" font-style=\"italic\">x (m)</text>\n<text x=\"228\" y=\"222\" font-size=\"16\" font-style=\"italic\">x (m)</text>\n<text x=\"40\" y=\"145\" font-size=\"16\" font-style=\"italic\">h (m)</text>\n</svg></div>",
        "statements": [
          {
            "text": "Chiều cao $h$ của thùng tính theo cạnh đáy $x$ là $h = \\dfrac{4}{x^2}$ (m).",
            "answer": true
          },
          {
            "text": "Diện tích xung quanh của thùng là $S_{xq} = hx$ (m²).",
            "answer": false
          },
          {
            "text": "Diện tích tôn cần dùng để làm thùng là $S(x) = x^2 + \\dfrac{16}{x}$ (m²).",
            "answer": true
          },
          {
            "text": "Để diện tích tôn cần dùng là nhỏ nhất, thợ cơ khí cần chọn cạnh đáy có kích thước $x = 1$ (m).",
            "answer": false
          }
        ],
        "giaiThich": "<b>a) Đúng.</b> Thể tích $x^2 h = 4$ nên $h = \\dfrac{4}{x^2}$ m.<br><b>b) Sai.</b> Thùng có bốn mặt bên, mỗi mặt là hình chữ nhật $x \\times h$, nên $S_{xq} = 4hx$ m² chứ không phải $hx$.<br><b>c) Đúng.</b> Tôn gồm một đáy và bốn mặt bên: $S(x) = x^2 + 4hx = x^2 + 4x \\cdot \\dfrac{4}{x^2} = x^2 + \\dfrac{16}{x}$ m².<br><b>d) Sai.</b> Với $x > 0$: $S'(x) = 2x - \\dfrac{16}{x^2} = 0 \\Leftrightarrow x^3 = 8 \\Leftrightarrow x = 2$; $S$ giảm trên $(0;\\ 2)$ và tăng trên $(2;\\ +\\infty)$ nên diện tích tôn nhỏ nhất khi $x = 2$ m (khi đó $S = 12$ m²)."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Trong không gian $Oxyz$ với đơn vị trên mỗi trục là km, một máy bay tiêm kích bay thẳng đều từ điểm $A(0;\\ 0;\\ 5)$ đến điểm $B(30;\\ 40;\\ 5)$ trong $2$ phút. Máy bay tiêm kích đã bay với tốc độ bao nhiêu km/phút?",
        "dapAn": "25",
        "giaiThich": "Quãng đường bay là $AB = \\sqrt{30^2 + 40^2 + 0^2} = 50$ km. Bay trong $2$ phút nên tốc độ bằng $\\dfrac{50}{2} = 25$ km/phút."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Gọi $x_1$ và $x_2$ là hai điểm cực trị của hàm số $y = x^3 - 3x^2 + 2$. Giá trị của biểu thức $x_1 + x_2$ bằng bao nhiêu?",
        "dapAn": "2",
        "giaiThich": "$y' = 3x^2 - 6x = 3x(x - 2)$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$, và $y'$ đổi dấu khi qua mỗi nghiệm nên hai điểm cực trị là $x_1 = 0$, $x_2 = 2$. Vậy $x_1 + x_2 = 2$."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Ngày trước, khi trên các đoàn tàu chưa có phương tiện liên lạc thuận tiện, nhân viên gác đường tàu đôi khi phải trực tiếp chuyển tín hiệu cho người phụ trách ở toa cuối. Bác An làm công việc ấy tại một đoạn đường ray thẳng.<br>Một hôm, bác An đứng tại điểm $A$, cách đường ray $225$ m. Gọi $B$ là chân đường vuông góc kẻ từ $A$ đến đường ray. Một đoàn tàu dài $300$ m đang chạy thẳng đều với tốc độ $15$ km/giờ. Khi mũi tàu vừa đến $B$, bác An lập tức chạy thẳng đều đến điểm $M$ trên đường ray, nằm phía trước đoàn tàu theo chiều chuyển động. Bác An đến $M$ đúng lúc đuôi tàu vừa đến đó và trao tín hiệu cho người phụ trách ở toa cuối (tham khảo hình vẽ kèm theo).<div class=\"fig\"><svg viewBox=\"0 0 360 220\" class=\"svg-fig\" role=\"img\" aria-label=\"Bác An tại A cách đường ray 225 m, đoàn tàu dài 300 m chạy 15 km/h, điểm gặp M\">\n<line x1=\"25\" y1=\"70\" x2=\"340\" y2=\"70\" stroke=\"#334155\" stroke-width=\"2.5\"/>\n<line x1=\"25\" y1=\"78\" x2=\"340\" y2=\"78\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n<rect x=\"30\" y=\"38\" width=\"110\" height=\"30\" rx=\"6\" fill=\"#2d6a4f\"/>\n<text x=\"52\" y=\"30\" font-size=\"15\">300 m · 15 km/h →</text>\n<line x1=\"140\" y1=\"70\" x2=\"140\" y2=\"185\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"140\" y1=\"185\" x2=\"300\" y2=\"70\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n<circle cx=\"140\" cy=\"70\" r=\"5\" fill=\"#16796f\"/><circle cx=\"140\" cy=\"185\" r=\"5\" fill=\"#16796f\"/>\n<circle cx=\"300\" cy=\"70\" r=\"5\" fill=\"#b91c1c\"/>\n<text x=\"132\" y=\"62\" font-size=\"17\">B</text><text x=\"128\" y=\"208\" font-size=\"17\">A</text>\n<text x=\"296\" y=\"58\" font-size=\"17\">M</text>\n<text x=\"148\" y=\"135\" font-size=\"15\">225 m</text>\n</svg></div>Hỏi bác An cần chạy với tốc độ nhỏ nhất là bao nhiêu km/giờ để kịp trao tín hiệu?",
        "dapAn": "9",
        "giaiThich": "Đặt $BM = x$ (m), $x > 0$. Bác An chạy quãng đường $AM = \\sqrt{x^2 + 225^2}$ m. Khi mũi tàu ở $B$ thì đuôi tàu còn cách $B$ là $300$ m về phía sau, nên đến lúc gặp nhau ở $M$, đuôi tàu đã đi được $x + 300$ m.<br>Hai người (bác An và đuôi tàu) đi trong cùng một khoảng thời gian nên tỉ số tốc độ bằng tỉ số quãng đường: nếu $v$ là tốc độ của bác An (km/giờ) thì $\\dfrac{v}{15} = \\dfrac{\\sqrt{x^2 + 225^2}}{x + 300}$, tức là $v(x) = \\dfrac{15\\sqrt{x^2 + 225^2}}{x + 300}$ với $x > 0$.<br>$v'(x) = \\dfrac{15(300x - 225^2)}{(x + 300)^2\\sqrt{x^2 + 225^2}}$; $v'(x) = 0 \\Leftrightarrow x = \\dfrac{225^2}{300} = 168{,}75$. $v$ giảm trên $(0;\\ 168{,}75)$ và tăng trên $(168{,}75;\\ +\\infty)$ nên nhỏ nhất tại $x = 168{,}75$ m, khi đó $AM = 281{,}25$ m và $v = 15 \\cdot \\dfrac{281{,}25}{468{,}75} = 9$ km/giờ."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(1;\\ -2;\\ 3)$, $B(2;\\ 1;\\ 1)$ và $C(4;\\ y;\\ z)$. Biết rằng ba điểm $A$, $B$, $C$ thẳng hàng. Giá trị của $y + z$ bằng bao nhiêu?",
        "dapAn": "4",
        "giaiThich": "$\\overrightarrow{AB} = (1;\\ 3;\\ -2)$ và $\\overrightarrow{AC} = (3;\\ y + 2;\\ z - 3)$. Ba điểm thẳng hàng khi hai vectơ này cùng phương; so sánh hoành độ được hệ số tỉ lệ bằng $3$, nên $y + 2 = 9$ và $z - 3 = -6$, tức là $y = 7$, $z = -3$. Vậy $y + z = 4$."
      },
      {
        "phan": "IV",
        "so": 1,
        "type": "essay",
        "q": "Tìm giá trị lớn nhất của hàm số $y = x^3 - 12x + 1$ trên đoạn $[0;\\ 3]$.",
        "dapAn": "$\\max\\limits_{[0;\\,3]} y = 1$, đạt tại $x = 0$",
        "giaiThich": "Hàm số liên tục trên $[0;\\ 3]$. $y' = 3x^2 - 12 = 0 \\Leftrightarrow x = 2$ hoặc $x = -2$; trên khoảng $(0;\\ 3)$ chỉ nhận $x = 2$.<br>Tính các giá trị: $y(0) = 1$, $y(2) = 8 - 24 + 1 = -15$, $y(3) = 27 - 36 + 1 = -8$.<br>So sánh ba giá trị, giá trị lớn nhất của hàm số trên đoạn $[0;\\ 3]$ là $1$, đạt tại $x = 0$."
      },
      {
        "phan": "IV",
        "so": 2,
        "type": "essay",
        "q": "Cho tứ diện đều $ABCD$ có cạnh bằng $a$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.",
        "dapAn": "$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\dfrac{a^2}{2}$",
        "giaiThich": "Mặt $ABC$ của tứ diện đều là tam giác đều cạnh $a$, nên $AB = AC = a$ và góc giữa hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ là $\\widehat{BAC} = 60^\\circ$.<br>Vậy $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos 60^\\circ = a \\cdot a \\cdot \\dfrac{1}{2} = \\dfrac{a^2}{2}$."
      }
    ]
  },
  {
    "id": "quang-ninh-0101",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Quảng Ninh (mã 0101)",
    "moTa": "Sở GD&ĐT Quảng Ninh · Kiểm tra cuối học kỳ I, năm học 2026–2027",
    "thoiGianPhut": 90,
    "pdfDe": "quang-ninh-de-0101.pdf",
    "pdfDapAn": "quang-ninh-dap-an.pdf",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có đồ thị là đường cong như hình bên. Giá trị cực tiểu của hàm số đã cho bằng<div class=\"fig\"><svg viewBox=\"0 0 320 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số có cực tiểu tại x bằng âm 1, giá trị 0 và cực đại tại điểm 1, 4\">\n<line x1=\"20\" y1=\"180\" x2=\"305\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"15\" x2=\"170\" y2=\"225\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M55,25 C75,110 95,168 120,180 C145,180 160,120 175,80 C190,42 205,35 220,35 C245,35 262,95 275,180 C282,215 288,228 292,235\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"220\" y1=\"35\" x2=\"220\" y2=\"180\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"170\" y1=\"35\" x2=\"220\" y2=\"35\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"120\" cy=\"180\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"220\" cy=\"35\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"108\" y=\"202\" font-size=\"15\">-1</text><text x=\"158\" y=\"202\" font-size=\"15\">O</text>\n<text x=\"214\" y=\"202\" font-size=\"15\">1</text><text x=\"268\" y=\"202\" font-size=\"15\">2</text>\n<text x=\"148\" y=\"42\" font-size=\"15\">4</text><text x=\"148\" y=\"112\" font-size=\"15\">2</text>\n<text x=\"298\" y=\"172\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"178\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$4$",
          "$0$",
          "$-1$",
          "$1$"
        ],
        "answer": 1,
        "giaiThich": "Đồ thị đi xuống tới điểm thấp nhất tại $x = -1$ rồi đi lên, điểm đó nằm trên trục hoành nên giá trị cực tiểu bằng $0$. (Điểm $(1;\\ 4)$ là điểm cực đại.)"
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Giá trị nhỏ nhất của hàm số $y = x^4 - 2x^2 + 3$ trên đoạn $[0;\\ 2]$ bằng",
        "options": [
          "$3$",
          "$11$",
          "$2$",
          "$0$"
        ],
        "answer": 2,
        "giaiThich": "$y' = 4x^3 - 4x = 4x(x^2 - 1)$; trên $[0;\\ 2]$ đạo hàm bằng $0$ tại $x = 0$ và $x = 1$. So sánh $y(0) = 3$, $y(1) = 2$, $y(2) = 11$ được giá trị nhỏ nhất là $2$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x - 1}{2x + 6}$ là đường thẳng có phương trình",
        "options": [
          "$y = 2$",
          "$y = 4$",
          "$x = -3$",
          "$x = \\dfrac{1}{4}$"
        ],
        "answer": 0,
        "giaiThich": "$\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x - 1}{2x + 6} = \\dfrac{4}{2} = 2$ nên tiệm cận ngang là $y = 2$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 320 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 1, tiệm cận xiên y bằng x, điểm thấp nhất của nhánh phải là 2, 3\">\n<line x1=\"15\" y1=\"185\" x2=\"308\" y2=\"185\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"12\" x2=\"110\" y2=\"248\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"160\" y1=\"12\" x2=\"160\" y2=\"248\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"35\" y1=\"260\" x2=\"308\" y2=\"62\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M55,232 C95,205 135,192 152,196 C158,205 159,230 159,248\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M163,15 C166,70 178,105 210,105 C245,105 282,72 306,48\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"210\" y1=\"105\" x2=\"210\" y2=\"185\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"105\" x2=\"210\" y2=\"105\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"210\" cy=\"105\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"92\" y=\"207\" font-size=\"15\">O</text><text x=\"152\" y=\"207\" font-size=\"15\">1</text>\n<text x=\"204\" y=\"207\" font-size=\"15\">2</text><text x=\"88\" y=\"110\" font-size=\"15\">3</text>\n<text x=\"300\" y=\"177\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = \\dfrac{x^2 + x + 1}{x + 1}$",
          "$y = \\dfrac{x^2 - x - 1}{x - 1}$",
          "$y = \\dfrac{-x^2 + x - 1}{x - 1}$",
          "$y = \\dfrac{x^2 - x + 1}{x - 1}$"
        ],
        "answer": 3,
        "giaiThich": "Đồ thị có tiệm cận đứng $x = 1$, tiệm cận xiên $y = x$ và nhánh phải đạt điểm thấp nhất $(2;\\ 3)$. Hàm số $y = \\dfrac{x^2 - x + 1}{x - 1} = x + \\dfrac{1}{x - 1}$ thỏa mãn cả ba dấu hiệu này: $y' = 1 - \\dfrac{1}{(x-1)^2} = 0$ tại $x = 2$ và $y(2) = 3$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Vectơ nào dưới đây ngược hướng với vectơ $\\overrightarrow{AB}$?",
        "options": [
          "$\\overrightarrow{DC}$",
          "$\\overrightarrow{CD}$",
          "$\\overrightarrow{AD}$",
          "$\\overrightarrow{BC}$"
        ],
        "answer": 1,
        "giaiThich": "Trong hình chữ nhật $ABCD$, cạnh $CD$ song song với $AB$ nhưng $\\overrightarrow{CD}$ đi ngược chiều với $\\overrightarrow{AB}$, còn $\\overrightarrow{DC}$ cùng hướng với $\\overrightarrow{AB}$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{B'C'}$ bằng",
        "options": [
          "$\\overrightarrow{AC}$",
          "$\\overrightarrow{AC'}$",
          "$\\overrightarrow{A'C}$",
          "$\\overrightarrow{CA}$"
        ],
        "answer": 0,
        "giaiThich": "Trong lăng trụ, $\\overrightarrow{B'C'} = \\overrightarrow{BC}$ nên $\\overrightarrow{AB} + \\overrightarrow{B'C'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $2$. Tích vô hướng $\\overrightarrow{AB'} \\cdot \\overrightarrow{AD'}$ bằng",
        "options": [
          "$8$",
          "$4\\sqrt{2}$",
          "$4$",
          "$0$"
        ],
        "answer": 2,
        "giaiThich": "Viết $\\overrightarrow{AB'} = \\overrightarrow{AB} + \\overrightarrow{AA'}$ và $\\overrightarrow{AD'} = \\overrightarrow{AD} + \\overrightarrow{AA'}$. Ba vectơ $\\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AA'}$ đôi một vuông góc và cùng có độ dài $2$, nên tích vô hướng chỉ còn $\\overrightarrow{AA'} \\cdot \\overrightarrow{AA'} = 4$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3;\\ -1;\\ 2)$ trên mặt phẳng $(Oxz)$ là điểm có tọa độ",
        "options": [
          "$(0;\\ -1;\\ 2)$",
          "$(3;\\ -1;\\ 0)$",
          "$(0;\\ -1;\\ 0)$",
          "$(3;\\ 0;\\ 2)$"
        ],
        "answer": 3,
        "giaiThich": "Mặt phẳng $(Oxz)$ gồm các điểm có tung độ bằng $0$; hình chiếu giữ nguyên hoành độ và cao độ, thay tung độ bằng $0$, được $(3;\\ 0;\\ 2)$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai điểm $A(1;\\ 2;\\ -3)$ và $B(3;\\ -2;\\ 1)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là",
        "options": [
          "$(2;\\ 0;\\ -1)$",
          "$(4;\\ 0;\\ -2)$",
          "$(1;\\ -2;\\ 2)$",
          "$(-1;\\ 2;\\ -2)$"
        ],
        "answer": 0,
        "giaiThich": "Trung điểm có tọa độ là trung bình cộng từng tọa độ tương ứng: $\\left(\\dfrac{1+3}{2};\\ \\dfrac{2-2}{2};\\ \\dfrac{-3+1}{2}\\right) = (2;\\ 0;\\ -1)$."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (3;\\ -1;\\ 2)$ và $\\vec{b} = (1;\\ 2;\\ -4)$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng",
        "options": [
          "$7$",
          "$(3;\\ -2;\\ -8)$",
          "$-7$",
          "$-9$"
        ],
        "answer": 2,
        "giaiThich": "$\\vec{a} \\cdot \\vec{b} = 3 \\cdot 1 + (-1) \\cdot 2 + 2 \\cdot (-4) = 3 - 2 - 8 = -7$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Thời gian ngủ mỗi đêm của $40$ học sinh lớp 12 được thống kê trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (giờ)</th><td>[4; 5)</td><td>[5; 6)</td><td>[6; 7)</td><td>[7; 8)</td><td>[8; 9)</td></tr><tr><th>Số học sinh</th><td>3</td><td>8</td><td>15</td><td>10</td><td>4</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
        "options": [
          "$9$",
          "$5$",
          "$15$",
          "$4$"
        ],
        "answer": 1,
        "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng hiệu giữa đầu mút phải của nhóm cuối và đầu mút trái của nhóm đầu: $9 - 4 = 5$ (giờ)."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Cho mẫu số liệu ghép nhóm gồm $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$ $(i = 1, 2, \\ldots, k)$; cỡ mẫu $n = m_1 + \\ldots + m_k$ và số trung bình là $\\overline{x}$. Phương sai của mẫu số liệu được tính theo công thức nào dưới đây?",
        "options": [
          "$s^2 = \\dfrac{1}{n}\\left[m_1(x_1 - \\overline{x}) + \\ldots + m_k(x_k - \\overline{x})\\right]$",
          "$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\ldots + m_kx_k^2\\right) - \\overline{x}$",
          "$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\ldots + m_kx_k^2\\right) + \\overline{x}^2$",
          "$s^2 = \\dfrac{1}{n}\\left[m_1(x_1 - \\overline{x})^2 + \\ldots + m_k(x_k - \\overline{x})^2\\right]$"
        ],
        "answer": 3,
        "giaiThich": "Phương sai là trung bình của các bình phương độ lệch so với số trung bình, có trọng số là tần số của từng nhóm — đúng công thức ở phương án D."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = \\dfrac{x^2 - x - 1}{x - 2}$.",
        "statements": [
          {
            "text": "Hàm số đã cho nghịch biến trên khoảng $(3;\\ +\\infty)$.",
            "answer": false
          },
          {
            "text": "Hàm số đã cho đạt cực đại tại $x = 3$.",
            "answer": false
          },
          {
            "text": "Giá trị nhỏ nhất của hàm số đã cho trên đoạn $\\left[\\dfrac{5}{2};\\ 4\\right]$ bằng $5$.",
            "answer": true
          },
          {
            "text": "Hai đường tiệm cận của đồ thị hàm số đã cho cùng với trục hoành tạo thành một tam giác có diện tích bằng $\\dfrac{9}{2}$.",
            "answer": true
          }
        ],
        "giaiThich": "Viết $f(x) = x + 1 + \\dfrac{1}{x - 2}$ thì $f'(x) = 1 - \\dfrac{1}{(x-2)^2} = \\dfrac{(x-1)(x-3)}{(x-2)^2}$. a) Trên $(3;\\ +\\infty)$ ta có $f' > 0$ nên hàm số đồng biến — ý a) Sai. b) Qua $x = 3$, $f'$ đổi dấu từ âm sang dương nên $x = 3$ là điểm cực tiểu, không phải cực đại — ý b) Sai. c) Trên $\\left[\\dfrac{5}{2};\\ 4\\right]$ hàm số giảm tới $x = 3$ rồi tăng, nên giá trị nhỏ nhất là $f(3) = 5$ — ý c) Đúng. d) Tiệm cận đứng $x = 2$, tiệm cận xiên $y = x + 1$; hai đường này cắt nhau tại $(2;\\ 3)$, cắt trục hoành tại $(2;\\ 0)$ và $(-1;\\ 0)$, tạo tam giác vuông có hai cạnh góc vuông $3$ và $3$, diện tích $\\dfrac{1}{2} \\cdot 3 \\cdot 3 = \\dfrac{9}{2}$ — ý d) Đúng."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Một phòng học có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với chiều dài $AB = 8$ m, chiều rộng $AD = 6$ m và chiều cao $AA' = 3{,}6$ m. Chọn hệ trục tọa độ $Oxyz$ như hình bên: gốc $O$ trùng với $A$, các điểm $B, D, A'$ lần lượt thuộc các tia $Ox, Oy, Oz$ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo bằng một sợi dây thẳng đứng dài $0{,}6$ m, đầu trên của dây gắn tại tâm $H$ của hình chữ nhật $A'B'C'D'$ (trần nhà). Coi bóng đèn là điểm $I$ ở đầu dưới của sợi dây.<div class=\"fig\"><svg viewBox=\"0 0 360 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Phòng học hình hộp chữ nhật ABCD.A'B'C'D' trong hệ trục Oxyz, H là tâm trần nhà, bóng đèn I treo dưới H\">\n<polygon points=\"90,205 260,205 315,155 145,155\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"90,85 260,85 315,35 145,35\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"205\" x2=\"90\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"260\" y1=\"205\" x2=\"260\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"315\" y1=\"155\" x2=\"315\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"145\" y1=\"155\" x2=\"145\" y2=\"35\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"90\" y1=\"205\" x2=\"260\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"260\" y1=\"205\" x2=\"315\" y2=\"155\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"202\" y1=\"60\" x2=\"202\" y2=\"105\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<circle cx=\"202\" cy=\"60\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"202\" cy=\"108\" r=\"6\" fill=\"#f59e0b\" stroke=\"#b91c1c\"/>\n<text x=\"58\" y=\"222\" font-size=\"15\">O ≡ A</text><text x=\"264\" y=\"222\" font-size=\"16\">B</text>\n<text x=\"320\" y=\"162\" font-size=\"16\">C</text><text x=\"118\" y=\"150\" font-size=\"16\">D</text>\n<text x=\"66\" y=\"82\" font-size=\"16\">A′</text><text x=\"264\" y=\"82\" font-size=\"16\">B′</text>\n<text x=\"320\" y=\"38\" font-size=\"16\">C′</text><text x=\"122\" y=\"30\" font-size=\"16\">D′</text>\n<text x=\"210\" y=\"58\" font-size=\"16\">H</text><text x=\"214\" y=\"112\" font-size=\"16\">I</text>\n<text x=\"292\" y=\"232\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"330\" y=\"140\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"78\" y=\"45\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>",
        "statements": [
          {
            "text": "Điểm $C'$ có tọa độ là $(8;\\ 6;\\ 3{,}6)$.",
            "answer": true
          },
          {
            "text": "Điểm $C$ có tọa độ là $(6;\\ 8;\\ 0)$.",
            "answer": false
          },
          {
            "text": "Bóng đèn ở vị trí điểm có tọa độ $(4;\\ 3;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Khoảng cách từ bóng đèn đến điểm $B$ lớn hơn $6$ m.",
            "answer": false
          }
        ],
        "giaiThich": "Với $A \\equiv O$, $B(8;\\ 0;\\ 0)$, $D(0;\\ 6;\\ 0)$, $A'(0;\\ 0;\\ 3{,}6)$. a) $C' = B + D + A'$ theo tọa độ nên $C'(8;\\ 6;\\ 3{,}6)$ — Đúng. b) $C(8;\\ 6;\\ 0)$, không phải $(6;\\ 8;\\ 0)$ — Sai. c) Tâm trần nhà $H(4;\\ 3;\\ 3{,}6)$; bóng đèn thấp hơn $H$ đúng $0{,}6$ m nên $I(4;\\ 3;\\ 3)$ — Đúng. d) $IB = \\sqrt{(8-4)^2 + (0-3)^2 + (0-3)^2} = \\sqrt{34} \\approx 5{,}83$ m, nhỏ hơn $6$ m — Sai."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(2;\\ 1;\\ -1)$, $B(0;\\ 3;\\ 2)$ và $C(4;\\ -1;\\ 5)$.",
        "statements": [
          {
            "text": "$\\overrightarrow{AB} = (-2;\\ 2;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Trung điểm của đoạn thẳng $BC$ có tọa độ là $(2;\\ 1;\\ 3)$.",
            "answer": false
          },
          {
            "text": "Nếu $ABCD$ là hình bình hành thì điểm $D$ có tọa độ là $(6;\\ -3;\\ 2)$.",
            "answer": true
          },
          {
            "text": "Khi điểm $M$ thay đổi trên mặt phẳng $(Oxy)$, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2$ bằng $34$.",
            "answer": false
          }
        ],
        "giaiThich": "a) $\\overrightarrow{AB} = (0-2;\\ 3-1;\\ 2-(-1)) = (-2;\\ 2;\\ 3)$ — Đúng. b) Trung điểm của $BC$ là $\\left(2;\\ 1;\\ \\dfrac{7}{2}\\right)$, không phải $(2;\\ 1;\\ 3)$ — Sai. c) $ABCD$ là hình bình hành khi $\\overrightarrow{AD} = \\overrightarrow{BC} = (4;\\ -4;\\ 3)$, suy ra $D(6;\\ -3;\\ 2)$ — Đúng. d) Gọi $G(2;\\ 1;\\ 2)$ là trọng tâm tam giác $ABC$ thì $MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2$, nhỏ nhất khi $M$ là hình chiếu của $G$ trên $(Oxy)$, tức $M(2;\\ 1;\\ 0)$. Khi đó tổng bằng $1 + 12 + 33 = 46$, không phải $34$ — Sai."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Lượng điện tiêu thụ trong một tháng của $40$ hộ gia đình tại một khu dân cư được thống kê trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Lượng điện (kWh)</th><td>[100; 150)</td><td>[150; 200)</td><td>[200; 250)</td><td>[250; 300)</td><td>[300; 350)</td></tr><tr><th>Số hộ</th><td>4</td><td>10</td><td>14</td><td>8</td><td>4</td></tr></table></div>",
        "statements": [
          {
            "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $250$ kWh.",
            "answer": true
          },
          {
            "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $82{,}5$ kWh.",
            "answer": true
          },
          {
            "text": "Phương sai của mẫu số liệu ghép nhóm trên bằng $3118{,}75$.",
            "answer": true
          },
          {
            "text": "Sau khi lắp hệ thống điện mặt trời áp mái, lượng điện lấy từ lưới điện của mỗi hộ đều giảm $20\\%$ so với trước (đầu mút các nhóm cũng giảm $20\\%$ tương ứng, tần số giữ nguyên). Khi đó phương sai của mẫu số liệu ghép nhóm mới giảm $20\\%$ so với phương sai của mẫu số liệu ban đầu.",
            "answer": false
          }
        ],
        "giaiThich": "a) Khoảng biến thiên bằng $350 - 100 = 250$ kWh — Đúng. b) Tần số tích lũy là $4, 14, 28, 36, 40$; $Q_1 = 150 + \\dfrac{10 - 4}{10} \\cdot 50 = 180$ và $Q_3 = 250 + \\dfrac{30 - 28}{8} \\cdot 50 = 262{,}5$, nên khoảng tứ phân vị bằng $262{,}5 - 180 = 82{,}5$ kWh — Đúng. c) Giá trị đại diện của các nhóm là $125, 175, 225, 275, 325$; số trung bình $\\overline{x} = 222{,}5$ và phương sai $s^2 = \\dfrac{1}{40}\\left[4(125-222{,}5)^2 + 10(175-222{,}5)^2 + 14(225-222{,}5)^2 + 8(275-222{,}5)^2 + 4(325-222{,}5)^2\\right] = 3118{,}75$ — Đúng. d) Mọi giá trị đều nhân với $0{,}8$ thì phương sai nhân với $0{,}8^2 = 0{,}64$, tức giảm $36\\%$, không phải giảm $20\\%$ — Sai."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(1;\\ -2;\\ 3)$, $B(4;\\ 2;\\ 3)$ và $C(1;\\ 2;\\ 6)$. Tính chu vi của tam giác $ABC$ (kết quả làm tròn đến hàng phần mười).",
        "dapAn": "14,2",
        "giaiThich": "$AB = \\sqrt{3^2 + 4^2 + 0^2} = 5$, $AC = \\sqrt{0^2 + 4^2 + 3^2} = 5$, $BC = \\sqrt{3^2 + 0^2 + 3^2} = 3\\sqrt{2} \\approx 4{,}24$. Chu vi bằng $10 + 3\\sqrt{2} \\approx 14{,}24$, làm tròn đến hàng phần mười được $14{,}2$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Khối lượng của $40$ con cá song (cá mú) nuôi lồng bè trên vịnh Bái Tử Long khi thu hoạch được thống kê trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Khối lượng (kg)</th><td>[1,0; 1,5)</td><td>[1,5; 2,0)</td><td>[2,0; 2,5)</td><td>[2,5; 3,0)</td><td>[3,0; 3,5)</td></tr><tr><th>Số con</th><td>5</td><td>9</td><td>14</td><td>8</td><td>4</td></tr></table></div>Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).",
        "dapAn": "0,57",
        "giaiThich": "Giá trị đại diện của các nhóm là $1{,}25;\\ 1{,}75;\\ 2{,}25;\\ 2{,}75;\\ 3{,}25$ (kg). Số trung bình $\\overline{x} = \\dfrac{5 \\cdot 1{,}25 + 9 \\cdot 1{,}75 + 14 \\cdot 2{,}25 + 8 \\cdot 2{,}75 + 4 \\cdot 3{,}25}{40} = 2{,}2125$. Phương sai $s^2 = \\dfrac{1}{40}\\sum m_i(x_i - \\overline{x})^2 \\approx 0{,}3298$ nên độ lệch chuẩn $s \\approx 0{,}574$, làm tròn đến hàng phần trăm được $0{,}57$ (kg)."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho hàm số $y = x^3 - 3x^2 + 4$ có đồ thị $(C)$. Gọi $A, B$ là hai điểm cực trị của $(C)$. Tính độ dài đoạn thẳng $AB$ (kết quả làm tròn đến hàng phần trăm).",
        "dapAn": "4,47",
        "giaiThich": "$y' = 3x^2 - 6x = 3x(x - 2)$ bằng $0$ tại $x = 0$ và $x = 2$, cho hai điểm cực trị $A(0;\\ 4)$ và $B(2;\\ 0)$. Vậy $AB = \\sqrt{2^2 + 4^2} = \\sqrt{20} \\approx 4{,}47$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Tại một cảng biển, trong khoảng thời gian từ $0$ giờ đến $12$ giờ của một ngày, độ cao mực nước (tính bằng mét) so với mực nước chuẩn được mô hình hóa bởi hàm số $h(t) = -\\dfrac{t^3}{432} + \\dfrac{t^2}{24} + \\dfrac{1}{2}$, $0 \\le t \\le 12$, trong đó $t$ là thời gian tính bằng giờ (đồ thị như hình bên). Đạo hàm $h'(t)$ biểu thị tốc độ dâng của mực nước tại thời điểm $t$ (tính bằng m/giờ). Trong khoảng thời gian trên, tốc độ dâng lớn nhất của mực nước là bao nhiêu cm/giờ?<div class=\"fig\"><svg viewBox=\"0 0 360 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị độ cao mực nước h theo thời gian t từ 0 đến 12 giờ, tăng từ 0,5 mét lên 2,5 mét\">\n<line x1=\"50\" y1=\"200\" x2=\"340\" y2=\"200\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"50\" y1=\"200\" x2=\"50\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M50,170 C110,165 160,140 205,105 C250,70 300,52 335,50\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"50\" y1=\"50\" x2=\"335\" y2=\"50\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<text x=\"14\" y=\"56\" font-size=\"14\">2,5</text><text x=\"20\" y=\"112\" font-size=\"14\">1,5</text>\n<text x=\"14\" y=\"176\" font-size=\"14\">0,5</text><text x=\"30\" y=\"30\" font-size=\"14\">h (m)</text>\n<text x=\"44\" y=\"220\" font-size=\"14\">0</text><text x=\"92\" y=\"220\" font-size=\"14\">2</text>\n<text x=\"140\" y=\"220\" font-size=\"14\">4</text><text x=\"188\" y=\"220\" font-size=\"14\">6</text>\n<text x=\"236\" y=\"220\" font-size=\"14\">8</text><text x=\"280\" y=\"220\" font-size=\"14\">10</text>\n<text x=\"324\" y=\"220\" font-size=\"14\">12</text><text x=\"300\" y=\"192\" font-size=\"14\">t (giờ)</text>\n</svg></div>",
        "dapAn": "25",
        "giaiThich": "$h'(t) = -\\dfrac{t^2}{144} + \\dfrac{t}{12}$ là một parabol úp xuống, đạt giá trị lớn nhất tại đỉnh $t = 6$: $h'(6) = -\\dfrac{36}{144} + \\dfrac{6}{12} = 0{,}25$ m/giờ $= 25$ cm/giờ."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Một khung kim loại có dạng tứ diện $ABCD$ với $AB = CD = 40$ cm, $AC = BD = 50$ cm và $AD = BC = 60$ cm. Người ta chọn một điểm $M$ nằm bên trong khối tứ diện rồi hàn bốn thanh kim loại thẳng $MA, MB, MC, MD$ để gia cố khung (hình bên). Tổng độ dài nhỏ nhất của bốn thanh kim loại đó là bao nhiêu xentimét (kết quả làm tròn đến hàng đơn vị)?<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Tứ diện ABCD, điểm M bên trong nối với bốn đỉnh\">\n<polygon points=\"165,30 55,205 285,205\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"165\" y1=\"30\" x2=\"190\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"55\" y1=\"205\" x2=\"190\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"285\" y1=\"205\" x2=\"190\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"175\" cy=\"140\" r=\"5\" fill=\"#b91c1c\"/>\n<line x1=\"175\" y1=\"140\" x2=\"165\" y2=\"30\" stroke=\"#b91c1c\" stroke-dasharray=\"5 4\"/>\n<line x1=\"175\" y1=\"140\" x2=\"55\" y2=\"205\" stroke=\"#b91c1c\" stroke-dasharray=\"5 4\"/>\n<line x1=\"175\" y1=\"140\" x2=\"285\" y2=\"205\" stroke=\"#b91c1c\" stroke-dasharray=\"5 4\"/>\n<line x1=\"175\" y1=\"140\" x2=\"190\" y2=\"150\" stroke=\"#b91c1c\" stroke-dasharray=\"5 4\"/>\n<text x=\"158\" y=\"22\" font-size=\"17\">A</text><text x=\"38\" y=\"222\" font-size=\"17\">B</text>\n<text x=\"290\" y=\"222\" font-size=\"17\">C</text><text x=\"196\" y=\"146\" font-size=\"17\">D</text>\n<text x=\"150\" y=\"136\" font-size=\"17\">M</text>\n</svg></div>",
        "dapAn": "124",
        "giaiThich": "Vì các cặp cạnh đối bằng nhau, tứ diện này đặt được vào hệ tọa độ với bốn đỉnh $(\\pm p;\\ \\pm q;\\ \\pm r)$ (dấu chọn sao cho mỗi cặp đỉnh đối xứng qua gốc tọa độ), trong đó $q^2 + r^2 = 20^2$, $p^2 + r^2 = 25^2$, $p^2 + q^2 = 30^2$. Cộng ba đẳng thức được $p^2 + q^2 + r^2 = \\dfrac{400 + 625 + 900}{2} = 962{,}5$, nên khoảng cách từ tâm $O$ (gốc tọa độ) tới mỗi đỉnh bằng $\\sqrt{962{,}5} \\approx 31{,}02$ cm. Tổng $MA + MB + MC + MD$ là hàm lồi và đối xứng qua $O$ nên đạt nhỏ nhất tại $M \\equiv O$; giá trị nhỏ nhất bằng $4\\sqrt{962{,}5} \\approx 124{,}1$ cm, làm tròn đến hàng đơn vị là $124$ cm."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng thẳng đứng lên trên. Một tuyến phao quan trắc môi trường là đường thẳng $\\Delta$ nằm trên mặt nước, đi qua gốc tọa độ $O$ và điểm $Q(60;\\ 80;\\ 0)$. Một thiết bị bay không người lái (drone) xuất phát từ trạm $A(78;\\ 4;\\ 25)$ trên một hòn đảo, bay thẳng xuống lấy mẫu nước biển tại một điểm $M$ trên tuyến phao $\\Delta$, rồi bay thẳng đến điểm $B(58;\\ 144;\\ 9)$ trên boong một tàu nghiên cứu đang neo đậu để giao mẫu (hình dưới). Coi drone và các vị trí trên như các điểm. Quãng đường bay $AM + MB$ ngắn nhất của drone là bao nhiêu mét (kết quả làm tròn đến hàng đơn vị)?<div class=\"fig\"><svg viewBox=\"0 0 360 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Mặt nước Oxy, tuyến phao là đường thẳng qua O và Q, drone bay từ A xuống M trên tuyến phao rồi đến B\">\n<polygon points=\"45,205 300,205 345,140 90,140\" fill=\"rgba(82,183,136,.14)\" stroke=\"#94a3b8\"/>\n<line x1=\"90\" y1=\"205\" x2=\"300\" y2=\"140\" stroke=\"#2f6db3\" stroke-width=\"2.5\"/>\n<line x1=\"90\" y1=\"205\" x2=\"90\" y2=\"35\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"85\" x2=\"215\" y2=\"166\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n<line x1=\"215\" y1=\"166\" x2=\"300\" y2=\"70\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n<circle cx=\"90\" cy=\"205\" r=\"4\" fill=\"#334155\"/><circle cx=\"262\" cy=\"152\" r=\"4\" fill=\"#2f6db3\"/>\n<circle cx=\"150\" cy=\"85\" r=\"6\" fill=\"#16796f\"/><circle cx=\"215\" cy=\"166\" r=\"5\" fill=\"#b91c1c\"/>\n<circle cx=\"300\" cy=\"70\" r=\"6\" fill=\"#16796f\"/>\n<text x=\"72\" y=\"224\" font-size=\"16\">O</text><text x=\"266\" y=\"146\" font-size=\"16\">Q</text>\n<text x=\"132\" y=\"80\" font-size=\"16\">A</text><text x=\"220\" y=\"186\" font-size=\"16\">M</text>\n<text x=\"306\" y=\"66\" font-size=\"16\">B</text><text x=\"286\" y=\"132\" font-size=\"16\">Δ</text>\n<text x=\"96\" y=\"32\" font-size=\"15\" font-style=\"italic\">z</text>\n<text x=\"316\" y=\"214\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"348\" y=\"136\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"120\" y=\"232\" font-size=\"14\">(Oxy) — mặt nước biển</text>\n</svg></div>",
        "dapAn": "146",
        "giaiThich": "Đường thẳng $\\Delta$ có vectơ chỉ phương đơn vị $\\vec{u} = \\left(\\dfrac{3}{5};\\ \\dfrac{4}{5};\\ 0\\right)$; đặt $M$ cách $O$ một khoảng $s$ dọc theo $\\Delta$. Hình chiếu của $A$ và $B$ lên $\\Delta$ ứng với $s_A = \\overrightarrow{OA} \\cdot \\vec{u} = 50$ và $s_B = \\overrightarrow{OB} \\cdot \\vec{u} = 150$; khoảng cách từ $A$, $B$ tới đường thẳng $\\Delta$ lần lượt là $\\sqrt{|OA|^2 - 50^2} = \\sqrt{6725 - 2500} = 65$ m và $\\sqrt{|OB|^2 - 150^2} = \\sqrt{24181 - 22500} = 41$ m. Do đó $AM + MB = \\sqrt{(s-50)^2 + 65^2} + \\sqrt{(150-s)^2 + 41^2}$, và theo bất đẳng thức tam giác (khai triển thành đoạn thẳng) tổng này nhỏ nhất bằng $\\sqrt{(150-50)^2 + (65+41)^2} = \\sqrt{21236} \\approx 145{,}7$ m, làm tròn đến hàng đơn vị là $146$ m."
      }
    ]
  }
,
  // ===== Đề cuối HK1 Toán 12 – Sở GD&ĐT Tây Ninh (mã 204) =====
  {
    "id": "tay-ninh-204",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Tây Ninh (mã 204)",
    "moTa": "Sở GD&ĐT Tây Ninh · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 204",
    "thoiGianPhut": 90,
    "pdfDe": "tay-ninh-de-204.pdf",
    "pdfDapAn": "tay-ninh-dap-an-204.pdf",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Phương trình đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x + 1}{x - 3}$ là",
        "options": [
          "$x = 3$",
          "$x = 2$",
          "$y = 2$",
          "$y = 3$"
        ],
        "answer": 2,
        "giaiThich": "$\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2x + 1}{x - 3} = 2$ nên tiệm cận ngang của đồ thị là đường thẳng $y = 2$. (Đường thẳng $x = 3$ là tiệm cận đứng.)"
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Trên đoạn $[1;\\ 5]$, hàm số $y = x^2 - 4x + 26$ có giá trị nhỏ nhất bằng",
        "options": [
          "$31$",
          "$22$",
          "$23$",
          "$26$"
        ],
        "answer": 1,
        "giaiThich": "$y' = 2x - 4 = 0$ tại $x = 2 \\in [1;\\ 5]$. So sánh $y(1) = 23$, $y(2) = 22$, $y(5) = 31$ được giá trị nhỏ nhất bằng $22$, đạt tại $x = 2$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ (với $a, b, c, d \\in \\mathbb{R}$, $c \\ne 0$ và $ad - bc \\ne 0$), có đồ thị $(C)$ như hình bên:<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 2, tiệm cận ngang y bằng 1, cắt trục hoành và trục tung mỗi trục tại một điểm\">\n<line x1=\"15\" y1=\"170\" x2=\"330\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"255\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"210\" y1=\"12\" x2=\"210\" y2=\"258\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"15\" y1=\"120\" x2=\"330\" y2=\"120\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M12,156 C38,160 58,168 82,183 C104,197 126,226 142,262\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M224,12 C232,58 252,94 288,111 C306,119 322,121 332,122\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"94\" y=\"190\" font-size=\"15\">O</text><text x=\"204\" y=\"190\" font-size=\"15\">2</text>\n<text x=\"92\" y=\"114\" font-size=\"15\">1</text>\n<text x=\"320\" y=\"162\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Khẳng định nào sau đây là đúng?",
        "options": [
          "Đồ thị $(C)$ có một điểm chung với trục tung.",
          "Phương trình đường tiệm cận đứng của đồ thị $(C)$ là $x = 1$.",
          "Phương trình đường tiệm cận ngang của đồ thị $(C)$ là $y = 2$.",
          "Đồ thị $(C)$ không có điểm chung với trục hoành."
        ],
        "answer": 0,
        "giaiThich": "Từ đồ thị, tiệm cận đứng là $x = 2$ và tiệm cận ngang là $y = 1$ nên hai phương án B, C sai. Nhánh trái của $(C)$ cắt trục hoành tại một điểm và cắt trục tung tại một điểm, nên D sai và A đúng."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $A(-1;\\ 3;\\ -2)$ và $B(3;\\ -5;\\ 0)$. Trung điểm đoạn thẳng $AB$ có tọa độ là",
        "options": [
          "$(4;\\ -8;\\ 2)$",
          "$(2;\\ -2;\\ -2)$",
          "$(1;\\ -1;\\ -1)$",
          "$(2;\\ -4;\\ 1)$"
        ],
        "answer": 2,
        "giaiThich": "Trung điểm của $AB$ có tọa độ là trung bình cộng từng tọa độ tương ứng: $\\left(\\dfrac{-1 + 3}{2};\\ \\dfrac{3 - 5}{2};\\ \\dfrac{-2 + 0}{2}\\right) = (1;\\ -1;\\ -1)$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2;\\ 2]$ và có bảng biến thiên như hình bên:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-2$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$2$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-1$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$2$</td><td class=\"arrow\">↗</td><td>$1$</td></tr>\n</table></div>Trên đoạn $[-2;\\ 2]$, hàm số $y = f(x)$ có giá trị lớn nhất bằng",
        "options": [
          "$3$",
          "$-1$",
          "$1$",
          "$2$"
        ],
        "answer": 0,
        "giaiThich": "Từ bảng biến thiên, các giá trị cần so sánh là $f(-2) = -1$, $f(-1) = 3$, $f(1) = 2$, $f(2) = 1$; lớn nhất là $3$, đạt tại $x = -1$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Cho hàm số bậc ba $y = f(x)$ có bảng biến thiên như hình bên:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$2$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Giá trị cực đại của hàm số đã cho bằng",
        "options": [
          "$2$",
          "$1$",
          "$-1$",
          "$3$"
        ],
        "answer": 3,
        "giaiThich": "$y'$ đổi dấu từ dương sang âm khi qua $x = -1$ nên hàm số đạt cực đại tại $x = -1$, giá trị cực đại bằng $f(-1) = 3$. (Giá trị cực tiểu bằng $2$ tại $x = 1$.)"
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Trong không gian với hệ tọa độ $Oxyz$, cho hai vectơ $\\vec{a} = (2;\\ -1;\\ 3)$ và $\\vec{b} = (-1;\\ 3;\\ 1)$. Vectơ $\\vec{a} - \\vec{b}$ có tọa độ là",
        "options": [
          "$(1;\\ 2;\\ 4)$",
          "$(3;\\ -4;\\ 4)$",
          "$(3;\\ -4;\\ 2)$",
          "$(-3;\\ 4;\\ -2)$"
        ],
        "answer": 2,
        "giaiThich": "$\\vec{a} - \\vec{b} = (2 - (-1);\\ -1 - 3;\\ 3 - 1) = (3;\\ -4;\\ 2)$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Thống kê thời gian sử dụng ChatGPT hằng ngày của một số học sinh, được bảng số liệu ghép nhóm như sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><td>[0; 15)</td><td>[15; 30)</td><td>[30; 45)</td><td>[45; 60)</td><td>[60; 75)</td><td>[75; 90)</td></tr><tr><th>Số học sinh</th><td>7</td><td>13</td><td>15</td><td>10</td><td>5</td><td>0</td></tr></table></div>Khoảng biến thiên (đơn vị: phút) của mẫu số liệu đã cho bằng",
        "options": [
          "$15$",
          "$75$",
          "$60$",
          "$90$"
        ],
        "answer": 1,
        "giaiThich": "Nhóm $[75;\\ 90)$ có tần số bằng $0$ nên nhóm cuối cùng chứa số liệu là $[60;\\ 75)$. Khoảng biến thiên bằng $75 - 0 = 75$ phút."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ (với $a, b, c, d \\in \\mathbb{R}$, $c \\ne 0$ và $ad - bc \\ne 0$), có bảng biến thiên như hình bên:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$-$</td><td>||</td><td>$-$</td><td></td></tr>\n<tr><td>$y$</td><td>$2$</td><td class=\"arrow\">↘</td><td>$-\\infty$ || $+\\infty$</td><td class=\"arrow\">↘</td><td>$2$</td></tr>\n</table></div>Khẳng định nào sau đây là đúng?",
        "options": [
          "Hàm số đã cho nghịch biến trên mỗi khoảng $(-\\infty;\\ 1)$ và $(1;\\ +\\infty)$.",
          "Hàm số đã cho đồng biến trên mỗi khoảng $(-\\infty;\\ 2)$ và $(2;\\ +\\infty)$.",
          "Hàm số đã cho nghịch biến trên mỗi khoảng $(-\\infty;\\ 2)$ và $(2;\\ +\\infty)$.",
          "Hàm số đã cho đồng biến trên mỗi khoảng $(-\\infty;\\ 1)$ và $(1;\\ +\\infty)$."
        ],
        "answer": 0,
        "giaiThich": "Từ bảng biến thiên, $y' < 0$ trên mỗi khoảng $(-\\infty;\\ 1)$ và $(1;\\ +\\infty)$ (số $2$ là giá trị giới hạn tại vô cực, không phải điểm gián đoạn) nên hàm số nghịch biến trên mỗi khoảng đó."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Cho hình chóp $S.ABC$ có $G$ là trọng tâm tam giác $ABC$. Vectơ $\\overrightarrow{SA} + \\overrightarrow{SB} + \\overrightarrow{SC}$ bằng",
        "options": [
          "$2\\overrightarrow{SG}$",
          "$\\vec{0}$",
          "$\\overrightarrow{SG}$",
          "$3\\overrightarrow{SG}$"
        ],
        "answer": 3,
        "giaiThich": "Viết $\\overrightarrow{SA} = \\overrightarrow{SG} + \\overrightarrow{GA}$ và tương tự với hai vectơ còn lại. Vì $G$ là trọng tâm nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, do đó tổng cần tìm bằng $3\\overrightarrow{SG}$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Thống kê điểm kiểm tra giữa kì 1 của học sinh lớp 12A, được bảng số liệu ghép nhóm như sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Điểm</th><td>[0,0; 2,5)</td><td>[2,5; 5,0)</td><td>[5,0; 7,5)</td><td>[7,5; 10]</td></tr><tr><th>Số học sinh</th><td>3</td><td>5</td><td>18</td><td>14</td></tr></table></div>Độ lệch chuẩn của mẫu số liệu đã cho bằng bao nhiêu (làm tròn kết quả đến hàng phần trăm)?",
        "options": [
          "$2{,}22$",
          "$4{,}81$",
          "$4{,}93$",
          "$2{,}19$"
        ],
        "answer": 3,
        "giaiThich": "Giá trị đại diện của các nhóm là $1{,}25;\\ 3{,}75;\\ 6{,}25;\\ 8{,}75$ và cỡ mẫu $n = 40$. Số trung bình $\\overline{x} = \\dfrac{3 \\cdot 1{,}25 + 5 \\cdot 3{,}75 + 18 \\cdot 6{,}25 + 14 \\cdot 8{,}75}{40} = 6{,}4375$. Phương sai $s^2 = \\dfrac{1}{40}\\sum m_i x_i^2 - \\overline{x}^2 \\approx 4{,}81$ nên độ lệch chuẩn $s \\approx 2{,}19$."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $6$ (xem hình bên).<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.A'B'C'D', đường chéo AC của mặt đáy và đường chéo B'D' của mặt trên\">\n<polygon points=\"140,185 265,185 310,140 185,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"140,75 265,75 310,30 185,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"140\" y1=\"185\" x2=\"140\" y2=\"75\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"265\" y1=\"185\" x2=\"265\" y2=\"75\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"310\" y1=\"140\" x2=\"310\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"140\" x2=\"185\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"140\" y1=\"185\" x2=\"265\" y2=\"185\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"265\" y1=\"185\" x2=\"310\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"140\" y1=\"185\" x2=\"310\" y2=\"140\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n<line x1=\"265\" y1=\"75\" x2=\"185\" y2=\"30\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<text x=\"120\" y=\"202\" font-size=\"16\">A</text><text x=\"268\" y=\"204\" font-size=\"16\">B</text>\n<text x=\"314\" y=\"146\" font-size=\"16\">C</text><text x=\"164\" y=\"136\" font-size=\"16\">D</text>\n<text x=\"118\" y=\"72\" font-size=\"16\">A′</text><text x=\"268\" y=\"72\" font-size=\"16\">B′</text>\n<text x=\"314\" y=\"34\" font-size=\"16\">C′</text><text x=\"162\" y=\"28\" font-size=\"16\">D′</text>\n</svg></div>Tích vô hướng của $\\overrightarrow{AC}$ và $\\overrightarrow{B'D'}$ bằng",
        "options": [
          "$18$",
          "$0$",
          "$36$",
          "$-18$"
        ],
        "answer": 1,
        "giaiThich": "Trong hình lập phương, $\\overrightarrow{B'D'} = \\overrightarrow{BD}$. Hai đường chéo $AC$ và $BD$ của hình vuông $ABCD$ vuông góc với nhau nên $\\overrightarrow{AC} \\cdot \\overrightarrow{B'D'} = \\overrightarrow{AC} \\cdot \\overrightarrow{BD} = 0$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Cho hình hộp chữ nhật $OABC.O'A'B'C'$ có $OA = 6$, $OC = 8$ và $OO' = 10$. Chọn hệ tọa độ $Oxyz$ với $O$ là gốc tọa độ, $A$ thuộc tia $Ox$, $C$ thuộc tia $Oy$, $O'$ thuộc tia $Oz$ và độ dài đơn vị trên mỗi trục bằng $1$, như hình bên:<div class=\"fig\"><svg viewBox=\"0 0 360 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật OABC.O'A'B'C' trong hệ trục Oxyz, A thuộc tia Ox, C thuộc tia Oy, O' thuộc tia Oz\">\n<line x1=\"150\" y1=\"195\" x2=\"42\" y2=\"252\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"195\" x2=\"332\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"22\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<polygon points=\"70,238 212,238 212,108 70,108\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"212,238 292,195 292,65 212,108\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"70,108 212,108 292,65 150,65\" fill=\"rgba(82,183,136,.14)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"195\" x2=\"212\" y2=\"238\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"195\" x2=\"292\" y2=\"195\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"195\" x2=\"150\" y2=\"65\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"134\" y=\"214\" font-size=\"16\">O</text><text x=\"52\" y=\"258\" font-size=\"16\">A</text>\n<text x=\"214\" y=\"258\" font-size=\"16\">B</text><text x=\"296\" y=\"200\" font-size=\"16\">C</text>\n<text x=\"128\" y=\"62\" font-size=\"16\">O′</text><text x=\"44\" y=\"106\" font-size=\"16\">A′</text>\n<text x=\"216\" y=\"104\" font-size=\"16\">B′</text><text x=\"296\" y=\"62\" font-size=\"16\">C′</text>\n<text x=\"30\" y=\"266\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"338\" y=\"200\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"156\" y=\"30\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>",
        "statements": [
          {
            "text": "Tọa độ $A(6;\\ 0;\\ 0)$ và $C(0;\\ 8;\\ 0)$.",
            "answer": true
          },
          {
            "text": "Tọa độ $B'(6;\\ 8;\\ 0)$.",
            "answer": false
          },
          {
            "text": "$\\overrightarrow{OB'} \\cdot \\overrightarrow{AC} = -28$.",
            "answer": false
          },
          {
            "text": "Góc giữa hai vectơ $\\overrightarrow{OB'}$ và $\\overrightarrow{AC}$ bằng $1{,}37$ radian (làm tròn kết quả đến hàng phần trăm).",
            "answer": true
          }
        ],
        "giaiThich": "Từ cách gắn trục: $A(6;\\ 0;\\ 0)$, $C(0;\\ 8;\\ 0)$, $O'(0;\\ 0;\\ 10)$ và $B'(6;\\ 8;\\ 10)$. a) Đúng. b) Sai vì cao độ của $B'$ bằng $10$, không phải $0$. c) $\\overrightarrow{OB'} = (6;\\ 8;\\ 10)$ và $\\overrightarrow{AC} = (-6;\\ 8;\\ 0)$ nên tích vô hướng bằng $-36 + 64 + 0 = 28$, không phải $-28$ — Sai. d) $\\cos\\left(\\overrightarrow{OB'}, \\overrightarrow{AC}\\right) = \\dfrac{28}{\\sqrt{6^2 + 8^2 + 10^2} \\cdot \\sqrt{6^2 + 8^2}} = \\dfrac{28}{\\sqrt{200} \\cdot 10} \\approx 0{,}198$, suy ra góc xấp xỉ $1{,}37$ radian — Đúng."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Cho hàm số $y = x^3 - 3x^2 - 24x + 10$.",
        "statements": [
          {
            "text": "Đạo hàm của hàm số đã cho là $y' = x^2 - 6x - 24$.",
            "answer": false
          },
          {
            "text": "Hàm số đã cho nghịch biến trên khoảng $(-2;\\ 4)$.",
            "answer": true
          },
          {
            "text": "Hàm số đã cho có giá trị cực đại bằng $-2$.",
            "answer": false
          },
          {
            "text": "Trên đoạn $[1;\\ 6]$, hàm số đã cho có giá trị nhỏ nhất bằng $-70$.",
            "answer": true
          }
        ],
        "giaiThich": "Đạo hàm đúng là $y' = 3x^2 - 6x - 24 = 3(x + 2)(x - 4)$. a) Sai vì thiếu hệ số $3$ ở số hạng $x^2$. b) Trên $(-2;\\ 4)$ ta có $y' < 0$ nên hàm số nghịch biến — Đúng. c) Hàm số đạt cực đại tại $x = -2$ với giá trị $y(-2) = 38$ (số $-2$ là hoành độ điểm cực đại, không phải giá trị cực đại) — Sai. d) Trên $[1;\\ 6]$: $y(1) = -16$, $y(4) = -70$, $y(6) = -26$ nên giá trị nhỏ nhất bằng $-70$ — Đúng."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Người ta tiến hành khảo sát ý kiến của khán giả về một bộ phim mới công chiếu. Người được khảo sát đánh giá bộ phim bằng cách cho điểm theo một số tiêu chí nêu trong phiếu điều tra và sau đó lấy tổng số điểm (thang điểm 100). Bảng thống kê ghép nhóm dưới đây trình bày kết quả khảo sát một nhóm khán giả:<div class=\"fig\"><table class=\"data-table\"><tr><th>Điểm đánh giá</th><td>[0; 20)</td><td>[20; 40)</td><td>[40; 60)</td><td>[60; 80)</td><td>[80; 100)</td></tr><tr><th>Số khán giả</th><td>5</td><td>11</td><td>19</td><td>15</td><td>9</td></tr></table></div>Khoảng tứ phân vị về điểm đánh giá của nhóm khán giả được khảo sát bằng bao nhiêu (làm tròn kết quả đến hàng phần mười)?",
        "dapAn": "34,6",
        "giaiThich": "Cỡ mẫu $n = 5 + 11 + 19 + 15 + 9 = 59$; tần số tích lũy là $5, 16, 35, 50, 59$. Tứ phân vị thứ nhất thuộc nhóm $[20;\\ 40)$: $Q_1 = 20 + \\dfrac{\\frac{59}{4} - 5}{11} \\cdot 20 \\approx 37{,}73$. Tứ phân vị thứ ba thuộc nhóm $[60;\\ 80)$: $Q_3 = 60 + \\dfrac{\\frac{3 \\cdot 59}{4} - 35}{15} \\cdot 20 \\approx 72{,}33$. Khoảng tứ phân vị $Q_3 - Q_1 \\approx 34{,}61$, làm tròn đến hàng phần mười được $34{,}6$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Giá trị cực đại của hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ bằng bao nhiêu?",
        "dapAn": "-4",
        "giaiThich": "Tập xác định $\\mathbb{R} \\setminus \\{1\\}$. $y' = \\dfrac{(2x - 2)(x - 1) - (x^2 - 2x + 5)}{(x - 1)^2} = \\dfrac{x^2 - 2x - 3}{(x - 1)^2} = \\dfrac{(x + 1)(x - 3)}{(x - 1)^2}$, bằng $0$ tại $x = -1$ và $x = 3$. Qua $x = -1$, $y'$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = -1$, giá trị cực đại bằng $y(-1) = \\dfrac{1 + 2 + 5}{-2} = -4$."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho hình chóp $S.ABCD$ có đáy là hình chữ nhật có $AB = 4$, $AD = 3$, cạnh bên $SA$ vuông góc mặt phẳng $(ABCD)$ và $SA = 5$. Tích vô hướng của $\\overrightarrow{SC}$ và $\\overrightarrow{BD}$ bằng bao nhiêu?",
        "dapAn": "-7",
        "giaiThich": "Đặt hệ trục với $A$ là gốc, $AB, AD, AS$ lần lượt theo ba trục: $S(0;\\ 0;\\ 5)$, $B(4;\\ 0;\\ 0)$, $C(4;\\ 3;\\ 0)$, $D(0;\\ 3;\\ 0)$. Khi đó $\\overrightarrow{SC} = (4;\\ 3;\\ -5)$ và $\\overrightarrow{BD} = (-4;\\ 3;\\ 0)$, nên $\\overrightarrow{SC} \\cdot \\overrightarrow{BD} = -16 + 9 + 0 = -7$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Một cửa hàng nhập sầu riêng với giá nhập là 60 000 đồng/1kg và bán sầu riêng đó với giá bán là 110 000 đồng/1kg. Với giá bán này thì cửa hàng dự kiến bán được 80 kg. Cửa hàng quyết định giảm giá bán. Biết rằng nếu cửa hàng cứ giảm giá bán mỗi kg 5 000 đồng thì lượng sầu riêng bán được tăng thêm 20 kg. Hỏi cửa hàng trên nên bán sầu riêng với giá bao nhiêu nghìn đồng một kg để thu được lợi nhuận lớn nhất?",
        "dapAn": "95",
        "giaiThich": "Gọi $p$ (nghìn đồng) là giá bán mỗi kg sau khi giảm. Cứ giảm $5$ nghìn đồng thì bán thêm $20$ kg, tức giảm $1$ nghìn đồng thì bán thêm $4$ kg, nên lượng bán được là $80 + 4(110 - p) = 520 - 4p$ (kg). Lợi nhuận $L(p) = (p - 60)(520 - 4p) = -4p^2 + 760p - 31\\,200$ (nghìn đồng). $L'(p) = -8p + 760 = 0$ tại $p = 95$ và $L$ là parabol úp xuống nên lợi nhuận lớn nhất khi bán với giá $95$ nghìn đồng một kg."
      },
      {
        "phan": "IV",
        "so": 1,
        "type": "essay",
        "q": "Tìm điểm cực đại và điểm cực tiểu của đồ thị hàm số $y = -x^3 + 6x^2 - 9x + 2$.",
        "dapAn": "Điểm cực tiểu $(1;\\ -2)$, điểm cực đại $(3;\\ 2)$.",
        "giaiThich": "Tập xác định $\\mathbb{R}$. $y' = -3x^2 + 12x - 9 = -3(x - 1)(x - 3)$; $y' = 0$ tại $x = 1$ và $x = 3$. Dấu của $y'$: âm trên $(-\\infty;\\ 1)$, dương trên $(1;\\ 3)$, âm trên $(3;\\ +\\infty)$. Vậy hàm số đạt cực tiểu tại $x = 1$ với $y(1) = -2$ và đạt cực đại tại $x = 3$ với $y(3) = 2$. Điểm cực tiểu của đồ thị là $(1;\\ -2)$, điểm cực đại là $(3;\\ 2)$."
      },
      {
        "phan": "IV",
        "so": 2,
        "type": "essay",
        "q": "Trong không gian với hệ tọa độ $Oxyz$, cho tam giác $ABC$ có tọa độ các đỉnh là $A(1;\\ -1;\\ 0)$, $B(3;\\ 1;\\ 1)$ và $C(-3;\\ -6;\\ 3)$. Tính số đo $\\widehat{BAC}$ và diện tích tam giác $ABC$.",
        "dapAn": "$\\widehat{BAC} = 135^\\circ$; $S_{ABC} = 7{,}5$ (đơn vị diện tích).",
        "giaiThich": "$\\overrightarrow{AB} = (2;\\ 2;\\ 1)$ và $\\overrightarrow{AC} = (-4;\\ -5;\\ 3)$. Ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -8 - 10 + 3 = -15$, $|\\overrightarrow{AB}| = 3$, $|\\overrightarrow{AC}| = \\sqrt{16 + 25 + 9} = 5\\sqrt{2}$. Do đó $\\cos\\widehat{BAC} = \\dfrac{-15}{3 \\cdot 5\\sqrt{2}} = -\\dfrac{\\sqrt{2}}{2}$, suy ra $\\widehat{BAC} = 135^\\circ$. Diện tích: $S_{ABC} = \\dfrac{1}{2}|\\overrightarrow{AB}| \\cdot |\\overrightarrow{AC}| \\cdot \\sin 135^\\circ = \\dfrac{1}{2} \\cdot 3 \\cdot 5\\sqrt{2} \\cdot \\dfrac{\\sqrt{2}}{2} = 7{,}5$ (đơn vị diện tích)."
      },
      {
        "phan": "IV",
        "so": 3,
        "type": "essay",
        "q": "Một cơ sở sản xuất sản phẩm A, mỗi ngày sản xuất được không quá 20 sản phẩm. Giả sử chi phí sản xuất $x$ sản phẩm A được cho bởi hàm số $C(x) = x^3 - 10x^2 + 50x + 384$ (nghìn đồng). Biết chi phí bình quân (đơn vị: nghìn đồng) cho một sản phẩm là $G(x) = \\dfrac{C(x)}{x}$ với $1 \\le x \\le 20$. Chi phí bình quân nhỏ nhất cho một sản phẩm A là bao nhiêu nghìn đồng?",
        "dapAn": "82 nghìn đồng (khi sản xuất 8 sản phẩm mỗi ngày).",
        "giaiThich": "$G(x) = \\dfrac{x^3 - 10x^2 + 50x + 384}{x} = x^2 - 10x + 50 + \\dfrac{384}{x}$ với $1 \\le x \\le 20$. Đạo hàm $G'(x) = 2x - 10 - \\dfrac{384}{x^2} = \\dfrac{2x^3 - 10x^2 - 384}{x^2} = \\dfrac{2(x - 8)(x^2 + 3x + 24)}{x^2}$. Vì $x^2 + 3x + 24 > 0$ với mọi $x$ nên $G'(x) < 0$ khi $x < 8$ và $G'(x) > 0$ khi $x > 8$; $G$ nhỏ nhất tại $x = 8$. Giá trị nhỏ nhất $G(8) = 64 - 80 + 50 + 48 = 82$. Vậy chi phí bình quân nhỏ nhất cho một sản phẩm A là $82$ nghìn đồng, khi sản xuất $8$ sản phẩm mỗi ngày."
      }
    ]
  },
  // ===== Đề cuối HK1 Toán 12 – Sở GD&ĐT Hà Tĩnh (đề chính thức) =====
  {
    "id": "ha-tinh",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Hà Tĩnh (đề chính thức)",
    "moTa": "Sở GD&ĐT Hà Tĩnh · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Đề chính thức",
    "thoiGianPhut": 90,
    "pdfDe": "",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như hình vẽ.<div class=\"fig\"><table class=\"data-table\">\n<tr><th>x</th><td>−∞</td><td></td><td>−2</td><td></td><td>1</td><td></td><td>+∞</td></tr>\n<tr><th>f′(x)</th><td></td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr>\n<tr><th>f(x)</th><td>−∞</td><td>↗</td><td>5</td><td>↘</td><td>−2</td><td>↗</td><td>+∞</td></tr>\n</table></div>Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
        "options": [
          "$(-2;\\ 1)$",
          "$(-\\infty;\\ -2)$",
          "$(-2;\\ 5)$",
          "$(1;\\ +\\infty)$"
        ],
        "answer": 0,
        "giaiThich": "Trên khoảng $(-2;\\ 1)$ ta có $f'(x) < 0$ và mũi tên của $f(x)$ đi xuống từ $5$ xuống $-2$, nên hàm số nghịch biến trên khoảng này."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$, có bảng xét dấu của đạo hàm như hình vẽ dưới đây:<div class=\"fig\"><table class=\"data-table\">\n<tr><th>x</th><td>−∞</td><td></td><td>−3</td><td></td><td>1</td><td></td><td>3</td><td></td><td>+∞</td></tr>\n<tr><th>f′(x)</th><td></td><td>−</td><td>0</td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr>\n</table></div>Số điểm cực tiểu của hàm số $y = f(x)$ là",
        "options": [
          "$3$",
          "$4$",
          "$2$",
          "$1$"
        ],
        "answer": 2,
        "giaiThich": "$f'(x)$ đổi dấu từ âm sang dương khi qua $x = -3$ và khi qua $x = 3$ (còn qua $x = 1$ đổi từ dương sang âm). Vì $f$ liên tục trên $\\mathbb{R}$ nên hàm số có hai điểm cực tiểu là $x = -3$ và $x = 3$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2;\\ 4]$ và có đồ thị như hình vẽ dưới đây:<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị trên đoạn từ âm 2 đến 4: bắt đầu tại điểm âm 2, 7, đi xuống điểm 1, âm 2, đi lên điểm 3, 2 rồi đi xuống điểm 4, âm 4\">\n<line x1=\"25\" y1=\"165\" x2=\"325\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"115\" y1=\"15\" x2=\"115\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M55,35 C85,80 120,150 145,202 C170,205 200,160 235,128 C265,128 285,180 295,240\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<circle cx=\"55\" cy=\"35\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"145\" cy=\"202\" r=\"4\" fill=\"#b91c1c\"/>\n<circle cx=\"235\" cy=\"128\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"295\" cy=\"240\" r=\"4\" fill=\"#b91c1c\"/>\n<line x1=\"55\" y1=\"35\" x2=\"55\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"295\" y1=\"165\" x2=\"295\" y2=\"240\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<text x=\"42\" y=\"185\" font-size=\"15\">-2</text><text x=\"100\" y=\"185\" font-size=\"15\">O</text>\n<text x=\"140\" y=\"185\" font-size=\"15\">1</text><text x=\"230\" y=\"185\" font-size=\"15\">3</text>\n<text x=\"290\" y=\"185\" font-size=\"15\">4</text>\n<text x=\"88\" y=\"40\" font-size=\"15\">7</text><text x=\"88\" y=\"133\" font-size=\"15\">2</text>\n<text x=\"82\" y=\"207\" font-size=\"15\">-2</text><text x=\"82\" y=\"245\" font-size=\"15\">-4</text>\n<text x=\"312\" y=\"158\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"123\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Giá trị nhỏ nhất của hàm số trên đoạn $[-2;\\ 4]$ bằng",
        "options": [
          "$-2$",
          "$2$",
          "$7$",
          "$-4$"
        ],
        "answer": 3,
        "giaiThich": "Điểm thấp nhất của đồ thị trên đoạn $[-2;\\ 4]$ là điểm cuối $(4;\\ -4)$ (thấp hơn cả điểm $(1;\\ -2)$), nên giá trị nhỏ nhất của hàm số bằng $-4$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Đường tiệm cận đứng của đồ thị hàm số $y = \\dfrac{x^2 + 2x - 3}{x - 2}$ có phương trình là",
        "options": [
          "$y = 2$",
          "$x = 2$",
          "$x = -2$",
          "$y = -2$"
        ],
        "answer": 1,
        "giaiThich": "Khi $x \\to 2$ thì tử số tiến tới $2^2 + 2 \\cdot 2 - 3 = 5 \\ne 0$ còn mẫu số tiến tới $0$, nên $|y| \\to +\\infty$. Vậy tiệm cận đứng là đường thẳng $x = 2$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho điểm $N$ thỏa mãn $\\overrightarrow{ON} = \\vec{i} + 3\\vec{j} - 4\\vec{k}$. Tọa độ điểm $N$ là",
        "options": [
          "$N(1;\\ 3;\\ -4)$",
          "$N(0;\\ 3;\\ -4)$",
          "$N(-1;\\ -3;\\ 4)$",
          "$N(1;\\ 3;\\ 4)$"
        ],
        "answer": 0,
        "giaiThich": "Hệ số của $\\vec{i}, \\vec{j}, \\vec{k}$ lần lượt là hoành độ, tung độ, cao độ của $N$, nên $N(1;\\ 3;\\ -4)$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho vectơ $\\vec{a} = (1;\\ -2;\\ 3)$. Tọa độ của vectơ $2\\vec{a}$ là",
        "options": [
          "$(2;\\ 4;\\ 6)$",
          "$(-2;\\ -4;\\ -6)$",
          "$(-2;\\ 4;\\ -6)$",
          "$(2;\\ -4;\\ 6)$"
        ],
        "answer": 3,
        "giaiThich": "$2\\vec{a} = (2 \\cdot 1;\\ 2 \\cdot (-2);\\ 2 \\cdot 3) = (2;\\ -4;\\ 6)$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Cho mẫu số liệu ghép nhóm có phương sai bằng $36$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đó bằng",
        "options": [
          "$18$",
          "$6$",
          "$1296$",
          "$72$"
        ],
        "answer": 1,
        "giaiThich": "Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{36} = 6$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ với $ad - bc \\ne 0,\\ c \\ne 0$ có đồ thị như hình vẽ dưới đây:<div class=\"fig\"><svg viewBox=\"0 0 320 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức bậc nhất trên bậc nhất, tiệm cận đứng x bằng âm 1 và tiệm cận ngang y bằng âm 1 vẽ nét đứt\">\n<line x1=\"15\" y1=\"100\" x2=\"308\" y2=\"100\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"12\" x2=\"170\" y2=\"238\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"238\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"15\" y1=\"150\" x2=\"308\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M20,138 C60,142 100,160 116,235\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M124,15 C132,80 170,128 230,143 C262,148 290,149 306,149\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"108\" y=\"122\" font-size=\"15\">-1</text><text x=\"156\" y=\"122\" font-size=\"15\">O</text>\n<text x=\"146\" y=\"155\" font-size=\"15\">-1</text>\n<text x=\"298\" y=\"92\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"178\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Đường tiệm cận ngang của đồ thị hàm số đã cho có phương trình là",
        "options": [
          "$x = 1$",
          "$x = -1$",
          "$y = 1$",
          "$y = -1$"
        ],
        "answer": 3,
        "giaiThich": "Khi $x \\to \\pm\\infty$, đồ thị tiến sát đường thẳng nằm ngang cắt trục $Oy$ tại điểm có tung độ $-1$. Tiệm cận ngang là đường thẳng $y = -1$ (còn $x = -1$ là tiệm cận đứng)."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Hàm số nào có đồ thị như hình vẽ dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 320 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có điểm cực đại tại gốc tọa độ, đi qua điểm 1, âm 2 và điểm cực tiểu 2, âm 4\">\n<line x1=\"20\" y1=\"80\" x2=\"305\" y2=\"80\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"15\" x2=\"110\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M45,235 C70,150 92,95 110,80 C140,80 155,110 170,155 C185,200 200,215 220,215 C250,215 275,150 292,55\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<circle cx=\"110\" cy=\"80\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"165\" cy=\"148\" r=\"4\" fill=\"#b91c1c\"/>\n<circle cx=\"220\" cy=\"215\" r=\"4\" fill=\"#b91c1c\"/>\n<line x1=\"220\" y1=\"80\" x2=\"220\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"110\" y1=\"215\" x2=\"220\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<text x=\"96\" y=\"102\" font-size=\"15\">O</text><text x=\"160\" y=\"102\" font-size=\"15\">1</text>\n<text x=\"214\" y=\"102\" font-size=\"15\">2</text>\n<text x=\"84\" y=\"153\" font-size=\"15\">-2</text><text x=\"84\" y=\"220\" font-size=\"15\">-4</text>\n<text x=\"294\" y=\"72\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = \\dfrac{x + 3}{x + 1}$",
          "$y = x^2 - 3x$",
          "$y = x^3 - 3x^2$",
          "$y = \\dfrac{x^2 + 3x + 2}{x - 1}$"
        ],
        "answer": 2,
        "giaiThich": "Đồ thị liên tục trên $\\mathbb{R}$, có điểm cực đại tại gốc tọa độ $O$, đi qua $(1;\\ -2)$ và có điểm cực tiểu $(2;\\ -4)$ nên là đồ thị của một hàm bậc ba. Hàm số $y = x^3 - 3x^2$ có $y' = 3x^2 - 6x = 0$ tại $x = 0$ và $x = 2$, với $y(0) = 0$, $y(1) = -2$, $y(2) = -4$, phù hợp với hình vẽ."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Cho hình hộp $ABCD.A'B'C'D'$ (xem hình vẽ).<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D', đáy ABCD ở dưới, mặt trên A'B'C'D'\">\n<polygon points=\"80,200 240,200 295,150 135,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"80,80 240,80 295,30 135,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"80\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"240\" y1=\"200\" x2=\"240\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"295\" y1=\"150\" x2=\"295\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"135\" y1=\"150\" x2=\"135\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"80\" y1=\"200\" x2=\"240\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"200\" x2=\"295\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"62\" y=\"218\" font-size=\"16\">A</text><text x=\"244\" y=\"218\" font-size=\"16\">B</text>\n<text x=\"300\" y=\"156\" font-size=\"16\">C</text><text x=\"112\" y=\"146\" font-size=\"16\">D</text>\n<text x=\"56\" y=\"78\" font-size=\"16\">A′</text><text x=\"244\" y=\"78\" font-size=\"16\">B′</text>\n<text x=\"300\" y=\"34\" font-size=\"16\">C′</text><text x=\"110\" y=\"26\" font-size=\"16\">D′</text>\n</svg></div>Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?",
        "options": [
          "$\\overrightarrow{D'C'}$",
          "$\\overrightarrow{AD}$",
          "$\\overrightarrow{CD}$",
          "$\\overrightarrow{BC}$"
        ],
        "answer": 0,
        "giaiThich": "Trong hình hộp, $ABB'A'$ và $A'B'C'D'$ là các hình bình hành nên $\\overrightarrow{AB} = \\overrightarrow{A'B'} = \\overrightarrow{D'C'}$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, điểm nào sau đây thuộc trục $Oz$?",
        "options": [
          "$N(0;\\ 4;\\ 0)$",
          "$P(3;\\ 0;\\ 0)$",
          "$Q(0;\\ 4;\\ 5)$",
          "$M(0;\\ 0;\\ 2)$"
        ],
        "answer": 3,
        "giaiThich": "Điểm thuộc trục $Oz$ có hoành độ và tung độ đều bằng $0$. Trong các điểm đã cho chỉ có $M(0;\\ 0;\\ 2)$ thỏa mãn."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Sau khi khảo sát về thời gian tự học của $42$ học sinh trong một ngày, người ta thu được mẫu số liệu ghép nhóm như sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><td>[0; 30)</td><td>[30; 60)</td><td>[60; 90)</td><td>[90; 120)</td><td>[120; 150)</td></tr><tr><th>Số học sinh</th><td>5</td><td>9</td><td>12</td><td>10</td><td>6</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm đó bằng",
        "options": [
          "$120$",
          "$30$",
          "$150$",
          "$12$"
        ],
        "answer": 2,
        "giaiThich": "Nhóm đầu $[0;\\ 30)$ và nhóm cuối $[120;\\ 150)$ đều có số liệu nên khoảng biến thiên bằng $150 - 0 = 150$ (phút)."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = x^3 - 3x^2 + 2$. Mỗi phát biểu sau là đúng hay sai?",
        "statements": [
          {
            "text": "Tập xác định của hàm số đã cho là $\\mathbb{R}$.",
            "answer": true
          },
          {
            "text": "$f(2) = 0$.",
            "answer": false
          },
          {
            "text": "Hàm số đã cho nghịch biến trên khoảng $(0;\\ 2)$.",
            "answer": true
          },
          {
            "text": "Giá trị nhỏ nhất của hàm số đã cho trên đoạn $[1;\\ 3]$ bằng $0$.",
            "answer": false
          }
        ],
        "giaiThich": "a) Đúng: hàm đa thức xác định với mọi $x \\in \\mathbb{R}$. b) Sai: $f(2) = 8 - 12 + 2 = -2 \\ne 0$. c) Đúng: $f'(x) = 3x^2 - 6x = 3x(x - 2) < 0$ trên $(0;\\ 2)$ nên hàm số nghịch biến trên khoảng này. d) Sai: trên $[1;\\ 3]$ ta có $f(1) = 0$, $f(2) = -2$, $f(3) = 2$, nên giá trị nhỏ nhất bằng $-2$, không phải $0$."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Trong không gian $Oxyz$, cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có đỉnh $A$ trùng với gốc tọa độ $O$, các đỉnh $B$, $D$, $A'$ lần lượt nằm trên các tia $Ox$, $Oy$, $Oz$ và tọa độ các đỉnh $B(2;\\ 0;\\ 0)$, $D'(0;\\ 4;\\ 3)$ (xem hình vẽ).<div class=\"fig\"><svg viewBox=\"0 0 360 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật ABCD.A'B'C'D' trong hệ trục Oxyz, A trùng gốc tọa độ, B trên tia Ox, D trên tia Oy, A' trên tia Oz\">\n<polygon points=\"90,205 240,205 305,155 155,155\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"90,85 240,85 305,35 155,35\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"205\" x2=\"90\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"205\" x2=\"240\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"305\" y1=\"155\" x2=\"305\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"155\" y1=\"155\" x2=\"155\" y2=\"35\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"90\" y1=\"205\" x2=\"240\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"205\" x2=\"305\" y2=\"155\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"205\" x2=\"155\" y2=\"155\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"52\" y=\"222\" font-size=\"15\">O ≡ A</text><text x=\"244\" y=\"222\" font-size=\"16\">B</text>\n<text x=\"310\" y=\"162\" font-size=\"16\">C</text><text x=\"128\" y=\"150\" font-size=\"16\">D</text>\n<text x=\"62\" y=\"82\" font-size=\"16\">A′</text><text x=\"244\" y=\"82\" font-size=\"16\">B′</text>\n<text x=\"310\" y=\"38\" font-size=\"16\">C′</text><text x=\"128\" y=\"30\" font-size=\"16\">D′</text>\n<text x=\"272\" y=\"232\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"322\" y=\"140\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"76\" y=\"45\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>Mỗi phát biểu sau là đúng hay sai?",
        "statements": [
          {
            "text": "Tọa độ điểm $D$ là $(4;\\ 0;\\ 0)$.",
            "answer": false
          },
          {
            "text": "Tọa độ của vectơ $\\overrightarrow{BD'}$ là $(-2;\\ 4;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Tọa độ trung điểm của đoạn thẳng $BD'$ là $\\left(1;\\ 2;\\ \\dfrac{3}{2}\\right)$.",
            "answer": true
          },
          {
            "text": "Độ dài đoạn $AC'$ bằng $\\sqrt{29}$.",
            "answer": true
          }
        ],
        "giaiThich": "a) Sai: $D$ là hình chiếu của $D'(0;\\ 4;\\ 3)$ lên trục $Oy$ nên $D(0;\\ 4;\\ 0)$, không phải $(4;\\ 0;\\ 0)$. b) Đúng: $\\overrightarrow{BD'} = (0 - 2;\\ 4 - 0;\\ 3 - 0) = (-2;\\ 4;\\ 3)$. c) Đúng: trung điểm của $BD'$ là $\\left(\\dfrac{2 + 0}{2};\\ \\dfrac{0 + 4}{2};\\ \\dfrac{0 + 3}{2}\\right) = \\left(1;\\ 2;\\ \\dfrac{3}{2}\\right)$. d) Đúng: $C'(2;\\ 4;\\ 3)$ và $A \\equiv O$ nên $AC' = \\sqrt{2^2 + 4^2 + 3^2} = \\sqrt{29}$."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Thời gian sử dụng mạng xã hội trong một ngày của $42$ học sinh được thống kê theo bảng ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian sử dụng (phút)</th><td>[20; 25)</td><td>[25; 30)</td><td>[30; 35)</td><td>[35; 40)</td><td>[40; 45)</td></tr><tr><th>Số học sinh</th><td>5</td><td>8</td><td>15</td><td>8</td><td>6</td></tr></table></div>Tính khoảng tứ phân vị của mẫu số liệu ghép nhóm trên.",
        "dapAn": "8,75",
        "giaiThich": "Cỡ mẫu $n = 42$; tần số tích lũy của các nhóm lần lượt là $5, 13, 28, 36, 42$. Vì $\\dfrac{n}{4} = 10{,}5$ thuộc nhóm $[25;\\ 30)$ nên $Q_1 = 25 + \\dfrac{10{,}5 - 5}{8} \\cdot 5 = 28{,}4375$. Vì $\\dfrac{3n}{4} = 31{,}5$ thuộc nhóm $[35;\\ 40)$ nên $Q_3 = 35 + \\dfrac{31{,}5 - 28}{8} \\cdot 5 = 37{,}1875$. Khoảng tứ phân vị bằng $Q_3 - Q_1 = 8{,}75$ (phút)."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Một nhà máy sản xuất $x$ sản phẩm trong một ngày $(x \\in \\mathbb{N}^*,\\ x \\le 200)$ với tổng chi phí là $C(x) = 0{,}01x^3 - 0{,}95x^2 + 30x + 1\\,000$ (nghìn đồng) và giá bán mỗi sản phẩm là $p(x) = 150 - 0{,}5x$ (nghìn đồng). Giả sử toàn bộ sản phẩm sản xuất ra đều bán hết. Lợi nhuận lớn nhất mà nhà máy đạt được trong một ngày là bao nhiêu nghìn đồng?",
        "dapAn": "6360",
        "giaiThich": "Doanh thu khi bán hết $x$ sản phẩm là $x \\cdot p(x) = 150x - 0{,}5x^2$ (nghìn đồng). Lợi nhuận $P(x) = 150x - 0{,}5x^2 - C(x) = -0{,}01x^3 + 0{,}45x^2 + 120x - 1000$. Ta có $P'(x) = -0{,}03x^2 + 0{,}9x + 120 = -0{,}03(x - 80)(x + 50)$, bằng $0$ tại $x = 80$ (nghiệm $x = -50$ bị loại). $P'$ dương khi $x < 80$ và âm khi $x > 80$ nên $P$ đạt giá trị lớn nhất tại $x = 80$: $P(80) = 6360$ nghìn đồng."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Một khối đồ chơi có dạng khối lăng trụ $ABC.A'B'C'$ với đáy $ABC$ là tam giác vuông cân tại $A$, cạnh bên $AA' = 25$ cm và hình chiếu vuông góc của đỉnh $A'$ lên mặt phẳng $(ABC)$ trùng với trung điểm $M$ của đoạn thẳng $BC$. Thể tích lớn nhất của khối đồ chơi bằng bao nhiêu $\\text{cm}^3$? (Không làm tròn các kết quả phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng đơn vị).",
        "dapAn": "6014",
        "giaiThich": "Đặt $AB = AC = a$ (cm), $a > 0$. Tam giác $ABC$ vuông cân tại $A$ có $M$ là trung điểm của $BC$ nên $AM = \\dfrac{BC}{2} = \\dfrac{a\\sqrt{2}}{2}$ và diện tích đáy $S_{ABC} = \\dfrac{a^2}{2}$. Vì $A'M \\perp (ABC)$ nên tam giác $AA'M$ vuông tại $M$: chiều cao của lăng trụ là $A'M = \\sqrt{AA'^2 - AM^2} = \\sqrt{625 - \\dfrac{a^2}{2}}$. Thể tích $V(a) = \\dfrac{a^2}{2}\\sqrt{625 - \\dfrac{a^2}{2}}$. Đặt $t = a^2$ thì $V^2 = \\dfrac{t^2}{4}\\left(625 - \\dfrac{t}{2}\\right)$; đạo hàm theo $t$ bằng $0$ khi $t = \\dfrac{2500}{3}$, tức $a = \\dfrac{50}{\\sqrt{3}}$ và $A'M = \\dfrac{25}{\\sqrt{3}}$. Khi đó $V$ lớn nhất bằng $\\dfrac{31250}{3\\sqrt{3}} \\approx 6014{,}07$, làm tròn đến hàng đơn vị là $6014$ $\\text{cm}^3$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Trong không gian $Oxyz$, đơn vị trên mỗi trục là mét, một tấm tròn có chất liệu chắn các tín hiệu sóng giữa các flycam được mô hình hóa nằm trên mặt phẳng tọa độ $(Oxy)$, có tâm là gốc tọa độ $O$ và bán kính $r = 6$. Ở cùng một thời điểm, flycam thứ nhất bắt đầu chuyển động từ điểm $A(2;\\ -16;\\ -3)$ với vectơ vận tốc $\\vec{u} = (0;\\ 2;\\ 0)$ và flycam thứ hai bắt đầu chuyển động từ điểm $B(26;\\ 0;\\ 3)$ với vectơ vận tốc $\\vec{v} = (-2;\\ 0;\\ 0)$. Biết đơn vị của các vận tốc là m/s (xem hình vẽ).<div class=\"fig\"><svg viewBox=\"0 0 360 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Tấm tròn nằm trên mặt phẳng Oxy, tâm O bán kính 6; flycam thứ nhất ở dưới mặt phẳng, flycam thứ hai ở phía trên\">\n<polygon points=\"45,175 315,175 345,115 75,115\" fill=\"rgba(82,183,136,.12)\" stroke=\"#94a3b8\"/>\n<ellipse cx=\"180\" cy=\"145\" rx=\"62\" ry=\"20\" fill=\"rgba(185,28,28,.18)\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<line x1=\"180\" y1=\"145\" x2=\"242\" y2=\"145\" stroke=\"#b91c1c\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"180\" cy=\"145\" r=\"3.5\" fill=\"#b91c1c\"/>\n<line x1=\"105\" y1=\"225\" x2=\"105\" y2=\"160\" stroke=\"#334155\" stroke-dasharray=\"4 4\"/>\n<line x1=\"285\" y1=\"55\" x2=\"285\" y2=\"130\" stroke=\"#334155\" stroke-dasharray=\"4 4\"/>\n<circle cx=\"105\" cy=\"228\" r=\"6\" fill=\"#16796f\"/><circle cx=\"285\" cy=\"52\" r=\"6\" fill=\"#16796f\"/>\n<line x1=\"105\" y1=\"228\" x2=\"105\" y2=\"195\" stroke=\"#16796f\" stroke-width=\"2.5\"/>\n<line x1=\"285\" y1=\"52\" x2=\"252\" y2=\"52\" stroke=\"#16796f\" stroke-width=\"2.5\"/>\n<text x=\"82\" y=\"248\" font-size=\"15\">A (flycam 1)</text>\n<text x=\"248\" y=\"38\" font-size=\"15\">B (flycam 2)</text>\n<text x=\"172\" y=\"136\" font-size=\"15\">O</text><text x=\"206\" y=\"140\" font-size=\"14\">r = 6</text>\n<text x=\"52\" y=\"112\" font-size=\"14\">(Oxy)</text>\n</svg></div>Khoảng thời gian hai flycam không nhận được tín hiệu sóng của nhau là bao nhiêu giây? Cho rằng hai flycam chỉ truyền tín hiệu sóng theo đường thẳng và thời gian không nhận được tín hiệu của nhau chỉ xét khi bị chắn bởi tấm tròn nói trên.",
        "dapAn": "6",
        "giaiThich": "Sau $t$ giây $(t \\ge 0)$, flycam thứ nhất ở vị trí $M(2;\\ -16 + 2t;\\ -3)$, flycam thứ hai ở vị trí $N(26 - 2t;\\ 0;\\ 3)$. Hai điểm này nằm về hai phía của mặt phẳng $(Oxy)$ và có cao độ đối nhau ($-3$ và $3$) nên đoạn thẳng $MN$ cắt $(Oxy)$ tại trung điểm của nó: $I(14 - t;\\ t - 8;\\ 0)$. Hai flycam không nhận được tín hiệu của nhau khi $I$ thuộc tấm tròn, tức là $OI \\le 6$: $(14 - t)^2 + (t - 8)^2 \\le 36 \\Leftrightarrow t^2 - 22t + 112 \\le 0 \\Leftrightarrow 8 \\le t \\le 14$. Khoảng thời gian không nhận được tín hiệu là $14 - 8 = 6$ giây."
      },
      {
        "phan": "IV",
        "so": 1,
        "type": "essay",
        "q": "Tìm tọa độ điểm cực tiểu của đồ thị hàm số $y = f(x) = \\dfrac{x^2 - 2x + 2}{x - 1}$.",
        "dapAn": "Điểm cực tiểu là $(2;\\ 2)$.",
        "giaiThich": "Tập xác định: $\\mathbb{R} \\setminus \\{1\\}$. Ta có $f(x) = x - 1 + \\dfrac{1}{x - 1}$ nên $f'(x) = 1 - \\dfrac{1}{(x - 1)^2} = \\dfrac{x(x - 2)}{(x - 1)^2}$. $f'(x) = 0$ khi $x = 0$ hoặc $x = 2$; $f'(x) > 0$ khi $x < 0$ hoặc $x > 2$, $f'(x) < 0$ khi $0 < x < 1$ hoặc $1 < x < 2$. Qua $x = 2$, $f'$ đổi dấu từ âm sang dương nên hàm số đạt cực tiểu tại $x = 2$, với $f(2) = 2$. Vậy điểm cực tiểu của đồ thị hàm số là $(2;\\ 2)$."
      },
      {
        "phan": "IV",
        "so": 2,
        "type": "essay",
        "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(3;\\ -1;\\ 2)$, $B(2;\\ 0;\\ -3)$ và $C(4;\\ 4;\\ 3)$.<br>a) Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.<br>b) Tìm tọa độ điểm $D$ sao cho tứ giác $ABDC$ là hình thoi.",
        "dapAn": "a) $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -1$. b) $D(3;\\ 5;\\ -2)$.",
        "giaiThich": "a) $\\overrightarrow{AB} = (-1;\\ 1;\\ -5)$, $\\overrightarrow{AC} = (1;\\ 5;\\ 1)$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -1 \\cdot 1 + 1 \\cdot 5 + (-5) \\cdot 1 = -1$.<br>b) Ta có $AB = \\sqrt{1 + 1 + 25} = \\sqrt{27}$ và $AC = \\sqrt{1 + 25 + 1} = \\sqrt{27}$, nên $AB = AC$. Do đó tứ giác $ABDC$ là hình thoi khi và chỉ khi nó là hình bình hành, tức là $\\overrightarrow{AB} = \\overrightarrow{CD}$. Gọi $D(x;\\ y;\\ z)$ thì $\\overrightarrow{CD} = (x - 4;\\ y - 4;\\ z - 3) = (-1;\\ 1;\\ -5)$, suy ra $x = 3$, $y = 5$, $z = -2$. Vậy $D(3;\\ 5;\\ -2)$."
      },
      {
        "phan": "IV",
        "so": 3,
        "type": "essay",
        "q": "Một người cứu hộ đứng tại điểm $A$ trên bãi cát, cách mép nước $15$ m (mép nước được coi là đường thẳng $\\Delta$). Một người gặp nạn trên biển ở điểm $B$, cách mép nước $24$ m (cho rằng người gặp nạn không dịch chuyển trong quá trình cứu hộ). Gọi $H$, $K$ lần lượt là hình chiếu của $A$, $B$ trên đường thẳng $\\Delta$, biết $HK = 27$ m. Người cứu hộ chạy trên cát với vận tốc trung bình $5$ m/s đến điểm $M$ trên đoạn $HK$ rồi bơi thẳng đến $B$ với vận tốc trung bình $1{,}75$ m/s (tham khảo hình vẽ).<div class=\"fig\"><svg viewBox=\"0 0 360 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Người cứu hộ ở A trên bãi cát cách mép nước 15 mét, chạy đến M trên mép nước rồi bơi đến B cách mép nước 24 mét; H, K là hình chiếu của A, B trên mép nước\">\n<rect x=\"0\" y=\"0\" width=\"360\" height=\"118\" fill=\"rgba(245,158,11,.14)\"/>\n<rect x=\"0\" y=\"118\" width=\"360\" height=\"132\" fill=\"rgba(47,109,179,.16)\"/>\n<line x1=\"15\" y1=\"118\" x2=\"345\" y2=\"118\" stroke=\"#2f6db3\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"58\" x2=\"80\" y2=\"118\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"290\" y1=\"118\" x2=\"290\" y2=\"214\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/>\n<line x1=\"80\" y1=\"58\" x2=\"235\" y2=\"118\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<line x1=\"235\" y1=\"118\" x2=\"290\" y2=\"214\" stroke=\"#b91c1c\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n<circle cx=\"80\" cy=\"58\" r=\"5\" fill=\"#16796f\"/><circle cx=\"290\" cy=\"214\" r=\"5\" fill=\"#b91c1c\"/>\n<circle cx=\"235\" cy=\"118\" r=\"5\" fill=\"#b91c1c\"/>\n<circle cx=\"80\" cy=\"118\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"290\" cy=\"118\" r=\"3.5\" fill=\"#334155\"/>\n<text x=\"66\" y=\"48\" font-size=\"16\">A</text><text x=\"296\" y=\"218\" font-size=\"16\">B</text>\n<text x=\"228\" y=\"108\" font-size=\"16\">M</text><text x=\"72\" y=\"140\" font-size=\"15\">H</text>\n<text x=\"284\" y=\"140\" font-size=\"15\">K</text>\n<text x=\"318\" y=\"110\" font-size=\"15\">Δ</text>\n<text x=\"20\" y=\"30\" font-size=\"14\">bãi cát</text><text x=\"20\" y=\"238\" font-size=\"14\">biển</text>\n<text x=\"86\" y=\"92\" font-size=\"14\">15 m</text><text x=\"296\" y=\"172\" font-size=\"14\">24 m</text>\n</svg></div>Thời gian ngắn nhất để người cứu hộ đến chỗ người gặp nạn là bao nhiêu giây?",
        "dapAn": "Thời gian ngắn nhất là $\\dfrac{135}{7}$ giây (khoảng $19{,}3$ giây), khi $M$ cách $H$ một khoảng $20$ m.",
        "giaiThich": "Đặt $HM = x$ (m), $0 \\le x \\le 27$. Khi đó $AM = \\sqrt{x^2 + 15^2}$ và $MB = \\sqrt{(27 - x)^2 + 24^2}$. Thời gian để người cứu hộ đến chỗ người gặp nạn (giây) là $T(x) = \\dfrac{\\sqrt{x^2 + 225}}{5} + \\dfrac{\\sqrt{(27 - x)^2 + 576}}{1{,}75}$. Ta có $T'(x) = \\dfrac{x}{5\\sqrt{x^2 + 225}} - \\dfrac{27 - x}{1{,}75\\sqrt{(27 - x)^2 + 576}}$. Trên đoạn $[0;\\ 27]$, khi $x$ tăng thì số hạng thứ nhất tăng còn số hạng bị trừ giảm, nên $T'$ đồng biến và phương trình $T'(x) = 0$ có nhiều nhất một nghiệm. Với $x = 20$: $AM = \\sqrt{400 + 225} = 25$ và $MB = \\sqrt{49 + 576} = 25$, nên $T'(20) = \\dfrac{20}{5 \\cdot 25} - \\dfrac{7}{1{,}75 \\cdot 25} = 0{,}16 - 0{,}16 = 0$. Suy ra $T'(x) < 0$ khi $x < 20$ và $T'(x) > 0$ khi $x > 20$, nên $T$ đạt giá trị nhỏ nhất tại $x = 20$: $T(20) = \\dfrac{25}{5} + \\dfrac{25}{1{,}75} = 5 + \\dfrac{100}{7} = \\dfrac{135}{7}$ (giây). Vậy thời gian ngắn nhất là $\\dfrac{135}{7}$ giây, khoảng $19{,}3$ giây, khi $M$ cách $H$ một khoảng $20$ m."
      }
    ]
  },
  // ===== Đề cuối HK1 Toán 12 – Sở GD&ĐT Lạng Sơn (mã 255) =====
  {
    "id": "lang-son-255",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Lạng Sơn (mã 255)",
    "moTa": "Sở GD&ĐT Lạng Sơn · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 255",
    "thoiGianPhut": 90,
    "pdfDe": "lang-son-de-255.pdf",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 - 3x + 5}{x - 1}$ là đường thẳng có phương trình nào dưới đây?",
        "options": [
          "$y = x - 2$",
          "$y = x - 3$",
          "$y = x + 1$",
          "$y = x + 2$"
        ],
        "answer": 0,
        "giaiThich": "Chia tử cho mẫu: $y = x - 2 + \\dfrac{3}{x - 1}$. Khi $x \\to \\pm\\infty$, phần $\\dfrac{3}{x-1} \\to 0$ nên đồ thị tiệm cận với đường thẳng $y = x - 2$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2;\\ -3;\\ 5)$ trên mặt phẳng tọa độ $(Oxy)$ có tọa độ là",
        "options": [
          "$(2;\\ -3;\\ 0)$",
          "$(2;\\ 0;\\ 5)$",
          "$(0;\\ -3;\\ 5)$",
          "$(0;\\ 0;\\ 5)$"
        ],
        "answer": 0,
        "giaiThich": "Chiếu vuông góc xuống $(Oxy)$ giữ nguyên hoành độ, tung độ và thay cao độ bằng $0$, được $(2;\\ -3;\\ 0)$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Bảng sau thống kê chiều cao (đơn vị: cm) của $35$ học sinh lớp 12A:<div class=\"fig\"><table class=\"data-table\"><tr><th>Chiều cao (cm)</th><td>[150; 155)</td><td>[155; 160)</td><td>[160; 165)</td><td>[165; 170)</td><td>[170; 175)</td></tr><tr><th>Số học sinh</th><td>4</td><td>8</td><td>12</td><td>7</td><td>4</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng bao nhiêu?",
        "options": [
          "$5$ cm",
          "$15$ cm",
          "$20$ cm",
          "$25$ cm"
        ],
        "answer": 3,
        "giaiThich": "Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $175 - 150 = 25$ cm."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 320 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có cực đại tại điểm âm 1, 3, cực tiểu tại điểm 1, âm 1, cắt trục tung tại 1\">\n<line x1=\"20\" y1=\"140\" x2=\"305\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"160\" y1=\"12\" x2=\"160\" y2=\"228\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M62,222 C88,160 100,62 118,60 C138,58 148,96 160,112 C172,128 182,166 202,168 C222,170 240,95 262,28\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"118\" y1=\"60\" x2=\"118\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"160\" y1=\"60\" x2=\"118\" y2=\"60\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"202\" y1=\"168\" x2=\"202\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"160\" y1=\"168\" x2=\"202\" y2=\"168\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"118\" cy=\"60\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"202\" cy=\"168\" r=\"4\" fill=\"#b91c1c\"/>\n<circle cx=\"160\" cy=\"112\" r=\"3.5\" fill=\"#334155\"/>\n<text x=\"106\" y=\"162\" font-size=\"15\">-1</text><text x=\"146\" y=\"162\" font-size=\"15\">O</text>\n<text x=\"198\" y=\"162\" font-size=\"15\">1</text>\n<text x=\"140\" y=\"66\" font-size=\"15\">3</text><text x=\"142\" y=\"118\" font-size=\"15\">1</text>\n<text x=\"140\" y=\"174\" font-size=\"15\">-1</text>\n<text x=\"298\" y=\"132\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"168\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = x^2 - 2x + 1$",
          "$y = x^3 - 3x + 1$",
          "$y = -x^3 + 3x + 1$",
          "$y = \\dfrac{2x + 1}{x + 1}$"
        ],
        "answer": 1,
        "giaiThich": "Đồ thị có hai điểm cực trị nên là hàm bậc ba; nhánh phải đi lên nên hệ số của $x^3$ dương. Hàm $y = x^3 - 3x + 1$ có cực đại $(-1;\\ 3)$, cực tiểu $(1;\\ -1)$ và cắt trục tung tại $1$, đúng như hình."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:<div class=\"fig\"><table class=\"data-table\">\n<tr><th>x</th><td>−∞</td><td></td><td>−1</td><td></td><td>2</td><td></td><td>+∞</td></tr>\n<tr><th>f′(x)</th><td></td><td>+</td><td>0</td><td>−</td><td>0</td><td>+</td><td></td></tr>\n<tr><th>f(x)</th><td>−∞</td><td>↗</td><td>4</td><td>↘</td><td>−3</td><td>↗</td><td>+∞</td></tr>\n</table></div>Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
        "options": [
          "$(-3;\\ 4)$",
          "$(2;\\ +\\infty)$",
          "$(-1;\\ 2)$",
          "$(-\\infty;\\ -1)$"
        ],
        "answer": 2,
        "giaiThich": "Trên khoảng $(-1;\\ 2)$ ta có $f'(x) < 0$ (mũi tên đi xuống từ $4$ xuống $-3$) nên hàm số nghịch biến trên khoảng này."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Thời gian (đơn vị: phút) tự đọc sách mỗi ngày của $20$ học sinh trong một câu lạc bộ được thống kê ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><td>[10; 14)</td><td>[14; 18)</td><td>[18; 22)</td><td>[22; 26)</td></tr><tr><th>Số học sinh</th><td>3</td><td>6</td><td>9</td><td>2</td></tr></table></div>Phương sai của mẫu số liệu ghép nhóm trên bằng bao nhiêu?",
        "options": [
          "$16$",
          "$14$",
          "$12$",
          "$18$"
        ],
        "answer": 2,
        "giaiThich": "Giá trị đại diện của các nhóm là $12;\\ 16;\\ 20;\\ 24$, số trung bình $\\overline{x} = \\dfrac{3 \\cdot 12 + 6 \\cdot 16 + 9 \\cdot 20 + 2 \\cdot 24}{20} = 18$. Phương sai $s^2 = \\dfrac{3(12-18)^2 + 6(16-18)^2 + 9(20-18)^2 + 2(24-18)^2}{20} = \\dfrac{240}{20} = 12$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;\\ -2;\\ 3)$, $B(2;\\ 0;\\ -1)$ và $C(3;\\ 5;\\ 1)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là",
        "options": [
          "$(2;\\ 1;\\ 1)$",
          "$(6;\\ 3;\\ 3)$",
          "$(3;\\ 1;\\ 1)$",
          "$(2;\\ -1;\\ 1)$"
        ],
        "answer": 0,
        "giaiThich": "Tọa độ trọng tâm là trung bình cộng tọa độ ba đỉnh: $G\\left(\\dfrac{1+2+3}{3};\\ \\dfrac{-2+0+5}{3};\\ \\dfrac{3-1+1}{3}\\right) = (2;\\ 1;\\ 1)$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Cho hình hộp $ABCD.A'B'C'D'$ (hình vẽ). Tổng ba vectơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng vectơ nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D', đáy ABCD ở dưới, đỉnh A bị che khuất\">\n<polygon points=\"80,200 245,200 300,150 135,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"80,80 245,80 300,30 135,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"80\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"245\" y1=\"200\" x2=\"245\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"135\" y1=\"150\" x2=\"135\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"245\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"245\" y1=\"200\" x2=\"300\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n\n<text x=\"62\" y=\"218\" font-size=\"16\">A</text><text x=\"248\" y=\"218\" font-size=\"16\">B</text>\n<text x=\"306\" y=\"156\" font-size=\"16\">C</text><text x=\"112\" y=\"146\" font-size=\"16\">D</text>\n<text x=\"56\" y=\"78\" font-size=\"16\">A′</text><text x=\"248\" y=\"78\" font-size=\"16\">B′</text>\n<text x=\"306\" y=\"34\" font-size=\"16\">C′</text><text x=\"112\" y=\"26\" font-size=\"16\">D′</text>\n</svg></div>",
        "options": [
          "$\\overrightarrow{CA'}$",
          "$\\overrightarrow{BD'}$",
          "$\\overrightarrow{AC}$",
          "$\\overrightarrow{AC'}$"
        ],
        "answer": 3,
        "giaiThich": "Theo quy tắc hình hộp, tổng ba vectơ cạnh xuất phát từ $A$ bằng vectơ đường chéo $\\overrightarrow{AC'}$ của hình hộp."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x - 1}{x + 1}$ là đường thẳng có phương trình nào dưới đây?",
        "options": [
          "$x = -1$",
          "$y = -1$",
          "$y = -2$",
          "$y = 2$"
        ],
        "answer": 3,
        "giaiThich": "$\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{2x - 1}{x + 1} = 2$ nên tiệm cận ngang là $y = 2$ (còn $x = -1$ là tiệm cận đứng)."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $3$ (hình vẽ). Giá trị của tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{A'C'}$ bằng bao nhiêu?<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.A'B'C'D' có vẽ đường chéo A'C' của mặt trên\">\n<polygon points=\"80,200 245,200 300,150 135,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"80,80 245,80 300,30 135,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"80\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"245\" y1=\"200\" x2=\"245\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"135\" y1=\"150\" x2=\"135\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"245\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"245\" y1=\"200\" x2=\"300\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"80\" x2=\"300\" y2=\"30\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<text x=\"62\" y=\"218\" font-size=\"16\">A</text><text x=\"248\" y=\"218\" font-size=\"16\">B</text>\n<text x=\"306\" y=\"156\" font-size=\"16\">C</text><text x=\"112\" y=\"146\" font-size=\"16\">D</text>\n<text x=\"56\" y=\"78\" font-size=\"16\">A′</text><text x=\"248\" y=\"78\" font-size=\"16\">B′</text>\n<text x=\"306\" y=\"34\" font-size=\"16\">C′</text><text x=\"112\" y=\"26\" font-size=\"16\">D′</text>\n</svg></div>",
        "options": [
          "$9\\sqrt{2}$",
          "$18$",
          "$9$",
          "$\\dfrac{9\\sqrt{2}}{2}$"
        ],
        "answer": 2,
        "giaiThich": "Vì $\\overrightarrow{A'C'} = \\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ và $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{A'C'} = |\\overrightarrow{AB}|^2 = 3^2 = 9$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2;\\ 3]$ và có đồ thị như hình vẽ. Giá trị lớn nhất của hàm số đã cho trên đoạn $[-2;\\ 3]$ bằng bao nhiêu?<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị trên đoạn từ âm 2 đến 3: bắt đầu tại điểm âm 2, 1, lên điểm âm 1, 3, xuống điểm 1, âm 2 rồi lên điểm 3, 2\">\n<line x1=\"25\" y1=\"150\" x2=\"325\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"12\" x2=\"150\" y2=\"235\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M62,118 C82,80 96,58 106,58 C128,58 160,160 194,208 C228,208 262,120 282,92\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"106\" y1=\"58\" x2=\"106\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"58\" x2=\"106\" y2=\"58\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"194\" y1=\"208\" x2=\"194\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"208\" x2=\"194\" y2=\"208\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"62\" cy=\"118\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"106\" cy=\"58\" r=\"4\" fill=\"#b91c1c\"/>\n<circle cx=\"194\" cy=\"208\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"282\" cy=\"92\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"50\" y=\"172\" font-size=\"15\">-2</text><text x=\"96\" y=\"172\" font-size=\"15\">-1</text>\n<text x=\"136\" y=\"172\" font-size=\"15\">O</text><text x=\"192\" y=\"172\" font-size=\"15\">1</text>\n<text x=\"278\" y=\"172\" font-size=\"15\">3</text>\n<text x=\"130\" y=\"64\" font-size=\"15\">3</text><text x=\"132\" y=\"124\" font-size=\"15\">1</text>\n<text x=\"126\" y=\"214\" font-size=\"15\">-2</text><text x=\"132\" y=\"98\" font-size=\"15\">2</text>\n<text x=\"316\" y=\"142\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"158\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$1$",
          "$3$",
          "$2$",
          "$-2$"
        ],
        "answer": 1,
        "giaiThich": "Trên đoạn $[-2;\\ 3]$, điểm cao nhất của đồ thị là $(-1;\\ 3)$ nên giá trị lớn nhất của hàm số bằng $3$."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2;\\ -1;\\ 3)$ và $\\vec{v} = (1;\\ 4;\\ -2)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng bao nhiêu?",
        "options": [
          "$-4$",
          "$-8$",
          "$12$",
          "$8$"
        ],
        "answer": 1,
        "giaiThich": "$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 1 + (-1) \\cdot 4 + 3 \\cdot (-2) = 2 - 4 - 6 = -8$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Trong không gian với hệ trục tọa độ $Oxyz$, cho ba điểm $A(3;\\ 3;\\ 2)$, $B(0;\\ 3;\\ -1)$ và $C(1;\\ -1;\\ -2)$. Gọi $D$ là điểm sao cho tứ giác $ABCD$ là hình vuông.",
        "statements": [
          {
            "text": "Trung điểm của đoạn thẳng $AC$ là điểm $I(2;\\ 1;\\ 1)$.",
            "answer": false
          },
          {
            "text": "Tam giác $ABC$ vuông cân tại $B$.",
            "answer": true
          },
          {
            "text": "Điểm $D$ có tọa độ là $(4;\\ 1;\\ -1)$.",
            "answer": false
          },
          {
            "text": "Nếu điểm $S$ thuộc trục $Oz$ và $S.ABCD$ là hình chóp tứ giác đều thì thể tích khối chóp $S.ABCD$ bằng $18$.",
            "answer": true
          }
        ],
        "giaiThich": "a) Trung điểm của $AC$ là $\\left(\\dfrac{3+1}{2};\\ \\dfrac{3-1}{2};\\ \\dfrac{2-2}{2}\\right) = (2;\\ 1;\\ 0)$, không phải $(2;\\ 1;\\ 1)$ — Sai. b) $\\overrightarrow{BA} = (3;\\ 0;\\ 3)$, $\\overrightarrow{BC} = (1;\\ -4;\\ -1)$ có tích vô hướng bằng $3 + 0 - 3 = 0$ và cùng độ dài $3\\sqrt{2}$, nên tam giác $ABC$ vuông cân tại $B$ — Đúng. c) $ABCD$ là hình vuông nên $\\overrightarrow{AD} = \\overrightarrow{BC} = (1;\\ -4;\\ -1)$, suy ra $D(4;\\ -1;\\ -1)$ — Sai. d) Tâm hình vuông là $I(2;\\ 1;\\ 0)$; vectơ pháp tuyến của mặt phẳng $(ABCD)$ cùng phương với $[\\overrightarrow{BA}, \\overrightarrow{BC}]$ rút gọn là $(2;\\ 1;\\ -2)$. Điểm $S(0;\\ 0;\\ c)$ trên $Oz$ sao cho $\\overrightarrow{IS} = (-2;\\ -1;\\ c)$ cùng phương với $(2;\\ 1;\\ -2)$ cho $c = 2$, tức chiều cao chóp $SI = 3$. Diện tích đáy bằng $(3\\sqrt{2})^2 = 18$ nên thể tích $V = \\dfrac{1}{3} \\cdot 18 \\cdot 3 = 18$ — Đúng."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Một doanh nghiệp vận tải tại Lạng Sơn dùng xe tải chở na từ xã Chi Lăng về Hà Nội trên tuyến đường dài $120$ km, chủ yếu đi trên cao tốc Bắc Giang – Lạng Sơn và cao tốc Hà Nội – Bắc Giang (tham khảo hình vẽ). Giả sử xe chạy với tốc độ không đổi $x$ (km/h), trong đó $60 \\le x \\le 90$ (theo quy định tốc độ tối thiểu trên đường cao tốc là $60$ km/h; tốc độ tối đa là $100$ km/h trên cao tốc Bắc Giang – Lạng Sơn và $90$ km/h trên đoạn từ Bắc Ninh về Hà Nội), bỏ qua thời gian dừng nghỉ và bốc dỡ hàng. Chi phí tính theo thời gian chạy xe (tiền công lái xe, khấu hao xe) là $245$ nghìn đồng mỗi giờ, chi phí nhiên liệu trong mỗi giờ là $0{,}05x^2$ (nghìn đồng).",
        "statements": [
          {
            "text": "Thời gian xe chạy hết quãng đường từ xã Chi Lăng về Hà Nội là $t(x) = \\dfrac{120}{x}$ (giờ).",
            "answer": true
          },
          {
            "text": "Chi phí vận hành (tính theo nghìn đồng) cho cả chuyến đi là $C(x) = 6x + \\dfrac{29400}{x}$.",
            "answer": true
          },
          {
            "text": "Khi tốc độ của xe lớn hơn $65$ km/h thì chi phí vận hành $C(x)$ cho cả chuyến đi luôn tăng theo $x$.",
            "answer": false
          },
          {
            "text": "Để kịp giao na tươi cho phiên chợ đầu mối buổi sáng, xe phải chạy hết quãng đường trong thời gian không quá $1$ giờ $30$ phút; khi đó chi phí vận hành thấp nhất cho cả chuyến đi là $840$ nghìn đồng.",
            "answer": false
          }
        ],
        "giaiThich": "a) Thời gian bằng quãng đường chia tốc độ: $t(x) = \\dfrac{120}{x}$ giờ — Đúng. b) Mỗi giờ tốn $245 + 0{,}05x^2$ nghìn đồng, chạy $\\dfrac{120}{x}$ giờ nên $C(x) = \\dfrac{120}{x}(245 + 0{,}05x^2) = \\dfrac{29400}{x} + 6x$ — Đúng. c) $C'(x) = 6 - \\dfrac{29400}{x^2} > 0$ khi $x > 70$; trên $(65;\\ 70)$ chi phí vẫn giảm theo $x$ — Sai. d) Điều kiện $\\dfrac{120}{x} \\le 1{,}5$ cho $x \\ge 80$; trên $[80;\\ 90]$ hàm $C$ đồng biến nên chi phí thấp nhất tại $x = 80$: $C(80) = 480 + 367{,}5 = 847{,}5$ nghìn đồng, không phải $840$ — Sai."
      },
      {
        "phan": "II",
        "so": 3,
        "type": "tf",
        "q": "Một cơ sở chế biến đặc sản tại Lạng Sơn tiến hành kiểm tra độ ổn định của hai dây chuyền đóng gói tự động $A$ và $B$ đối với sản phẩm hoa hồi khô có khối lượng định mức $250$ gam/gói. Bộ phận kiểm định lấy ngẫu nhiên $40$ gói từ dây chuyền $A$ và $40$ gói từ dây chuyền $B$, thu được bảng phân bố tần số ghép nhóm về khối lượng (đơn vị: gam) như sau:<div class=\"fig\"><table class=\"data-table\">\n<tr><th>Khối lượng (gam)</th><td>[245; 247)</td><td>[247; 249)</td><td>[249; 251)</td><td>[251; 253)</td><td>[253; 255)</td></tr>\n<tr><th>Số gói dây chuyền A</th><td>2</td><td>10</td><td>17</td><td>8</td><td>3</td></tr>\n<tr><th>Số gói dây chuyền B</th><td>5</td><td>8</td><td>13</td><td>10</td><td>4</td></tr>\n</table></div>",
        "statements": [
          {
            "text": "Nhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm dây chuyền $A$ là $[247;\\ 249)$.",
            "answer": true
          },
          {
            "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm dây chuyền $A$ bằng $2{,}85$ gam.",
            "answer": false
          },
          {
            "text": "Số trung bình của mẫu số liệu ghép nhóm ở cả hai dây chuyền đều bằng $250$ gam.",
            "answer": true
          },
          {
            "text": "Căn cứ vào độ lệch chuẩn của hai mẫu số liệu ghép nhóm, dây chuyền $B$ đóng gói đồng đều hơn dây chuyền $A$.",
            "answer": false
          }
        ],
        "giaiThich": "a) Với dây chuyền $A$, $\\dfrac{n}{4} = 10$ và tần số tích lũy là $2;\\ 12;\\ \\ldots$ nên $Q_1$ thuộc nhóm $[247;\\ 249)$ — Đúng. b) $Q_1 = 247 + \\dfrac{10 - 2}{10} \\cdot 2 = 248{,}6$; tần số tích lũy tới nhóm $[249;\\ 251)$ là $29 < 30 = \\dfrac{3n}{4}$ nên $Q_3 = 251 + \\dfrac{30 - 29}{8} \\cdot 2 = 251{,}25$. Khoảng tứ phân vị bằng $251{,}25 - 248{,}6 = 2{,}65$ gam, không phải $2{,}85$ — Sai. c) Giá trị đại diện là $246;\\ 248;\\ 250;\\ 252;\\ 254$; cả hai dây chuyền đều có tổng khối lượng quy đổi $10000$ gam nên số trung bình đều bằng $\\dfrac{10000}{40} = 250$ gam — Đúng. d) Phương sai dây chuyền $A$ là $\\dfrac{152}{40} = 3{,}8$, của dây chuyền $B$ là $\\dfrac{216}{40} = 5{,}4$; độ lệch chuẩn của $A$ nhỏ hơn nên dây chuyền $A$ đồng đều hơn — Sai."
      },
      {
        "phan": "II",
        "so": 4,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = \\dfrac{x^2 - 2x + 2}{x - 1}$ có đồ thị $(C)$. Gọi $A$, $B$ lần lượt là điểm cực đại và điểm cực tiểu của đồ thị $(C)$.",
        "statements": [
          {
            "text": "Đường tiệm cận xiên của đồ thị $(C)$ là đường thẳng $y = x - 1$.",
            "answer": true
          },
          {
            "text": "Điểm cực đại của đồ thị $(C)$ là $A(0;\\ -2)$.",
            "answer": true
          },
          {
            "text": "Độ dài đoạn thẳng $AB$ bằng $4$.",
            "answer": false
          },
          {
            "text": "Đường thẳng $AB$ cắt hai trục tọa độ $Ox$, $Oy$ tạo thành một tam giác có diện tích bằng $1$.",
            "answer": true
          }
        ],
        "giaiThich": "Viết $f(x) = x - 1 + \\dfrac{1}{x - 1}$ thì $f'(x) = 1 - \\dfrac{1}{(x-1)^2}$, bằng $0$ tại $x = 0$ và $x = 2$. a) Phần thương $x - 1$ cho tiệm cận xiên $y = x - 1$ — Đúng. b) Qua $x = 0$, $f'$ đổi dấu từ dương sang âm và $f(0) = -2$ nên điểm cực đại là $A(0;\\ -2)$ — Đúng. c) Điểm cực tiểu là $B(2;\\ 2)$ nên $AB = \\sqrt{2^2 + 4^2} = 2\\sqrt{5} \\ne 4$ — Sai. d) Đường thẳng qua $A(0;\\ -2)$, $B(2;\\ 2)$ có phương trình $y = 2x - 2$, cắt $Ox$ tại $(1;\\ 0)$ và $Oy$ tại $(0;\\ -2)$; tam giác tạo thành có hai cạnh góc vuông $1$ và $2$, diện tích bằng $1$ — Đúng."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Một phòng học thông minh tại một trường THPT trên địa bàn tỉnh Lạng Sơn có dạng hình hộp chữ nhật với chiều dài $9$ m, chiều rộng $6$ m và chiều cao $3{,}6$ m (hình vẽ). Chọn hệ trục tọa độ $Oxyz$ sao cho gốc $O$ trùng với một góc phòng dưới sàn nhà, mặt phẳng $(Oxy)$ trùng với mặt sàn, tia $Ox$ dọc theo chiều dài phòng, tia $Oy$ dọc theo chiều rộng phòng và tia $Oz$ hướng thẳng đứng lên trần nhà (đơn vị trên mỗi trục là mét). Hộp kĩ thuật nguồn điện đặt tại điểm $P$ gắn trên bức tường thuộc mặt phẳng $(Oxz)$, cách mặt phẳng $(Oyz)$ một khoảng $1$ m và cách mặt sàn $1{,}2$ m. Máy chiếu đặt tại vị trí $M$ nằm chính giữa chiều rộng phòng, cách mặt phẳng $(Oyz)$ một khoảng $4{,}5$ m và cách mặt sàn $3$ m. Kĩ thuật viên đi đường dây điện căng thẳng theo đường gấp khúc $P \\to A \\to B \\to C \\to M$: từ $P$ đi thẳng đứng lên mép trần tại $A$, đi dọc mép giao giữa trần và tường $(Oxz)$ đến điểm $B$ (cùng hoành độ với $M$), rẽ vuông góc đi trên trần đến điểm treo $C$ ngay phía trên $M$, rồi đi thẳng đứng theo thanh treo xuống máy chiếu $M$. Hỏi tổng chiều dài dây điện đi theo tuyến trên (không tính phần dây dự phòng) là bao nhiêu mét?<div class=\"fig\"><svg viewBox=\"0 0 370 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Phòng học hình hộp chữ nhật trong hệ trục Oxyz, dài 9 mét, rộng 6 mét, cao 3,6 mét; đường dây điện đi từ P thẳng đứng lên A, dọc mép trần đến B, ngang trần đến C rồi xuống máy chiếu M\">\n<polygon points=\"70,215 280,215 335,160 125,160\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,85 280,85 335,30 125,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"70\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"280\" y1=\"215\" x2=\"280\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"335\" y1=\"160\" x2=\"335\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"125\" y1=\"160\" x2=\"125\" y2=\"30\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"215\" x2=\"280\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"280\" y1=\"215\" x2=\"335\" y2=\"160\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polyline points=\"93,172 93,85 175,85 203,58 203,80\" fill=\"none\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<circle cx=\"93\" cy=\"172\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"203\" cy=\"82\" r=\"5\" fill=\"#f59e0b\" stroke=\"#b91c1c\"/>\n<text x=\"48\" y=\"232\" font-size=\"15\">O</text><text x=\"72\" y=\"190\" font-size=\"15\">P</text>\n<text x=\"78\" y=\"80\" font-size=\"15\">A</text><text x=\"168\" y=\"76\" font-size=\"15\">B</text>\n<text x=\"208\" y=\"52\" font-size=\"15\">C</text><text x=\"210\" y=\"88\" font-size=\"15\">M</text>\n<text x=\"292\" y=\"238\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"342\" y=\"152\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"56\" y=\"70\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>",
        "dapAn": "9,5",
        "giaiThich": "Tọa độ các điểm: $P(1;\\ 0;\\ 1{,}2)$, $A(1;\\ 0;\\ 3{,}6)$, $B(4{,}5;\\ 0;\\ 3{,}6)$, $C(4{,}5;\\ 3;\\ 3{,}6)$, $M(4{,}5;\\ 3;\\ 3)$. Các đoạn dây dài lần lượt $PA = 2{,}4$ m, $AB = 3{,}5$ m, $BC = 3$ m, $CM = 0{,}6$ m. Tổng chiều dài bằng $2{,}4 + 3{,}5 + 3 + 0{,}6 = 9{,}5$ m."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = \\dfrac{x^2 - x + 9}{x - 1}$ trên đoạn $[3;\\ 10]$. Giá trị của biểu thức $M + m$ bằng bao nhiêu?",
        "dapAn": "18",
        "giaiThich": "Viết $y = x + \\dfrac{9}{x - 1}$ thì $y' = 1 - \\dfrac{9}{(x-1)^2} = 0$ tại $x = 4$ (trên đoạn đang xét). So sánh $y(3) = 7{,}5$, $y(4) = 7$, $y(10) = 11$ được $m = 7$, $M = 11$, nên $M + m = 18$."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Cho hàm số $y = x^3 - 3x^2 - 9x + 5$ có giá trị cực đại là $y_{\\text{CĐ}}$ và giá trị cực tiểu là $y_{\\text{CT}}$. Giá trị của biểu thức $y_{\\text{CĐ}} - y_{\\text{CT}}$ bằng bao nhiêu?",
        "dapAn": "32",
        "giaiThich": "$y' = 3x^2 - 6x - 9 = 3(x + 1)(x - 3)$ bằng $0$ tại $x = -1$ (điểm cực đại) và $x = 3$ (điểm cực tiểu). Giá trị cực đại $y(-1) = 10$, giá trị cực tiểu $y(3) = -22$, hiệu bằng $10 - (-22) = 32$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Một trạm cấp nước sạch đặt tại vị trí $A$ bên một bờ sông Kỳ Cùng (Lạng Sơn) trên đoạn sông thẳng có bề rộng $100$ m (hình vẽ). Ở bờ bên kia (song song với bờ chứa $A$), một khu dân cư mới nằm tại vị trí $B$ cách hình chiếu vuông góc $H$ của $A$ trên bờ bên kia một khoảng $HB = 300$ m. Để dẫn nước từ trạm $A$ đến khu dân cư $B$, đơn vị thi công đặt một đường ống ngầm qua sông từ $A$ đến điểm $M$ thuộc đoạn $HB$ (coi đường ống ngầm là đoạn thẳng $AM$), rồi từ $M$ đặt đường ống đi dọc theo bờ sông đến $B$. Biết chi phí lắp đặt mỗi mét đường ống ngầm dưới đáy sông là $10$ triệu đồng và mỗi mét đường ống đi trên bờ là $6$ triệu đồng. Hỏi tổng chi phí lắp đặt đường ống thấp nhất là bao nhiêu tỉ đồng?<div class=\"fig\"><svg viewBox=\"0 0 370 220\" class=\"svg-fig\" role=\"img\" aria-label=\"Sông Kỳ Cùng rộng 100 mét; trạm cấp nước A ở bờ trên, H, M, B ở bờ dưới, HB bằng 300 mét; ống ngầm AM và ống trên bờ MB\">\n<rect x=\"30\" y=\"55\" width=\"310\" height=\"95\" fill=\"rgba(47,109,179,.15)\"/>\n<line x1=\"30\" y1=\"55\" x2=\"340\" y2=\"55\" stroke=\"#16796f\" stroke-width=\"2.5\"/>\n<line x1=\"30\" y1=\"150\" x2=\"340\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2.5\"/>\n<line x1=\"80\" y1=\"55\" x2=\"80\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"80\" y1=\"55\" x2=\"205\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<line x1=\"205\" y1=\"150\" x2=\"320\" y2=\"150\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<circle cx=\"80\" cy=\"55\" r=\"4.5\" fill=\"#b91c1c\"/><circle cx=\"80\" cy=\"150\" r=\"4\" fill=\"#334155\"/>\n<circle cx=\"205\" cy=\"150\" r=\"4.5\" fill=\"#b91c1c\"/><circle cx=\"320\" cy=\"150\" r=\"4.5\" fill=\"#b91c1c\"/>\n<text x=\"72\" y=\"42\" font-size=\"16\">A</text><text x=\"70\" y=\"172\" font-size=\"16\">H</text>\n<text x=\"198\" y=\"172\" font-size=\"16\">M</text><text x=\"314\" y=\"172\" font-size=\"16\">B</text>\n<text x=\"40\" y=\"108\" font-size=\"14\">100 m</text>\n<text x=\"168\" y=\"195\" font-size=\"14\">HB = 300 m</text>\n</svg></div>",
        "dapAn": "2,6",
        "giaiThich": "Đặt $HM = x$ (m), $0 \\le x \\le 300$. Khi đó $AM = \\sqrt{x^2 + 100^2}$, $MB = 300 - x$ và tổng chi phí (triệu đồng) là $C(x) = 10\\sqrt{x^2 + 10000} + 6(300 - x)$. Đạo hàm $C'(x) = \\dfrac{10x}{\\sqrt{x^2 + 10000}} - 6 = 0$ cho $x = 75$, tại đó $AM = 125$ m. Chi phí thấp nhất bằng $10 \\cdot 125 + 6 \\cdot 225 = 2600$ triệu đồng, tức $2{,}6$ tỉ đồng."
      },
      {
        "phan": "III",
        "so": 5,
        "type": "short",
        "q": "Trong một buổi diễn tập bay kiểm tra hành lang an toàn lưới điện tại một khu vực đất trống bằng phẳng trên địa bàn tỉnh Lạng Sơn, người ta thiết lập hệ trục tọa độ $Oxyz$ trong không gian với mặt phẳng $(Oxy)$ là mặt đất bằng phẳng, trục $Oz$ hướng thẳng đứng lên trời (đơn vị trên mỗi trục là mét; hình vẽ). Tại thời điểm $t = 0$ (giây), hệ thống giám sát ghi nhận hai thiết bị bay không người lái (drone) bắt đầu bay thẳng đều với vectơ vận tốc không đổi: drone thứ nhất xuất phát từ vị trí $A(2;\\ 10;\\ 15)$ với vectơ vận tốc $\\vec{v}_1 = (3;\\ 1;\\ 2)$ (m/s); drone thứ hai xuất phát từ vị trí $B(15;\\ 6;\\ 26)$ với vectơ vận tốc $\\vec{v}_2 = (1;\\ 3;\\ 1)$ (m/s). Để kiểm soát an toàn chống va chạm, hệ thống điều khiển trung tâm tính toán khoảng cách ngắn nhất giữa hai drone trong khoảng thời gian $15$ giây đầu tiên $(0 \\le t \\le 15)$, biết sau $t$ giây vị trí $M_1$, $M_2$ của hai drone thỏa mãn $\\overrightarrow{AM_1} = t\\vec{v}_1$ và $\\overrightarrow{BM_2} = t\\vec{v}_2$. Hỏi khoảng cách ngắn nhất giữa hai drone trong khoảng thời gian đó là bao nhiêu mét?",
        "dapAn": "9",
        "giaiThich": "Sau $t$ giây, $M_1(2 + 3t;\\ 10 + t;\\ 15 + 2t)$ và $M_2(15 + t;\\ 6 + 3t;\\ 26 + t)$ nên $\\overrightarrow{M_1M_2} = (13 - 2t;\\ -4 + 2t;\\ 11 - t)$. Bình phương khoảng cách là $(13-2t)^2 + (2t-4)^2 + (11-t)^2 = 9t^2 - 90t + 306 = 9(t-5)^2 + 81$, nhỏ nhất tại $t = 5$ giây (thuộc khoảng đang xét), giá trị nhỏ nhất bằng $81$. Vậy khoảng cách ngắn nhất là $9$ m."
      },
      {
        "phan": "III",
        "so": 6,
        "type": "short",
        "q": "Cho hình hộp $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình chữ nhật với $AB = 2$, $AD = 3$ (hình vẽ). Cạnh bên $AA' = 4$ và $\\widehat{A'AB} = \\widehat{A'AD} = 60^\\circ$. Độ dài đường chéo $AC'$ của hình hộp đã cho bằng bao nhiêu?<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D' có đường chéo AC'\">\n<polygon points=\"80,200 245,200 300,150 135,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"80,80 245,80 300,30 135,30\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"80\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"245\" y1=\"200\" x2=\"245\" y2=\"80\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"150\" x2=\"300\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"135\" y1=\"150\" x2=\"135\" y2=\"30\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"245\" y2=\"200\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"245\" y1=\"200\" x2=\"300\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"200\" x2=\"300\" y2=\"30\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<text x=\"62\" y=\"218\" font-size=\"16\">A</text><text x=\"248\" y=\"218\" font-size=\"16\">B</text>\n<text x=\"306\" y=\"156\" font-size=\"16\">C</text><text x=\"112\" y=\"146\" font-size=\"16\">D</text>\n<text x=\"56\" y=\"78\" font-size=\"16\">A′</text><text x=\"248\" y=\"78\" font-size=\"16\">B′</text>\n<text x=\"306\" y=\"34\" font-size=\"16\">C′</text><text x=\"112\" y=\"26\" font-size=\"16\">D′</text>\n</svg></div>",
        "dapAn": "7",
        "giaiThich": "Theo quy tắc hình hộp $\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$. Vì đáy là hình chữ nhật nên $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$; ngoài ra $\\overrightarrow{AB} \\cdot \\overrightarrow{AA'} = 2 \\cdot 4 \\cdot \\cos 60^\\circ = 4$ và $\\overrightarrow{AD} \\cdot \\overrightarrow{AA'} = 3 \\cdot 4 \\cdot \\cos 60^\\circ = 6$. Do đó $AC'^2 = 2^2 + 3^2 + 4^2 + 2(0 + 4 + 6) = 49$, suy ra $AC' = 7$."
      }
    ]
  },
  // ===== Đề cuối HK1 Toán 12 – Sở GD&ĐT Phú Thọ (mã 1201) =====
  {
    "id": "phu-tho-1201",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Phú Thọ (mã 1201)",
    "moTa": "Sở GD&ĐT Phú Thọ · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 1201",
    "thoiGianPhut": 60,
    "pdfDe": "",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $A(3;\\ -2;\\ 1)$ trên mặt phẳng $(Oxy)$ có tọa độ là",
        "options": [
          "$(0;\\ -2;\\ 1)$",
          "$(3;\\ -2;\\ 0)$",
          "$(3;\\ 0;\\ 1)$",
          "$(0;\\ 0;\\ 1)$"
        ],
        "answer": 1,
        "giaiThich": "Mặt phẳng $(Oxy)$ gồm các điểm có cao độ bằng $0$; hình chiếu giữ nguyên hoành độ, tung độ và thay cao độ bằng $0$, được $(3;\\ -2;\\ 0)$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "diem": 0.35,
        "q": "Một mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 19$ và tứ phân vị thứ ba $Q_3 = 28$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm đó bằng",
        "options": [
          "$\\Delta_Q = 47$",
          "$\\Delta_Q = 4{,}5$",
          "$\\Delta_Q = -9$",
          "$\\Delta_Q = 9$"
        ],
        "answer": 3,
        "giaiThich": "Khoảng tứ phân vị là hiệu của tứ phân vị thứ ba và thứ nhất: $\\Delta_Q = Q_3 - Q_1 = 28 - 19 = 9$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "diem": 0.35,
        "q": "Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 2x^3 + 3x^2 - 12x - 3$ trên đoạn $[-3;\\ 2]$. Giá trị của biểu thức $M + m$ bằng",
        "options": [
          "$5$",
          "$7$",
          "$6$",
          "$8$"
        ],
        "answer": 1,
        "giaiThich": "$y' = 6x^2 + 6x - 12 = 6(x + 2)(x - 1)$ bằng $0$ tại $x = -2$ và $x = 1$, đều thuộc đoạn $[-3;\\ 2]$. So sánh $y(-3) = 6$, $y(-2) = 17$, $y(1) = -10$, $y(2) = 1$ được $M = 17$, $m = -10$, nên $M + m = 7$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hình lập phương $ABCD.EFGH$ (tham khảo hình vẽ). Góc giữa hai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{EH}$ bằng<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.EFGH, vectơ AC và vectơ EH\">\n<polygon points=\"70,215 235,215 290,165 125,165\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,85 235,85 290,35 125,35\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"70\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"235\" y1=\"215\" x2=\"235\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"290\" y1=\"165\" x2=\"290\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"125\" y1=\"165\" x2=\"125\" y2=\"35\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"215\" x2=\"235\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"235\" y1=\"215\" x2=\"290\" y2=\"165\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"125\" y1=\"165\" x2=\"228\" y2=\"212\" stroke=\"#b91c1c\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<polygon points=\"235,215 220,214 227,204\" fill=\"#b91c1c\"/>\n<line x1=\"125\" y1=\"35\" x2=\"282\" y2=\"35\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<polygon points=\"290,35 276,30 276,40\" fill=\"#b91c1c\"/>\n<text x=\"108\" y=\"162\" font-size=\"16\">A</text><text x=\"52\" y=\"232\" font-size=\"16\">B</text>\n<text x=\"240\" y=\"234\" font-size=\"16\">C</text><text x=\"296\" y=\"168\" font-size=\"16\">D</text>\n<text x=\"108\" y=\"32\" font-size=\"16\">E</text><text x=\"50\" y=\"82\" font-size=\"16\">F</text>\n<text x=\"240\" y=\"82\" font-size=\"16\">G</text><text x=\"296\" y=\"32\" font-size=\"16\">H</text>\n</svg></div>",
        "options": [
          "$60^\\circ$",
          "$90^\\circ$",
          "$135^\\circ$",
          "$45^\\circ$"
        ],
        "answer": 3,
        "giaiThich": "Trong hình lập phương, $\\overrightarrow{EH} = \\overrightarrow{AD}$ nên góc giữa $\\overrightarrow{AC}$ và $\\overrightarrow{EH}$ bằng góc $\\widehat{CAD}$. Vì $ABCD$ là hình vuông và $AC$ là đường chéo nên $\\widehat{CAD} = 45^\\circ$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2;\\ -1;\\ 3)$ và $\\vec{b} = (-1;\\ 4;\\ 2)$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng",
        "options": [
          "$12$",
          "$0$",
          "$-1$",
          "$-12$"
        ],
        "answer": 1,
        "giaiThich": "$\\vec{a} \\cdot \\vec{b} = 2 \\cdot (-1) + (-1) \\cdot 4 + 3 \\cdot 2 = -2 - 4 + 6 = 0$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-4;\\ 4]$ và có đồ thị là đường cong trong hình vẽ sau:<div class=\"fig\"><svg viewBox=\"0 0 360 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn từ âm 4 đến 4, cao nhất tại điểm âm 2, 3\">\n<line x1=\"15\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"180\" y1=\"12\" x2=\"180\" y2=\"258\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M40,210 C60,110 85,60 110,60 C140,60 165,150 185,175 C200,190 215,180 235,150 C255,120 270,120 285,120 C305,120 315,180 320,240\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"40\" y1=\"150\" x2=\"40\" y2=\"210\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"60\" x2=\"110\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"60\" x2=\"180\" y2=\"60\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"215\" y1=\"180\" x2=\"215\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"285\" y1=\"120\" x2=\"285\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"285\" y1=\"120\" x2=\"180\" y2=\"120\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"320\" y1=\"150\" x2=\"320\" y2=\"240\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"110\" cy=\"60\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"28\" y=\"142\" font-size=\"15\">-4</text><text x=\"100\" y=\"170\" font-size=\"15\">-2</text>\n<text x=\"162\" y=\"170\" font-size=\"15\">O</text><text x=\"210\" y=\"170\" font-size=\"15\">1</text>\n<text x=\"280\" y=\"170\" font-size=\"15\">3</text><text x=\"314\" y=\"142\" font-size=\"15\">4</text>\n<text x=\"188\" y=\"65\" font-size=\"15\">3</text><text x=\"188\" y=\"125\" font-size=\"15\">1</text>\n<text x=\"186\" y=\"186\" font-size=\"15\">-1</text><text x=\"186\" y=\"216\" font-size=\"15\">-2</text>\n<text x=\"186\" y=\"246\" font-size=\"15\">-3</text>\n<text x=\"336\" y=\"142\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"188\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Giá trị lớn nhất của hàm số đã cho trên đoạn $[-4;\\ 4]$ bằng",
        "options": [
          "$4$",
          "$1$",
          "$-2$",
          "$3$"
        ],
        "answer": 3,
        "giaiThich": "Điểm cao nhất của đồ thị trên đoạn $[-4;\\ 4]$ là $(-2;\\ 3)$, nên giá trị lớn nhất của hàm số bằng $3$, đạt tại $x = -2$."
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Tổng $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'}$ bằng vectơ nào sau đây?<div class=\"fig\"><svg viewBox=\"0 0 350 245\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\">\n<polygon points=\"110,215 240,215 305,150 175,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"45,105 175,105 240,40 110,40\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"110\" y1=\"215\" x2=\"45\" y2=\"105\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"215\" x2=\"175\" y2=\"105\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"305\" y1=\"150\" x2=\"240\" y2=\"40\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"175\" y1=\"150\" x2=\"110\" y2=\"40\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"215\" x2=\"240\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"215\" x2=\"305\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"158\" y=\"146\" font-size=\"16\">A</text><text x=\"96\" y=\"234\" font-size=\"16\">B</text>\n<text x=\"244\" y=\"234\" font-size=\"16\">C</text><text x=\"310\" y=\"154\" font-size=\"16\">D</text>\n<text x=\"92\" y=\"36\" font-size=\"16\">A′</text><text x=\"22\" y=\"102\" font-size=\"16\">B′</text>\n<text x=\"180\" y=\"102\" font-size=\"16\">C′</text><text x=\"246\" y=\"36\" font-size=\"16\">D′</text>\n</svg></div>",
        "options": [
          "$\\overrightarrow{BD'}$",
          "$\\overrightarrow{BD}$",
          "$\\overrightarrow{BA'}$",
          "$\\overrightarrow{BC'}$"
        ],
        "answer": 0,
        "giaiThich": "Ba vectơ $\\overrightarrow{BA}, \\overrightarrow{BC}, \\overrightarrow{BB'}$ là ba cạnh của hình hộp cùng xuất phát từ đỉnh $B$; theo quy tắc hình hộp, tổng của chúng là vectơ đường chéo $\\overrightarrow{BD'}$."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{u} = (4;\\ -4;\\ 2)$ bằng",
        "options": [
          "$\\sqrt{6}$",
          "$36$",
          "$6$",
          "$2$"
        ],
        "answer": 2,
        "giaiThich": "$|\\vec{u}| = \\sqrt{4^2 + (-4)^2 + 2^2} = \\sqrt{36} = 6$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "diem": 0.35,
        "q": "Bảng dưới đây thống kê chiều cao (đơn vị: cm) của $40$ học sinh lớp 12A như sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Chiều cao (cm)</th><td>[150; 155)</td><td>[155; 160)</td><td>[160; 165)</td><td>[165; 170)</td><td>[170; 175)</td></tr><tr><th>Số học sinh</th><td>4</td><td>10</td><td>16</td><td>7</td><td>3</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
        "options": [
          "$5$ cm",
          "$20$ cm",
          "$15$ cm",
          "$25$ cm"
        ],
        "answer": 3,
        "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng hiệu giữa đầu mút phải của nhóm cuối và đầu mút trái của nhóm đầu: $175 - 150 = 25$ cm."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "diem": 0.35,
        "q": "Đường cong trong hình vẽ sau là đồ thị của hàm số nào?<div class=\"fig\"><svg viewBox=\"0 0 320 255\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có cực đại tại 0, 2 và cực tiểu tại 2, âm 2\">\n<line x1=\"15\" y1=\"110\" x2=\"308\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M55,240 C72,130 88,36 110,30 C136,24 162,92 186,150 C200,180 210,190 221,185 C246,172 266,80 286,18\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"210\" y1=\"190\" x2=\"210\" y2=\"110\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"190\" x2=\"210\" y2=\"190\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"110\" cy=\"30\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"210\" cy=\"190\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"92\" y=\"130\" font-size=\"15\">O</text><text x=\"204\" y=\"130\" font-size=\"15\">2</text>\n<text x=\"88\" y=\"36\" font-size=\"15\">2</text><text x=\"80\" y=\"196\" font-size=\"15\">-2</text>\n<text x=\"298\" y=\"102\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"118\" y=\"22\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = -x^3 + 3x^2 + 2$",
          "$y = x^2 + 3x + 2$",
          "$y = -x^3 + 3x^2 - 2$",
          "$y = x^3 - 3x^2 + 2$"
        ],
        "answer": 3,
        "giaiThich": "Đồ thị là của hàm bậc ba với hệ số của $x^3$ dương (nhánh phải đi lên), có điểm cực đại $(0;\\ 2)$ và điểm cực tiểu $(2;\\ -2)$. Hàm số $y = x^3 - 3x^2 + 2$ có $y' = 3x(x - 2)$, $y(0) = 2$, $y(2) = -2$, khớp với hình vẽ."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hàm số $y = ax + b + \\dfrac{1}{x + c}$ $(a, b, c \\in \\mathbb{R},\\ a \\ne 0)$ có đồ thị là đường cong trong hình vẽ sau:<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số có tiệm cận đứng nằm bên trái trục tung và tiệm cận xiên đi lên cắt trục tung tại điểm dương\">\n<line x1=\"15\" y1=\"190\" x2=\"330\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"200\" y1=\"12\" x2=\"200\" y2=\"268\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"165\" y1=\"12\" x2=\"165\" y2=\"268\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"45\" y1=\"265\" x2=\"325\" y2=\"25\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M45,248 C92,214 140,198 157,214 C163,228 164,248 164,266\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M172,18 C175,78 186,104 212,107 C252,111 296,58 326,24\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"186\" y=\"210\" font-size=\"15\">O</text>\n<text x=\"320\" y=\"182\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"208\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Trong các số $a, b, c$ có tất cả bao nhiêu số dương?",
        "options": [
          "$1$",
          "$3$",
          "$0$",
          "$2$"
        ],
        "answer": 1,
        "giaiThich": "Đồ thị có tiệm cận đứng $x = -c$ và tiệm cận xiên $y = ax + b$. Tiệm cận đứng nằm bên trái trục $Oy$ nên $-c < 0$, tức $c > 0$. Tiệm cận xiên đi lên từ trái sang phải nên $a > 0$, và nó cắt trục $Oy$ tại điểm nằm phía trên trục $Ox$ nên $b > 0$. Vậy cả ba số $a, b, c$ đều dương."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = \\vec{i} - 3\\vec{j} + 5\\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là",
        "options": [
          "$\\vec{u} = (1;\\ -3;\\ 5)$",
          "$\\vec{u} = (1;\\ 3;\\ 5)$",
          "$\\vec{u} = (-3;\\ 1;\\ 5)$",
          "$\\vec{u} = (-1;\\ 3;\\ 5)$"
        ],
        "answer": 0,
        "giaiThich": "Vectơ $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ có tọa độ $(x;\\ y;\\ z)$; ở đây $x = 1$, $y = -3$, $z = 5$ nên $\\vec{u} = (1;\\ -3;\\ 5)$."
      },
      {
        "phan": "I",
        "so": 13,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình vẽ sau:<div class=\"fig\"><svg viewBox=\"0 0 330 255\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có cực tiểu tại âm 1, âm 1 và cực đại tại 1, 3\">\n<line x1=\"15\" y1=\"160\" x2=\"318\" y2=\"160\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"10\" x2=\"170\" y2=\"242\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M72,22 C88,118 94,198 110,205 C140,212 170,118 200,60 C214,36 230,25 246,31 C276,41 296,132 306,218\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"110\" y1=\"205\" x2=\"110\" y2=\"160\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"205\" x2=\"170\" y2=\"205\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"230\" y1=\"28\" x2=\"230\" y2=\"160\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"170\" y1=\"28\" x2=\"230\" y2=\"28\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"110\" cy=\"205\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"230\" cy=\"28\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"98\" y=\"180\" font-size=\"15\">-1</text><text x=\"154\" y=\"180\" font-size=\"15\">O</text>\n<text x=\"224\" y=\"180\" font-size=\"15\">1</text><text x=\"178\" y=\"34\" font-size=\"15\">3</text>\n<text x=\"176\" y=\"211\" font-size=\"15\">-1</text>\n<text x=\"308\" y=\"152\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"178\" y=\"22\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
        "options": [
          "$(-\\infty;\\ -1)$",
          "$(1;\\ +\\infty)$",
          "$(-1;\\ 1)$",
          "$(-1;\\ 3)$"
        ],
        "answer": 2,
        "giaiThich": "Đồ thị đi xuống tới điểm cực tiểu tại $x = -1$, đi lên tới điểm cực đại tại $x = 1$ rồi đi xuống; vậy hàm số đồng biến trên khoảng $(-1;\\ 1)$."
      },
      {
        "phan": "I",
        "so": 14,
        "type": "mcq",
        "diem": 0.35,
        "q": "Một mẫu số liệu ghép nhóm có độ lệch chuẩn $s = 1{,}1$. Phương sai $s^2$ của mẫu số liệu ghép nhóm đó bằng",
        "options": [
          "$1{,}12$",
          "$0{,}121$",
          "$1{,}049$",
          "$1{,}21$"
        ],
        "answer": 3,
        "giaiThich": "Phương sai bằng bình phương của độ lệch chuẩn: $s^2 = 1{,}1^2 = 1{,}21$."
      },
      {
        "phan": "I",
        "so": 15,
        "type": "mcq",
        "diem": 0.35,
        "q": "Hàm số $y = x + \\dfrac{1}{x - 1}$ đồng biến trên khoảng nào dưới đây?",
        "options": [
          "$(-\\infty;\\ 1)$",
          "$(1;\\ +\\infty)$",
          "$(0;\\ 2)$",
          "$(2;\\ +\\infty)$"
        ],
        "answer": 3,
        "giaiThich": "Tập xác định là $\\mathbb{R} \\setminus \\{1\\}$ và $y' = 1 - \\dfrac{1}{(x - 1)^2} = \\dfrac{x(x - 2)}{(x - 1)^2}$. Ta có $y' > 0$ khi $x < 0$ hoặc $x > 2$, nên hàm số đồng biến trên $(-\\infty;\\ 0)$ và $(2;\\ +\\infty)$; trong các phương án chỉ có $(2;\\ +\\infty)$."
      },
      {
        "phan": "I",
        "so": 16,
        "type": "mcq",
        "diem": 0.35,
        "q": "Tiệm cận xiên của đồ thị hàm số $y = -x + 1 - \\dfrac{1}{x - 2}$ là đường thẳng có phương trình",
        "options": [
          "$y = x - 2$",
          "$y = x - 1$",
          "$y = -x + 2$",
          "$y = -x + 1$"
        ],
        "answer": 3,
        "giaiThich": "Hiệu $y - (-x + 1) = -\\dfrac{1}{x - 2}$ tiến tới $0$ khi $x \\to \\pm\\infty$, nên đường thẳng $y = -x + 1$ là tiệm cận xiên của đồ thị."
      },
      {
        "phan": "I",
        "so": 17,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$0$</td><td class=\"arrow\">↘</td><td>$-4$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Giá trị cực đại của hàm số đã cho bằng",
        "options": [
          "$-1$",
          "$0$",
          "$-4$",
          "$1$"
        ],
        "answer": 1,
        "giaiThich": "Qua $x = -1$, $f'(x)$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = -1$; giá trị cực đại tương ứng trong bảng biến thiên là $0$ (còn $-4$ là giá trị cực tiểu tại $x = 1$)."
      },
      {
        "phan": "I",
        "so": 18,
        "type": "mcq",
        "diem": 0.35,
        "q": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị là đường cong trong hình vẽ bên dưới. Đường tiệm cận ngang của đồ thị hàm số đã cho là<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 2 và tiệm cận ngang y bằng 1\">\n<line x1=\"15\" y1=\"170\" x2=\"330\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"130\" y1=\"12\" x2=\"130\" y2=\"258\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"200\" y1=\"12\" x2=\"200\" y2=\"258\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"25\" y1=\"125\" x2=\"325\" y2=\"125\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M25,152 C70,158 112,164 130,176 C152,190 186,216 196,256\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M208,22 C215,78 242,114 322,121\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"116\" y=\"190\" font-size=\"15\">O</text><text x=\"194\" y=\"190\" font-size=\"15\">2</text>\n<text x=\"112\" y=\"130\" font-size=\"15\">1</text>\n<text x=\"320\" y=\"162\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"138\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$x = 2$",
          "$x = 1$",
          "$y = 2$",
          "$y = 1$"
        ],
        "answer": 3,
        "giaiThich": "Khi $x \\to \\pm\\infty$, đồ thị tiến sát đường thẳng nằm ngang cắt trục $Oy$ tại điểm có tung độ $1$, nên tiệm cận ngang là $y = 1$ (còn $x = 2$ là tiệm cận đứng)."
      },
      {
        "phan": "I",
        "so": 19,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, cho hai điểm $M(-7;\\ 2;\\ 8)$ và $N(2;\\ 5;\\ 6)$. Tọa độ của vectơ $\\overrightarrow{MN}$ là",
        "options": [
          "$(-9;\\ -3;\\ 2)$",
          "$(9;\\ 3;\\ 2)$",
          "$(9;\\ 3;\\ -2)$",
          "$(-5;\\ 3;\\ -2)$"
        ],
        "answer": 2,
        "giaiThich": "$\\overrightarrow{MN} = (2 - (-7);\\ 5 - 2;\\ 6 - 8) = (9;\\ 3;\\ -2)$."
      },
      {
        "phan": "I",
        "so": 20,
        "type": "mcq",
        "diem": 0.35,
        "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (3;\\ -1;\\ 5)$ và $\\vec{b} = (2;\\ -1;\\ 3)$. Tọa độ của vectơ $\\vec{a} + 2\\vec{b}$ là",
        "options": [
          "$(5;\\ -2;\\ 8)$",
          "$(7;\\ 3;\\ 11)$",
          "$(-1;\\ 1;\\ -1)$",
          "$(7;\\ -3;\\ 11)$"
        ],
        "answer": 3,
        "giaiThich": "$2\\vec{b} = (4;\\ -2;\\ 6)$ nên $\\vec{a} + 2\\vec{b} = (3 + 4;\\ -1 - 2;\\ 5 + 6) = (7;\\ -3;\\ 11)$."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Một ngôi nhà gồm có phần mái nhà dạng hình chóp $S.A'B'C'D'$ và phần thân nhà dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có chiều rộng $AB = 6$ m, chiều dài $AD = 8$ m và chiều cao $AA' = 3$ m. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo tại tâm $I$ của trần nhà $A'B'C'D'$ và một camera giám sát gắn tại điểm $C'$.<div class=\"fig\"><svg viewBox=\"0 0 370 285\" class=\"svg-fig\" role=\"img\" aria-label=\"Ngôi nhà gồm thân hình hộp chữ nhật ABCD.A'B'C'D' và mái hình chóp S.A'B'C'D' trong hệ trục Oxyz, A trùng O, bóng đèn tại tâm trần nhà I, camera tại C'\">\n<polygon points=\"140,195 70,250 230,250 300,195\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"140,95 70,150 230,150 300,95\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"250\" x2=\"70\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"250\" x2=\"230\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"195\" x2=\"300\" y2=\"95\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"140\" y1=\"195\" x2=\"140\" y2=\"95\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"250\" x2=\"230\" y2=\"250\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"250\" x2=\"300\" y2=\"195\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"140\" y1=\"95\" x2=\"230\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"150\" x2=\"300\" y2=\"95\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"140,95 185,62 300,95 230,150 70,150\" fill=\"rgba(245,158,11,.10)\" stroke=\"none\"/>\n<line x1=\"185\" y1=\"62\" x2=\"140\" y2=\"95\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"62\" x2=\"70\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"62\" x2=\"230\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"62\" x2=\"300\" y2=\"95\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"62\" x2=\"185\" y2=\"122\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"185\" cy=\"122\" r=\"5\" fill=\"#f59e0b\" stroke=\"#b91c1c\"/>\n<circle cx=\"230\" cy=\"150\" r=\"4\" fill=\"#b91c1c\"/>\n<line x1=\"140\" y1=\"195\" x2=\"52\" y2=\"264\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"140\" y1=\"195\" x2=\"338\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"140\" y1=\"95\" x2=\"140\" y2=\"42\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<text x=\"118\" y=\"212\" font-size=\"15\">A ≡ O</text><text x=\"52\" y=\"248\" font-size=\"16\">B</text>\n<text x=\"234\" y=\"268\" font-size=\"16\">C</text><text x=\"306\" y=\"212\" font-size=\"16\">D</text>\n<text x=\"116\" y=\"94\" font-size=\"16\">A′</text><text x=\"44\" y=\"148\" font-size=\"16\">B′</text>\n<text x=\"236\" y=\"146\" font-size=\"16\">C′</text><text x=\"306\" y=\"94\" font-size=\"16\">D′</text>\n<text x=\"180\" y=\"54\" font-size=\"16\">S</text><text x=\"192\" y=\"120\" font-size=\"16\">I</text>\n<text x=\"92\" y=\"232\" font-size=\"14\">6 m</text><text x=\"212\" y=\"188\" font-size=\"14\">8 m</text>\n<text x=\"146\" y=\"150\" font-size=\"14\">3 m</text>\n<text x=\"42\" y=\"280\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"342\" y=\"190\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"146\" y=\"40\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>",
        "statements": [
          {
            "text": "Tọa độ của bóng đèn là $I(3;\\ 4;\\ 3)$.",
            "answer": true
          },
          {
            "text": "Người ta muốn kéo một đoạn dây điện từ vị trí $A(0;\\ 0;\\ 0)$ đến một ổ cắm $M$ nằm trên cạnh $DD'$ rồi kéo đến camera tại $C'$. Tổng chiều dài đoạn dây $AM + MC'$ ngắn nhất bằng $\\sqrt{206}$ m.",
            "answer": false
          },
          {
            "text": "Biết đỉnh $S(3;\\ 4;\\ 4)$. Khoảng cách từ đỉnh mái nhà $S$ đến camera gắn tại $C'$ bằng $3\\sqrt{3}$ m.",
            "answer": false
          },
          {
            "text": "Côsin của góc $\\widehat{A'SC'}$ bằng $-\\dfrac{12}{13}$.",
            "answer": true
          }
        ],
        "giaiThich": "Từ hình vẽ, $A \\equiv O$ và $B(6;\\ 0;\\ 0)$, $D(0;\\ 8;\\ 0)$, $A'(0;\\ 0;\\ 3)$, $D'(0;\\ 8;\\ 3)$, $C'(6;\\ 8;\\ 3)$. a) $I$ là tâm hình chữ nhật $A'B'C'D'$, tức trung điểm của $A'C'$, nên $I(3;\\ 4;\\ 3)$ — Đúng. b) Đặt $M(0;\\ 8;\\ m)$ với $0 \\le m \\le 3$; khi đó $AM + MC' = \\sqrt{8^2 + m^2} + \\sqrt{6^2 + (3 - m)^2}$. Trải hai mặt $ADD'A'$ và $DCC'D'$ lên cùng một mặt phẳng được hình chữ nhật $14 \\times 3$, nên tổng này nhỏ nhất bằng đường chéo $\\sqrt{14^2 + 3^2} = \\sqrt{205}$ m (đạt khi $m = \\dfrac{12}{7}$), không phải $\\sqrt{206}$ m — Sai. c) $SC' = \\sqrt{(6-3)^2 + (8-4)^2 + (3-4)^2} = \\sqrt{26}$ m, khác $3\\sqrt{3} = \\sqrt{27}$ m — Sai. d) $\\overrightarrow{SA'} = (-3;\\ -4;\\ -1)$ và $\\overrightarrow{SC'} = (3;\\ 4;\\ -1)$ cùng có độ dài $\\sqrt{26}$, nên $\\cos\\widehat{A'SC'} = \\dfrac{-9 - 16 + 1}{26} = -\\dfrac{12}{13}$ — Đúng."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Cho hàm số $y = f(x) = \\dfrac{x^2 - 2x + 2}{x - 1}$ có đồ thị $(C)$.",
        "statements": [
          {
            "text": "Đồ thị $(C)$ nhận điểm $I(1;\\ 0)$ làm tâm đối xứng.",
            "answer": true
          },
          {
            "text": "Giao điểm của đồ thị $(C)$ với trục tung là điểm $(0;\\ -2)$.",
            "answer": true
          },
          {
            "text": "Gọi $A, B$ là hai điểm cực trị của đồ thị $(C)$, khi đó diện tích của tam giác $OAB$ bằng $4$ (với $O$ là gốc tọa độ).",
            "answer": false
          },
          {
            "text": "Khoảng cách giữa hai điểm cực trị của đồ thị $(C)$ bằng $2\\sqrt{5}$.",
            "answer": true
          }
        ],
        "giaiThich": "Viết $f(x) = x - 1 + \\dfrac{1}{x - 1}$ thì $f'(x) = 1 - \\dfrac{1}{(x - 1)^2} = \\dfrac{x(x - 2)}{(x - 1)^2}$, bằng $0$ tại $x = 0$ và $x = 2$; hai điểm cực trị là $(0;\\ -2)$ và $(2;\\ 2)$. a) Tiệm cận đứng $x = 1$ và tiệm cận xiên $y = x - 1$ cắt nhau tại $I(1;\\ 0)$, và giao điểm hai đường tiệm cận là tâm đối xứng của đồ thị — Đúng. b) $f(0) = -2$ nên $(C)$ cắt trục tung tại $(0;\\ -2)$ — Đúng. c) Với $A(0;\\ -2)$, $B(2;\\ 2)$: lấy $OA = 2$ làm đáy, khoảng cách từ $B$ đến trục $Oy$ bằng $2$, nên $S_{OAB} = \\dfrac{1}{2} \\cdot 2 \\cdot 2 = 2$, không phải $4$ — Sai. d) Khoảng cách giữa hai điểm cực trị bằng $\\sqrt{(2 - 0)^2 + (2 + 2)^2} = \\sqrt{20} = 2\\sqrt{5}$ — Đúng."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Cho hình lăng trụ $ABC.A'B'C'$ có $AB = 4$ cm, $AC = 6$ cm, $AA' = 8$ cm, $\\widehat{BAC} = 60^\\circ$, $\\widehat{A'AC} = 90^\\circ$, $\\widehat{A'AB} = 120^\\circ$. Gọi $I$ là trung điểm của $BC$, $M$ và $N$ lần lượt là các điểm sao cho $\\overrightarrow{MA'} + 2\\overrightarrow{MI} = \\vec{0}$, $\\overrightarrow{NA} + 3\\overrightarrow{NC'} = \\vec{0}$. Độ dài đoạn thẳng $MN$ bằng bao nhiêu? (đơn vị tính là cm và chỉ làm tròn kết quả cuối cùng đến hàng phần mười)",
        "dapAn": "4,5",
        "giaiThich": "Đặt $\\vec{a} = \\overrightarrow{AB}$, $\\vec{b} = \\overrightarrow{AC}$, $\\vec{c} = \\overrightarrow{AA'}$; khi đó $|\\vec{a}| = 4$, $|\\vec{b}| = 6$, $|\\vec{c}| = 8$ và $\\vec{a} \\cdot \\vec{b} = 4 \\cdot 6 \\cos 60^\\circ = 12$, $\\vec{b} \\cdot \\vec{c} = 0$, $\\vec{a} \\cdot \\vec{c} = 4 \\cdot 8 \\cos 120^\\circ = -16$. Từ $\\overrightarrow{MA'} + 2\\overrightarrow{MI} = \\vec{0}$ và $I$ là trung điểm của $BC$ suy ra $\\overrightarrow{AM} = \\dfrac{1}{3}\\left(\\overrightarrow{AA'} + 2\\overrightarrow{AI}\\right) = \\dfrac{1}{3}(\\vec{a} + \\vec{b} + \\vec{c})$; từ $\\overrightarrow{NA} + 3\\overrightarrow{NC'} = \\vec{0}$ suy ra $\\overrightarrow{AN} = \\dfrac{3}{4}\\overrightarrow{AC'} = \\dfrac{3}{4}(\\vec{b} + \\vec{c})$. Do đó $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM} = \\dfrac{1}{12}(-4\\vec{a} + 5\\vec{b} + 5\\vec{c})$ và $MN^2 = \\dfrac{1}{144}\\left[16 \\cdot 16 + 25 \\cdot 36 + 25 \\cdot 64 - 40 \\cdot 12 - 40 \\cdot (-16)\\right] = \\dfrac{2916}{144} = 20{,}25$. Vậy $MN = 4{,}5$ cm."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Hai xã $A$ và $B$ cùng ở một bên bờ sông Đà, khoảng cách từ hai xã đó đến bờ sông lần lượt là $AA' = 2$ km, $BB' = 3$ km và người ta đo được khoảng cách $A'B' = 6$ km (tham khảo hình vẽ). Các kĩ sư muốn xây một trạm cung cấp nước sạch nằm bên bờ sông Đà tại vị trí điểm $M$ cho người dân hai xã. Biết chi phí để làm đường ống nước từ trạm nước sạch đến xã $A$ là $120$ triệu/1 km và từ trạm nước sạch đến xã $B$ là $100$ triệu/1 km. Tổng chi phí nhỏ nhất để làm đường ống nước từ trạm nước sạch đến hai xã $A$ và $B$ là bao nhiêu? (đơn vị tính là triệu đồng và chỉ làm tròn kết quả cuối cùng đến hàng đơn vị)<div class=\"fig\"><svg viewBox=\"0 0 370 255\" class=\"svg-fig\" role=\"img\" aria-label=\"Hai xã A và B cùng bên bờ sông Đà, A cách bờ 2 km, B cách bờ 3 km, hai chân đường vuông góc cách nhau 6 km, trạm nước tại M trên bờ sông\">\n<rect x=\"80\" y=\"190\" width=\"220\" height=\"26\" fill=\"rgba(47,109,179,.25)\" stroke=\"#2f6db3\"/>\n<line x1=\"80\" y1=\"190\" x2=\"80\" y2=\"108\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"190\" x2=\"300\" y2=\"68\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"108\" x2=\"152\" y2=\"190\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<line x1=\"152\" y1=\"190\" x2=\"300\" y2=\"68\" stroke=\"#b91c1c\" stroke-width=\"2.5\"/>\n<polyline points=\"80,176 94,176 94,190\" fill=\"none\" stroke=\"#334155\"/>\n<polyline points=\"300,176 286,176 286,190\" fill=\"none\" stroke=\"#334155\"/>\n<circle cx=\"80\" cy=\"108\" r=\"4\" fill=\"#16796f\"/><circle cx=\"300\" cy=\"68\" r=\"4\" fill=\"#16796f\"/>\n<circle cx=\"152\" cy=\"190\" r=\"5\" fill=\"#b91c1c\"/>\n<text x=\"64\" y=\"104\" font-size=\"17\">A</text><text x=\"306\" y=\"64\" font-size=\"17\">B</text>\n<text x=\"56\" y=\"196\" font-size=\"16\">A′</text><text x=\"306\" y=\"196\" font-size=\"16\">B′</text>\n<text x=\"144\" y=\"180\" font-size=\"16\">M</text>\n<text x=\"30\" y=\"154\" font-size=\"14\">2 km</text><text x=\"308\" y=\"134\" font-size=\"14\">3 km</text>\n<text x=\"196\" y=\"208\" font-size=\"15\">Sông Đà</text>\n<line x1=\"80\" y1=\"234\" x2=\"300\" y2=\"234\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"80\" y1=\"228\" x2=\"80\" y2=\"240\" stroke=\"#334155\"/><line x1=\"300\" y1=\"228\" x2=\"300\" y2=\"240\" stroke=\"#334155\"/>\n<text x=\"172\" y=\"252\" font-size=\"14\">6 km</text>\n</svg></div>",
        "dapAn": "839",
        "giaiThich": "Đặt $A'M = x$ km với $0 \\le x \\le 6$; khi đó $MA = \\sqrt{x^2 + 2^2}$ và $MB = \\sqrt{(6 - x)^2 + 3^2}$, nên tổng chi phí là $f(x) = 120\\sqrt{x^2 + 4} + 100\\sqrt{(6 - x)^2 + 9}$ triệu đồng. Đạo hàm $f'(x) = \\dfrac{120x}{\\sqrt{x^2 + 4}} - \\dfrac{100(6 - x)}{\\sqrt{(6 - x)^2 + 9}}$ là hàm đồng biến trên $[0;\\ 6]$ (số hạng đầu tăng, số hạng bị trừ giảm) và đổi dấu từ âm sang dương tại nghiệm duy nhất $x_0 \\approx 1{,}84$ km, nên $f$ nhỏ nhất tại $x_0$. Giá trị nhỏ nhất $f(x_0) \\approx 839{,}0$ triệu đồng, làm tròn đến hàng đơn vị là $839$ triệu đồng."
      }
    ]
  },
  // ===== Đề cuối HK1 Toán 12 – Sở GD&ĐT Tuyên Quang (mã 1205) =====
  {
    "id": "tuyen-quang-1205",
    "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Tuyên Quang (mã 1205)",
    "moTa": "Sở GD&ĐT Tuyên Quang · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Mã đề 1205",
    "thoiGianPhut": 90,
    "pdfDe": "",
    "pdfDapAn": "",
    "questions": [
      {
        "phan": "I",
        "so": 1,
        "type": "mcq",
        "q": "Cho hình lập phương $ABCD.A'B'C'D'$. Vectơ nào sau đây cùng phương với vectơ $\\overrightarrow{AB}$?",
        "options": [
          "$\\overrightarrow{AC'}$",
          "$\\overrightarrow{D'C'}$",
          "$\\overrightarrow{D'D}$",
          "$\\overrightarrow{BC'}$"
        ],
        "answer": 1,
        "giaiThich": "Trong hình lập phương, cạnh $D'C'$ song song với cạnh $AB$ (thậm chí $\\overrightarrow{D'C'} = \\overrightarrow{AB}$) nên hai vectơ này cùng phương. Các vectơ còn lại có giá cắt hoặc vuông góc với đường thẳng $AB$."
      },
      {
        "phan": "I",
        "so": 2,
        "type": "mcq",
        "q": "Dữ liệu về tốc độ của $142$ xe ô tô lưu thông trên một đoạn đường cao tốc được trích xuất từ camera của cơ quan cảnh sát giao thông được cho trong bảng số liệu sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Tốc độ (km/h)</th><td>[60; 70)</td><td>[70; 80)</td><td>[80; 90)</td><td>[90; 100)</td><td>[100; 120)</td></tr><tr><th>Số xe</th><td>40</td><td>18</td><td>16</td><td>32</td><td>36</td></tr></table></div>Khoảng biến thiên của mẫu số liệu là",
        "options": [
          "$R = 70$",
          "$R = 60$",
          "$R = 90$",
          "$R = 50$"
        ],
        "answer": 1,
        "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng hiệu giữa đầu mút phải của nhóm cuối và đầu mút trái của nhóm đầu: $R = 120 - 60 = 60$ (km/h). Lưu ý nhóm cuối là $[100;\\ 120)$ chứ không phải $[100;\\ 110)$."
      },
      {
        "phan": "I",
        "so": 3,
        "type": "mcq",
        "q": "Một vườn thú ghi lại tuổi thọ (đơn vị: năm) của $24$ con hổ và thu được kết quả như sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Tuổi thọ</th><td>[14; 15)</td><td>[15; 16)</td><td>[16; 17)</td><td>[17; 18)</td><td>[18; 19)</td></tr><tr><th>Số con hổ</th><td>3</td><td>8</td><td>8</td><td>3</td><td>2</td></tr></table></div>Nhóm chứa tứ phân vị thứ nhất là",
        "options": [
          "$[14;\\ 15)$",
          "$[18;\\ 19)$",
          "$[17;\\ 18)$",
          "$[15;\\ 16)$"
        ],
        "answer": 3,
        "giaiThich": "Cỡ mẫu $n = 24$ nên $\\dfrac{n}{4} = 6$. Tần số tích lũy của nhóm $[14;\\ 15)$ là $3$, đến nhóm $[15;\\ 16)$ là $3 + 8 = 11 \\ge 6$, nên nhóm chứa tứ phân vị thứ nhất là $[15;\\ 16)$."
      },
      {
        "phan": "I",
        "so": 4,
        "type": "mcq",
        "q": "Trong không gian $Oxyz$, cho hai điểm $C(0;\\ 0;\\ 1)$ và $N(1;\\ 2;\\ 3)$. Tọa độ vectơ $\\overrightarrow{CN}$ là",
        "options": [
          "$(1;\\ 2;\\ 2)$",
          "$(1;\\ 2;\\ 0)$",
          "$(1;\\ 0;\\ 2)$",
          "$(0;\\ 2;\\ 2)$"
        ],
        "answer": 0,
        "giaiThich": "Lấy tọa độ điểm cuối trừ tọa độ điểm đầu: $\\overrightarrow{CN} = (1 - 0;\\ 2 - 0;\\ 3 - 1) = (1;\\ 2;\\ 2)$."
      },
      {
        "phan": "I",
        "so": 5,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-12;\\ 24]$ và có đồ thị như hình vẽ. Hàm số đạt giá trị nhỏ nhất trên đoạn $[-12;\\ 24]$ tại điểm<div class=\"fig\"><svg viewBox=\"0 0 360 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn từ âm 12 đến 24, điểm thấp nhất là 12, âm 24\">\n<line x1=\"15\" y1=\"110\" x2=\"345\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"150\" y1=\"15\" x2=\"150\" y2=\"258\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M66,80 C88,148 114,196 150,200 C170,200 185,186 192,170 L234,230 L318,110\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"66\" y1=\"80\" x2=\"150\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"66\" y1=\"80\" x2=\"66\" y2=\"110\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"192\" y1=\"110\" x2=\"192\" y2=\"170\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"170\" x2=\"192\" y2=\"170\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"234\" y1=\"110\" x2=\"234\" y2=\"230\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"230\" x2=\"234\" y2=\"230\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"234\" cy=\"230\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"48\" y=\"130\" font-size=\"15\">-12</text><text x=\"132\" y=\"130\" font-size=\"15\">O</text>\n<text x=\"186\" y=\"100\" font-size=\"15\">6</text><text x=\"224\" y=\"100\" font-size=\"15\">12</text>\n<text x=\"308\" y=\"100\" font-size=\"15\">24</text>\n<text x=\"158\" y=\"86\" font-size=\"15\">6</text><text x=\"112\" y=\"176\" font-size=\"15\">-12</text>\n<text x=\"112\" y=\"206\" font-size=\"15\">-18</text><text x=\"112\" y=\"236\" font-size=\"15\">-24</text>\n<text x=\"338\" y=\"102\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"158\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$x = 14$",
          "$x = 11$",
          "$x = 12$",
          "$x = 10$"
        ],
        "answer": 2,
        "giaiThich": "Trên đoạn $[-12;\\ 24]$, điểm thấp nhất của đồ thị là điểm $(12;\\ -24)$ nên hàm số đạt giá trị nhỏ nhất tại $x = 12$."
      },
      {
        "phan": "I",
        "so": 6,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có đồ thị như hình vẽ. Đường tiệm cận ngang của đồ thị hàm số là đường thẳng<div class=\"fig\"><svg viewBox=\"0 0 360 290\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số có tiệm cận ngang y bằng 8 và tiệm cận đứng x bằng 8\">\n<line x1=\"25\" y1=\"205\" x2=\"335\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"140\" y1=\"45\" x2=\"140\" y2=\"278\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"15\" y1=\"110\" x2=\"350\" y2=\"110\" stroke=\"#94a3b8\" stroke-dasharray=\"6 5\"/>\n<line x1=\"240\" y1=\"55\" x2=\"240\" y2=\"278\" stroke=\"#94a3b8\" stroke-dasharray=\"6 5\"/>\n<path d=\"M35,103 C115,100 195,94 222,55 C230,40 234,25 236,12\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M247,275 C250,195 262,142 300,128 C318,122 335,120 348,119\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"122\" y=\"126\" font-size=\"15\">8</text><text x=\"122\" y=\"222\" font-size=\"15\">O</text>\n<text x=\"233\" y=\"222\" font-size=\"15\">8</text>\n<text x=\"338\" y=\"222\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"148\" y=\"42\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$x = 8$",
          "$y = 9$",
          "$y = 8$",
          "$x = 7$"
        ],
        "answer": 2,
        "giaiThich": "Khi $x \\to -\\infty$ và khi $x \\to +\\infty$, đồ thị đều tiến sát đường thẳng $y = 8$ nên đó là tiệm cận ngang. (Đường $x = 8$ là tiệm cận đứng.)"
      },
      {
        "phan": "I",
        "so": 7,
        "type": "mcq",
        "q": "Cho ba điểm phân biệt $D$, $F$ và $A$. Mệnh đề nào sau đây đúng?",
        "options": [
          "$\\overrightarrow{AD} + \\overrightarrow{DF} = \\overrightarrow{AF}$",
          "$\\overrightarrow{DF} + \\overrightarrow{AD} = \\overrightarrow{FA}$",
          "$\\overrightarrow{AF} = \\overrightarrow{DA} + \\overrightarrow{DF}$",
          "$\\overrightarrow{DF} + \\overrightarrow{FA} = \\overrightarrow{AD}$"
        ],
        "answer": 0,
        "giaiThich": "Theo quy tắc ba điểm, $\\overrightarrow{AD} + \\overrightarrow{DF} = \\overrightarrow{AF}$ (điểm cuối của vectơ thứ nhất trùng điểm đầu của vectơ thứ hai)."
      },
      {
        "phan": "I",
        "so": 8,
        "type": "mcq",
        "q": "Giá trị lớn nhất của hàm số $f(x) = x^3 - 3x^2$ trên đoạn $[-1;\\ 1]$ bằng",
        "options": [
          "$-2$",
          "$-4$",
          "$0$",
          "$3$"
        ],
        "answer": 2,
        "giaiThich": "$f'(x) = 3x^2 - 6x = 0$ tại $x = 0$ (thuộc đoạn) và $x = 2$ (loại). So sánh $f(-1) = -4$, $f(0) = 0$, $f(1) = -2$ được giá trị lớn nhất bằng $0$."
      },
      {
        "phan": "I",
        "so": 9,
        "type": "mcq",
        "q": "Cho hình chóp tứ giác $S.ABCD$. Số vectơ có điểm đầu là $S$ và điểm cuối là một trong các đỉnh còn lại của hình chóp là",
        "options": [
          "$4$",
          "$6$",
          "$3$",
          "$2$"
        ],
        "answer": 0,
        "giaiThich": "Các đỉnh còn lại là $A, B, C, D$ nên có $4$ vectơ: $\\overrightarrow{SA}, \\overrightarrow{SB}, \\overrightarrow{SC}, \\overrightarrow{SD}$."
      },
      {
        "phan": "I",
        "so": 10,
        "type": "mcq",
        "q": "Đồ thị hàm số $y = -2x^3 + 9x^2 - 2x + 6$ cắt trục tung tại điểm có tung độ bằng",
        "options": [
          "$8$",
          "$-6$",
          "$6$",
          "$7$"
        ],
        "answer": 2,
        "giaiThich": "Điểm cắt trục tung có hoành độ $x = 0$, thay vào được $y = 6$."
      },
      {
        "phan": "I",
        "so": 11,
        "type": "mcq",
        "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$7$</td><td></td><td>$9$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$0$</td><td class=\"arrow\">↘</td><td>$-3$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>Hàm số đồng biến trên khoảng nào dưới đây?",
        "options": [
          "$(-\\infty;\\ 9)$",
          "$(7;\\ 9)$",
          "$(7;\\ +\\infty)$",
          "$(-\\infty;\\ 7)$"
        ],
        "answer": 3,
        "giaiThich": "Từ bảng biến thiên, $y' > 0$ trên $(-\\infty;\\ 7)$ và trên $(9;\\ +\\infty)$ nên hàm số đồng biến trên $(-\\infty;\\ 7)$. Các khoảng còn lại đều chứa khoảng $(7;\\ 9)$ mà trên đó hàm số nghịch biến."
      },
      {
        "phan": "I",
        "so": 12,
        "type": "mcq",
        "q": "Đồ thị của hàm số nào dưới đây có đường cong như hình vẽ?<div class=\"fig\"><svg viewBox=\"0 0 360 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba có cực đại tại 1, 1, cực tiểu tại 3, âm 3, cắt trục tung tại âm 3\">\n<line x1=\"25\" y1=\"110\" x2=\"340\" y2=\"110\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"120\" y1=\"15\" x2=\"120\" y2=\"255\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M113,248 C122,175 140,82 165,75 C195,75 224,188 255,215 C286,215 306,138 321,52\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"120\" y1=\"75\" x2=\"165\" y2=\"75\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"165\" y1=\"75\" x2=\"165\" y2=\"110\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"255\" y1=\"110\" x2=\"255\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"120\" y1=\"215\" x2=\"255\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<circle cx=\"165\" cy=\"75\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"255\" cy=\"215\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"100\" y=\"130\" font-size=\"15\">O</text><text x=\"159\" y=\"130\" font-size=\"15\">1</text>\n<text x=\"249\" y=\"100\" font-size=\"15\">3</text><text x=\"102\" y=\"82\" font-size=\"15\">1</text>\n<text x=\"92\" y=\"222\" font-size=\"15\">-3</text>\n<text x=\"332\" y=\"102\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"128\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
        "options": [
          "$y = -x^3 + 6x^2 - 9x + 3$",
          "$y = \\dfrac{2x - 1}{x + 1}$",
          "$y = x^3 - 6x^2 + 9x - 3$",
          "$y = \\dfrac{x^2 - x + 2}{2x - 5}$"
        ],
        "answer": 2,
        "giaiThich": "Đường cong là đồ thị hàm bậc ba với hệ số của $x^3$ dương (nhánh phải đi lên), loại các phương án A, B, D. Kiểm tra lại: $y = x^3 - 6x^2 + 9x - 3$ có $y' = 3x^2 - 12x + 9 = 0$ tại $x = 1$ và $x = 3$, cho cực đại $(1;\\ 1)$, cực tiểu $(3;\\ -3)$ và cắt trục tung tại $-3$, khớp với hình vẽ."
      },
      {
        "phan": "II",
        "so": 1,
        "type": "tf",
        "q": "Trong hệ trục tọa độ $Oxyz$, cho hình hộp chữ nhật $OABC.EFGH$ (xem hình vẽ). Biết $O(0;\\ 0;\\ 0)$, $B(4;\\ 5;\\ 0)$ và $E(0;\\ 0;\\ 3)$. Khi đó:<div class=\"fig\"><svg viewBox=\"0 0 370 265\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật OABC.EFGH trong hệ trục Oxyz, B có tọa độ 4, 5, 0 và E có tọa độ 0, 0, 3\">\n<line x1=\"70\" y1=\"215\" x2=\"130\" y2=\"155\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"130\" y1=\"155\" x2=\"300\" y2=\"155\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"130\" y1=\"155\" x2=\"130\" y2=\"25\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,85 240,85 300,25 130,25\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"70\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"215\" x2=\"240\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"155\" x2=\"300\" y2=\"25\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"240\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"215\" x2=\"300\" y2=\"155\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"322\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"130\" y1=\"155\" x2=\"155\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"70\" y1=\"85\" x2=\"70\" y2=\"52\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<circle cx=\"70\" cy=\"215\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"240\" cy=\"215\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"300\" cy=\"155\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"130\" cy=\"155\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"70\" cy=\"85\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"240\" cy=\"85\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"300\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"130\" cy=\"25\" r=\"3.5\" fill=\"#334155\"/>\n<text x=\"38\" y=\"238\" font-size=\"15\">O(0; 0; 0)</text><text x=\"234\" y=\"238\" font-size=\"16\">A</text>\n<text x=\"306\" y=\"160\" font-size=\"15\">B(4; 5; 0)</text><text x=\"108\" y=\"160\" font-size=\"16\">C</text>\n<text x=\"2\" y=\"90\" font-size=\"15\">E(0; 0; 3)</text><text x=\"248\" y=\"90\" font-size=\"16\">F</text>\n<text x=\"308\" y=\"30\" font-size=\"16\">G</text><text x=\"122\" y=\"16\" font-size=\"16\">H</text>\n<text x=\"318\" y=\"200\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"160\" y=\"128\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"54\" y=\"52\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div>",
        "statements": [
          {
            "text": "$\\overrightarrow{EH} = \\overrightarrow{FG}$.",
            "answer": true
          },
          {
            "text": "$\\overrightarrow{OA} + \\overrightarrow{OE} + \\overrightarrow{OC} = \\overrightarrow{OG}$.",
            "answer": true
          },
          {
            "text": "Độ dài $EB$ bằng $50$.",
            "answer": false
          },
          {
            "text": "Góc giữa hai vectơ $\\overrightarrow{EA}$ và $\\overrightarrow{EB}$ bằng $60^\\circ$.",
            "answer": false
          }
        ],
        "giaiThich": "Từ hình vẽ, $A(4;\\ 0;\\ 0)$, $C(0;\\ 5;\\ 0)$, $F(4;\\ 0;\\ 3)$, $G(4;\\ 5;\\ 3)$, $H(0;\\ 5;\\ 3)$. a) $\\overrightarrow{EH} = (0;\\ 5;\\ 0) = \\overrightarrow{FG}$ — Đúng. b) Đây là quy tắc hình hộp: $\\overrightarrow{OA} + \\overrightarrow{OC} + \\overrightarrow{OE} = \\overrightarrow{OG}$ — Đúng. c) $EB = \\sqrt{4^2 + 5^2 + 3^2} = \\sqrt{50}$, không phải $50$ — Sai. d) $\\overrightarrow{EA} = (4;\\ 0;\\ -3)$, $\\overrightarrow{EB} = (4;\\ 5;\\ -3)$ nên $\\cos\\left(\\overrightarrow{EA}, \\overrightarrow{EB}\\right) = \\dfrac{16 + 0 + 9}{5\\sqrt{50}} = \\dfrac{\\sqrt{2}}{2}$, góc bằng $45^\\circ$ chứ không phải $60^\\circ$ — Sai."
      },
      {
        "phan": "II",
        "so": 2,
        "type": "tf",
        "q": "Cho hàm số $y = \\dfrac{ax^2 + bx + c}{x - 2}$ $(a \\ne 0)$ có bảng biến thiên như hình vẽ:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$2$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>||</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$1$</td><td class=\"arrow\">↘</td><td>$-\\infty$ || $+\\infty$</td><td class=\"arrow\">↘</td><td>$5$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr>\n</table></div>",
        "statements": [
          {
            "text": "Hàm số có giá trị cực tiểu bằng $5$.",
            "answer": true
          },
          {
            "text": "Đồ thị hàm số có đường tiệm cận đứng là $x = 2$.",
            "answer": true
          },
          {
            "text": "Hàm số nghịch biến trên khoảng $(1;\\ 3)$.",
            "answer": false
          },
          {
            "text": "$a + 2b + 3c = -4$.",
            "answer": true
          }
        ],
        "giaiThich": "a) Bảng biến thiên cho thấy hàm số đạt cực tiểu tại $x = 3$ với giá trị $5$ — Đúng. b) Hàm số không xác định tại $x = 2$ và $y \\to \\pm\\infty$ khi $x \\to 2$ nên tiệm cận đứng là $x = 2$ — Đúng. c) Hàm số không xác định tại $x = 2 \\in (1;\\ 3)$ nên chỉ nghịch biến trên từng khoảng $(1;\\ 2)$ và $(2;\\ 3)$, không nghịch biến trên cả khoảng $(1;\\ 3)$ — Sai. d) Viết $y = mx + n + \\dfrac{r}{x - 2}$ thì $y' = m - \\dfrac{r}{(x-2)^2}$; $y' = 0$ tại $x = 1$ và $x = 3$ cho $r = m$. Lại có $y(1) = n = 1$ và $y(3) = 3m + n + r = 5$ nên $m = r = 1$. Vậy $y = x + 1 + \\dfrac{1}{x - 2} = \\dfrac{x^2 - x - 1}{x - 2}$, tức $a = 1$, $b = -1$, $c = -1$ và $a + 2b + 3c = 1 - 2 - 3 = -4$ — Đúng."
      },
      {
        "phan": "III",
        "so": 1,
        "type": "short",
        "q": "Cho tứ diện đều $ABCD$ có cạnh bằng $1$. Tích vô hướng của hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ có giá trị bằng bao nhiêu?",
        "dapAn": "0,5",
        "giaiThich": "Tam giác $ABC$ đều nên góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng $60^\\circ$. Vậy $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos 60^\\circ = 1 \\cdot 1 \\cdot \\dfrac{1}{2} = 0{,}5$."
      },
      {
        "phan": "III",
        "so": 2,
        "type": "short",
        "q": "Sau khi uống một liều thuốc, nồng độ thuốc trong máu của bệnh nhân sau $t$ giờ được mô hình hóa bởi công thức $C(t) = 10te^{-\\frac{t}{2}}$ (mg/L), $t \\ge 0$. Bệnh nhân uống liều thứ hai giống hệt sau liều đầu $a$ giờ và nồng độ thuốc trong máu bằng tổng nồng độ do hai liều tạo ra. Để tránh ngộ độc, nồng độ thuốc không được vượt quá $10$ mg/L tại bất kỳ thời điểm nào. Hỏi phải đợi ít nhất bao nhiêu giờ mới được uống liều thứ hai (làm tròn kết quả đến hàng phần mười)?",
        "dapAn": "4,6",
        "giaiThich": "Một liều đơn độc đạt nồng độ cao nhất tại $t = 2$ (vì $C'(t) = 10e^{-t/2}\\left(1 - \\dfrac{t}{2}\\right)$), giá trị $C(2) = \\dfrac{20}{e} \\approx 7{,}36 < 10$ nên liều đầu không gây ngộ độc. Sau liều thứ hai tại thời điểm $a$, nồng độ tổng là $g(t) = C(t) + C(t - a)$ với $t \\ge a$; khảo sát $g$ (đạo hàm và tính số) cho thấy giá trị lớn nhất của $g$ giảm dần khi $a$ tăng và bằng $10$ khi $a \\approx 4{,}58$. Kiểm tra: với $a = 4{,}5$ nồng độ tổng lớn nhất khoảng $10{,}08 > 10$ (chưa an toàn), với $a = 4{,}6$ khoảng $9{,}98 < 10$ (an toàn). Vậy phải đợi ít nhất khoảng $4{,}6$ giờ."
      },
      {
        "phan": "III",
        "so": 3,
        "type": "short",
        "q": "Trong không gian $Oxyz$, cho ba điểm $A(1;\\ 0;\\ -3)$, $B(3;\\ 2;\\ 1)$, $C(-1;\\ 4;\\ 2)$. Độ dài của vectơ $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{AC}$ bằng bao nhiêu (làm tròn kết quả đến hàng phần mười)?",
        "dapAn": "10,8",
        "giaiThich": "$\\overrightarrow{AB} = (2;\\ 2;\\ 4)$ và $\\overrightarrow{AC} = (-2;\\ 4;\\ 5)$ nên $\\vec{u} = (0;\\ 6;\\ 9)$. Vậy $|\\vec{u}| = \\sqrt{0^2 + 6^2 + 9^2} = \\sqrt{117} \\approx 10{,}8$."
      },
      {
        "phan": "III",
        "so": 4,
        "type": "short",
        "q": "Cho hình lăng trụ $ABC.A'B'C'$. Gọi $O$ là giao điểm của $AB'$ và $A'B$, $M$ là trung điểm của $A'B'$ (như hình vẽ). Biết $\\overrightarrow{C'C} = k\\overrightarrow{OM}$, $k \\in \\mathbb{R}$. Giá trị của $k$ bằng bao nhiêu?<div class=\"fig\"><svg viewBox=\"0 0 370 315\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lăng trụ ABC.A'B'C', O là giao điểm của AB' và A'B, M là trung điểm của A'B'\">\n<line x1=\"70\" y1=\"215\" x2=\"300\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"70,35 185,105 300,35\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"35\" x2=\"70\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"105\" x2=\"185\" y2=\"285\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"35\" x2=\"300\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"185\" y2=\"285\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"185\" y1=\"285\" x2=\"300\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"215\" x2=\"185\" y2=\"105\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"35\" x2=\"185\" y2=\"285\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<line x1=\"128\" y1=\"70\" x2=\"128\" y2=\"160\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<circle cx=\"70\" cy=\"35\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"185\" cy=\"105\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"300\" cy=\"35\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"70\" cy=\"215\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"185\" cy=\"285\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"300\" cy=\"215\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"128\" cy=\"70\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"128\" cy=\"160\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"42\" y=\"32\" font-size=\"16\">A′</text><text x=\"192\" y=\"110\" font-size=\"16\">B′</text>\n<text x=\"308\" y=\"32\" font-size=\"16\">C′</text><text x=\"48\" y=\"222\" font-size=\"16\">A</text>\n<text x=\"178\" y=\"306\" font-size=\"16\">B</text><text x=\"308\" y=\"222\" font-size=\"16\">C</text>\n<text x=\"108\" y=\"62\" font-size=\"16\">M</text><text x=\"104\" y=\"166\" font-size=\"16\">O</text>\n</svg></div>",
        "dapAn": "-2",
        "giaiThich": "Đặt $\\overrightarrow{AB} = \\vec{b}$ và $\\overrightarrow{AA'} = \\vec{h}$. Khi đó $\\overrightarrow{C'C} = -\\vec{h}$. Điểm $O$ là trung điểm của $AB'$ nên $\\overrightarrow{AO} = \\dfrac{1}{2}\\left(\\vec{b} + \\vec{h}\\right)$; điểm $M$ là trung điểm của $A'B'$ nên $\\overrightarrow{AM} = \\vec{h} + \\dfrac{1}{2}\\vec{b}$. Suy ra $\\overrightarrow{OM} = \\overrightarrow{AM} - \\overrightarrow{AO} = \\dfrac{1}{2}\\vec{h}$, do đó $\\overrightarrow{C'C} = -2\\overrightarrow{OM}$ và $k = -2$."
      },
      {
        "phan": "IV",
        "so": 1,
        "type": "essay",
        "q": "Trong không gian $Oxyz$, cho ba điểm không thẳng hàng $A(2;\\ -1;\\ 3)$, $B(1;\\ 2;\\ -1)$ và $C(-4;\\ 3;\\ 2)$. Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.",
        "dapAn": "$D(-3;\\ 0;\\ 6)$",
        "giaiThich": "$ABCD$ là hình bình hành khi $\\overrightarrow{AD} = \\overrightarrow{BC}$. Ta có $\\overrightarrow{BC} = (-4 - 1;\\ 3 - 2;\\ 2 - (-1)) = (-5;\\ 1;\\ 3)$. Gọi $D(x;\\ y;\\ z)$ thì $\\overrightarrow{AD} = (x - 2;\\ y + 1;\\ z - 3)$; đồng nhất hai vectơ được $x = -3$, $y = 0$, $z = 6$. Vậy $D(-3;\\ 0;\\ 6)$."
      },
      {
        "phan": "IV",
        "so": 2,
        "type": "essay",
        "q": "Một nhà kho dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ có chiều dài $AB = 6$ m, chiều rộng $AD = 4$ m và chiều cao $AA' = 4$ m. Chọn hệ trục tọa độ $Oxyz$ như hình vẽ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo tại tâm $I$ của trần nhà $A'B'C'D'$ và một camera giám sát gắn tại trung điểm $K$ của cạnh $CC'$.<div class=\"fig\"><svg viewBox=\"0 0 380 290\" class=\"svg-fig\" role=\"img\" aria-label=\"Nhà kho hình hộp chữ nhật ABCD.A'B'C'D' trong hệ trục Oxyz với A trùng O, bóng đèn I ở tâm trần nhà, camera K ở trung điểm CC'\">\n<line x1=\"150\" y1=\"170\" x2=\"70\" y2=\"250\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"170\" x2=\"320\" y2=\"170\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"170\" x2=\"150\" y2=\"60\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"150,60 70,140 240,140 320,60\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"250\" x2=\"70\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"250\" x2=\"240\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"320\" y1=\"170\" x2=\"320\" y2=\"60\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"250\" x2=\"240\" y2=\"250\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"250\" x2=\"320\" y2=\"170\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"60\" x2=\"240\" y2=\"140\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<line x1=\"70\" y1=\"140\" x2=\"320\" y2=\"60\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<line x1=\"70\" y1=\"250\" x2=\"42\" y2=\"278\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"320\" y1=\"170\" x2=\"356\" y2=\"170\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"150\" y1=\"60\" x2=\"150\" y2=\"28\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<circle cx=\"150\" cy=\"170\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"70\" cy=\"250\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"240\" cy=\"250\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"320\" cy=\"170\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"150\" cy=\"60\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"70\" cy=\"140\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"240\" cy=\"140\" r=\"3.5\" fill=\"#334155\"/><circle cx=\"320\" cy=\"60\" r=\"3.5\" fill=\"#334155\"/>\n<circle cx=\"195\" cy=\"100\" r=\"5\" fill=\"#f59e0b\" stroke=\"#b91c1c\"/>\n<circle cx=\"240\" cy=\"195\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"92\" y=\"178\" font-size=\"15\">A ≡ O</text><text x=\"48\" y=\"256\" font-size=\"16\">B</text>\n<text x=\"232\" y=\"272\" font-size=\"16\">C</text><text x=\"324\" y=\"190\" font-size=\"16\">D</text>\n<text x=\"124\" y=\"62\" font-size=\"16\">A′</text><text x=\"42\" y=\"146\" font-size=\"16\">B′</text>\n<text x=\"246\" y=\"146\" font-size=\"16\">C′</text><text x=\"326\" y=\"56\" font-size=\"16\">D′</text>\n<text x=\"188\" y=\"90\" font-size=\"16\">I</text><text x=\"250\" y=\"200\" font-size=\"16\">K</text>\n<text x=\"30\" y=\"272\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"358\" y=\"162\" font-size=\"15\" font-style=\"italic\">y</text>\n<text x=\"158\" y=\"34\" font-size=\"15\" font-style=\"italic\">z</text>\n</svg></div><br>a) Tìm tọa độ của bóng đèn được treo tại điểm $I$.<br>b) Người ta muốn mắc hai đoạn dây điện đi thẳng từ vị trí ổ điện $M$ nằm trên mặt phẳng $(AA'B'B)$ đến vị trí bóng đèn treo tại $I$ và đến camera giám sát gắn tại $K$. Xác định tọa độ điểm $M$ để việc lắp đặt đó tốn ít dây điện nhất.",
        "dapAn": "a) $I(3;\\ 2;\\ 4)$; b) $M\\left(4;\\ 0;\\ \\dfrac{10}{3}\\right)$",
        "giaiThich": "Theo hình vẽ, $A \\equiv O$, $B$ thuộc tia $Ox$, $D$ thuộc tia $Oy$, $A'$ thuộc tia $Oz$ nên $A(0;\\ 0;\\ 0)$, $B(6;\\ 0;\\ 0)$, $D(0;\\ 4;\\ 0)$, $C(6;\\ 4;\\ 0)$, $A'(0;\\ 0;\\ 4)$, $B'(6;\\ 0;\\ 4)$, $C'(6;\\ 4;\\ 4)$, $D'(0;\\ 4;\\ 4)$ và $K$ là trung điểm của $CC'$ nên $K(6;\\ 4;\\ 2)$. a) $I$ là tâm của $A'B'C'D'$ nên là trung điểm của $A'C'$: $I\\left(\\dfrac{0 + 6}{2};\\ \\dfrac{0 + 4}{2};\\ 4\\right) = (3;\\ 2;\\ 4)$. b) Mặt phẳng $(AA'B'B)$ là mặt phẳng $y = 0$. Lấy $I'(3;\\ -2;\\ 4)$ đối xứng với $I$ qua mặt phẳng này; với mọi $M$ thuộc mặt phẳng, $MI = MI'$ nên $MI + MK = MI' + MK \\ge I'K$, dấu bằng khi $M$ là giao điểm của đoạn $I'K$ với mặt phẳng $y = 0$. Đường thẳng $I'K$ có phương trình tham số $(3 + 3t;\\ -2 + 6t;\\ 4 - 2t)$; cho $-2 + 6t = 0$ được $t = \\dfrac{1}{3}$, suy ra $M\\left(4;\\ 0;\\ \\dfrac{10}{3}\\right)$."
      },
      {
        "phan": "IV",
        "so": 3,
        "type": "essay",
        "q": "Một bác tài xế thống kê lại độ dài quãng đường (đơn vị: km) bác đã lái xe mỗi ngày trong một tháng ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Độ dài quãng đường (km)</th><td>[50; 100)</td><td>[100; 150)</td><td>[150; 200)</td><td>[200; 250)</td><td>[250; 300)</td></tr><tr><th>Số ngày</th><td>5</td><td>10</td><td>9</td><td>4</td><td>2</td></tr></table></div>Tính phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm trên.",
        "dapAn": "$s^2 = 3100$; $s \\approx 55{,}68$ (km)",
        "giaiThich": "Cỡ mẫu $n = 5 + 10 + 9 + 4 + 2 = 30$. Giá trị đại diện của các nhóm là $75;\\ 125;\\ 175;\\ 225;\\ 275$ (km). Số trung bình $\\overline{x} = \\dfrac{5 \\cdot 75 + 10 \\cdot 125 + 9 \\cdot 175 + 4 \\cdot 225 + 2 \\cdot 275}{30} = 155$ (km). Phương sai $s^2 = \\dfrac{1}{30}\\left[5(75 - 155)^2 + 10(125 - 155)^2 + 9(175 - 155)^2 + 4(225 - 155)^2 + 2(275 - 155)^2\\right] = \\dfrac{93000}{30} = 3100$. Độ lệch chuẩn $s = \\sqrt{3100} \\approx 55{,}68$ (km)."
      }
    ]
  },
{
  "id": "lam-dong-0132",
  "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Lâm Đồng (mã 0132)",
  "moTa": "Sở GD&ĐT Lâm Đồng · Kiểm tra cuối học kỳ I, năm học 2026–2027 · Ngày kiểm tra 28/12/2026 · Mã đề 0132 · Đề gốc: Phần I trắc nghiệm 8,0 điểm (12 câu nhiều lựa chọn 3,0 điểm, 3 câu đúng/sai 3,0 điểm, 4 câu trả lời ngắn 2,0 điểm), Phần II tự luận 3 câu 2,0 điểm; trên web tách thành Phần I/II/III/IV để chấm tự động phần trắc nghiệm (8,0 điểm), tự luận giáo viên chấm.",
  "nhom": "thpt",
  "thoiGianPhut": 90,
  "pdfDe": "lam-dong-0132-de.pdf",
  "pdfDapAn": "",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-2;\\ 4]$ và có đồ thị như hình vẽ bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn [-2;4]\">\n<line x1=\"30\" y1=\"180\" x2=\"325\" y2=\"180\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"140\" y1=\"255\" x2=\"140\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M140,22 L134,32 M140,22 L146,32\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M323,180 L313,174 M323,180 L313,186\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"70\" y1=\"180\" x2=\"70\" y2=\"238\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"70\" y1=\"238\" x2=\"140\" y2=\"238\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"210\" y1=\"180\" x2=\"210\" y2=\"160\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"140\" y1=\"160\" x2=\"210\" y2=\"160\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"280\" y1=\"180\" x2=\"280\" y2=\"55\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"140\" y1=\"55\" x2=\"280\" y2=\"55\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<path d=\"M70,238 C82,190 105,140 140,138 C168,137 185,160 210,160 C240,160 262,120 280,55\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"58\" y=\"172\" font-size=\"15\">-2</text><text x=\"146\" y=\"196\" font-size=\"15\">O</text>\n<text x=\"204\" y=\"196\" font-size=\"15\">2</text><text x=\"274\" y=\"196\" font-size=\"15\">4</text>\n<text x=\"118\" y=\"166\" font-size=\"15\">1</text><text x=\"118\" y=\"143\" font-size=\"15\">2</text>\n<text x=\"120\" y=\"60\" font-size=\"15\">6</text><text x=\"146\" y=\"243\" font-size=\"15\">-3</text>\n<text x=\"312\" y=\"170\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"148\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Giá trị nhỏ nhất của hàm số trên đoạn $[-2;\\ 4]$ bằng",
      "options": [
        "$2$",
        "$6$",
        "$-2$",
        "$-3$"
      ],
      "answer": 3,
      "giaiThich": "Trên đoạn $[-2;\\ 4]$, điểm thấp nhất của đồ thị là điểm $(-2;\\ -3)$ nên $\\min\\limits_{[-2;\\,4]} f(x) = f(-2) = -3$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Tiệm cận xiên của đồ thị hàm số $y = -x + 3 + \\dfrac{1}{x-1}$ là đường thẳng có phương trình",
      "options": [
        "$y = x - 3$",
        "$y = -x + 2$",
        "$y = x - 1$",
        "$y = -x + 3$"
      ],
      "answer": 3,
      "giaiThich": "Khi $|x| \\to +\\infty$ thì $\\dfrac{1}{x-1} \\to 0$, tức là hiệu $y - (-x+3)$ tiến tới $0$. Vậy tiệm cận xiên là đường thẳng $y = -x + 3$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(4;\\ -3;\\ 2)$ trên mặt phẳng $(Oxz)$ có tọa độ là",
      "options": [
        "$(4;\\ -3;\\ 0)$",
        "$(4;\\ 3;\\ 2)$",
        "$(4;\\ 0;\\ 2)$",
        "$(0;\\ -3;\\ 0)$"
      ],
      "answer": 2,
      "giaiThich": "Hình chiếu vuông góc lên mặt phẳng $(Oxz)$ giữ nguyên hoành độ và cao độ, tung độ bằng $0$, nên điểm cần tìm là $(4;\\ 0;\\ 2)$."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Đường cong trong hình vẽ bên dưới là đồ thị của hàm số nào sau đây?<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba\">\n<line x1=\"25\" y1=\"125\" x2=\"325\" y2=\"125\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"185\" y1=\"245\" x2=\"185\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M185,22 L179,32 M185,22 L191,32\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M323,125 L313,119 M323,125 L313,131\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M78,245 C95,150 115,55 150,52 C178,50 192,110 205,150 C220,195 245,205 262,185 C282,162 295,90 308,25\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"190\" y=\"143\" font-size=\"15\">O</text>\n<text x=\"312\" y=\"115\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"193\" y=\"28\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
      "options": [
        "$y = x^3 - 3x$",
        "$y = -x^3 - 3x$",
        "$y = \\dfrac{2x}{x-2}$",
        "$y = \\dfrac{x^2}{x+1}$"
      ],
      "answer": 0,
      "giaiThich": "Đường cong là đồ thị hàm bậc ba (không có tiệm cận), nhánh bên phải đi lên nên hệ số của $x^3$ dương và đồ thị đi qua gốc tọa độ. Chỉ hàm số $y = x^3 - 3x$ thỏa mãn."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ bên dưới).<div class=\"fig\"><svg viewBox=\"0 0 350 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\">\n<polygon points=\"55,95 205,95 300,45 150,45\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"55\" y1=\"95\" x2=\"30\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"205\" y1=\"95\" x2=\"180\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"300\" y1=\"45\" x2=\"275\" y2=\"165\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"45\" x2=\"125\" y2=\"165\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"30\" y1=\"215\" x2=\"180\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"180\" y1=\"215\" x2=\"275\" y2=\"165\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"275\" y1=\"165\" x2=\"125\" y2=\"165\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<line x1=\"125\" y1=\"165\" x2=\"30\" y2=\"215\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<text x=\"146\" y=\"36\" font-size=\"17\">A</text><text x=\"36\" y=\"90\" font-size=\"17\">B</text>\n<text x=\"208\" y=\"90\" font-size=\"17\">C</text><text x=\"304\" y=\"44\" font-size=\"17\">D</text>\n<text x=\"108\" y=\"162\" font-size=\"17\">A′</text><text x=\"12\" y=\"232\" font-size=\"17\">B′</text>\n<text x=\"180\" y=\"232\" font-size=\"17\">C′</text><text x=\"278\" y=\"162\" font-size=\"17\">D′</text>\n</svg></div>Khẳng định nào sau đây đúng?",
      "options": [
        "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$",
        "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{BD'}$",
        "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{CA'}$",
        "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{DB'}$"
      ],
      "answer": 0,
      "giaiThich": "Theo quy tắc hình hộp, ba vectơ $\\overrightarrow{AB}$, $\\overrightarrow{AD}$, $\\overrightarrow{AA'}$ có tổng bằng vectơ đường chéo $\\overrightarrow{AC'}$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho $\\vec{u} = (1;\\ 2;\\ 3)$. Tọa độ vectơ $5\\vec{u}$ là",
      "options": [
        "$(5;\\ 2;\\ 3)$",
        "$(5;\\ 10;\\ 3)$",
        "$(5;\\ 10;\\ 15)$",
        "$(2;\\ 2;\\ 6)$"
      ],
      "answer": 2,
      "giaiThich": "$5\\vec{u} = (5 \\cdot 1;\\ 5 \\cdot 2;\\ 5 \\cdot 3) = (5;\\ 10;\\ 15)$."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai điểm $A(-2;\\ 3;\\ 1)$ và $B(4;\\ -1;\\ 5)$. Tọa độ trung điểm của đoạn thẳng $AB$ là",
      "options": [
        "$(-3;\\ 2;\\ -2)$",
        "$(3;\\ -2;\\ 2)$",
        "$(1;\\ 1;\\ 3)$",
        "$(3;\\ -1;\\ 2)$"
      ],
      "answer": 2,
      "giaiThich": "Trung điểm của $AB$ có tọa độ $\\left(\\dfrac{-2+4}{2};\\ \\dfrac{3-1}{2};\\ \\dfrac{1+5}{2}\\right) = (1;\\ 1;\\ 3)$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2;\\ 2;\\ 3)$ và $\\vec{v} = (5;\\ 2;\\ 0)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng",
      "options": [
        "$6$",
        "$-6$",
        "$14$",
        "$-14$"
      ],
      "answer": 2,
      "giaiThich": "$\\vec{u} \\cdot \\vec{v} = 2 \\cdot 5 + 2 \\cdot 2 + 3 \\cdot 0 = 14$."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Trong không gian, cho ba điểm phân biệt $A$, $B$, $C$. Khẳng định nào sau đây đúng?",
      "options": [
        "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$",
        "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{CB}$",
        "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\vec{0}$",
        "$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{CA}$"
      ],
      "answer": 0,
      "giaiThich": "Theo quy tắc ba điểm, $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho $\\vec{u} = 2\\vec{i} - \\vec{j} + \\vec{k}$. Tọa độ vectơ $\\vec{u}$ là",
      "options": [
        "$(2;\\ -1;\\ -1)$",
        "$(2;\\ -1;\\ 1)$",
        "$(2;\\ 0;\\ -1)$",
        "$(0;\\ 2;\\ -1)$"
      ],
      "answer": 1,
      "giaiThich": "$\\vec{u} = 2\\vec{i} - 1\\vec{j} + 1\\vec{k}$ nên $\\vec{u} = (2;\\ -1;\\ 1)$."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Cho mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 13{,}5$ và tứ phân vị thứ ba $Q_3 = 24{,}8$. Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm đã cho bằng",
      "options": [
        "$12{,}3$",
        "$10{,}3$",
        "$38{,}1$",
        "$11{,}3$"
      ],
      "answer": 3,
      "giaiThich": "$\\Delta_Q = Q_3 - Q_1 = 24{,}8 - 13{,}5 = 11{,}3$."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Một mẫu số liệu ghép nhóm có phương sai bằng $12{,}25$. Độ lệch chuẩn của mẫu số liệu đó bằng",
      "options": [
        "$12{,}25$",
        "$3{,}05$",
        "$2{,}5$",
        "$3{,}5$"
      ],
      "answer": 3,
      "giaiThich": "Độ lệch chuẩn bằng căn bậc hai của phương sai: $s = \\sqrt{12{,}25} = 3{,}5$."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "diemY": 0.25,
      "q": "Cho hàm số $y = \\dfrac{2x-1}{x+1}$ có đồ thị $(C)$.",
      "statements": [
        {
          "text": "Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{-1\\}$.",
          "answer": true
        },
        {
          "text": "Đạo hàm của hàm số trên từng khoảng xác định là $y' = \\dfrac{1}{(x+1)^2}$.",
          "answer": false
        },
        {
          "text": "Hàm số đồng biến trên khoảng $(-\\infty;\\ +\\infty)$.",
          "answer": false
        },
        {
          "text": "Tâm đối xứng của đồ thị $(C)$ có tọa độ là $(-1;\\ 2)$.",
          "answer": true
        }
      ],
      "giaiThich": "<b>a) Đúng.</b> Hàm số xác định khi $x + 1 \\ne 0$, tức là $x \\ne -1$.<br><b>b) Sai.</b> $y' = \\dfrac{2(x+1) - (2x-1)}{(x+1)^2} = \\dfrac{3}{(x+1)^2}$.<br><b>c) Sai.</b> $y' > 0$ trên từng khoảng $(-\\infty;\\ -1)$ và $(-1;\\ +\\infty)$ nên hàm số đồng biến trên từng khoảng đó, nhưng hàm số không xác định tại $x = -1$ nên không thể nói đồng biến trên $(-\\infty;\\ +\\infty)$.<br><b>d) Đúng.</b> Đồ thị có tiệm cận đứng $x = -1$ và tiệm cận ngang $y = 2$; tâm đối xứng là giao điểm của hai đường tiệm cận, tức là điểm $(-1;\\ 2)$."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "diemY": 0.25,
      "q": "Một hợp tác xã cân ngẫu nhiên 40 quả bơ ở vườn M và 40 quả bơ ở vườn N (đơn vị: gam). Kết quả được thống kê lại theo bảng sau đây:<div class=\"fig\"><table class=\"data-table\"><tr><th>Khối lượng (gam)</th><td>[150; 170)</td><td>[170; 190)</td><td>[190; 210)</td><td>[210; 230)</td><td>[230; 250)</td></tr><tr><th>Số quả ở vườn M</th><td>3</td><td>14</td><td>12</td><td>8</td><td>3</td></tr><tr><th>Số quả ở vườn N</th><td>0</td><td>12</td><td>13</td><td>6</td><td>9</td></tr></table></div>",
      "statements": [
        {
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm ở vườn M bằng $100$.",
          "answer": true
        },
        {
          "text": "Giá trị đại diện của nhóm $[210;\\ 230)$ là $220$.",
          "answer": true
        },
        {
          "text": "Phương sai của mẫu số liệu ghép nhóm ở vườn M bằng $21{,}2$ (kết quả làm tròn đến hàng phần chục).",
          "answer": false
        },
        {
          "text": "Nếu so sánh theo độ lệch chuẩn thì khối lượng các quả bơ ở vườn M đồng đều hơn so với các quả bơ ở vườn N.",
          "answer": true
        }
      ],
      "giaiThich": "<b>a) Đúng.</b> Vườn M có quả ở nhóm đầu $[150;\\ 170)$ và nhóm cuối $[230;\\ 250)$ nên khoảng biến thiên là $R = 250 - 150 = 100$ (gam).<br><b>b) Đúng.</b> Giá trị đại diện của nhóm $[210;\\ 230)$ là $\\dfrac{210 + 230}{2} = 220$.<br><b>c) Sai.</b> Giá trị đại diện các nhóm là $160;\\ 180;\\ 200;\\ 220;\\ 240$. Số trung bình ở vườn M: $\\bar{x}_M = \\dfrac{3 \\cdot 160 + 14 \\cdot 180 + 12 \\cdot 200 + 8 \\cdot 220 + 3 \\cdot 240}{40} = 197$. Phương sai: $s_M^2 = \\dfrac{3 \\cdot 160^2 + 14 \\cdot 180^2 + 12 \\cdot 200^2 + 8 \\cdot 220^2 + 3 \\cdot 240^2}{40} - 197^2 = 451$. Số $21{,}2$ là độ lệch chuẩn $s_M = \\sqrt{451} \\approx 21{,}2$, không phải phương sai.<br><b>d) Đúng.</b> Ở vườn N: $\\bar{x}_N = \\dfrac{0 \\cdot 160 + 12 \\cdot 180 + 13 \\cdot 200 + 6 \\cdot 220 + 9 \\cdot 240}{40} = 206$ và $s_N^2 = \\dfrac{12 \\cdot 180^2 + 13 \\cdot 200^2 + 6 \\cdot 220^2 + 9 \\cdot 240^2}{40} - 206^2 = 504$, nên $s_N = \\sqrt{504} \\approx 22{,}4$. Vì $s_M \\approx 21{,}2 < 22{,}4 \\approx s_N$ nên khối lượng bơ ở vườn M đồng đều hơn."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "diemY": 0.25,
      "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ biết $A(1;\\ 0;\\ 2)$, $B(2;\\ 1;\\ 0)$, $C(0;\\ 2;\\ 1)$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AB} = (-1;\\ -1;\\ 2)$.",
          "answer": false
        },
        {
          "text": "Trọng tâm $G$ của tam giác $ABC$ có tọa độ là $(1;\\ 1;\\ 1)$.",
          "answer": true
        },
        {
          "text": "Nếu tứ giác $ABCD$ là hình bình hành thì tọa độ điểm $D$ là $(1;\\ -1;\\ 3)$.",
          "answer": false
        },
        {
          "text": "$\\cos\\widehat{BAC} = -\\dfrac{1}{2}$.",
          "answer": false
        }
      ],
      "giaiThich": "<b>a) Sai.</b> $\\overrightarrow{AB} = (2-1;\\ 1-0;\\ 0-2) = (1;\\ 1;\\ -2)$.<br><b>b) Đúng.</b> $G\\left(\\dfrac{1+2+0}{3};\\ \\dfrac{0+1+2}{3};\\ \\dfrac{2+0+1}{3}\\right) = (1;\\ 1;\\ 1)$.<br><b>c) Sai.</b> $ABCD$ là hình bình hành khi $\\overrightarrow{AD} = \\overrightarrow{BC} = (-2;\\ 1;\\ 1)$, suy ra $D = A + (-2;\\ 1;\\ 1) = (-1;\\ 1;\\ 3)$, không phải $(1;\\ -1;\\ 3)$.<br><b>d) Sai.</b> $\\overrightarrow{AB} = (1;\\ 1;\\ -2)$, $\\overrightarrow{AC} = (-1;\\ 2;\\ -1)$ nên $\\cos\\widehat{BAC} = \\dfrac{1 \\cdot (-1) + 1 \\cdot 2 + (-2) \\cdot (-1)}{\\sqrt{6} \\cdot \\sqrt{6}} = \\dfrac{3}{6} = \\dfrac{1}{2}$."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Trong không gian $Oxyz$ (đơn vị trên mỗi trục là mét), một con ong bay từ điểm $A(2;\\ 4;\\ 1)$ với vận tốc và hướng không đổi đến điểm $B(10;\\ 12;\\ 5)$ trong 5 giây. Nếu con ong tiếp tục giữ nguyên vận tốc và hướng bay thì sau 3 giây tiếp theo tọa độ của con ong là $M(a;\\ b;\\ c)$. Tính giá trị của biểu thức $2a + b + c$ (kết quả ghi dưới dạng số thập phân).",
      "dapAn": "53,8",
      "giaiThich": "$\\overrightarrow{AB} = (8;\\ 8;\\ 4)$. Trong 3 giây tiếp theo ong bay được $\\overrightarrow{BM} = \\dfrac{3}{5}\\overrightarrow{AB} = (4{,}8;\\ 4{,}8;\\ 2{,}4)$ nên $M(14{,}8;\\ 16{,}8;\\ 7{,}4)$. Vậy $2a + b + c = 2 \\cdot 14{,}8 + 16{,}8 + 7{,}4 = 53{,}8$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Tại một lâm trường, để đánh giá mức độ tăng trưởng của các cây xoan đào 6 năm tuổi, bác Hà đã đo chu vi thân (đơn vị: cm) của 53 cây và được số liệu trong bảng thống kê sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Chu vi (cm)</th><td>[40; 45)</td><td>[45; 50)</td><td>[50; 55)</td><td>[55; 60)</td><td>[60; 65)</td></tr><tr><th>Tần số</th><td>5</td><td>20</td><td>18</td><td>7</td><td>3</td></tr></table></div>Tính khoảng tứ phân vị (đơn vị: cm) của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).",
      "dapAn": "7,03",
      "giaiThich": "Cỡ mẫu $n = 53$; tần số tích lũy: $5;\\ 25;\\ 43;\\ 50;\\ 53$.<br>$\\dfrac{n}{4} = 13{,}25$, nhóm chứa $Q_1$ là $[45;\\ 50)$: $Q_1 = 45 + \\dfrac{13{,}25 - 5}{20} \\cdot 5 = 47{,}0625$.<br>$\\dfrac{3n}{4} = 39{,}75$, nhóm chứa $Q_3$ là $[50;\\ 55)$: $Q_3 = 50 + \\dfrac{39{,}75 - 25}{18} \\cdot 5 \\approx 54{,}0972$.<br>Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 \\approx 54{,}0972 - 47{,}0625 \\approx 7{,}03$ (cm)."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Trong một khu vực diễn tập cứu hộ, người ta thiết lập hệ trục tọa độ $Oxyz$ với mặt phẳng $(Oxy)$ trùng với mặt đất bằng phẳng, trục $Oz$ hướng thẳng đứng lên trên (đơn vị trên mỗi trục là mét). Một thiết bị bay không người lái làm nhiệm vụ cứu hộ, xuất phát từ vị trí $A(-10;\\ 20;\\ 30)$ phía trên trạm điều khiển và bay thẳng đều với vectơ vận tốc không đổi $\\vec{v} = (4;\\ -3;\\ 5)$ (đơn vị: m/s). Trên lộ trình bay có một cột phát sóng viễn thông cao tầng có đỉnh thu phát tín hiệu đặt tại vị trí $B(55;\\ -10;\\ 48)$. Tính khoảng cách ngắn nhất giữa thiết bị bay không người lái và đỉnh cột phát sóng $B$ trong suốt quá trình bay thẳng nói trên (kết quả làm tròn đến hàng phần chục của mét).",
      "dapAn": "39,7",
      "giaiThich": "Sau $t$ giây ($t \\ge 0$), thiết bị bay ở vị trí $M(-10 + 4t;\\ 20 - 3t;\\ 30 + 5t)$.<br>$BM^2 = (4t - 65)^2 + (30 - 3t)^2 + (5t - 18)^2 = 50t^2 - 880t + 5449 = 50(t - 8{,}8)^2 + 1577 \\ge 1577$.<br>Khoảng cách nhỏ nhất đạt tại $t = 8{,}8$ giây và bằng $\\sqrt{1577} \\approx 39{,}7$ (m)."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Một doanh nghiệp sản xuất độc quyền một loại sản phẩm. Giả sử khi sản xuất và bán hết $x$ sản phẩm đó ($0 < x < 3520$), giá bán của mỗi sản phẩm được cho bởi công thức $P(x) = 1760 - 0{,}5x$ (đơn vị: nghìn đồng) và tổng chi phí (đơn vị: nghìn đồng) doanh nghiệp chi ra là $C(x) = \\dfrac{1}{3}x^3 - \\dfrac{23}{4}x^2 + 410x + 2026$. Giả sử mức thuế phụ thu trên một đơn vị sản phẩm bán được là $t$ (đơn vị: nghìn đồng) ($0 < t < 3000$). Tìm mức thuế phụ thu $t$ (trên một đơn vị sản phẩm) sao cho nhà nước nhận được số tiền thuế phụ thu lớn nhất và doanh nghiệp cũng thu được lợi nhuận lớn nhất theo mức thuế phụ thu đó (kết quả làm tròn đến hàng đơn vị của nghìn đồng).",
      "dapAn": "988",
      "giaiThich": "Lợi nhuận của doanh nghiệp khi bán hết $x$ sản phẩm và nộp thuế phụ thu $t$ mỗi sản phẩm:<br>$L(x) = xP(x) - C(x) - tx = -\\dfrac{1}{3}x^3 + \\dfrac{21}{4}x^2 + (1350 - t)x - 2026$, nên $L'(x) = -x^2 + \\dfrac{21}{2}x + 1350 - t$.<br>Doanh nghiệp đạt lợi nhuận lớn nhất tại mức sản xuất $x$ thì $L'(x) = 0$, tức là $t = -x^2 + \\dfrac{21}{2}x + 1350$. Khi đó số tiền thuế nhà nước thu được là $T(x) = tx = -x^3 + \\dfrac{21}{2}x^2 + 1350x$ với $T'(x) = -3x^2 + 21x + 1350 = -3(x - 25)(x + 18)$.<br>$T'(x) > 0$ khi $0 < x < 25$ và $T'(x) < 0$ khi $x > 25$ nên $T(x)$ lớn nhất tại $x = 25$. Mức thuế tương ứng: $t = -25^2 + \\dfrac{21}{2} \\cdot 25 + 1350 = 987{,}5$ (nghìn đồng), thỏa mãn $0 < t < 3000$; với mức thuế này $L'(x) = -(x-25)(x+14{,}5)$ đổi dấu từ dương sang âm tại $x = 25$ nên lợi nhuận cũng lớn nhất tại $x = 25$.<br>Làm tròn đến hàng đơn vị: $t \\approx 988$ (nghìn đồng)."
    },
    {
      "phan": "IV",
      "so": 1,
      "type": "essay",
      "q": "<b>(0,75 điểm)</b> Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1;\\ 2;\\ 0)$ và $\\vec{v} = (1;\\ 0;\\ 1)$. Tính độ dài của vectơ $\\vec{u} + \\vec{v}$.",
      "dapAn": "$|\\vec{u} + \\vec{v}| = 3$",
      "giaiThich": "$\\vec{u} + \\vec{v} = (1 + 1;\\ 2 + 0;\\ 0 + 1) = (2;\\ 2;\\ 1)$ nên $|\\vec{u} + \\vec{v}| = \\sqrt{2^2 + 2^2 + 1^2} = \\sqrt{9} = 3$."
    },
    {
      "phan": "IV",
      "so": 2,
      "type": "essay",
      "q": "<b>(0,75 điểm)</b> Tìm giá trị cực đại và giá trị cực tiểu của hàm số $y = x^3 - 3x + 2$.",
      "dapAn": "Giá trị cực đại $y_{CĐ} = 4$ tại $x = -1$; giá trị cực tiểu $y_{CT} = 0$ tại $x = 1$",
      "giaiThich": "Tập xác định $D = \\mathbb{R}$; $y' = 3x^2 - 3 = 3(x-1)(x+1)$; $y' = 0 \\Leftrightarrow x = -1$ hoặc $x = 1$.<br>$y' > 0$ trên $(-\\infty;\\ -1)$ và $(1;\\ +\\infty)$, $y' < 0$ trên $(-1;\\ 1)$ nên hàm số đạt cực đại tại $x = -1$ với giá trị cực đại $y_{CĐ} = (-1)^3 - 3 \\cdot (-1) + 2 = 4$, đạt cực tiểu tại $x = 1$ với giá trị cực tiểu $y_{CT} = 1 - 3 + 2 = 0$."
    },
    {
      "phan": "IV",
      "so": 3,
      "type": "essay",
      "q": "<b>(0,5 điểm)</b> Nhân dịp Festival Hoa Đà Lạt năm 2026, bạn An mua một giỏ hoa được treo bởi ba sợi dây $SA$, $SB$, $SC$ có độ dài bằng nhau và đôi một vuông góc với nhau (tham khảo hình vẽ). Biết độ lớn của trọng lực $\\vec{P}$ tác dụng lên giỏ hoa được tính theo công thức $P = m \\cdot g$ với $m$ là khối lượng giỏ hoa (kg) và $g = 10$ m/s$^2$; giả sử khối lượng của các sợi dây không đáng kể và lực căng $\\vec{F_1}$, $\\vec{F_2}$, $\\vec{F_3}$ trên ba sợi dây có độ lớn bằng nhau và bằng $8\\sqrt{3}$ N. Tính khối lượng $m$ (kg) của giỏ hoa.<div class=\"fig\"><svg viewBox=\"0 0 340 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Giỏ hoa treo bởi ba sợi dây SA, SB, SC\">\n<rect x=\"105\" y=\"18\" width=\"130\" height=\"9\" fill=\"#94a3b8\" stroke=\"#334155\"/>\n<line x1=\"170\" y1=\"27\" x2=\"170\" y2=\"62\" stroke=\"#334155\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"62\" x2=\"70\" y2=\"155\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"62\" x2=\"185\" y2=\"175\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"170\" y1=\"62\" x2=\"275\" y2=\"150\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"155\" x2=\"275\" y2=\"150\" stroke=\"#64748b\" stroke-dasharray=\"5 5\"/>\n<path d=\"M62,155 L283,150 L252,225 L95,225 Z\" fill=\"rgba(82,183,136,.15)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<path d=\"M78,182 L268,178 M90,205 L258,202\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n<circle cx=\"170\" cy=\"62\" r=\"4\" fill=\"#b91c1c\"/>\n<text x=\"178\" y=\"60\" font-size=\"17\">S</text><text x=\"48\" y=\"155\" font-size=\"17\">A</text>\n<text x=\"188\" y=\"195\" font-size=\"17\">B</text><text x=\"282\" y=\"148\" font-size=\"17\">C</text>\n</svg></div>",
      "dapAn": "$m = 2{,}4$ kg",
      "giaiThich": "Giỏ hoa cân bằng nên hợp lực của ba lực căng cân bằng với trọng lực, do đó độ lớn của hợp lực bằng $P$.<br>Ba sợi dây đôi một vuông góc nên $\\vec{F_1}$, $\\vec{F_2}$, $\\vec{F_3}$ đôi một vuông góc, suy ra $|\\vec{F_1} + \\vec{F_2} + \\vec{F_3}|^2 = |\\vec{F_1}|^2 + |\\vec{F_2}|^2 + |\\vec{F_3}|^2 = 3 \\cdot (8\\sqrt{3})^2 = 576$.<br>Vậy $P = \\sqrt{576} = 24$ (N) và $m = \\dfrac{P}{g} = \\dfrac{24}{10} = 2{,}4$ (kg)."
    }
  ]
},
{
  "id": "can-tho-1004",
  "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT TP. Cần Thơ (mã 1004)",
  "moTa": "Sở GD&ĐT TP. Cần Thơ · Kiểm tra cuối học kỳ I lớp 12, năm học 2026–2027 · Mã đề 1004 · 12 câu trắc nghiệm nhiều phương án (3 điểm), 4 câu đúng/sai (4 điểm, thang chuẩn 0,1/0,25/0,5/1), 6 câu trả lời ngắn (3 điểm)",
  "nhom": "thpt",
  "thoiGianPhut": 90,
  "pdfDe": "can-tho-1004-de.pdf",
  "pdfDapAn": "",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Cho hình lập phương $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{B'C'}$ bằng<div class=\"fig\"><svg viewBox=\"0 0 330 250\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lập phương ABCD.A'B'C'D'\">\n<polygon points=\"90,190 230,190 275,145 135,145\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"90,60 230,60 275,15 135,15\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"190\" x2=\"90\" y2=\"60\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"190\" x2=\"230\" y2=\"60\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"275\" y1=\"145\" x2=\"275\" y2=\"15\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"135\" y1=\"145\" x2=\"135\" y2=\"15\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"90\" y1=\"190\" x2=\"230\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"230\" y1=\"190\" x2=\"275\" y2=\"145\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"70\" y=\"208\" font-size=\"17\">B′</text><text x=\"234\" y=\"208\" font-size=\"17\">C′</text>\n<text x=\"281\" y=\"152\" font-size=\"17\">D′</text><text x=\"112\" y=\"152\" font-size=\"17\">A′</text>\n<text x=\"68\" y=\"62\" font-size=\"17\">B</text><text x=\"234\" y=\"62\" font-size=\"17\">C</text>\n<text x=\"281\" y=\"20\" font-size=\"17\">D</text><text x=\"116\" y=\"20\" font-size=\"17\">A</text>\n</svg></div>",
      "options": [
        "$45^\\circ$",
        "$180^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$"
      ],
      "answer": 3,
      "giaiThich": "Trong hình lập phương, $\\overrightarrow{B'C'}=\\overrightarrow{AD}$ mà $AB\\perp AD$ (hai cạnh kề của mặt vuông $ABCD$) nên góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{B'C'}$ bằng $90^\\circ$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Cho tứ diện đều $ABCD$ có cạnh bằng $2$. Giá trị của $\\overrightarrow{AB}.\\overrightarrow{AC}$ bằng",
      "options": [
        "$0$",
        "$2$",
        "$4$",
        "$1$"
      ],
      "answer": 1,
      "giaiThich": "Tam giác $ABC$ đều cạnh $2$ nên $\\widehat{BAC}=60^\\circ$. Do đó $\\overrightarrow{AB}.\\overrightarrow{AC}=AB\\cdot AC\\cos60^\\circ=2\\cdot2\\cdot\\dfrac12=2$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng xét dấu đạo hàm $f'(x)$ như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n</table></div>Hàm số $y=f(x)$ nghịch biến trên khoảng nào sau đây?",
      "options": [
        "$(-2;0)$",
        "$(2;+\\infty)$",
        "$(-2;2)$",
        "$(-\\infty;-2)$"
      ],
      "answer": 3,
      "giaiThich": "Từ bảng xét dấu, $f'(x)<0$ trên $(-\\infty;-2)$ và $(0;2)$ nên hàm số nghịch biến trên $(-\\infty;-2)$; các khoảng còn lại đều chứa phần mà $f'(x)>0$."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Cho hình chóp tam giác $S.ABC$. Vectơ $\\overrightarrow{SA}+\\overrightarrow{AB}+\\overrightarrow{BC}$ bằng",
      "options": [
        "$\\overrightarrow{SC}$",
        "$\\vec{0}$",
        "$\\overrightarrow{SB}$",
        "$\\overrightarrow{SA}$"
      ],
      "answer": 0,
      "giaiThich": "Theo quy tắc ba điểm: $\\overrightarrow{SA}+\\overrightarrow{AB}=\\overrightarrow{SB}$, rồi $\\overrightarrow{SB}+\\overrightarrow{BC}=\\overrightarrow{SC}$."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Giá trị lớn nhất của hàm số $f(x)=x^3-3x^2-9x+2$ trên đoạn $[-2;4]$ bằng",
      "options": [
        "$-18$",
        "$-25$",
        "$7$",
        "$0$"
      ],
      "answer": 2,
      "giaiThich": "$f'(x)=3x^2-6x-9=0\\Leftrightarrow x=-1$ hoặc $x=3$. Tính $f(-2)=0$, $f(-1)=7$, $f(3)=-25$, $f(4)=-18$ nên giá trị lớn nhất trên $[-2;4]$ là $7$ tại $x=-1$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;4)$ và $B(3;2;-2)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là",
      "options": [
        "$(4;4;2)$",
        "$(3;4;-8)$",
        "$(2;2;1)$",
        "$(2;0;-6)$"
      ],
      "answer": 2,
      "giaiThich": "Trung điểm của $AB$ là $\\left(\\dfrac{1+3}{2};\\dfrac{2+2}{2};\\dfrac{4+(-2)}{2}\\right)=(2;2;1)$."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba, cực tiểu tại x=-1, cực đại tại x=1\">\n<line x1=\"20\" y1=\"130\" x2=\"325\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"170\" y1=\"250\" x2=\"170\" y2=\"12\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M78,18 C92,80 100,150 118,188 C132,214 150,196 170,158 C190,120 205,62 228,58 C252,54 268,120 282,242\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"118\" y1=\"130\" x2=\"118\" y2=\"196\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"228\" y1=\"130\" x2=\"228\" y2=\"58\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"118\" y1=\"196\" x2=\"170\" y2=\"196\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"228\" y1=\"58\" x2=\"170\" y2=\"58\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"104\" y=\"122\" font-size=\"15\">-1</text><text x=\"150\" y=\"148\" font-size=\"15\">O</text>\n<text x=\"222\" y=\"148\" font-size=\"15\">1</text><text x=\"176\" y=\"64\" font-size=\"15\">2</text>\n<text x=\"176\" y=\"202\" font-size=\"15\">-2</text>\n<text x=\"312\" y=\"122\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"178\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Hàm số đã cho đồng biến trên khoảng",
      "options": [
        "$(-\\infty;-1)$",
        "$(-1;+\\infty)$",
        "$(1;+\\infty)$",
        "$(-1;1)$"
      ],
      "answer": 3,
      "giaiThich": "Đồ thị đi xuống tới điểm cực tiểu tại $x=-1$, đi lên tới điểm cực đại tại $x=1$ rồi đi xuống, nên hàm số đồng biến trên khoảng $(-1;1)$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho $\\vec{a}=2\\vec{i}-\\vec{j}+\\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là",
      "options": [
        "$(2;-1;1)$",
        "$(-2;1;-1)$",
        "$(2;0;0)$",
        "$(2;-1;0)$"
      ],
      "answer": 0,
      "giaiThich": "Vectơ $\\vec{a}=2\\vec{i}-\\vec{j}+\\vec{k}$ có tọa độ là $(2;-1;1)$."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Tiền lương (triệu đồng/tháng) của các nhân viên công ty A được thống kê trong bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Tiền lương</th><td>[5; 8)</td><td>[8; 11)</td><td>[11; 14)</td><td>[14; 17)</td><td>[17; 20)</td></tr><tr><th>Số nhân viên</th><td>6</td><td>8</td><td>8</td><td>2</td><td>1</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        "$20$",
        "$15$",
        "$3$",
        "$12$"
      ],
      "answer": 1,
      "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $20-5=15$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho điểm $M(2;3;1)$. Hình chiếu vuông góc của điểm $M$ trên trục $Ox$ có tọa độ là",
      "options": [
        "$(-2;-3;-1)$",
        "$(0;3;0)$",
        "$(2;0;0)$",
        "$(0;0;1)$"
      ],
      "answer": 2,
      "giaiThich": "Hình chiếu vuông góc của $M(2;3;1)$ trên trục $Ox$ giữ nguyên hoành độ và cho hai tọa độ còn lại bằng $0$, tức là $(2;0;0)$."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Thống kê điểm trung bình môn Toán của học sinh lớp 12A được cho ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Điểm</th><td>[5; 6)</td><td>[6; 7)</td><td>[7; 8)</td><td>[8; 9)</td><td>[9; 10)</td></tr><tr><th>Số học sinh</th><td>3</td><td>8</td><td>15</td><td>11</td><td>5</td></tr></table></div>Phương sai của mẫu số liệu trên bằng (làm tròn kết quả đến hàng phần trăm)",
      "options": [
        "$1,09$",
        "$1,19$",
        "$2,19$",
        "$2,09$"
      ],
      "answer": 1,
      "giaiThich": "Giá trị đại diện các nhóm là $5,5;\\ 6,5;\\ 7,5;\\ 8,5;\\ 9,5$; cỡ mẫu $n=42$, số trung bình $\\bar{x}=\\dfrac{23}{3}$. Phương sai $s^2=\\dfrac{1}{42}\\left(3\\cdot5,5^2+8\\cdot6,5^2+15\\cdot7,5^2+11\\cdot8,5^2+5\\cdot9,5^2\\right)-\\left(\\dfrac{23}{3}\\right)^2=\\dfrac{299}{252}\\approx1,19$."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$ bằng<div class=\"fig\"><svg viewBox=\"0 0 340 255\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\">\n<polygon points=\"80,215 235,215 285,165 130,165\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"95,85 250,85 300,35 145,35\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"80\" y1=\"215\" x2=\"95\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"235\" y1=\"215\" x2=\"250\" y2=\"85\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"285\" y1=\"165\" x2=\"300\" y2=\"35\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"130\" y1=\"165\" x2=\"145\" y2=\"35\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"80\" y1=\"215\" x2=\"235\" y2=\"215\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"235\" y1=\"215\" x2=\"285\" y2=\"165\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"60\" y=\"232\" font-size=\"17\">B</text><text x=\"238\" y=\"232\" font-size=\"17\">C</text>\n<text x=\"290\" y=\"172\" font-size=\"17\">D</text><text x=\"106\" y=\"172\" font-size=\"17\">A</text>\n<text x=\"70\" y=\"88\" font-size=\"17\">B′</text><text x=\"254\" y=\"88\" font-size=\"17\">C′</text>\n<text x=\"304\" y=\"38\" font-size=\"17\">D′</text><text x=\"122\" y=\"32\" font-size=\"17\">A′</text>\n</svg></div>",
      "options": [
        "$\\overrightarrow{AC'}$",
        "$\\overrightarrow{B'D}$",
        "$\\overrightarrow{BD'}$",
        "$\\overrightarrow{A'C}$"
      ],
      "answer": 0,
      "giaiThich": "Theo quy tắc hình hộp với ba cạnh $AB$, $AD$, $AA'$ xuất phát từ $A$: $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=\\overrightarrow{AC'}$."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Cho hàm số $y=f(x)=\\dfrac{ax^2+bx+c}{mx+n}$ có đồ thị như hình vẽ sau:<div class=\"fig\"><svg viewBox=\"0 0 360 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức bậc hai trên bậc nhất, tiệm cận đứng x=2, tiệm cận xiên y=x-1\">\n<line x1=\"30\" y1=\"205\" x2=\"345\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"120\" y1=\"268\" x2=\"120\" y2=\"12\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"205\" y1=\"268\" x2=\"205\" y2=\"12\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"45\" y1=\"262\" x2=\"338\" y2=\"52\" stroke=\"#2f6db3\" stroke-width=\"1.8\"/>\n<path d=\"M52,262 C90,238 120,228 150,226 C178,224 196,240 202,268\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M212,18 C218,70 232,105 255,108 C285,112 315,82 342,58\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"255\" y1=\"108\" x2=\"120\" y2=\"108\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"255\" y1=\"205\" x2=\"255\" y2=\"108\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"226\" x2=\"120\" y2=\"226\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"150\" y1=\"205\" x2=\"150\" y2=\"226\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"96\" y=\"228\" font-size=\"15\">-1</text><text x=\"104\" y=\"222\" font-size=\"15\">O</text>\n<text x=\"144\" y=\"222\" font-size=\"15\">1</text><text x=\"198\" y=\"222\" font-size=\"15\">2</text>\n<text x=\"248\" y=\"222\" font-size=\"15\">3</text><text x=\"100\" y=\"114\" font-size=\"15\">3</text>\n<text x=\"100\" y=\"176\" font-size=\"15\">1</text>\n<text x=\"330\" y=\"197\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"128\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
      "statements": [
        {
          "text": "Tiệm cận đứng của đồ thị hàm số $y=f(x)$ có phương trình là $x=2$.",
          "answer": true
        },
        {
          "text": "Tiệm cận xiên của đồ thị hàm số $y=f(x)$ có phương trình là $y=x-1$.",
          "answer": true
        },
        {
          "text": "Tâm đối xứng của đồ thị hàm số $y=f(x)$ có tọa độ là $(1;2)$.",
          "answer": false
        },
        {
          "text": "Hàm số $y=f(x)$ nghịch biến trên khoảng $(1;3)$.",
          "answer": false
        }
      ],
      "giaiThich": "a) Đúng: đồ thị có tiệm cận đứng $x=2$. b) Đúng: đường tiệm cận xiên đi qua $(0;-1)$ và $(2;1)$ nên có phương trình $y=x-1$. c) Sai: tâm đối xứng là giao điểm hai tiệm cận, tức là $(2;1)$. d) Sai: hàm số không xác định tại $x=2$ nên không thể nghịch biến trên cả khoảng $(1;3)$ (chỉ nghịch biến trên từng khoảng $(1;2)$ và $(2;3)$)."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Cho hàm số bậc ba $y=f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$-4$</td><td class=\"arrow\">↗</td><td>$0$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr>\n</table></div>",
      "statements": [
        {
          "text": "Hàm số $y=f(x)$ có hai điểm cực trị.",
          "answer": true
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số $y=f(x)$ trên khoảng $(-\\infty;2)$ bằng $-4$.",
          "answer": true
        },
        {
          "text": "Hàm số $y=f(x)$ đồng biến trên khoảng $(-4;0)$.",
          "answer": false
        },
        {
          "text": "Đồ thị hàm số $y=f(x)$ cắt trục tung tại điểm có tung độ bằng $-4$.",
          "answer": true
        }
      ],
      "giaiThich": "a) Đúng: $f'$ đổi dấu qua $x=0$ và $x=2$ nên có hai điểm cực trị. b) Đúng: trên $(-\\infty;2)$ hàm số giảm từ $+\\infty$ xuống $-4$ tại $x=0$ rồi tăng lên $0$, nên giá trị nhỏ nhất là $-4$. c) Sai: $f'(x)<0$ trên $(-\\infty;0)$ nên hàm số nghịch biến trên $(-4;0)$. d) Đúng: $f(0)=-4$ nên đồ thị cắt trục tung tại điểm có tung độ $-4$."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Cho hàm số $y=f(x)=\\dfrac{2x-1}{x+2}$.",
      "statements": [
        {
          "text": "Tập xác định của hàm số $y=f(x)$ là $\\mathbb{R}\\setminus\\{-2\\}$.",
          "answer": true
        },
        {
          "text": "Tiệm cận ngang của đồ thị hàm số $y=f(x)$ có phương trình là $y=2$.",
          "answer": true
        },
        {
          "text": "Hàm số $y=f(x)$ không có điểm cực trị.",
          "answer": true
        },
        {
          "text": "Hàm số $y=f(x)$ có đồ thị là đường cong như hình bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 370 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đường cong trong ý d, tiệm cận đứng x=-2, tiệm cận ngang y=2, đi qua (1;1) và (-5;3)\">\n<line x1=\"15\" y1=\"205\" x2=\"355\" y2=\"205\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"250\" y1=\"248\" x2=\"250\" y2=\"12\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"190\" y1=\"248\" x2=\"190\" y2=\"12\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"15\" y1=\"125\" x2=\"345\" y2=\"125\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<path d=\"M20,112 C70,104 120,92 150,66 C168,50 180,28 186,12\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M196,248 C205,205 222,178 250,168 C285,156 320,148 350,144\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"100\" y1=\"205\" x2=\"100\" y2=\"85\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"100\" y1=\"85\" x2=\"250\" y2=\"85\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"290\" y1=\"205\" x2=\"290\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"290\" y1=\"165\" x2=\"250\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"88\" y=\"224\" font-size=\"15\">-5</text><text x=\"178\" y=\"224\" font-size=\"15\">-2</text>\n<text x=\"234\" y=\"224\" font-size=\"15\">O</text><text x=\"284\" y=\"224\" font-size=\"15\">1</text>\n<text x=\"258\" y=\"92\" font-size=\"15\">3</text><text x=\"258\" y=\"132\" font-size=\"15\">2</text>\n<text x=\"258\" y=\"172\" font-size=\"15\">1</text>\n<text x=\"340\" y=\"197\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"258\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
          "answer": false
        }
      ],
      "giaiThich": "a) Đúng: hàm số xác định khi $x+2\\ne0$. b) Đúng: $\\lim\\limits_{x\\to\\pm\\infty}f(x)=2$. c) Đúng: $f'(x)=\\dfrac{5}{(x+2)^2}>0$ với mọi $x\\ne-2$ nên không có cực trị. d) Sai: đường cong trong hình đi qua $(1;1)$ và $(-5;3)$, trong khi $f(1)=\\dfrac13$ và $f(-5)=\\dfrac{11}{3}$, nên đó không phải đồ thị của $f$."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho hình chóp tứ giác đều $S.ABCD$ có tất cả các cạnh đều bằng $\\sqrt{2}$, tâm của đáy trùng với gốc tọa độ $O$, điểm $B$ thuộc tia $Ox$, điểm $C$ thuộc tia $Oy$, điểm $S$ thuộc tia $Oz$ (tham khảo hình vẽ).<div class=\"fig\"><svg viewBox=\"0 0 350 265\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình chóp tứ giác đều S.ABCD gắn hệ trục Oxyz\">\n<line x1=\"175\" y1=\"205\" x2=\"55\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"175\" y1=\"205\" x2=\"270\" y2=\"245\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<line x1=\"175\" y1=\"205\" x2=\"175\" y2=\"18\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<polygon points=\"90,185 80,238 235,238 305,185\" fill=\"rgba(82,183,136,.10)\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"80\" y1=\"238\" x2=\"235\" y2=\"238\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"235\" y1=\"238\" x2=\"305\" y2=\"185\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"175\" y1=\"35\" x2=\"80\" y2=\"238\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"175\" y1=\"35\" x2=\"235\" y2=\"238\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"175\" y1=\"35\" x2=\"305\" y2=\"185\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"175\" y1=\"35\" x2=\"90\" y2=\"185\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"168\" y=\"30\" font-size=\"17\">S</text><text x=\"180\" y=\"16\" font-size=\"15\" font-style=\"italic\">z</text>\n<text x=\"66\" y=\"190\" font-size=\"17\">A</text><text x=\"62\" y=\"256\" font-size=\"17\">B</text>\n<text x=\"238\" y=\"256\" font-size=\"17\">C</text><text x=\"310\" y=\"190\" font-size=\"17\">D</text>\n<text x=\"178\" y=\"222\" font-size=\"16\">O</text>\n<text x=\"38\" y=\"252\" font-size=\"15\" font-style=\"italic\">x</text>\n<text x=\"276\" y=\"252\" font-size=\"15\" font-style=\"italic\">y</text>\n</svg></div>",
      "statements": [
        {
          "text": "$\\overrightarrow{SA}=\\overrightarrow{SC}$.",
          "answer": false
        },
        {
          "text": "$\\overrightarrow{BS}-\\overrightarrow{AD}=\\overrightarrow{CS}$.",
          "answer": true
        },
        {
          "text": "$\\overrightarrow{SB}+\\overrightarrow{SD}=2\\overrightarrow{SO}$.",
          "answer": true
        },
        {
          "text": "Vectơ $\\overrightarrow{SA}+\\overrightarrow{BC}$ có tọa độ là $(1;0;-1)$.",
          "answer": false
        }
      ],
      "giaiThich": "a) Sai: $A\\ne C$ nên hai vectơ khác nhau (chỉ có độ dài bằng nhau). b) Đúng: $ABCD$ là hình vuông nên $\\overrightarrow{AD}=\\overrightarrow{BC}$, do đó $\\overrightarrow{BS}-\\overrightarrow{AD}=\\overrightarrow{BS}-\\overrightarrow{BC}=\\overrightarrow{CS}$. c) Đúng: $O$ là trung điểm của $BD$ nên $\\overrightarrow{SB}+\\overrightarrow{SD}=2\\overrightarrow{SO}$. d) Sai: đáy là hình vuông cạnh $\\sqrt2$ nên $OA=OB=OC=OD=1$ và $SO=\\sqrt{(\\sqrt2)^2-1^2}=1$, suy ra $A(0;-1;0)$, $B(1;0;0)$, $C(0;1;0)$, $S(0;0;1)$. Khi đó $\\overrightarrow{SA}=(0;-1;-1)$, $\\overrightarrow{BC}=(-1;1;0)$ nên $\\overrightarrow{SA}+\\overrightarrow{BC}=(-1;0;-1)\\ne(1;0;-1)$."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Một mô hình trò chơi trong không gian $Oxyz$ được lập trình như sau: Người chơi bố trí hai robot tại $A(1;7;3)$ và $B(3;-5;2)$ ngắm bắn mục tiêu $M$ di động trên mặt phẳng $(Oyz)$ với quỹ đạo viên đạn là một đường thẳng. Người chơi chiến thắng khi hai robot bắn trúng mục tiêu cùng lúc với tổng độ dài quãng đường của hai viên đạn đến mục tiêu ngắn nhất (tức là biểu thức $MA+MB$ nhỏ nhất). Khi người chơi chiến thắng, mục tiêu đang ở vị trí $M(0;b;c)$, tính $T=102bc$.",
      "dapAn": "1122",
      "giaiThich": "$A$ và $B$ cùng phía so với mặt phẳng $(Oyz)$. Lấy $A'$ đối xứng với $A$ qua $(Oyz)$: $A'(-1;7;3)$; với $M\\in(Oyz)$ thì $MA=MA'$ nên $MA+MB=MA'+MB\\ge A'B$, nhỏ nhất khi $M$ là giao điểm của đoạn $A'B$ với $(Oyz)$. Từ $\\overrightarrow{A'M}=t\\overrightarrow{A'B}$ với $\\overrightarrow{A'M}=(1;b-7;c-3)$, $\\overrightarrow{A'B}=(4;-12;-1)$ được $t=\\dfrac14$, $b=4$, $c=\\dfrac{11}{4}$. Vậy $T=102\\cdot4\\cdot\\dfrac{11}{4}=1122$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Chị Thơ có một căn phòng dạng hình hộp chữ nhật $OABC.O'A'B'C'$. Tại một vị trí $H$ trên trần $O'A'B'C'$, chị Thơ treo sợi dây $HP$ có độ dài bằng $0,5$ mét và song song với $OO'$, sau đó gắn một đèn chiếu sáng tại điểm $P$. Một bộ điều khiển gắn tại điểm $S$ trên vách tường $OAA'O'$. Chọn hệ trục tọa độ $Oxyz$ (đơn vị trên các trục là mét) như hình vẽ bên dưới. Biết rằng $S(2;0;1)$ và $H(2,5;4,5;4)$, tính khoảng cách từ bộ điều khiển đến đèn chiếu sáng (làm tròn kết quả đến hàng phần trăm).<div class=\"fig\"><svg viewBox=\"0 0 350 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Căn phòng hình hộp chữ nhật OABC.O'A'B'C' gắn hệ trục Oxyz\">\n<polygon points=\"110,190 265,190 315,140 160,140\" fill=\"none\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<polygon points=\"110,65 265,65 315,15 160,15\" fill=\"rgba(82,183,136,.12)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"110\" y1=\"190\" x2=\"110\" y2=\"65\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"265\" y1=\"190\" x2=\"265\" y2=\"65\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"315\" y1=\"140\" x2=\"315\" y2=\"15\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"160\" y1=\"140\" x2=\"160\" y2=\"15\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"110\" y1=\"190\" x2=\"265\" y2=\"190\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"265\" y1=\"190\" x2=\"315\" y2=\"140\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<circle cx=\"225\" cy=\"42\" r=\"4\" fill=\"#b91c1c\"/><circle cx=\"225\" cy=\"72\" r=\"4\" fill=\"#b91c1c\"/>\n<line x1=\"225\" y1=\"42\" x2=\"225\" y2=\"72\" stroke=\"#b91c1c\" stroke-width=\"2\"/>\n<circle cx=\"135\" cy=\"150\" r=\"4\" fill=\"#2f6db3\"/>\n<line x1=\"135\" y1=\"150\" x2=\"225\" y2=\"72\" stroke=\"#2f6db3\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/>\n<text x=\"88\" y=\"208\" font-size=\"16\">A</text><text x=\"268\" y=\"208\" font-size=\"16\">B</text>\n<text x=\"320\" y=\"148\" font-size=\"16\">C</text><text x=\"138\" y=\"152\" font-size=\"16\">O</text>\n<text x=\"86\" y=\"68\" font-size=\"16\">A′</text><text x=\"268\" y=\"68\" font-size=\"16\">B′</text>\n<text x=\"320\" y=\"20\" font-size=\"16\">C′</text><text x=\"140\" y=\"18\" font-size=\"16\">O′</text>\n<text x=\"232\" y=\"40\" font-size=\"16\">H</text><text x=\"232\" y=\"78\" font-size=\"16\">P</text>\n<text x=\"112\" y=\"150\" font-size=\"16\">S</text>\n</svg></div>",
      "dapAn": "5,17",
      "giaiThich": "$HP$ song song với $OO'$ (trục $Oz$), dài $0,5$ m và $P$ nằm dưới $H$ nên $P(2,5;4,5;3,5)$. Khoảng cách $SP=\\sqrt{(2,5-2)^2+(4,5-0)^2+(3,5-1)^2}=\\sqrt{26,75}\\approx5,17$ mét."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Bảng sau thống kê thời gian chạy cự li $100$ m (đơn vị: giây) của $40$ học sinh lớp 12A:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (giây)</th><td>[12; 12,5)</td><td>[12,5; 13)</td><td>[13; 13,5)</td><td>[13,5; 14)</td><td>[14; 14,5)</td></tr><tr><th>Số học sinh</th><td>4</td><td>10</td><td>14</td><td>8</td><td>4</td></tr></table></div>Tính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).",
      "dapAn": "0,56",
      "giaiThich": "Giá trị đại diện các nhóm: $12,25;\\ 12,75;\\ 13,25;\\ 13,75;\\ 14,25$. Số trung bình $\\bar{x}=\\dfrac{4\\cdot12,25+10\\cdot12,75+14\\cdot13,25+8\\cdot13,75+4\\cdot14,25}{40}=13,225$. Phương sai $s^2=\\dfrac{1}{40}\\left(4\\cdot12,25^2+10\\cdot12,75^2+14\\cdot13,25^2+8\\cdot13,75^2+4\\cdot14,25^2\\right)-13,225^2=0,311875$. Độ lệch chuẩn $s=\\sqrt{0,311875}\\approx0,56$ giây."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Bạn Bình dự định làm khung của một chiếc lồng đèn có dạng khối lăng trụ lục giác đều với diện tích xung quanh bằng $1323\\ \\text{cm}^2$. Khung lồng đèn gồm tất cả $18$ cạnh: $6$ cạnh đáy dưới, $6$ cạnh đáy trên và $6$ cạnh bên, được làm từ một loại vật liệu (giá tiền trên mỗi xăng-ti-mét là một nghìn đồng).<div class=\"fig\"><svg viewBox=\"0 0 300 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Khung lồng đèn dạng lăng trụ lục giác đều\">\n<polygon points=\"90,45 150,20 210,45 210,75 150,100 90,75\" fill=\"rgba(82,183,136,.15)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<polygon points=\"90,175 150,150 210,175 210,205 150,230 90,205\" fill=\"rgba(82,183,136,.08)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"45\" x2=\"90\" y2=\"175\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"20\" x2=\"150\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"210\" y1=\"45\" x2=\"210\" y2=\"175\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"210\" y1=\"75\" x2=\"210\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"100\" x2=\"150\" y2=\"230\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"90\" y1=\"75\" x2=\"90\" y2=\"205\" stroke=\"#16796f\" stroke-width=\"2\"/>\n</svg></div>Bạn Bình cần chọn độ dài cạnh đáy bằng bao nhiêu xăng-ti-mét để tổng chi phí làm khung lồng đèn là nhỏ nhất (phần hao hụt ở các mối cắt và mối nối coi là không đáng kể)?",
      "dapAn": "10,5",
      "giaiThich": "Gọi cạnh đáy là $x$ (cm), chiều cao lăng trụ là $h$ (cm), $x>0$, $h>0$. Diện tích xung quanh $6xh=1323$ nên $h=\\dfrac{441}{2x}$. Tổng độ dài khung $L(x)=12x+6h=12x+\\dfrac{1323}{x}$ (cm), chi phí tỉ lệ với $L(x)$. $L'(x)=12-\\dfrac{1323}{x^2}=0\\Leftrightarrow x^2=\\dfrac{441}{4}\\Leftrightarrow x=10,5$; $L'$ âm trước và dương sau điểm này nên $L$ nhỏ nhất tại $x=10,5$ cm."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Tính tích giá trị cực đại và giá trị cực tiểu của hàm số $y=x^3-6x^2+9x-55$.",
      "dapAn": "2805",
      "giaiThich": "$y'=3x^2-12x+9=3(x-1)(x-3)$; $y'$ đổi dấu từ dương sang âm tại $x=1$ và từ âm sang dương tại $x=3$ nên giá trị cực đại là $y(1)=-51$, giá trị cực tiểu là $y(3)=-55$. Tích cần tìm: $(-51)(-55)=2805$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Một doanh nghiệp nhận thấy nếu sản xuất và bán $x$ ($0\\le x\\le2000$) sản phẩm trong tháng thì thu được số tiền tương ứng là $p(x)=-2x^2+5350x$ (nghìn đồng). Biết rằng chi phí để sản xuất mỗi sản phẩm là $350$ nghìn đồng. Hàng tháng doanh nghiệp cần sản xuất và bán bao nhiêu sản phẩm để lợi nhuận thu được là lớn nhất?",
      "dapAn": "1250",
      "giaiThich": "Lợi nhuận $L(x)=p(x)-350x=-2x^2+5000x$ (nghìn đồng), $0\\le x\\le2000$. $L'(x)=-4x+5000=0\\Leftrightarrow x=1250$; $L(0)=0$, $L(1250)=3125000$, $L(2000)=2000000$ nên lợi nhuận lớn nhất khi sản xuất và bán $1250$ sản phẩm."
    }
  ]
},
  // ---------- Đề GDTX (Giáo dục thường xuyên) ----------
{
  "id": "hai-phong-123",
  "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Hải Phòng (mã 123)",
  "moTa": "Sở GD&ĐT Hải Phòng · Kiểm tra định kỳ cuối học kỳ I lớp 12, năm học 2026–2027 · Mã đề 123 · 12 câu trắc nghiệm nhiều phương án (3 điểm), 4 câu đúng/sai (4 điểm, thang chuẩn 0,1/0,25/0,5/1), 6 câu trả lời ngắn (3 điểm)",
  "nhom": "thpt",
  "thoiGianPhut": 90,
  "pdfDe": "hai-phong-123-de.pdf",
  "pdfDapAn": "",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Cho hàm số $y=\\dfrac{ax+b}{cx+d}$ (với $c\\ne 0$, $ad-bc\\ne 0$) có đồ thị như hình vẽ:<div class=\"fig\"><svg viewBox=\"0 0 360 310\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 1 và tiệm cận ngang y bằng 1\">\n<defs><marker id=\"ah1\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#334155\"/></marker></defs>\n<line x1=\"15\" y1=\"195\" x2=\"348\" y2=\"195\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah1)\"/>\n<line x1=\"150\" y1=\"300\" x2=\"150\" y2=\"12\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah1)\"/>\n<line x1=\"195\" y1=\"18\" x2=\"195\" y2=\"298\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n<line x1=\"18\" y1=\"150\" x2=\"345\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n<path d=\"M6.0,171.4 L7.5,171.6 L9.1,171.8 L10.6,172.0 L12.2,172.1 L13.7,172.3 L15.2,172.5 L16.8,172.7 L18.3,172.9 L19.8,173.1 L21.4,173.3 L22.9,173.5 L24.5,173.7 L26.0,174.0 L27.5,174.2 L29.1,174.4 L30.6,174.6 L32.1,174.9 L33.7,175.1 L35.2,175.3 L36.8,175.6 L38.3,175.8 L39.8,176.1 L41.4,176.4 L42.9,176.6 L44.4,176.9 L46.0,177.2 L47.5,177.5 L49.1,177.7 L50.6,178.0 L52.1,178.3 L53.7,178.7 L55.2,179.0 L56.7,179.3 L58.3,179.6 L59.8,180.0 L61.3,180.3 L62.9,180.7 L64.4,181.0 L66.0,181.4 L67.5,181.8 L69.0,182.2 L70.6,182.5 L72.1,183.0 L73.7,183.4 L75.2,183.8 L76.7,184.2 L78.3,184.7 L79.8,185.2 L81.3,185.6 L82.9,186.1 L84.4,186.6 L86.0,187.1 L87.5,187.7 L89.0,188.2 L90.6,188.8 L92.1,189.4 L93.6,190.0 L95.2,190.6 L96.7,191.2 L98.2,191.9 L99.8,192.5 L101.3,193.2 L102.9,194.0 L104.4,194.7 L105.9,195.5 L107.5,196.3 L109.0,197.1 L110.5,198.0 L112.1,198.8 L113.6,199.8 L115.2,200.7 L116.7,201.7 L118.2,202.8 L119.8,203.8 L121.3,205.0 L122.8,206.1 L124.4,207.4 L125.9,208.6 L127.5,210.0 L129.0,211.4 L130.5,212.8 L132.1,214.4 L133.6,216.0 L135.2,217.7 L136.7,219.5 L138.2,221.3 L139.8,223.3 L141.3,225.4 L142.8,227.6 L144.4,230.0 L145.9,232.5 L147.4,235.2 L149.0,238.0 L150.5,241.1 L152.1,244.3 L153.6,247.8 L155.1,251.6 L156.7,255.7 L158.2,260.1 L159.8,264.9 L161.3,270.1 L162.8,275.9 L164.4,282.2 L165.9,289.2 L167.4,296.9\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2.4\"/>\n<path d=\"M233.1,43.7 L234.3,46.9 L235.5,50.0 L236.7,52.9 L237.9,55.6 L239.1,58.2 L240.3,60.6 L241.5,62.9 L242.7,65.1 L243.9,67.2 L245.1,69.2 L246.3,71.1 L247.5,72.9 L248.7,74.6 L249.9,76.2 L251.1,77.8 L252.3,79.3 L253.5,80.8 L254.7,82.2 L255.9,83.5 L257.1,84.8 L258.3,86.0 L259.5,87.2 L260.7,88.4 L261.9,89.5 L263.1,90.5 L264.3,91.6 L265.5,92.6 L266.7,93.5 L267.9,94.4 L269.1,95.3 L270.3,96.2 L271.5,97.1 L272.7,97.9 L273.9,98.7 L275.1,99.4 L276.3,100.2 L277.5,100.9 L278.7,101.6 L279.9,102.3 L281.1,103.0 L282.3,103.6 L283.5,104.2 L284.7,104.8 L285.9,105.4 L287.1,106.0 L288.3,106.6 L289.5,107.1 L290.7,107.7 L291.9,108.2 L293.1,108.7 L294.3,109.2 L295.5,109.7 L296.7,110.2 L297.9,110.6 L299.1,111.1 L300.3,111.5 L301.5,112.0 L302.7,112.4 L303.9,112.8 L305.1,113.2 L306.3,113.6 L307.5,114.0 L308.7,114.4 L309.9,114.8 L311.1,115.1 L312.3,115.5 L313.5,115.8 L314.7,116.2 L315.9,116.5 L317.1,116.8 L318.3,117.2 L319.5,117.5 L320.7,117.8 L321.9,118.1 L323.1,118.4 L324.3,118.7 L325.5,119.0 L326.7,119.2 L327.9,119.5 L329.1,119.8 L330.3,120.1 L331.5,120.3 L332.7,120.6 L333.9,120.8 L335.1,121.1 L336.3,121.3 L337.5,121.6 L338.7,121.8 L339.9,122.0 L341.1,122.3 L342.3,122.5 L343.5,122.7\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2.4\"/>\n<text x=\"128\" y=\"215\" font-size=\"16\" fill=\"#1a2b21\">O</text>\n<text x=\"191\" y=\"215\" font-size=\"16\" fill=\"#1a2b21\">1</text>\n<text x=\"130\" y=\"155\" font-size=\"16\" fill=\"#1a2b21\">1</text>\n<text x=\"338\" y=\"187\" font-size=\"16\" font-style=\"italic\" fill=\"#1a2b21\">x</text>\n<text x=\"158\" y=\"24\" font-size=\"16\" font-style=\"italic\" fill=\"#1a2b21\">y</text>\n</svg></div>Tâm đối xứng của đồ thị hàm số là",
      "options": [
        "$I(1;0)$",
        "$I(1;-1)$",
        "$I(-1;1)$",
        "$I(1;1)$"
      ],
      "answer": 3,
      "giaiThich": "Từ hình vẽ, đồ thị có tiệm cận đứng $x=1$ và tiệm cận ngang $y=1$. Tâm đối xứng của đồ thị hàm phân thức bậc nhất trên bậc nhất là giao điểm của hai đường tiệm cận, tức là điểm $I(1;1)$. Chọn D."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec a=(1;2;-2)$ và $\\vec b=(3;-1;2)$. Tích vô hướng của $\\vec a$ và $\\vec b$ bằng",
      "options": [
        "$5$",
        "$-5$",
        "$-3$",
        "$1$"
      ],
      "answer": 2,
      "giaiThich": "$\\vec a\\cdot\\vec b=1\\cdot 3+2\\cdot(-1)+(-2)\\cdot 2=3-2-4=-3$. Chọn C."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Kết quả điều tra tổng thu nhập trong năm 2026 của một số hộ gia đình ở thành phố Hải Phòng được ghi lại ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Tổng thu nhập (triệu đồng)</th><th>[200; 250)</th><th>[250; 300)</th><th>[300; 350)</th><th>[350; 400)</th><th>[400; 450)</th></tr><tr><td>Số hộ gia đình</td><td>24</td><td>62</td><td>34</td><td>21</td><td>9</td></tr></table></div>Giá trị đại diện của nhóm $[250;300)$ là",
      "options": [
        "$275$",
        "$225$",
        "$250$",
        "$62$"
      ],
      "answer": 0,
      "giaiThich": "Giá trị đại diện của một nhóm là trung bình cộng hai đầu mút của nhóm: $\\dfrac{250+300}{2}=275$. Chọn A."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Đường cong ở hình dưới đây là đồ thị của hàm số<div class=\"fig\"><svg viewBox=\"0 0 380 380\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị có tiệm cận đứng x bằng 1 và tiệm cận xiên y bằng x\">\n<defs><marker id=\"ah4\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#334155\"/></marker></defs>\n<line x1=\"12\" y1=\"235\" x2=\"368\" y2=\"235\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah4)\"/>\n<line x1=\"165\" y1=\"368\" x2=\"165\" y2=\"10\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah4)\"/>\n<line x1=\"54\" y1=\"231\" x2=\"54\" y2=\"239\" stroke=\"#334155\"/><text x=\"49\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">-3</text><line x1=\"91\" y1=\"231\" x2=\"91\" y2=\"239\" stroke=\"#334155\"/><text x=\"86\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">-2</text><line x1=\"128\" y1=\"231\" x2=\"128\" y2=\"239\" stroke=\"#334155\"/><text x=\"123\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">-1</text><line x1=\"202\" y1=\"231\" x2=\"202\" y2=\"239\" stroke=\"#334155\"/><text x=\"197\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">1</text><line x1=\"239\" y1=\"231\" x2=\"239\" y2=\"239\" stroke=\"#334155\"/><text x=\"234\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">2</text><line x1=\"276\" y1=\"231\" x2=\"276\" y2=\"239\" stroke=\"#334155\"/><text x=\"271\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">3</text><line x1=\"313\" y1=\"231\" x2=\"313\" y2=\"239\" stroke=\"#334155\"/><text x=\"308\" y=\"255\" font-size=\"14\" fill=\"#1a2b21\">4</text><line x1=\"161\" y1=\"309\" x2=\"169\" y2=\"309\" stroke=\"#334155\"/><text x=\"143\" y=\"314\" font-size=\"14\" fill=\"#1a2b21\">-2</text><line x1=\"161\" y1=\"272\" x2=\"169\" y2=\"272\" stroke=\"#334155\"/><text x=\"143\" y=\"277\" font-size=\"14\" fill=\"#1a2b21\">-1</text><line x1=\"161\" y1=\"198\" x2=\"169\" y2=\"198\" stroke=\"#334155\"/><text x=\"143\" y=\"203\" font-size=\"14\" fill=\"#1a2b21\">1</text><line x1=\"161\" y1=\"161\" x2=\"169\" y2=\"161\" stroke=\"#334155\"/><text x=\"143\" y=\"166\" font-size=\"14\" fill=\"#1a2b21\">2</text><line x1=\"161\" y1=\"124\" x2=\"169\" y2=\"124\" stroke=\"#334155\"/><text x=\"143\" y=\"129\" font-size=\"14\" fill=\"#1a2b21\">3</text><line x1=\"161\" y1=\"87\" x2=\"169\" y2=\"87\" stroke=\"#334155\"/><text x=\"143\" y=\"92\" font-size=\"14\" fill=\"#1a2b21\">4</text><line x1=\"161\" y1=\"50\" x2=\"169\" y2=\"50\" stroke=\"#334155\"/><text x=\"143\" y=\"55\" font-size=\"14\" fill=\"#1a2b21\">5</text>\n<line x1=\"202\" y1=\"14\" x2=\"202\" y2=\"362\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n<line x1=\"32\" y1=\"368\" x2=\"350\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1.4\"/>\n<path d=\"M52.7,356.5 L53.8,355.5 L54.8,354.5 L55.8,353.5 L56.9,352.5 L57.9,351.6 L59.0,350.6 L60.0,349.6 L61.1,348.6 L62.1,347.7 L63.2,346.7 L64.2,345.7 L65.2,344.8 L66.3,343.8 L67.3,342.8 L68.4,341.9 L69.4,340.9 L70.5,339.9 L71.5,339.0 L72.6,338.0 L73.6,337.1 L74.7,336.1 L75.7,335.1 L76.7,334.2 L77.8,333.2 L78.8,332.3 L79.9,331.3 L80.9,330.4 L82.0,329.4 L83.0,328.5 L84.1,327.5 L85.1,326.6 L86.2,325.7 L87.2,324.7 L88.2,323.8 L89.3,322.9 L90.3,321.9 L91.4,321.0 L92.4,320.1 L93.5,319.1 L94.5,318.2 L95.6,317.3 L96.6,316.4 L97.7,315.5 L98.7,314.6 L99.7,313.6 L100.8,312.7 L101.8,311.8 L102.9,310.9 L103.9,310.0 L105.0,309.1 L106.0,308.2 L107.1,307.4 L108.1,306.5 L109.1,305.6 L110.2,304.7 L111.2,303.8 L112.3,303.0 L113.3,302.1 L114.4,301.2 L115.4,300.4 L116.5,299.5 L117.5,298.7 L118.6,297.9 L119.6,297.0 L120.6,296.2 L121.7,295.4 L122.7,294.5 L123.8,293.7 L124.8,292.9 L125.9,292.1 L126.9,291.3 L128.0,290.5 L129.0,289.7 L130.1,289.0 L131.1,288.2 L132.1,287.5 L133.2,286.7 L134.2,286.0 L135.3,285.2 L136.3,284.5 L137.4,283.8 L138.4,283.1 L139.5,282.4 L140.5,281.8 L141.6,281.1 L142.6,280.4 L143.6,279.8 L144.7,279.2 L145.7,278.6 L146.8,278.0 L147.8,277.4 L148.9,276.9 L149.9,276.4 L151.0,275.9 L152.0,275.4 L153.0,274.9 L154.1,274.5 L155.1,274.1 L156.2,273.7 L157.2,273.3 L158.3,273.0 L159.3,272.8 L160.4,272.5 L161.4,272.3 L162.5,272.2 L163.5,272.1 L164.5,272.0 L165.6,272.0 L166.6,272.1 L167.7,272.2 L168.7,272.4 L169.8,272.7 L170.8,273.1 L171.9,273.6 L172.9,274.2 L174.0,274.9 L175.0,275.7 L176.0,276.7 L177.1,277.9 L178.1,279.2 L179.2,280.8 L180.2,282.6 L181.3,284.8 L182.3,287.2 L183.4,290.1 L184.4,293.4 L185.5,297.3 L186.5,301.8 L187.5,307.1 L188.6,313.5 L189.6,321.1 L190.7,330.2 L191.7,341.5 L192.8,355.5\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2.4\"/>\n<path d=\"M210.4,26.6 L211.3,41.6 L212.2,53.7 L213.1,63.8 L214.0,72.1 L214.9,79.2 L215.8,85.2 L216.7,90.4 L217.7,94.9 L218.6,98.8 L219.5,102.1 L220.4,105.1 L221.3,107.7 L222.2,110.0 L223.1,112.0 L224.0,113.8 L224.9,115.3 L225.8,116.7 L226.7,117.9 L227.6,118.9 L228.5,119.9 L229.4,120.7 L230.3,121.4 L231.2,121.9 L232.2,122.4 L233.1,122.9 L234.0,123.2 L234.9,123.5 L235.8,123.7 L236.7,123.8 L237.6,123.9 L238.5,124.0 L239.4,124.0 L240.3,124.0 L241.2,123.9 L242.1,123.8 L243.0,123.6 L243.9,123.4 L244.8,123.2 L245.8,123.0 L246.7,122.7 L247.6,122.4 L248.5,122.1 L249.4,121.7 L250.3,121.4 L251.2,121.0 L252.1,120.6 L253.0,120.2 L253.9,119.7 L254.8,119.3 L255.7,118.8 L256.6,118.3 L257.5,117.8 L258.4,117.3 L259.4,116.8 L260.3,116.2 L261.2,115.7 L262.1,115.1 L263.0,114.6 L263.9,114.0 L264.8,113.4 L265.7,112.8 L266.6,112.2 L267.5,111.6 L268.4,111.0 L269.3,110.3 L270.2,109.7 L271.1,109.1 L272.0,108.4 L272.9,107.8 L273.9,107.1 L274.8,106.4 L275.7,105.7 L276.6,105.1 L277.5,104.4 L278.4,103.7 L279.3,103.0 L280.2,102.3 L281.1,101.6 L282.0,100.9 L282.9,100.2 L283.8,99.4 L284.7,98.7 L285.6,98.0 L286.5,97.3 L287.5,96.5 L288.4,95.8 L289.3,95.0 L290.2,94.3 L291.1,93.6 L292.0,92.8 L292.9,92.0 L293.8,91.3 L294.7,90.5 L295.6,89.8 L296.5,89.0 L297.4,88.2 L298.3,87.5 L299.2,86.7 L300.1,85.9 L301.0,85.1 L302.0,84.3 L302.9,83.6 L303.8,82.8 L304.7,82.0 L305.6,81.2 L306.5,80.4 L307.4,79.6 L308.3,78.8 L309.2,78.0 L310.1,77.2 L311.0,76.4 L311.9,75.6 L312.8,74.8 L313.7,74.0 L314.6,73.2 L315.6,72.4 L316.5,71.6 L317.4,70.8 L318.3,70.0 L319.2,69.1 L320.1,68.3 L321.0,67.5 L321.9,66.7 L322.8,65.9 L323.7,65.0 L324.6,64.2 L325.5,63.4 L326.4,62.6 L327.3,61.7 L328.2,60.9 L329.2,60.1 L330.1,59.3 L331.0,58.4 L331.9,57.6 L332.8,56.8 L333.7,55.9 L334.6,55.1 L335.5,54.2 L336.4,53.4 L337.3,52.6 L338.2,51.7 L339.1,50.9 L340.0,50.1 L340.9,49.2 L341.8,48.4 L342.7,47.5 L343.7,46.7 L344.6,45.8 L345.5,45.0 L346.4,44.1 L347.3,43.3 L348.2,42.4 L349.1,41.6 L350.0,40.8\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2.4\"/>\n<text x=\"145\" y=\"255\" font-size=\"15\" fill=\"#1a2b21\">O</text>\n<text x=\"207\" y=\"34\" font-size=\"14\" fill=\"#1a2b21\">x = 1</text>\n<text x=\"26\" y=\"352\" font-size=\"14\" fill=\"#1a2b21\">y = x</text>\n<text x=\"356\" y=\"227\" font-size=\"15\" font-style=\"italic\" fill=\"#1a2b21\">x</text>\n<text x=\"173\" y=\"22\" font-size=\"15\" font-style=\"italic\" fill=\"#1a2b21\">y</text>\n</svg></div>",
      "options": [
        "$y=\\dfrac{x^2-x+1}{x-1}$",
        "$y=\\dfrac{x^2-4x+5}{x-2}$",
        "$y=\\dfrac{x^2-4x-1}{x+1}$",
        "$y=\\dfrac{-x^2+x-1}{x+2}$"
      ],
      "answer": 0,
      "giaiThich": "Đồ thị trong hình có tiệm cận đứng $x=1$ và tiệm cận xiên $y=x$. Kiểm tra phương án A: $\\dfrac{x^2-x+1}{x-1}=x+\\dfrac{1}{x-1}$, đúng là có tiệm cận đứng $x=1$ và tiệm cận xiên $y=x$; các phương án còn lại có tiệm cận đứng lần lượt là $x=2$, $x=-1$, $x=-2$ nên bị loại. Chọn A."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình vẽ dưới đây:<div class=\"fig\"><svg viewBox=\"0 0 380 345\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm bậc ba đạt cực đại tại x bằng 0 với giá trị 1 và cực tiểu tại x bằng 2 với giá trị trừ 3\">\n<defs><marker id=\"ah5\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"#334155\"/></marker></defs>\n<line x1=\"30\" y1=\"165\" x2=\"368\" y2=\"165\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah5)\"/>\n<line x1=\"175\" y1=\"335\" x2=\"175\" y2=\"8\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#ah5)\"/>\n<line x1=\"55\" y1=\"161\" x2=\"55\" y2=\"169\" stroke=\"#334155\"/><text x=\"50\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">-3</text><line x1=\"95\" y1=\"161\" x2=\"95\" y2=\"169\" stroke=\"#334155\"/><text x=\"90\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">-2</text><line x1=\"135\" y1=\"161\" x2=\"135\" y2=\"169\" stroke=\"#334155\"/><text x=\"130\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">-1</text><line x1=\"215\" y1=\"161\" x2=\"215\" y2=\"169\" stroke=\"#334155\"/><text x=\"210\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">1</text><line x1=\"255\" y1=\"161\" x2=\"255\" y2=\"169\" stroke=\"#334155\"/><text x=\"250\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">2</text><line x1=\"295\" y1=\"161\" x2=\"295\" y2=\"169\" stroke=\"#334155\"/><text x=\"290\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">3</text><line x1=\"335\" y1=\"161\" x2=\"335\" y2=\"169\" stroke=\"#334155\"/><text x=\"330\" y=\"185\" font-size=\"14\" fill=\"#1a2b21\">4</text><circle cx=\"175\" cy=\"303\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"308\" font-size=\"13\" fill=\"#1a2b21\">-6</text><circle cx=\"175\" cy=\"280\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"285\" font-size=\"13\" fill=\"#1a2b21\">-5</text><circle cx=\"175\" cy=\"257\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"262\" font-size=\"13\" fill=\"#1a2b21\">-4</text><circle cx=\"175\" cy=\"234\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"239\" font-size=\"13\" fill=\"#1a2b21\">-3</text><circle cx=\"175\" cy=\"211\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"216\" font-size=\"13\" fill=\"#1a2b21\">-2</text><circle cx=\"175\" cy=\"188\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"193\" font-size=\"13\" fill=\"#1a2b21\">-1</text><circle cx=\"175\" cy=\"142\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"147\" font-size=\"13\" fill=\"#1a2b21\">1</text><circle cx=\"175\" cy=\"119\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"124\" font-size=\"13\" fill=\"#1a2b21\">2</text><circle cx=\"175\" cy=\"96\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"101\" font-size=\"13\" fill=\"#1a2b21\">3</text><circle cx=\"175\" cy=\"73\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"78\" font-size=\"13\" fill=\"#1a2b21\">4</text><circle cx=\"175\" cy=\"50\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"55\" font-size=\"13\" fill=\"#1a2b21\">5</text><circle cx=\"175\" cy=\"27\" r=\"2.2\" fill=\"#334155\"/><text x=\"184\" y=\"32\" font-size=\"13\" fill=\"#1a2b21\">6</text>\n<line x1=\"255\" y1=\"165\" x2=\"255\" y2=\"234\" stroke=\"#94a3b8\" stroke-dasharray=\"5 4\"/>\n<line x1=\"175\" y1=\"234\" x2=\"255\" y2=\"234\" stroke=\"#94a3b8\" stroke-dasharray=\"5 4\"/>\n<path d=\"M129.0,268.2 L129.9,262.4 L130.9,256.8 L131.8,251.3 L132.8,246.0 L133.7,240.9 L134.6,235.9 L135.6,231.0 L136.5,226.3 L137.5,221.8 L138.4,217.4 L139.3,213.1 L140.3,209.0 L141.2,205.1 L142.2,201.2 L143.1,197.6 L144.0,194.0 L145.0,190.6 L145.9,187.3 L146.9,184.2 L147.8,181.1 L148.7,178.2 L149.7,175.5 L150.6,172.8 L151.6,170.3 L152.5,167.9 L153.4,165.6 L154.4,163.5 L155.3,161.4 L156.3,159.5 L157.2,157.7 L158.1,156.0 L159.1,154.4 L160.0,152.9 L161.0,151.5 L161.9,150.2 L162.8,149.0 L163.8,147.9 L164.7,146.9 L165.7,146.1 L166.6,145.3 L167.5,144.5 L168.5,143.9 L169.4,143.4 L170.4,143.0 L171.3,142.6 L172.2,142.3 L173.2,142.1 L174.1,142.0 L175.1,142.0 L176.0,142.0 L176.9,142.2 L177.9,142.3 L178.8,142.6 L179.8,142.9 L180.7,143.3 L181.6,143.8 L182.6,144.3 L183.5,144.9 L184.5,145.6 L185.4,146.3 L186.3,147.0 L187.3,147.8 L188.2,148.7 L189.2,149.6 L190.1,150.6 L191.0,151.6 L192.0,152.7 L192.9,153.8 L193.9,154.9 L194.8,156.1 L195.7,157.3 L196.7,158.6 L197.6,159.9 L198.6,161.2 L199.5,162.6 L200.4,164.0 L201.4,165.4 L202.3,166.9 L203.3,168.3 L204.2,169.8 L205.1,171.3 L206.1,172.9 L207.0,174.4 L208.0,176.0 L208.9,177.6 L209.8,179.1 L210.8,180.7 L211.7,182.4 L212.7,184.0 L213.6,185.6 L214.5,187.2 L215.5,188.8 L216.4,190.4 L217.4,192.1 L218.3,193.7 L219.2,195.3 L220.2,196.9 L221.1,198.5 L222.1,200.1 L223.0,201.6 L223.9,203.2 L224.9,204.7 L225.8,206.2 L226.8,207.7 L227.7,209.2 L228.6,210.6 L229.6,212.0 L230.5,213.4 L231.5,214.8 L232.4,216.1 L233.3,217.4 L234.3,218.7 L235.2,219.9 L236.2,221.1 L237.1,222.2 L238.0,223.3 L239.0,224.4 L239.9,225.4 L240.9,226.4 L241.8,227.3 L242.7,228.2 L243.7,229.0 L244.6,229.8 L245.6,230.5 L246.5,231.1 L247.4,231.7 L248.4,232.2 L249.3,232.7 L250.3,233.1 L251.2,233.4 L252.1,233.7 L253.1,233.8 L254.0,234.0 L255.0,234.0 L255.9,234.0 L256.8,233.9 L257.8,233.7 L258.7,233.4 L259.7,233.0 L260.6,232.6 L261.5,232.1 L262.5,231.4 L263.4,230.7 L264.4,229.9 L265.3,229.0 L266.2,228.0 L267.2,227.0 L268.1,225.8 L269.1,224.5 L270.0,223.1 L270.9,221.6 L271.9,220.0 L272.8,218.3 L273.8,216.4 L274.7,214.5 L275.6,212.5 L276.6,210.3 L277.5,208.0 L278.5,205.6 L279.4,203.1 L280.3,200.5 L281.3,197.7 L282.2,194.8 L283.2,191.8 L284.1,188.6 L285.0,185.3 L286.0,181.9 L286.9,178.4 L287.9,174.7 L288.8,170.9 L289.7,166.9 L290.7,162.8 L291.6,158.5 L292.6,154.1 L293.5,149.6 L294.4,144.9 L295.4,140.0 L296.3,135.0 L297.3,129.9 L298.2,124.5 L299.1,119.1 L300.1,113.4 L301.0,107.6 L302.0,101.7 L302.9,95.6 L303.8,89.3 L304.8,82.8 L305.7,76.2 L306.7,69.4 L307.6,62.4 L308.5,55.2 L309.5,47.9 L310.4,40.4 L311.4,32.7 L312.3,24.8 L313.2,16.7\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2.4\"/>\n<text x=\"155\" y=\"185\" font-size=\"15\" fill=\"#1a2b21\">O</text>\n<text x=\"356\" y=\"157\" font-size=\"15\" font-style=\"italic\" fill=\"#1a2b21\">x</text>\n<text x=\"183\" y=\"20\" font-size=\"15\" font-style=\"italic\" fill=\"#1a2b21\">y</text>\n</svg></div>Giá trị cực tiểu của hàm số đã cho là",
      "options": [
        "$1$",
        "$-3$",
        "$0$",
        "$2$"
      ],
      "answer": 1,
      "giaiThich": "Nhìn đồ thị, điểm thấp nhất của nhánh giữa đạt tại $x=2$ với tung độ $-3$ (đường nét đứt gióng xuống $-3$ trên trục tung). Vậy giá trị cực tiểu là $-3$. Chọn B."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên dưới đây:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>\n<tr><td>$f(x)$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$-1$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr>\n</table></div>Hàm số đã cho đồng biến trên khoảng",
      "options": [
        "$(-\\infty;-1)$",
        "$(-1;3)$",
        "$(1;+\\infty)$",
        "$(-1;1)$"
      ],
      "answer": 3,
      "giaiThich": "Trong bảng biến thiên, $f'(x)>0$ trên khoảng $(-1;1)$ nên hàm số đồng biến trên khoảng này; trên hai khoảng còn lại $f'(x)<0$. Chọn D."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai điểm $A(1;-4;4)$ và $B(3;2;-2)$. Tọa độ trung điểm của đoạn thẳng $AB$ là",
      "options": [
        "$(2;-1;-1)$",
        "$(2;-1;1)$",
        "$(1;3;-3)$",
        "$(2;1;-1)$"
      ],
      "answer": 1,
      "giaiThich": "Trung điểm của $AB$ có tọa độ $\\left(\\dfrac{1+3}{2};\\dfrac{-4+2}{2};\\dfrac{4+(-2)}{2}\\right)=(2;-1;1)$. Chọn B."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$. Ta có $\\overrightarrow{AB}+\\overrightarrow{AD}$ bằng<div class=\"fig\"><svg viewBox=\"0 0 410 290\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\">\n<polygon points=\"70,95 240,95 330,45 160,45\" fill=\"rgba(82,183,136,.10)\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"70\" y1=\"95\" x2=\"100\" y2=\"245\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"240\" y1=\"95\" x2=\"270\" y2=\"245\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"330\" y1=\"45\" x2=\"360\" y2=\"195\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"100\" y1=\"245\" x2=\"270\" y2=\"245\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"270\" y1=\"245\" x2=\"360\" y2=\"195\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"160\" y1=\"45\" x2=\"190\" y2=\"195\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/>\n<line x1=\"190\" y1=\"195\" x2=\"100\" y2=\"245\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/>\n<line x1=\"190\" y1=\"195\" x2=\"360\" y2=\"195\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/>\n<text x=\"150\" y=\"36\" font-size=\"18\" fill=\"#1a2b21\">A</text>\n<text x=\"44\" y=\"102\" font-size=\"18\" fill=\"#1a2b21\">B</text>\n<text x=\"244\" y=\"86\" font-size=\"18\" fill=\"#1a2b21\">C</text>\n<text x=\"336\" y=\"42\" font-size=\"18\" fill=\"#1a2b21\">D</text>\n<text x=\"162\" y=\"200\" font-size=\"18\" fill=\"#1a2b21\">A′</text>\n<text x=\"76\" y=\"268\" font-size=\"18\" fill=\"#1a2b21\">B′</text>\n<text x=\"272\" y=\"268\" font-size=\"18\" fill=\"#1a2b21\">C′</text>\n<text x=\"366\" y=\"202\" font-size=\"18\" fill=\"#1a2b21\">D′</text>\n</svg></div>",
      "options": [
        "$\\overrightarrow{A'C}$",
        "$\\overrightarrow{AC'}$",
        "$\\vec 0$",
        "$\\overrightarrow{AC}$"
      ],
      "answer": 3,
      "giaiThich": "Mặt $ABCD$ của hình hộp là hình bình hành, nên theo quy tắc hình bình hành $\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$. Chọn D."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho $\\vec u=2\\vec i-3\\vec j+\\vec k$. Tọa độ của $\\vec u$ là",
      "options": [
        "$(2;-3;0)$",
        "$(-3;2;1)$",
        "$(2;-3;1)$",
        "$(-2;3;-1)$"
      ],
      "answer": 2,
      "giaiThich": "Các hệ số của $\\vec i,\\vec j,\\vec k$ lần lượt là hoành độ, tung độ, cao độ của vectơ, nên $\\vec u=(2;-3;1)$. Chọn C."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Khảo sát thời gian xem điện thoại trong ngày của học sinh lớp 12A thu được mẫu số liệu ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><th>[0; 20)</th><th>[20; 40)</th><th>[40; 60)</th><th>[60; 80)</th><th>[80; 100)</th></tr><tr><td>Số học sinh</td><td>5</td><td>9</td><td>12</td><td>10</td><td>6</td></tr></table></div>Nhóm chứa mốt trong bảng số liệu trên là",
      "options": [
        "$[0;20)$",
        "$[40;60)$",
        "$[60;80)$",
        "$[20;40)$"
      ],
      "answer": 1,
      "giaiThich": "Nhóm chứa mốt là nhóm có tần số lớn nhất. Tần số lớn nhất trong bảng là $12$, thuộc nhóm $[40;60)$. Chọn B."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Giá trị lớn nhất của hàm số $y=x^3-3x+2$ trên đoạn $[0;2]$ bằng",
      "options": [
        "$4$",
        "$0$",
        "$2$",
        "$5$"
      ],
      "answer": 0,
      "giaiThich": "$y'=3x^2-3=0$ khi $x=1$ (nghiệm $x=-1$ nằm ngoài đoạn). Tính $y(0)=2$, $y(1)=0$, $y(2)=4$; giá trị lớn nhất trên $[0;2]$ là $4$. Chọn A."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Tiệm cận ngang của đồ thị hàm số $y=\\dfrac{3x+1}{x-2}$ là",
      "options": [
        "$y=1$",
        "$y=2$",
        "$y=-\\dfrac{1}{2}$",
        "$y=3$"
      ],
      "answer": 3,
      "giaiThich": "Khi $x\\to\\pm\\infty$, $\\dfrac{3x+1}{x-2}\\to 3$ nên đồ thị có tiệm cận ngang $y=3$. Chọn D."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ với $A(2;2;0)$, $B(4;3;-2)$ và $C(3;-2;2)$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AB}=(2;1;-2)$.",
          "answer": true
        },
        {
          "text": "Trọng tâm của tam giác $ABC$ là $G(3;1;0)$.",
          "answer": true
        },
        {
          "text": "Tọa độ điểm $D$ để tứ giác $ABCD$ là hình bình hành là $D(5;-1;0)$.",
          "answer": false
        },
        {
          "text": "Gọi điểm $E(a;b;c)$ là giao điểm của đường thẳng $BC$ với mặt phẳng tọa độ $(Oxy)$, khi đó $a+b+c=8$.",
          "answer": false
        }
      ],
      "giaiThich": "a) Đúng: $\\overrightarrow{AB}=(4-2;3-2;-2-0)=(2;1;-2)$.<br>b) Đúng: trọng tâm $G\\left(\\dfrac{2+4+3}{3};\\dfrac{2+3-2}{3};\\dfrac{0-2+2}{3}\\right)=(3;1;0)$.<br>c) Sai: $ABCD$ là hình bình hành khi $\\overrightarrow{AB}=\\overrightarrow{DC}$, tức $D=C-\\overrightarrow{AB}=(3-2;-2-1;2+2)=(1;-3;4)$, không phải $(5;-1;0)$.<br>d) Sai: điểm trên $BC$ có cao độ bằng $0$ là trung điểm của $BC$ (vì $B,C$ có cao độ $-2$ và $2$), tức $E\\left(\\dfrac{7}{2};\\dfrac{1}{2};0\\right)$ nên $a+b+c=4\\ne 8$."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có đỉnh $A$ trùng với gốc tọa độ $O$, đồng thời tọa độ các điểm $B(5;0;0)$, $D(0;3;0)$ và $A'(0;0;6)$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=\\overrightarrow{AC'}$.",
          "answer": true
        },
        {
          "text": "$\\overrightarrow{AA'}\\cdot\\overrightarrow{BD}=0$.",
          "answer": true
        },
        {
          "text": "$AC=8$.",
          "answer": false
        },
        {
          "text": "Điểm $M$ di động trên cạnh $CC'$, khi đó $MD+MB'$ nhỏ nhất bằng $10$.",
          "answer": true
        }
      ],
      "giaiThich": "Từ giả thiết, $\\overrightarrow{AB}=(5;0;0)$, $\\overrightarrow{AD}=(0;3;0)$, $\\overrightarrow{AA'}=(0;0;6)$.<br>a) Đúng: đây là quy tắc hình hộp; tổng ba vectơ bằng $(5;3;6)=\\overrightarrow{AC'}$.<br>b) Đúng: $\\overrightarrow{BD}=(-5;3;0)$ nên $\\overrightarrow{AA'}\\cdot\\overrightarrow{BD}=0\\cdot(-5)+0\\cdot 3+6\\cdot 0=0$.<br>c) Sai: $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}=(5;3;0)$ nên $AC=\\sqrt{5^2+3^2}=\\sqrt{34}\\ne 8$.<br>d) Đúng: trải hai mặt $CDD'C'$ và $BCC'B'$ lên một mặt phẳng, $D$ và $B'$ nằm về hai phía của đường thẳng $CC'$; khoảng cách theo phương ngang giữa chúng là $DC+CB=5+3=8$, theo phương đứng là $BB'=6$. Do đó $MD+MB'\\ge\\sqrt{8^2+6^2}=10$, và dấu bằng đạt được khi $M$ là giao điểm của đoạn nối hai điểm đã trải với $CC'$."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Thống kê thời gian tự học ở nhà mỗi ngày của 40 học sinh lớp 12T, ta được bảng mẫu số liệu ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><th>[0; 30)</th><th>[30; 60)</th><th>[60; 90)</th><th>[90; 120)</th><th>[120; 150)</th></tr><tr><td>Số học sinh</td><td>4</td><td>10</td><td>12</td><td>9</td><td>5</td></tr></table></div>",
      "statements": [
        {
          "text": "Cỡ mẫu của mẫu số liệu ghép nhóm trên là $40$.",
          "answer": true
        },
        {
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $30$ phút.",
          "answer": false
        },
        {
          "text": "Thời gian tự học trung bình của học sinh lớp 12T lớn hơn $80$ phút mỗi ngày.",
          "answer": false
        },
        {
          "text": "Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần mười) là $35{,}2$ phút.",
          "answer": true
        }
      ],
      "giaiThich": "Giá trị đại diện của các nhóm lần lượt là $15;45;75;105;135$ với tần số $4;10;12;9;5$.<br>a) Đúng: cỡ mẫu $n=4+10+12+9+5=40$.<br>b) Sai: khoảng biến thiên $R=150-0=150$ phút.<br>c) Sai: số trung bình $\\bar x=\\dfrac{4\\cdot15+10\\cdot45+12\\cdot75+9\\cdot105+5\\cdot135}{40}=75{,}75$ phút, nhỏ hơn $80$.<br>d) Đúng: phương sai $s^2=\\dfrac{4\\cdot15^2+10\\cdot45^2+12\\cdot75^2+9\\cdot105^2+5\\cdot135^2}{40}-75{,}75^2=1236{,}9375$ nên độ lệch chuẩn $s=\\sqrt{1236{,}9375}\\approx35{,}2$ phút."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Một cơ sở kinh doanh ước tính lợi nhuận mỗi tháng (đơn vị: triệu đồng) khi bán $x$ tấn sản phẩm là $P(x)=-\\dfrac{1}{3}x^3+7x^2+15x$. Vì điều kiện thực tế, cơ sở kinh doanh chỉ nhập về không quá $15$ tấn sản phẩm mỗi tháng.",
      "statements": [
        {
          "text": "Điều kiện của $x$ là $0\\le x\\le 15$.",
          "answer": true
        },
        {
          "text": "Đạo hàm của hàm số $P(x)$ là $P'(x)=-x^2+14x+15$.",
          "answer": true
        },
        {
          "text": "Hàm số $P(x)$ nghịch biến trên khoảng $(0;15)$.",
          "answer": false
        },
        {
          "text": "Gọi $x_0$ là số tấn sản phẩm bán ra của tháng đạt lợi nhuận lớn nhất, khi đó $P(x_0)=675$ triệu đồng.",
          "answer": true
        }
      ],
      "giaiThich": "a) Đúng: số tấn bán ra không âm và không vượt quá lượng nhập về nên $0\\le x\\le15$.<br>b) Đúng: $P'(x)=-\\dfrac{1}{3}\\cdot3x^2+14x+15=-x^2+14x+15$.<br>c) Sai: $P'(x)=-(x-15)(x+1)>0$ với mọi $x\\in(0;15)$ nên $P$ đồng biến, không nghịch biến, trên khoảng này.<br>d) Đúng: $P$ đồng biến trên $[0;15]$ nên lợi nhuận lớn nhất tại $x_0=15$, và $P(15)=-\\dfrac{15^3}{3}+7\\cdot15^2+15\\cdot15=-1125+1575+225=675$ triệu đồng."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Một khinh khí cầu đang bay trên không trung được ước tính độ cao $h(t)$ (tính bằng km) so với mặt đất vào thời điểm $t$ (đơn vị giờ) được cho bởi công thức $h(t)=-t^3+\\dfrac{3}{2}t^2$, $0\\le t\\le\\dfrac{3}{2}$. Khinh khí cầu đạt độ cao lớn nhất so với mặt đất là $a$ (km). Tìm $a$.",
      "dapAn": "0,5",
      "giaiThich": "$h'(t)=-3t^2+3t=3t(1-t)$, bằng $0$ tại $t=0$ và $t=1$. So sánh $h(0)=0$, $h(1)=-1+\\dfrac{3}{2}=\\dfrac{1}{2}$, $h\\left(\\dfrac{3}{2}\\right)=0$; độ cao lớn nhất là $\\dfrac{1}{2}$ km nên $a=0{,}5$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Ông An muốn xây một bể chứa nước dạng hình hộp chữ nhật không nắp, có đáy là hình vuông với thể tích bằng $4\\ \\text{m}^3$. Chi phí xây mỗi mét vuông là $600$ nghìn đồng. Hỏi ông An cần ít nhất bao nhiêu triệu đồng để xây bể? (Làm tròn kết quả đến hàng phần chục).",
      "dapAn": "7,2",
      "giaiThich": "Gọi $x$ (m) là cạnh đáy và $h$ (m) là chiều cao của bể, $x>0$, $h>0$. Từ $x^2h=4$ được $h=\\dfrac{4}{x^2}$. Diện tích cần xây (đáy và bốn mặt bên, không nắp) là $S(x)=x^2+4xh=x^2+\\dfrac{16}{x}$. Ta có $S'(x)=2x-\\dfrac{16}{x^2}=0$ khi $x=2$; $S$ giảm trước và tăng sau điểm này nên diện tích nhỏ nhất là $S(2)=4+8=12\\ \\text{m}^2$. Chi phí ít nhất là $12\\times600=7200$ nghìn đồng, tức $7{,}2$ triệu đồng."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec a=(5;m-1;4)$, $\\vec b=(n;3;2)$. Nếu $\\vec a$ cùng phương với $\\vec b$ thì giá trị $2n-m$ bằng bao nhiêu?",
      "dapAn": "-2",
      "giaiThich": "Hai vectơ cùng phương nên $\\vec a=k\\vec b$ với $k$ nào đó: $5=kn$, $m-1=3k$, $4=2k$. Từ phương trình cuối $k=2$, suy ra $n=\\dfrac{5}{2}$ và $m=7$. Vậy $2n-m=5-7=-2$."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Một chiếc đèn chùm trang trí có trọng lượng $150$ (N) được treo cân bằng tại điểm $S(0;0;4)$ trong không gian $Oxyz$ (đơn vị: mét) bởi ba dây cáp không dãn, không đàn hồi, gắn vào ba móc treo trên trần nhà tại các điểm $A(0;1;5)$, $B\\left(\\dfrac{\\sqrt3}{2};-\\dfrac{1}{2};5\\right)$ và $C\\left(-\\dfrac{\\sqrt3}{2};-\\dfrac{1}{2};5\\right)$. Biết rằng độ lớn lực căng của ba dây cáp bằng nhau. Tính độ lớn lực căng của mỗi dây cáp (đơn vị: Niutơn, kết quả làm tròn đến hàng phần chục).",
      "dapAn": "70,7",
      "giaiThich": "Các vectơ từ đèn tới ba móc treo là $\\overrightarrow{SA}=(0;1;1)$, $\\overrightarrow{SB}=\\left(\\dfrac{\\sqrt3}{2};-\\dfrac{1}{2};1\\right)$, $\\overrightarrow{SC}=\\left(-\\dfrac{\\sqrt3}{2};-\\dfrac{1}{2};1\\right)$, cả ba đều có độ dài $\\sqrt2$. Vì ba lực căng có độ lớn bằng nhau và cùng hướng với ba vectơ này, chúng viết được dưới dạng $k\\overrightarrow{SA}$, $k\\overrightarrow{SB}$, $k\\overrightarrow{SC}$ với $k>0$. Tổng của chúng là $k(\\overrightarrow{SA}+\\overrightarrow{SB}+\\overrightarrow{SC})=k(0;0;3)$. Cân bằng với trọng lực $(0;0;-150)$ cho $3k=150$, tức $k=50$. Độ lớn lực căng mỗi dây là $50\\sqrt2\\approx70{,}7$ N."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Trong không gian $Oxyz$, cho ba điểm $A(4;3;1)$, $B(3;1;3)$, $C(1;2;-1)$. Điểm $M(a;b;c)$ sao cho $P=2MA^2-MB^2+4MC$ nhỏ nhất. Tính giá trị $T=a+b+c$.",
      "dapAn": "6,2",
      "giaiThich": "Lưu ý số hạng cuối là $4MC$ (bốn lần độ dài $MC$), không phải $4MC^2$. Chọn điểm $I$ thỏa mãn $2\\overrightarrow{IA}-\\overrightarrow{IB}=\\vec0$, tức $I=2A-B=(5;5;-1)$. Khai triển theo $I$: $2MA^2-MB^2=MI^2+2IA^2-IB^2$. Vì $\\overrightarrow{IA}=(-1;-2;2)$ nên $IA^2=9$; $\\overrightarrow{IB}=(-2;-4;4)$ nên $IB^2=36$; do đó $P=MI^2+4MC-18$. Lại có $\\overrightarrow{CI}=(4;3;0)$ nên $CI=5$, và theo bất đẳng thức tam giác $MC\\ge 5-MI$. Suy ra $P\\ge MI^2+4(5-MI)-18=(MI-2)^2-2\\ge-2$. Dấu bằng khi $M$ nằm trên đoạn $CI$ và $MI=2$ (khi đó $CM=3$), tức $\\overrightarrow{CM}=\\dfrac{3}{5}\\overrightarrow{CI}=\\left(\\dfrac{12}{5};\\dfrac{9}{5};0\\right)$ và $M\\left(\\dfrac{17}{5};\\dfrac{19}{5};-1\\right)$. Vậy $T=\\dfrac{17}{5}+\\dfrac{19}{5}-1=\\dfrac{31}{5}=6{,}2$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Thống kê thời gian đọc sách mỗi ngày của $400$ học sinh tại một trường THPT, ta được kết quả trong bảng ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><th>[0; 20)</th><th>[20; 40)</th><th>[40; 60)</th><th>[60; 80)</th><th>[80; 100)</th></tr><tr><td>Tần số</td><td>$a$</td><td>100</td><td>$b$</td><td>100</td><td>50</td></tr></table></div>Biết rằng $a$, $b$ là các số nguyên dương và khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $36$. Khi đó, thời gian đọc sách trung bình mỗi ngày của $400$ học sinh (tính theo mẫu số liệu ghép nhóm trên) là bao nhiêu phút?",
      "dapAn": "52",
      "giaiThich": "Cỡ mẫu $n=400$ nên $a+100+b+100+50=400$, tức $a+b=150$. Tần số tích lũy của ba nhóm đầu là $a+100+b=250$ và của bốn nhóm đầu là $350$; vì $\\dfrac{3n}{4}=300$ nằm giữa hai mốc này nên nhóm chứa $Q_3$ là $[60;80)$ và $Q_3=60+\\dfrac{300-250}{100}\\cdot20=70$. Khoảng tứ phân vị bằng $36$ nên $Q_1=70-36=34\\in[20;40)$, vậy nhóm chứa $Q_1$ là $[20;40)$ và $Q_1=20+\\dfrac{100-a}{100}\\cdot20=34$, suy ra $a=30$ và $b=120$. Giá trị đại diện các nhóm là $10;30;50;70;90$, nên thời gian đọc sách trung bình là $\\dfrac{30\\cdot10+100\\cdot30+120\\cdot50+100\\cdot70+50\\cdot90}{400}=\\dfrac{20800}{400}=52$ phút."
    }
  ]
},
{
  "id": "ca-mau-0101",
  "title": "Đề cuối HK1 Toán 12 – Sở GD&ĐT Cà Mau (mã 0101)",
  "moTa": "Sở GD&ĐT tỉnh Cà Mau · Kiểm tra cuối học kỳ I lớp 12, năm học 2026–2027 · Mã đề 0101 · 12 câu trắc nghiệm nhiều phương án (3 điểm), 4 câu đúng/sai (4 điểm, thang chuẩn 0,1/0,25/0,5/1), 6 câu trả lời ngắn (3 điểm)",
  "nhom": "thpt",
  "thoiGianPhut": 90,
  "pdfDe": "ca-mau-0101-de.pdf",
  "pdfDapAn": "",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Khi đó, tổng $\\overrightarrow{BA}+\\overrightarrow{BC}+\\overrightarrow{BB'}$ bằng vectơ nào sau đây?<div class=\"fig\"><svg viewBox=\"0 0 360 275\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp ABCD.A'B'C'D'\">\n<polygon points=\"155,32 308,32 228,112 75,112\" fill=\"rgba(82,183,136,.10)\" stroke=\"none\"/>\n<line x1=\"155\" y1=\"32\" x2=\"308\" y2=\"32\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"75\" y1=\"112\" x2=\"228\" y2=\"112\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"155\" y1=\"32\" x2=\"75\" y2=\"112\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"228\" y1=\"112\" x2=\"308\" y2=\"32\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"115\" y1=\"242\" x2=\"268\" y2=\"242\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"268\" y1=\"242\" x2=\"348\" y2=\"162\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"155\" y1=\"162\" x2=\"115\" y2=\"242\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"155\" y1=\"162\" x2=\"348\" y2=\"162\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"75\" y1=\"112\" x2=\"115\" y2=\"242\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"228\" y1=\"112\" x2=\"268\" y2=\"242\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"308\" y1=\"32\" x2=\"348\" y2=\"162\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"155\" y1=\"32\" x2=\"155\" y2=\"162\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<text x=\"140\" y=\"26\" font-size=\"18\">A′</text><text x=\"312\" y=\"30\" font-size=\"18\">D′</text>\n<text x=\"48\" y=\"118\" font-size=\"18\">B′</text><text x=\"232\" y=\"128\" font-size=\"18\">C′</text>\n<text x=\"138\" y=\"168\" font-size=\"18\">A</text><text x=\"350\" y=\"168\" font-size=\"18\">D</text>\n<text x=\"104\" y=\"266\" font-size=\"18\">B</text><text x=\"262\" y=\"266\" font-size=\"18\">C</text>\n</svg></div>",
      "options": [
        "$\\overrightarrow{BC'}$",
        "$\\overrightarrow{BD'}$",
        "$\\overrightarrow{D'B}$",
        "$\\overrightarrow{AC'}$"
      ],
      "answer": 1,
      "giaiThich": "Ba vectơ $\\overrightarrow{BA}$, $\\overrightarrow{BC}$, $\\overrightarrow{BB'}$ là ba cạnh của hình hộp xuất phát từ đỉnh $B$ nên theo quy tắc hình hộp, tổng của chúng bằng vectơ đường chéo $\\overrightarrow{BD'}$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Trong không gian với hệ tọa độ $Oxyz$, hình chiếu vuông góc của điểm $M(29;12;2026)$ trên trục $Oy$ có tọa độ là",
      "options": [
        "$(29;0;0)$",
        "$(0;0;2026)$",
        "$(29;0;2026)$",
        "$(0;12;0)$"
      ],
      "answer": 3,
      "giaiThich": "Hình chiếu vuông góc lên trục $Oy$ giữ nguyên tung độ và cho hai tọa độ còn lại bằng $0$, ta được điểm $(0;12;0)$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[-1;3]$ và có đồ thị như hình vẽ bên. Gọi $M$, $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn $[-1;3]$. Khi đó $M+m$ bằng<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn từ -1 đến 3, giá trị lớn nhất 4, nhỏ nhất -1\">\n<line x1=\"40\" y1=\"215\" x2=\"320\" y2=\"215\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"130\" y1=\"268\" x2=\"130\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M82,255 L130,175 C150,205 168,215 185,215 C225,215 262,140 282,55\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"82\" y1=\"215\" x2=\"82\" y2=\"255\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"82\" y1=\"255\" x2=\"130\" y2=\"255\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"282\" y1=\"55\" x2=\"282\" y2=\"215\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"130\" y1=\"55\" x2=\"282\" y2=\"55\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"66\" y=\"208\" font-size=\"15\">-1</text><text x=\"112\" y=\"234\" font-size=\"15\">0</text>\n<text x=\"180\" y=\"234\" font-size=\"15\">1</text><text x=\"277\" y=\"234\" font-size=\"15\">3</text>\n<text x=\"136\" y=\"180\" font-size=\"15\">1</text><text x=\"106\" y=\"60\" font-size=\"15\">4</text>\n<text x=\"136\" y=\"260\" font-size=\"15\">-1</text>\n<text x=\"288\" y=\"50\" font-size=\"15\" font-style=\"italic\">y = f(x)</text>\n<text x=\"308\" y=\"208\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"138\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
      "options": [
        "$6$",
        "$3$",
        "$4$",
        "$5$"
      ],
      "answer": 1,
      "giaiThich": "Nhìn đồ thị trên đoạn $[-1;3]$: điểm cao nhất là $(3;4)$ nên $M=4$; điểm thấp nhất là $(-1;-1)$ nên $m=-1$. Vậy $M+m=4+(-1)=3$."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Đường tiệm cận xiên của đồ thị hàm số $y=2x-\\dfrac{1}{x-2}$ có phương trình là",
      "options": [
        "$y=x-2$",
        "$y=2$",
        "$y=2x-1$",
        "$y=2x$"
      ],
      "answer": 3,
      "giaiThich": "Vì $\\dfrac{1}{x-2}\\to 0$ khi $x\\to\\pm\\infty$ nên hiệu $y-2x$ tiến về $0$; đường thẳng $y=2x$ là tiệm cận xiên của đồ thị."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $A(2;-1;3)$ và $B(5;1;-1)$. Tìm tọa độ của vectơ $\\overrightarrow{AB}$.",
      "options": [
        "$(-3;-2;4)$",
        "$(3;2;-4)$",
        "$(10;-1;-3)$",
        "$(7;0;2)$"
      ],
      "answer": 1,
      "giaiThich": "$\\overrightarrow{AB}=(5-2;\\ 1-(-1);\\ -1-3)=(3;2;-4)$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Trong không gian với hệ tọa độ $Oxyz$ với các vectơ đơn vị $\\vec{i}$, $\\vec{j}$, $\\vec{k}$. Nếu $\\overrightarrow{OM}=2\\vec{i}-\\vec{k}$ thì điểm $M$ có tọa độ là",
      "options": [
        "$(2;0;-1)$",
        "$(0;-2;1)$",
        "$(2;-1;0)$",
        "$(0;2;-1)$"
      ],
      "answer": 0,
      "giaiThich": "Viết $\\overrightarrow{OM}=2\\vec{i}+0\\vec{j}-\\vec{k}$ thì các hệ số lần lượt là hoành độ, tung độ, cao độ của $M$, tức là $M(2;0;-1)$."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 340 270\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba có hệ số cao nhất dương\">\n<line x1=\"35\" y1=\"150\" x2=\"318\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"175\" y1=\"258\" x2=\"175\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M92,256 C108,180 122,96 148,84 C172,73 192,118 212,168 C230,212 252,222 268,196 C284,170 292,90 302,26\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"158\" y=\"170\" font-size=\"15\">O</text>\n<text x=\"306\" y=\"143\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"183\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
      "options": [
        "$y=-x^3+x^2+2x+1$",
        "$y=x^3-x^2-2x+1$",
        "$y=\\dfrac{3x^2+x+1}{x+1}$",
        "$y=\\dfrac{3x+1}{x+1}$"
      ],
      "answer": 1,
      "giaiThich": "Đường cong liền nét, có hai điểm cực trị và không có tiệm cận nên là đồ thị hàm bậc ba, loại hai hàm phân thức ở phương án C và D. Nhánh phải đi lên nên hệ số của $x^3$ dương, loại phương án A. Vậy đáp án là $y=x^3-x^2-2x+1$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Cho hàm số $y=\\dfrac{ax+b}{cx+d}$, $(c\\ne 0,\\ ad-bc\\ne 0)$ có đồ thị như hình dưới đây.<div class=\"fig\"><svg viewBox=\"0 0 350 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 2 và tiệm cận ngang y bằng -1\">\n<line x1=\"30\" y1=\"130\" x2=\"330\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"120\" y1=\"262\" x2=\"120\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"225\" y1=\"262\" x2=\"225\" y2=\"14\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<line x1=\"30\" y1=\"168\" x2=\"330\" y2=\"168\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<path d=\"M38,162 C110,158 168,150 192,128 C206,115 216,80 220,22\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M231,258 C238,205 258,182 330,174\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<text x=\"100\" y=\"150\" font-size=\"15\">O</text><text x=\"168\" y=\"150\" font-size=\"15\">1</text>\n<text x=\"229\" y=\"150\" font-size=\"15\">2</text><text x=\"92\" y=\"186\" font-size=\"15\">-1</text>\n<text x=\"318\" y=\"123\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"128\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Đường tiệm cận ngang của đồ thị hàm số trên là",
      "options": [
        "$x=2$",
        "$y=-1$",
        "$x=-1$",
        "$y=2$"
      ],
      "answer": 1,
      "giaiThich": "Hai nhánh đồ thị tiến sát đường thẳng nằm ngang cắt trục tung tại tung độ $-1$ khi $x\\to\\pm\\infty$, nên tiệm cận ngang là $y=-1$ (còn $x=2$ là tiệm cận đứng)."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Tâm đối xứng của đồ thị hàm số $y=\\dfrac{2x+1}{x-1}$ là điểm nào dưới đây?",
      "options": [
        "$N(2;1)$",
        "$M(1;2)$",
        "$Q(2;-1)$",
        "$P(-1;2)$"
      ],
      "answer": 1,
      "giaiThich": "Đồ thị có tiệm cận đứng $x=1$ và tiệm cận ngang $y=2$; tâm đối xứng là giao điểm của hai đường tiệm cận, tức là điểm $M(1;2)$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Bảng sau thống kê cân nặng (đơn vị: kg) của một nhóm học sinh lớp 12:<div class=\"fig\"><table class=\"data-table\"><tr><th>Cân nặng (kg)</th><td>[45; 50)</td><td>[50; 55)</td><td>[55; 60)</td><td>[60; 65)</td><td>[65; 70)</td></tr><tr><th>Số học sinh</th><td>2</td><td>0</td><td>14</td><td>11</td><td>12</td></tr></table></div>Khoảng biến thiên của mẫu số liệu ghép nhóm trên là",
      "options": [
        "$25$ kg",
        "$10$ kg",
        "$5$ kg",
        "$20$ kg"
      ],
      "answer": 0,
      "giaiThich": "Khoảng biến thiên bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $70-45=25$ (kg)."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Cho hàm số $y=ax^3+bx^2+cx+d$ có đồ thị là đường cong như hình dưới đây:<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba, cực tiểu tại x bằng 0 với giá trị -4, cực đại tại x bằng 2 với giá trị 0\">\n<line x1=\"35\" y1=\"95\" x2=\"318\" y2=\"95\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"140\" y1=\"262\" x2=\"140\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M88,22 C104,110 118,205 140,222 C168,244 205,150 232,98 C240,84 252,84 262,104 C278,136 288,205 296,262\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"140\" y1=\"222\" x2=\"105\" y2=\"222\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"122\" y=\"114\" font-size=\"15\">O</text><text x=\"240\" y=\"88\" font-size=\"15\">2</text>\n<text x=\"104\" y=\"240\" font-size=\"15\">-4</text>\n<text x=\"306\" y=\"88\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"148\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "options": [
        "$(-4;2)$",
        "$(-\\infty;0)$",
        "$(0;2)$",
        "$(2;+\\infty)$"
      ],
      "answer": 2,
      "giaiThich": "Đồ thị đi xuống tới điểm cực tiểu tại $x=0$ (giá trị $-4$), đi lên tới điểm cực đại tại $x=2$ rồi đi xuống, nên hàm số đồng biến trên khoảng $(0;2)$. Số $-4$ là giá trị cực tiểu chứ không phải đầu mút của khoảng đồng biến."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\">\n<tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr>\n<tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>\n<tr><td>$y$</td><td>$-\\infty$</td><td>$\\nearrow$</td><td>$4$</td><td>$\\searrow$</td><td>$0$</td><td>$\\nearrow$</td><td>$+\\infty$</td></tr>\n</table></div>Khẳng định nào sau đây là đúng?",
      "options": [
        "Hàm số đồng biến trên khoảng $(0;2)$.",
        "Hàm số đồng biến trên khoảng $(2;+\\infty)$.",
        "Hàm số nghịch biến trên khoảng $(-\\infty;0)$.",
        "Hàm số nghịch biến trên khoảng $(0;4)$."
      ],
      "answer": 1,
      "giaiThich": "Từ bảng biến thiên, $y'>0$ trên $(-\\infty;0)$ và $(2;+\\infty)$, $y'<0$ trên $(0;2)$. Do đó hàm số đồng biến trên $(2;+\\infty)$, khẳng định B đúng."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Thầy giáo thống kê lại điểm trung bình cuối năm học của các em học sinh lớp 12A6 và 12A7 ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Điểm trung bình</th><td>[5; 6)</td><td>[6; 7)</td><td>[7; 8)</td><td>[8; 9)</td><td>[9; 10)</td></tr><tr><th>12A6</th><td>2</td><td>2</td><td>25</td><td>10</td><td>5</td></tr><tr><th>12A7</th><td>1</td><td>4</td><td>20</td><td>10</td><td>9</td></tr></table></div>",
      "statements": [
        {
          "text": "Khoảng tứ phân vị của điểm trung bình cuối năm học của lớp 12A6 bằng $1,12$.",
          "answer": true
        },
        {
          "text": "Phương sai của điểm trung bình cuối năm của lớp 12A6 nhỏ hơn $0,8$.",
          "answer": false
        },
        {
          "text": "So sánh theo độ lệch chuẩn thì điểm trung bình cuối năm của các học sinh lớp 12A6 đồng đều hơn lớp 12A7.",
          "answer": true
        },
        {
          "text": "Độ lệch chuẩn của điểm trung bình cuối năm của lớp 12A7 là $0,99$ (làm tròn đến hàng phần trăm).",
          "answer": true
        }
      ],
      "giaiThich": "Mỗi lớp có $44$ học sinh; giá trị đại diện các nhóm là $5,5;\\ 6,5;\\ 7,5;\\ 8,5;\\ 9,5$. Lớp 12A6 có điểm trung bình $\\bar{x}_1=\\dfrac{86}{11}\\approx7,82$ và phương sai $s_1^2=\\dfrac{391}{484}\\approx0,81$; lớp 12A7 có $\\bar{x}_2=8$ và phương sai $s_2^2=\\dfrac{43}{44}\\approx0,98$.<br>a) Đúng. Với lớp 12A6, $\\dfrac{n}{4}=11$ nằm trong nhóm $[7;8)$ nên $Q_1=7+\\dfrac{11-4}{25}=7,28$; $\\dfrac{3n}{4}=33$ nằm trong nhóm $[8;9)$ nên $Q_3=8+\\dfrac{33-29}{10}=8,4$. Khoảng tứ phân vị là $8,4-7,28=1,12$.<br>b) Sai. Phương sai của lớp 12A6 là $\\dfrac{391}{484}\\approx0,81>0,8$.<br>c) Đúng. Độ lệch chuẩn hai lớp là $s_1\\approx0,90$ và $s_2\\approx0,99$; vì $s_1<s_2$ nên điểm của lớp 12A6 đồng đều hơn.<br>d) Đúng. $s_2=\\sqrt{\\dfrac{43}{44}}\\approx0,99$."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Cho hàm số $y=f(x)=\\dfrac{x^2+x+4}{x+1}$ có đồ thị như hình bên. Khi đó:<div class=\"fig\"><svg viewBox=\"0 0 350 300\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số, cực đại tại x bằng -3 giá trị -5, cực tiểu tại x bằng 1 giá trị 3, tiệm cận đứng x bằng -1\">\n<line x1=\"28\" y1=\"140\" x2=\"332\" y2=\"140\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"185\" y1=\"288\" x2=\"185\" y2=\"12\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"158\" y1=\"288\" x2=\"158\" y2=\"12\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<line x1=\"40\" y1=\"285\" x2=\"318\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/>\n<path d=\"M48,272 C82,238 108,222 128,228 C146,233 154,258 156,288\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<path d=\"M161,20 C166,72 182,102 212,104 C248,106 288,72 320,42\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"128\" y1=\"140\" x2=\"128\" y2=\"228\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"128\" y1=\"228\" x2=\"185\" y2=\"228\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"212\" y1=\"104\" x2=\"212\" y2=\"140\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"185\" y1=\"104\" x2=\"212\" y2=\"104\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"112\" y=\"132\" font-size=\"15\">-3</text><text x=\"142\" y=\"132\" font-size=\"15\">-1</text>\n<text x=\"190\" y=\"158\" font-size=\"15\">O</text><text x=\"207\" y=\"158\" font-size=\"15\">1</text>\n<text x=\"164\" y=\"110\" font-size=\"15\">3</text><text x=\"190\" y=\"234\" font-size=\"15\">-5</text>\n<text x=\"320\" y=\"133\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"193\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
      "statements": [
        {
          "text": "Hàm số đã cho đồng biến trên khoảng $(1;+\\infty)$.",
          "answer": true
        },
        {
          "text": "Tiệm cận đứng của đồ thị hàm số $y=f(x)$ có phương trình $y=-1$.",
          "answer": false
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số $y=f(x)$ trên khoảng $(-1;+\\infty)$ bằng $3$.",
          "answer": true
        },
        {
          "text": "Giá trị cực tiểu của hàm số bằng $-3$.",
          "answer": false
        }
      ],
      "giaiThich": "Viết lại $f(x)=x+\\dfrac{4}{x+1}$ với $x\\ne-1$; $f'(x)=1-\\dfrac{4}{(x+1)^2}=0\\Leftrightarrow x=1$ hoặc $x=-3$. Hàm số đạt cực đại tại $x=-3$ với giá trị $-5$, đạt cực tiểu tại $x=1$ với giá trị $3$.<br>a) Đúng. $f'(x)>0$ với mọi $x>1$ nên hàm số đồng biến trên $(1;+\\infty)$.<br>b) Sai. Mẫu số bằng $0$ tại $x=-1$ nên tiệm cận đứng là đường thẳng $x=-1$, không phải $y=-1$.<br>c) Đúng. Trên $(-1;+\\infty)$ hàm số giảm tới $x=1$ rồi tăng, nên giá trị nhỏ nhất là $f(1)=3$.<br>d) Sai. Giá trị cực tiểu là $3$ (đạt tại $x=1$), không phải $-3$."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Trong một bài tập diễn tập cứu hộ tại vùng núi cao, người ta chọn hệ trục tọa độ $Oxyz$ sao cho mặt phẳng $(Oxy)$ trùng với mặt nước biển (đơn vị trên mỗi trục là kilômét). Ba trạm phát tín hiệu đặt tại các vị trí $A(1;2;1)$, $B(3;0;3)$ và $C(5;4;2)$. Trạm chỉ huy dã chiến đặt tại trung điểm $I$ của đoạn thẳng $AB$ và một thiết bị bay không người lái (drone) xuất phát từ điểm $I$ bay thẳng đến vùng tìm kiếm trung tâm đặt tại trọng tâm $G$ của tam giác $ABC$.",
      "statements": [
        {
          "text": "$\\overrightarrow{IG}=(5;3;4)$.",
          "answer": false
        },
        {
          "text": "Điểm $I$ có tọa độ là $(2;1;2)$.",
          "answer": true
        },
        {
          "text": "Khi drone đang ở vị trí $G$, radar ở trung tâm tìm kiếm đã phát hiện một vật thể bay lạ $K(a;b;4)$ với $a,b\\in\\mathbb{R}$. Biết rằng tia quan sát $GK$ vuông góc với đường thẳng nối hai trạm $A$, $B$ và góc giữa hai vectơ $\\overrightarrow{GK}$, $\\overrightarrow{IG}$ bằng $60^\\circ$. Khi đó tổng $a+b=7$.",
          "answer": true
        },
        {
          "text": "Vùng tìm kiếm trung tâm $G$ có tọa độ là $(3;2;2)$.",
          "answer": true
        }
      ],
      "giaiThich": "Trung điểm của $AB$ là $I\\left(\\dfrac{1+3}{2};\\dfrac{2+0}{2};\\dfrac{1+3}{2}\\right)=(2;1;2)$ và trọng tâm của tam giác $ABC$ là $G\\left(\\dfrac{1+3+5}{3};\\dfrac{2+0+4}{3};\\dfrac{1+3+2}{3}\\right)=(3;2;2)$.<br>a) Sai. $\\overrightarrow{IG}=(3-2;2-1;2-2)=(1;1;0)$.<br>b) Đúng, theo tính toán trên.<br>c) Đúng. $\\overrightarrow{GK}=(a-3;b-2;2)$ và $\\overrightarrow{AB}=(2;-2;2)$. Điều kiện $\\overrightarrow{GK}\\perp\\overrightarrow{AB}$ cho $2(a-3)-2(b-2)+4=0$, tức là $b=a+1$, nên $\\overrightarrow{GK}=(a-3;a-1;2)$. Lại có $\\overrightarrow{GK}\\cdot\\overrightarrow{IG}=2a-4$, $|\\overrightarrow{IG}|=\\sqrt{2}$ và $|\\overrightarrow{GK}|=\\sqrt{2(a^2-4a+7)}$. Góc giữa hai vectơ bằng $60^\\circ$ nên $\\dfrac{2a-4}{2\\sqrt{a^2-4a+7}}=\\dfrac12$, suy ra $a=3$ (thỏa mãn $a\\ge2$), $b=4$ và $a+b=7$.<br>d) Đúng, theo tính toán trên."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Cho hàm số $f(x)=x^3-6x^2+9x-1$ có đồ thị $(C)$.",
      "statements": [
        {
          "text": "Hàm số đã cho đồng biến trên khoảng $(1;3)$.",
          "answer": false
        },
        {
          "text": "Hàm số đã cho có đồ thị là đường cong như hình dưới đây:<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba, cực đại tại x bằng 1 giá trị 3, cực tiểu tại x bằng 3 giá trị -1\">\n<line x1=\"35\" y1=\"150\" x2=\"322\" y2=\"150\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<line x1=\"95\" y1=\"262\" x2=\"95\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n<path d=\"M80,258 C92,190 108,96 140,72 C168,52 196,120 222,182 C236,214 252,216 266,192 C282,164 292,90 304,26\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/>\n<line x1=\"140\" y1=\"72\" x2=\"140\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"95\" y1=\"72\" x2=\"140\" y2=\"72\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"238\" y1=\"206\" x2=\"238\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<line x1=\"95\" y1=\"206\" x2=\"238\" y2=\"206\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/>\n<text x=\"76\" y=\"168\" font-size=\"15\">O</text><text x=\"135\" y=\"168\" font-size=\"15\">1</text>\n<text x=\"233\" y=\"168\" font-size=\"15\">3</text><text x=\"72\" y=\"78\" font-size=\"15\">3</text>\n<text x=\"66\" y=\"212\" font-size=\"15\">-1</text>\n<text x=\"310\" y=\"143\" font-size=\"16\" font-style=\"italic\">x</text>\n<text x=\"103\" y=\"26\" font-size=\"16\" font-style=\"italic\">y</text>\n</svg></div>",
          "answer": true
        },
        {
          "text": "Tập xác định của hàm số đã cho là $\\mathbb{R}$.",
          "answer": true
        },
        {
          "text": "Hàm số đã cho có đạo hàm là $f'(x)=3x^2-8x+9$.",
          "answer": false
        }
      ],
      "giaiThich": "Hàm đa thức nên tập xác định là $\\mathbb{R}$; $f'(x)=3x^2-12x+9=3(x-1)(x-3)$, bằng $0$ tại $x=1$ và $x=3$. Hàm số đạt cực đại tại $(1;3)$, cực tiểu tại $(3;-1)$ và cắt trục tung tại $(0;-1)$.<br>a) Sai. $f'(x)<0$ trên $(1;3)$ nên hàm số nghịch biến trên khoảng này.<br>b) Đúng. Đồ thị trong hình có điểm cực đại $(1;3)$, điểm cực tiểu $(3;-1)$, cắt trục tung tại $-1$ và nhánh phải đi lên, khớp với hàm số đã cho.<br>c) Đúng.<br>d) Sai. Đạo hàm đúng là $f'(x)=3x^2-12x+9$."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Một bể lắng chứa nước thải có hình dạng khối chóp cụt đều $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Biết cạnh đáy nhỏ $A'B'=4$ (mét) và cạnh bên bằng $AA'=3,5$ (mét). Biết rằng kích thước của bể được thiết kế sao cho thể tích chứa nước của bể là lớn nhất, bề dày thành bể không đáng kể. Khi trong bể không có nước, người ta tiến hành bơm nước vào bể với vận tốc không đổi là $0,5$ m$^3$/phút. Tại thời điểm mực nước trong bể đúng $1,5$ mét (tính từ đáy nhỏ) thì tốc độ dâng lên của mực nước trong bể là bao nhiêu mét/phút? (kết quả làm tròn đến hàng phần trăm).<div class=\"fig\"><svg viewBox=\"0 0 370 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Bể lắng hình khối chóp cụt đều ABCD.A'B'C'D', mực nước cao 1,5 mét tính từ đáy nhỏ\">\n<line x1=\"150\" y1=\"38\" x2=\"338\" y2=\"38\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"52\" y1=\"102\" x2=\"238\" y2=\"102\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"38\" x2=\"52\" y2=\"102\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"238\" y1=\"102\" x2=\"338\" y2=\"38\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"118\" y1=\"212\" x2=\"222\" y2=\"212\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"222\" y1=\"212\" x2=\"282\" y2=\"172\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"178\" y1=\"172\" x2=\"118\" y2=\"212\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"178\" y1=\"172\" x2=\"282\" y2=\"172\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"52\" y1=\"102\" x2=\"118\" y2=\"212\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"238\" y1=\"102\" x2=\"222\" y2=\"212\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"338\" y1=\"38\" x2=\"282\" y2=\"172\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"150\" y1=\"38\" x2=\"178\" y2=\"172\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"92\" y1=\"160\" x2=\"252\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n<line x1=\"252\" y1=\"160\" x2=\"300\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n<line x1=\"196\" y1=\"196\" x2=\"196\" y2=\"164\" stroke=\"#334155\" stroke-width=\"1.4\"/>\n<text x=\"136\" y=\"32\" font-size=\"17\">A</text><text x=\"340\" y=\"42\" font-size=\"17\">D</text>\n<text x=\"34\" y=\"108\" font-size=\"17\">B</text><text x=\"240\" y=\"96\" font-size=\"17\">C</text>\n<text x=\"160\" y=\"188\" font-size=\"17\">A′</text><text x=\"284\" y=\"188\" font-size=\"17\">D′</text>\n<text x=\"100\" y=\"232\" font-size=\"17\">B′</text><text x=\"220\" y=\"232\" font-size=\"17\">C′</text>\n<text x=\"202\" y=\"186\" font-size=\"15\">1,5 m</text>\n</svg></div>",
      "dapAn": "0,02",
      "giaiThich": "Gọi $x$ (m) là cạnh đáy lớn của bể, $x>4$. Hình chiếu của cạnh bên $AA'$ lên mặt đáy có độ dài $\\dfrac{x-4}{\\sqrt{2}}$ (hiệu hai nửa đường chéo của hai đáy) nên chiều cao của bể là $h_b=\\sqrt{3,5^2-\\dfrac{(x-4)^2}{2}}=\\sqrt{\\dfrac{49}{4}-\\dfrac{(x-4)^2}{2}}$. Thể tích bể là $V(x)=\\dfrac{h_b}{3}\\left(x^2+4x+16\\right)$. Đạo hàm và rút gọn được $V'(x)=\\dfrac{-(x-7)(3x^2+9x+14)}{6\\sqrt{\\dfrac{49}{4}-\\dfrac{(x-4)^2}{2}}}$; vì $3x^2+9x+14>0$ nên $V$ lớn nhất khi $x=7$ m, khi đó $h_b=\\dfrac{\\sqrt{31}}{2}$ m.<br>Khi mực nước cao $h$ mét, mặt nước là hình vuông cạnh $a=4+\\dfrac{6h}{\\sqrt{31}}$ (cạnh tăng tuyến tính từ $4$ ở đáy nhỏ tới $7$ ở miệng bể), và thể tích nước là $V_n=\\dfrac{h}{3}\\left(16+4a+a^2\\right)$. Lấy đạo hàm theo thời gian: $\\dfrac{dV_n}{dt}=a^2\\cdot\\dfrac{dh}{dt}$. Với $\\dfrac{dV_n}{dt}=0,5$ m$^3$/phút và $h=1,5$ m thì $a=4+\\dfrac{9}{\\sqrt{31}}\\approx5,62$ m, nên tốc độ dâng của mực nước là $\\dfrac{dh}{dt}=\\dfrac{0,5}{a^2}\\approx0,016\\approx0,02$ mét/phút."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Một xưởng may gia công có thể sản xuất tối đa $150$ nghìn chiếc áo mỗi năm. Nếu xưởng sản xuất $x$ nghìn chiếc áo trong một năm $(1\\le x\\le 150)$ thì chi phí vận hành và doanh thu lần lượt là $C(x)=0,004x^3+50x+60$ (triệu đồng) và $R(x)=170x$ (triệu đồng). Lợi nhuận lớn nhất mà xưởng may đạt được trong một năm là bao nhiêu triệu đồng?",
      "dapAn": "7940",
      "giaiThich": "Lợi nhuận là $L(x)=R(x)-C(x)=-0,004x^3+120x-60$ với $1\\le x\\le150$. $L'(x)=-0,012x^2+120=0\\Leftrightarrow x=100$ (trong đoạn đang xét). So sánh $L(1)=59,996$, $L(100)=7940$ và $L(150)=4440$ thấy lợi nhuận lớn nhất là $7940$ triệu đồng, đạt được khi sản xuất $100$ nghìn chiếc áo."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là km), một radar phát hiện một chiếc máy bay di chuyển trên một đường thẳng với tốc độ và hướng bay không đổi. Máy bay bay từ điểm $A(712;200;6)$ đến điểm $B(847;230;9)$ trong $12$ phút và trong $4$ phút tiếp theo máy bay có vị trí là điểm $C(x;y;z)$. Giá trị $x+y+z$ bằng bao nhiêu km?",
      "dapAn": "1142",
      "giaiThich": "$\\overrightarrow{AB}=(135;30;3)$. Trong $4$ phút tiếp theo máy bay đi được quãng đường bằng $\\dfrac{4}{12}=\\dfrac13$ quãng đường $AB$ và cùng hướng, nên $\\overrightarrow{BC}=\\dfrac13\\overrightarrow{AB}=(45;10;1)$. Vậy $C=(847+45;230+10;9+1)=(892;240;10)$ và $x+y+z=892+240+10=1142$."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Gọi $y_1$, $y_2$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số $y=-2x^3+3x^2+4$. Tính $403y_1+3y_2$.",
      "dapAn": "2027",
      "giaiThich": "$y'=-6x^2+6x=-6x(x-1)$ bằng $0$ tại $x=0$ và $x=1$; $y'$ đổi dấu từ âm sang dương tại $x=0$ và từ dương sang âm tại $x=1$. Do đó giá trị cực tiểu là $y_2=y(0)=4$ và giá trị cực đại là $y_1=y(1)=5$. Vậy $403y_1+3y_2=403\\cdot5+3\\cdot4=2027$."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Gọi $M$ là trung điểm của cạnh $B'C'$. Biết rằng vectơ $\\overrightarrow{AM}$ được biểu diễn dưới dạng $\\overrightarrow{AM}=x\\overrightarrow{AB}+y\\overrightarrow{AC}+z\\overrightarrow{AA'}$. Tính giá trị biểu thức $T=0,5x+y+z$.<div class=\"fig\"><svg viewBox=\"0 0 360 275\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình lăng trụ tam giác ABC.A'B'C', M là trung điểm của B'C'\">\n<line x1=\"78\" y1=\"42\" x2=\"298\" y2=\"42\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"78\" y1=\"42\" x2=\"158\" y2=\"112\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"158\" y1=\"112\" x2=\"298\" y2=\"42\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"118\" y1=\"198\" x2=\"318\" y2=\"198\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<line x1=\"118\" y1=\"198\" x2=\"196\" y2=\"258\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"196\" y1=\"258\" x2=\"318\" y2=\"198\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"78\" y1=\"42\" x2=\"118\" y2=\"198\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"158\" y1=\"112\" x2=\"196\" y2=\"258\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"298\" y1=\"42\" x2=\"318\" y2=\"198\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"118\" y1=\"198\" x2=\"228\" y2=\"77\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"6 5\"/>\n<circle cx=\"228\" cy=\"77\" r=\"3.5\" fill=\"#334155\"/>\n<text x=\"56\" y=\"40\" font-size=\"18\">A′</text><text x=\"300\" y=\"40\" font-size=\"18\">C′</text>\n<text x=\"140\" y=\"104\" font-size=\"18\">B′</text><text x=\"234\" y=\"72\" font-size=\"18\">M</text>\n<text x=\"96\" y=\"204\" font-size=\"18\">A</text><text x=\"320\" y=\"204\" font-size=\"18\">C</text>\n<text x=\"190\" y=\"276\" font-size=\"18\">B</text>\n</svg></div>",
      "dapAn": "1,75",
      "giaiThich": "Vì $M$ là trung điểm của $B'C'$ nên $\\overrightarrow{A'M}=\\dfrac12\\left(\\overrightarrow{A'B'}+\\overrightarrow{A'C'}\\right)=\\dfrac12\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}$ (do $\\overrightarrow{A'B'}=\\overrightarrow{AB}$, $\\overrightarrow{A'C'}=\\overrightarrow{AC}$ trong hình lăng trụ). Vậy $\\overrightarrow{AM}=\\overrightarrow{AA'}+\\overrightarrow{A'M}=\\dfrac12\\overrightarrow{AB}+\\dfrac12\\overrightarrow{AC}+\\overrightarrow{AA'}$, tức là $x=y=\\dfrac12$, $z=1$ và $T=0,5\\cdot\\dfrac12+\\dfrac12+1=1,75$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Trong không gian với hệ tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt đất là mặt phẳng $(Oxy)$, đỉnh cột $A(1;2;3)$ và đỉnh cột $B(7;2;11)$. Một drone $P$ cách $A$ một khoảng $6$ m và cách $B$ một khoảng $8$ m. Độ cao lớn nhất của drone $P$ so với mặt đất là bao nhiêu mét?<div class=\"fig\"><svg viewBox=\"0 0 360 285\" class=\"svg-fig\" role=\"img\" aria-label=\"Hai đỉnh cột A và B trên mặt đất trùng mặt phẳng Oxy, drone P cách A 6 mét và cách B 8 mét\">\n<polygon points=\"70,238 235,238 300,198 135,198\" fill=\"rgba(82,183,136,.12)\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/>\n<line x1=\"112\" y1=\"238\" x2=\"177\" y2=\"198\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"153\" y1=\"238\" x2=\"218\" y2=\"198\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"194\" y1=\"238\" x2=\"259\" y2=\"198\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"92\" y1=\"225\" x2=\"257\" y2=\"225\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"114\" y1=\"212\" x2=\"279\" y2=\"212\" stroke=\"#cbd5e1\" stroke-width=\"1.2\"/>\n<line x1=\"140\" y1=\"222\" x2=\"140\" y2=\"168\" stroke=\"#334155\" stroke-width=\"3\"/>\n<line x1=\"262\" y1=\"212\" x2=\"262\" y2=\"42\" stroke=\"#334155\" stroke-width=\"3\"/>\n<circle cx=\"140\" cy=\"166\" r=\"4\" fill=\"#334155\"/>\n<circle cx=\"262\" cy=\"40\" r=\"4\" fill=\"#334155\"/>\n<circle cx=\"128\" cy=\"104\" r=\"5\" fill=\"#16796f\"/>\n<line x1=\"128\" y1=\"104\" x2=\"140\" y2=\"166\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<line x1=\"128\" y1=\"104\" x2=\"262\" y2=\"40\" stroke=\"#16796f\" stroke-width=\"2\"/>\n<text x=\"118\" y=\"98\" font-size=\"18\">P</text>\n<text x=\"150\" y=\"170\" font-size=\"18\">A</text>\n<text x=\"268\" y=\"38\" font-size=\"18\">B</text>\n<text x=\"196\" y=\"268\" font-size=\"15\">Mặt đất trùng (Oxy)</text>\n</svg></div>",
      "dapAn": "8,76",
      "giaiThich": "Đặt $P(x;y;z)$; độ cao của drone so với mặt đất là $z$. Từ $PA=6$ và $PB=8$ ta có $(x-1)^2+(y-2)^2+(z-3)^2=36$ và $(x-7)^2+(y-2)^2+(z-11)^2=64$. Trừ hai phương trình theo vế được $12x+16z=132$, tức là $x=11-\\dfrac{4z}{3}$. Thay vào phương trình đầu: $\\left(10-\\dfrac{4z}{3}\\right)^2+(y-2)^2+(z-3)^2=36$. Vì $(y-2)^2\\ge0$ nên $\\left(10-\\dfrac{4z}{3}\\right)^2+(z-3)^2\\le36$, rút gọn thành $25z^2-294z+657\\le0$, tức là $3\\le z\\le8,76$. Giá trị $z=8,76$ đạt được khi $y=2$ và $x=-0,68$, thỏa mãn cả hai khoảng cách. Vậy độ cao lớn nhất của drone là $8,76$ mét."
    }
  ]
},
{
  "id": "gdtx-can-tho-2101",
  "moTa": "Sở Giáo dục và Đào tạo thành phố Cần Thơ · hệ Giáo dục thường xuyên (GDTX) · năm học 2025-2026 · mã đề 2101",
  "nhom": "gdtx",
  "pdfDapAn": "dap-an-can-tho-gdtx.pdf",
  "pdfDe": "de-can-tho-gdtx-2101.pdf",
  "questions": [
    {
      "answer": 2,
      "diem": 0.25,
      "giaiThich": "Theo quy tắc hình hộp, $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=\\overrightarrow{AC'}$. Chọn C.",
      "options": [
        "$\\overrightarrow{AC}$",
        "$\\overrightarrow{AD'}$",
        "$\\overrightarrow{AC'}$",
        "$\\overrightarrow{AB'}$"
      ],
      "phan": "I",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$ bằng",
      "so": 1,
      "type": "mcq"
    },
    {
      "answer": 3,
      "diem": 0.25,
      "giaiThich": "Khi $x\\to1$ thì $|y|\\to+\\infty$ (hai phía cho $+\\infty$ và $-\\infty$) nên đồ thị có tiệm cận đứng $x=1$. Chọn D.",
      "options": [
        "$y=2$",
        "$y=-1$",
        "$x=3$",
        "$x=1$"
      ],
      "phan": "I",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$1$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$+$</td><td>||</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr><td>$y$</td><td>$-1$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td><td>$-\\infty$ ↗</td><td>$2$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr></table></div>Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là",
      "so": 2,
      "type": "mcq"
    },
    {
      "answer": 1,
      "diem": 0.25,
      "giaiThich": "Từ bảng biến thiên, các giá trị của $y$ trên đoạn đạt cao nhất là $5$ tại $x=0$. Chọn B.",
      "options": [
        "$-3$",
        "$5$",
        "$0$",
        "$4$"
      ],
      "phan": "I",
      "q": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[-1;3]$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-1$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$3$</td></tr><tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr><tr><td>$y$</td><td>$0$</td><td class=\"arrow\">↗</td><td>$5$</td><td class=\"arrow\">↘</td><td>$1$</td><td class=\"arrow\">↗</td><td>$4$</td></tr></table></div>Giá trị lớn nhất của hàm số $y=f(x)$ trên đoạn $[-1;3]$ là",
      "so": 3,
      "type": "mcq"
    },
    {
      "answer": 1,
      "diem": 0.25,
      "giaiThich": "Hệ số của $\\vec i,\\vec j,\\vec k$ lần lượt là $-2,-1,3$ nên $\\vec a=(-2;-1;3)$. Chọn B.",
      "options": [
        "$(0;-2;3)$",
        "$(-2;-1;3)$",
        "$(-2;1;3)$",
        "$(-2;3;0)$"
      ],
      "phan": "I",
      "q": "Trong không gian $Oxyz$, cho $\\vec a=-2\\vec i-\\vec j+3\\vec k$. Tọa độ của vectơ $\\vec a$ là",
      "so": 4,
      "type": "mcq"
    },
    {
      "answer": 1,
      "diem": 0.25,
      "giaiThich": "Hai nhánh đồ thị tiến sát đường thẳng nét đứt nằm ngang $y=1$ khi $x\\to\\pm\\infty$, đó là tiệm cận ngang. Chọn B.",
      "options": [
        "$x=2$",
        "$y=1$",
        "$x=1$",
        "$y=2$"
      ],
      "phan": "I",
      "q": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng 1, tiệm cận ngang y bằng 1, cắt trục tung tại 2 và trục hoành tại 2\"><line x1=\"20\" y1=\"190\" x2=\"325\" y2=\"190\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"150\" y1=\"245\" x2=\"150\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"190\" y1=\"15\" x2=\"190\" y2=\"245\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"20\" y1=\"150\" x2=\"325\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><path d=\"M30,146 C80,142 130,128 150,110 C168,94 180,60 186,20\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><path d=\"M196,245 C202,215 214,196 230,190 C260,180 300,168 322,162\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><text x=\"136\" y=\"208\" font-size=\"15\">O</text><text x=\"186\" y=\"208\" font-size=\"15\">1</text><text x=\"226\" y=\"208\" font-size=\"15\">2</text><text x=\"132\" y=\"114\" font-size=\"15\">2</text><text x=\"132\" y=\"154\" font-size=\"15\">1</text><text x=\"318\" y=\"185\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"157\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>Đường tiệm cận ngang của đồ thị hàm số đã cho có phương trình là",
      "so": 5,
      "type": "mcq"
    },
    {
      "answer": 2,
      "diem": 0.25,
      "giaiThich": "Đồ thị đi xuống tới điểm thấp nhất cục bộ $(1;-1)$ rồi đi lên, nên hàm số đạt cực tiểu tại $x=1$. Chọn C.",
      "options": [
        "$x=3$",
        "$x=-1$",
        "$x=1$",
        "$x=0$"
      ],
      "phan": "I",
      "q": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị bậc ba có cực đại tại điểm trừ 1, 3 và cực tiểu tại điểm 1, trừ 1\"><line x1=\"20\" y1=\"160\" x2=\"325\" y2=\"160\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"170\" y1=\"245\" x2=\"170\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/><path d=\"M95,245 C110,190 118,90 130,55 C140,30 160,32 178,70 C196,108 202,168 214,190 C226,212 246,200 258,150 C266,115 272,60 280,20\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><line x1=\"130\" y1=\"42\" x2=\"130\" y2=\"160\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/><line x1=\"214\" y1=\"196\" x2=\"214\" y2=\"160\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/><text x=\"118\" y=\"178\" font-size=\"15\">-1</text><text x=\"156\" y=\"178\" font-size=\"15\">O</text><text x=\"210\" y=\"178\" font-size=\"15\">1</text><text x=\"176\" y=\"46\" font-size=\"15\">3</text><text x=\"176\" y=\"124\" font-size=\"15\">1</text><text x=\"176\" y=\"200\" font-size=\"15\">-1</text><text x=\"318\" y=\"155\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"177\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>Hàm số $y=f(x)$ đạt cực tiểu tại điểm",
      "so": 6,
      "type": "mcq"
    },
    {
      "answer": 2,
      "diem": 0.25,
      "giaiThich": "Cộng từng tọa độ: $\\vec a+\\vec b=(2+1;-1+0;3-2)=(3;-1;1)$. Chọn C. (Lưu ý: đề gốc in phương án B và D trùng nhau.)",
      "options": [
        "$(4;-1;-1)$",
        "$(1;-1;5)$",
        "$(3;-1;1)$",
        "$(1;-1;5)$"
      ],
      "phan": "I",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a=(2;-1;3)$ và $\\vec b=(1;0;-2)$. Tọa độ của vectơ $\\vec a+\\vec b$ là",
      "so": 7,
      "type": "mcq"
    },
    {
      "answer": 1,
      "diem": 0.25,
      "giaiThich": "$ABCD$ là hình bình hành nên $\\overrightarrow{AD}=\\overrightarrow{BC}=(-4;-5;-1)$, suy ra $D=A+(-4;-5;-1)=(-3;-6;1)$. Chọn B.",
      "options": [
        "$(-3;-6;-1)$",
        "$(-3;-6;1)$",
        "$(3;-6;1)$",
        "$(3;-6;-1)$"
      ],
      "phan": "I",
      "q": "Trong không gian $Oxyz$, cho hình bình hành $ABCD$ với $A(1;-1;2)$, $B(3;3;3)$, $C(-1;-2;2)$. Tọa độ điểm $D$ là",
      "so": 8,
      "type": "mcq"
    },
    {
      "answer": 0,
      "diem": 0.25,
      "giaiThich": "$y'=\\dfrac{2}{(x+1)^2}>0$ nên hàm số đồng biến trên $[1;2]$; giá trị lớn nhất tại $x=2$ bằng $\\dfrac{1}{3}$. Chọn A.",
      "options": [
        "$\\dfrac13$",
        "$3$",
        "$\\dfrac12$",
        "$-1$"
      ],
      "phan": "I",
      "q": "Giá trị lớn nhất của hàm số $y=\\dfrac{x-1}{x+1}$ trên đoạn $[1;2]$ bằng",
      "so": 9,
      "type": "mcq"
    },
    {
      "answer": 1,
      "diem": 0.25,
      "giaiThich": "$\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos60^\\circ=4\\cdot4\\cdot\\dfrac12=8$. Chọn B.",
      "options": [
        "$-8\\sqrt3$",
        "$8$",
        "$-8$",
        "$8\\sqrt3$"
      ],
      "phan": "I",
      "q": "Cho hai vectơ $\\vec a$, $\\vec b$ thỏa mãn $|\\vec a|=|\\vec b|=4$ và $(\\vec a,\\vec b)=60^\\circ$. Tích vô hướng $\\vec a\\cdot\\vec b$ bằng",
      "so": 10,
      "type": "mcq"
    },
    {
      "answer": 2,
      "diem": 0.25,
      "giaiThich": "$y'>0$ trên $(-\\infty;-2)$ và $(1;+\\infty)$; trong các phương án chỉ có $(1;+\\infty)$ đúng. Chọn C.",
      "options": [
        "$(-\\infty;8)$",
        "$(-2;1)$",
        "$(1;+\\infty)$",
        "$(-\\infty;1)$"
      ],
      "phan": "I",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr><tr><td>$y$</td><td>$-\\infty$</td><td class=\"arrow\">↗</td><td>$8$</td><td class=\"arrow\">↘</td><td>$4$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td></tr></table></div>Hàm số $y=f(x)$ đồng biến trên khoảng",
      "so": 11,
      "type": "mcq"
    },
    {
      "answer": 0,
      "diem": 0.25,
      "giaiThich": "$AB=\\sqrt{5^2+6^2+7^2}=\\sqrt{110}\\approx10,49$; $AC=\\sqrt{7^2+10^2+12^2}=\\sqrt{293}\\approx17,12$; $BC=\\sqrt{2^2+4^2+5^2}=\\sqrt{45}\\approx6,71$. Tổng $\\approx34,31\\approx34,3$. Chọn A.",
      "options": [
        "$34,3$",
        "$37,1$",
        "$36,6$",
        "$35,4$"
      ],
      "phan": "I",
      "q": "Trên phần mềm mô phỏng việc điều khiển drone giao hàng trong không gian $Oxyz$, một đội gồm ba drone giao hàng $A,B,C$ đang có tọa độ là $A(1;1;2)$, $B(6;7;9)$, $C(8;11;14)$ (minh họa như hình vẽ). Gọi $d_1=AB$, $d_2=AC$, $d_3=BC$ lần lượt là khoảng cách giữa mỗi cặp drone giao hàng trên. Giá trị của $d_1+d_2+d_3$ bằng (kết quả làm tròn đến hàng phần chục)",
      "so": 12,
      "type": "mcq"
    },
    {
      "diem": 1,
      "giaiThich": "a) Đúng: $60-10=50$. b) Sai: với giá trị đại diện $15,25,35,45,55$, trung bình lớp 12B là $\\dfrac{3\\cdot15+5\\cdot25+8\\cdot35+2\\cdot45+12\\cdot55}{30}=40$ phút. c) Đúng: $\\dfrac{10+20}{2}=15$. d) Sai: $n=30$, vị trí $Q_3$ là $22,5$ thuộc nhóm $[30;40)$ nên $Q_3=30+\\dfrac{22,5-12}{12}\\cdot10=38,75\\ne45$.",
      "phan": "II",
      "q": "Khảo sát thời gian tập thể dục trong ngày của học sinh lớp 12A và 12B thu được mẫu số liệu ghép nhóm sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>Thời gian (phút)</td><td>$[10;20)$</td><td>$[20;30)$</td><td>$[30;40)$</td><td>$[40;50)$</td><td>$[50;60)$</td></tr><tr><td>Số học sinh lớp 12A</td><td>$5$</td><td>$7$</td><td>$12$</td><td>$10$</td><td>$6$</td></tr><tr><td>Số học sinh lớp 12B</td><td>$3$</td><td>$5$</td><td>$8$</td><td>$2$</td><td>$12$</td></tr></table></div>",
      "so": 1,
      "statements": [
        {
          "answer": true,
          "text": "Khoảng biến thiên về thời gian tập thể dục của hai lớp 12A và 12B là 50 phút."
        },
        {
          "answer": false,
          "text": "Thời gian tập thể dục trung bình của học sinh lớp 12B là 39 phút."
        },
        {
          "answer": true,
          "text": "Giá trị đại diện của nhóm $[10;20)$ là 15."
        },
        {
          "answer": false,
          "text": "Tứ phân vị $Q_3$ của mẫu số liệu ghép nhóm của lớp 12A là 45."
        }
      ],
      "type": "tf",
      "diemY": 0.25
    },
    {
      "diem": 1,
      "giaiThich": "a) Đúng: nhánh trái giảm từ $+\\infty$ xuống $1$ tại $x=-2$ rồi tăng lên $+\\infty$; nhánh phải tăng từ $-\\infty$ lên $-3$ tại $x=0$ rồi giảm về $-\\infty$, khớp bảng in kèm. b) Sai: trên $(-2;-1)$ đồ thị đi lên nên hàm số đồng biến. c) Đúng: hai nhánh tiến sát đường $x=-1$. d) Đúng: giao điểm của tiệm cận đứng $x=-1$ với tiệm cận xiên là $(-1;-1)$, là tâm đối xứng của đồ thị.",
      "phan": "II",
      "q": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên.<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm phân thức có tiệm cận đứng x bằng trừ 1, tiệm cận xiên, điểm thấp nhất trừ 2, 1 và điểm cao nhất 0, trừ 3\"><line x1=\"20\" y1=\"120\" x2=\"325\" y2=\"120\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"250\" y1=\"265\" x2=\"250\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"210\" y1=\"15\" x2=\"210\" y2=\"265\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"25\" y1=\"35\" x2=\"320\" y2=\"235\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><path d=\"M30,55 C70,85 105,100 130,100 C160,100 195,75 205,20\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><path d=\"M216,265 C222,225 235,205 250,200 C275,192 300,215 318,250\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><line x1=\"130\" y1=\"100\" x2=\"130\" y2=\"120\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/><text x=\"118\" y=\"138\" font-size=\"15\">-2</text><text x=\"200\" y=\"138\" font-size=\"15\">-1</text><text x=\"256\" y=\"138\" font-size=\"15\">O</text><text x=\"256\" y=\"104\" font-size=\"15\">1</text><text x=\"256\" y=\"164\" font-size=\"15\">-1</text><text x=\"256\" y=\"204\" font-size=\"15\">-3</text><text x=\"318\" y=\"115\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"257\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>",
      "so": 2,
      "statements": [
        {
          "answer": true,
          "text": "Bảng biến thiên của hàm số $y=f(x)$ là<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$-1$</td><td></td><td>$0$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>||</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr><td>$y$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$1$</td><td class=\"arrow\">↗</td><td>$+\\infty$</td><td>$-\\infty$ ↗</td><td>$-3$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr></table></div>"
        },
        {
          "answer": false,
          "text": "Hàm số nghịch biến trên khoảng $(-2;-1)$."
        },
        {
          "answer": true,
          "text": "Đồ thị hàm số có đường tiệm cận đứng là $x=-1$."
        },
        {
          "answer": true,
          "text": "Đồ thị hàm số có tâm đối xứng là $I(-1;-1)$."
        }
      ],
      "type": "tf",
      "diemY": 0.25
    },
    {
      "diem": 1,
      "giaiThich": "$v(t)=S'(t)=-3t^2+18t+1$, $a(t)=v'(t)=-6t+18$. a) Sai: $v(2)=25$ m/s. b) Sai: $S(1)=19$ m. c) Đúng: $a(2)=6>-6=a(4)$. d) Đúng: $v$ là parabol đỉnh tại $t=3$, $v(3)=28$ m/s là giá trị lớn nhất.",
      "phan": "II",
      "q": "Một chất điểm đi được quãng đường $S(t)$ (đơn vị mét) là hàm phụ thuộc thời gian $t$ (đơn vị giây) được cho bởi phương trình $S(t)=-t^3+9t^2+t+10$.",
      "so": 3,
      "statements": [
        {
          "answer": false,
          "text": "Vận tốc của chuyển động tại thời điểm $t=2$ giây bằng $15$ m/s."
        },
        {
          "answer": false,
          "text": "Quãng đường đi được sau khi xuất phát 1 giây bằng $18$ m."
        },
        {
          "answer": true,
          "text": "Gia tốc của chuyển động tại thời điểm $t=2$ giây lớn hơn gia tốc của chuyển động tại thời điểm $t=4$ giây."
        },
        {
          "answer": true,
          "text": "Vận tốc của chuyển động đạt giá trị lớn nhất là $28$ m/s."
        }
      ],
      "type": "tf",
      "diemY": 0.25
    },
    {
      "diem": 1,
      "giaiThich": "Ta có $A(0;0;0)$, $B(2;0;0)$, $D(0;6;0)$, $S(0;0;7)$, $C(2;6;0)$. a) Sai: trung điểm $BD$ là $(1;3;0)$. b) Đúng: $\\overrightarrow{SB}=(2;0;-7)$, $\\overrightarrow{CD}=(-2;0;0)$ nên tích vô hướng bằng $-4$. c) Đúng. d) Sai: $\\overrightarrow{SC}=(2;6;-7)$, $\\overrightarrow{BD}=(-2;6;0)$, $\\cos$ của góc bằng $\\dfrac{32}{\\sqrt{89}\\sqrt{40}}\\approx0,54$ nên góc $\\approx57,6^\\circ<60^\\circ$.",
      "phan": "II",
      "q": "Trong không gian $Oxyz$, cho hình chóp $S.ABCD$ có điểm $A$ trùng với gốc tọa độ, các điểm $B,D,S$ lần lượt thuộc $Ox,Oy,Oz$ như hình bên dưới. Biết rằng $AB=2$, $AD=6$ và $SA=7$.<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình chóp S.ABCD với A trùng gốc tọa độ, B trên Ox, D trên Oy, S trên Oz\"><line x1=\"150\" y1=\"210\" x2=\"60\" y2=\"255\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"150\" y1=\"210\" x2=\"310\" y2=\"210\" stroke=\"#334155\" stroke-width=\"1.4\"/><line x1=\"150\" y1=\"210\" x2=\"150\" y2=\"25\" stroke=\"#334155\" stroke-width=\"1.4\"/><polygon points=\"150,45 85,240 230,240 285,210\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"2\"/><line x1=\"150\" y1=\"45\" x2=\"150\" y2=\"210\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"150\" y1=\"210\" x2=\"85\" y2=\"240\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"150\" y1=\"210\" x2=\"285\" y2=\"210\" stroke=\"#94a3b8\" stroke-dasharray=\"5 5\"/><line x1=\"150\" y1=\"45\" x2=\"230\" y2=\"240\" stroke=\"#16796f\" stroke-width=\"2\"/><text x=\"140\" y=\"40\" font-size=\"16\" font-style=\"italic\">S</text><text x=\"155\" y=\"205\" font-size=\"15\">A ≡ O</text><text x=\"70\" y=\"258\" font-size=\"16\" font-style=\"italic\">B</text><text x=\"228\" y=\"258\" font-size=\"16\" font-style=\"italic\">C</text><text x=\"288\" y=\"205\" font-size=\"16\" font-style=\"italic\">D</text><text x=\"48\" y=\"268\" font-size=\"15\" font-style=\"italic\">x</text><text x=\"315\" y=\"215\" font-size=\"15\" font-style=\"italic\">y</text><text x=\"140\" y=\"20\" font-size=\"15\" font-style=\"italic\">z</text></svg></div>",
      "so": 4,
      "statements": [
        {
          "answer": false,
          "text": "Tọa độ trung điểm của đoạn thẳng $BD$ là $(1;3;7)$."
        },
        {
          "answer": true,
          "text": "Tích vô hướng $\\overrightarrow{SB}\\cdot\\overrightarrow{CD}$ bằng $-4$."
        },
        {
          "answer": true,
          "text": "Tọa độ của điểm $S$ là $(0;0;7)$."
        },
        {
          "answer": false,
          "text": "Góc giữa hai vectơ $\\overrightarrow{SC}$ và $\\overrightarrow{BD}$ lớn hơn $60^\\circ$."
        }
      ],
      "type": "tf",
      "diemY": 0.25
    },
    {
      "dapAn": "55,7",
      "diem": 0.5,
      "giaiThich": "Giá trị đại diện các nhóm là $75,125,175,225,275$; trung bình $\\bar x=\\dfrac{5\\cdot75+10\\cdot125+9\\cdot175+4\\cdot225+2\\cdot275}{30}=155$. Phương sai $=\\dfrac{5(75-155)^2+10(125-155)^2+9(175-155)^2+4(225-155)^2+2(275-155)^2}{30}=3100$. Độ lệch chuẩn $\\sqrt{3100}\\approx55,7$.",
      "phan": "III",
      "q": "Một bác tài xế thống kê lại độ dài quãng đường (đơn vị: km) bác đã lái xe mỗi ngày trong một tháng ở bảng sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>Độ dài quãng đường (km)</td><td>$[50;100)$</td><td>$[100;150)$</td><td>$[150;200)$</td><td>$[200;250)$</td><td>$[250;300)$</td></tr><tr><td>Số ngày</td><td>$5$</td><td>$10$</td><td>$9$</td><td>$4$</td><td>$2$</td></tr></table></div>Tính độ lệch chuẩn của mẫu số liệu đã cho (làm tròn kết quả đến hàng phần mười).",
      "so": 1,
      "type": "short"
    },
    {
      "dapAn": "489",
      "diem": 0.5,
      "giaiThich": "Trong 10 phút máy bay dịch chuyển $\\overrightarrow{AB}=(140;50;1)$; sau 10 phút nữa $D=B+\\overrightarrow{AB}=(1080;600;9)$. Vậy $x-y+z=1080-600+9=489$.",
      "phan": "III",
      "q": "Trong không gian $Oxyz$ (đơn vị đo lấy theo km), radar phát hiện một chiếc máy bay di chuyển với tốc độ và hướng không đổi từ điểm $A(800;500;7)$ đến điểm $B(940;550;8)$ trong 10 phút. Nếu máy bay tiếp tục giữ nguyên tốc độ và hướng bay thì tọa độ của máy bay sau 10 phút tiếp theo là $D(x;y;z)$. Tính giá trị biểu thức $x-y+z$.",
      "so": 2,
      "type": "short"
    },
    {
      "dapAn": "2,72",
      "diem": 0.5,
      "giaiThich": "$y'=\\ln x+1>0$ trên $[1;e]$ nên hàm số đồng biến; giá trị lớn nhất tại $x=e$ bằng $e\\ln e=e\\approx2,72$.",
      "phan": "III",
      "q": "Tìm giá trị lớn nhất của hàm số $y=x\\ln x$ trên đoạn $[1;e]$ (làm tròn đến hàng phần trăm).",
      "so": 3,
      "type": "short"
    },
    {
      "dapAn": "6,34",
      "diem": 0.5,
      "giaiThich": "Hộp có kích thước $x\\times(60-2x)\\times(30-2x)$ với $0<x<15$, thể tích $V(x)=x(60-2x)(30-2x)=4x^3-180x^2+1800x$. $V'(x)=12x^2-360x+1800=0$ cho $x=15-5\\sqrt3\\approx6,34$ (nghiệm còn lại $15+5\\sqrt3>15$ bị loại); tại đó $V$ đạt lớn nhất.",
      "phan": "III",
      "q": "Từ một tấm bìa hình chữ nhật có chiều rộng 30 cm và chiều dài 60 cm. Người ta cắt ở bốn góc của tấm bìa, mỗi góc một hình vuông có cạnh $x$ (cm) và gấp lại để tạo thành chiếc hộp có dạng hình hộp chữ nhật không nắp (như hình minh họa). Tìm $x$ để thể tích khối hộp là lớn nhất (kết quả làm tròn đến hàng phần trăm).",
      "so": 4,
      "type": "short"
    },
    {
      "dapAn": "-4",
      "diem": 0.5,
      "giaiThich": "Từ đồ thị, giá trị cực tiểu là $-4$ (tại $x=0$) và giá trị cực đại là $0$ (tại $x=2$); tổng bằng $-4$.",
      "phan": "III",
      "q": "Cho hàm số bậc ba $y=f(x)$ có đồ thị như hình vẽ bên dưới.<div class=\"fig\"><svg viewBox=\"0 0 340 280\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị bậc ba có cực tiểu tại 0, trừ 4 và cực đại tại 2, 0\"><line x1=\"20\" y1=\"80\" x2=\"325\" y2=\"80\" stroke=\"#334155\" stroke-width=\"1.6\"/><line x1=\"130\" y1=\"265\" x2=\"130\" y2=\"15\" stroke=\"#334155\" stroke-width=\"1.6\"/><path d=\"M70,20 C85,90 100,190 130,220 C155,245 185,190 205,120 C218,75 232,62 245,80 C258,98 268,170 282,240\" fill=\"none\" stroke=\"#16796f\" stroke-width=\"3\"/><line x1=\"190\" y1=\"150\" x2=\"190\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\"/><text x=\"88\" y=\"98\" font-size=\"15\">-1</text><text x=\"116\" y=\"98\" font-size=\"15\">O</text><text x=\"186\" y=\"98\" font-size=\"15\">1</text><text x=\"226\" y=\"98\" font-size=\"15\">2</text><text x=\"266\" y=\"98\" font-size=\"15\">3</text><text x=\"100\" y=\"154\" font-size=\"15\">-2</text><text x=\"100\" y=\"224\" font-size=\"15\">-4</text><text x=\"318\" y=\"75\" font-size=\"16\" font-style=\"italic\">x</text><text x=\"137\" y=\"24\" font-size=\"16\" font-style=\"italic\">y</text></svg></div>Tính tổng giá trị cực đại và cực tiểu của hàm số $y=f(x)$.",
      "so": 5,
      "type": "short"
    },
    {
      "dapAn": "4",
      "diem": 0.5,
      "giaiThich": "$G=\\left(\\dfrac{0+1-1}{3};\\dfrac{0+2+4}{3};\\dfrac{0-1-5}{3}\\right)=(0;2;-2)$ nên $a+b-c=0+2-(-2)=4$.",
      "phan": "III",
      "q": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-1)$ và $B(-1;4;-5)$. Gọi $G(a;b;c)$ là trọng tâm của tam giác $OAB$. Tính giá trị biểu thức $a+b-c$.",
      "so": 6,
      "type": "short"
    }
  ],
  "thoiGianPhut": 90,
  "title": "Đề kiểm tra cuối học kỳ I Toán 12 GDTX — Sở GD&ĐT TP. Cần Thơ (mã đề 2101)"
},
{
  "id": "gdtx-chau-duc-1201",
  "nhom": "gdtx",
  "title": "Đề kiểm tra cuối học kì I Toán 12 – Trung tâm GDTX-DN-GTVL Châu Đức (TP.HCM) – Mã đề 1201",
  "moTa": "Trung tâm GDTX-DN-GTVL Châu Đức, Sở GD&ĐT TP Hồ Chí Minh (đề của trung tâm, không phải đề chung của Sở) · năm học 2025–2026 theo nguồn đăng (đề gốc không in năm học) · mã đề 1201",
  "thoiGianPhut": 90,
  "pdfDe": "gdtx-chau-duc-1201-de.pdf",
  "pdfDapAn": "gdtx-chau-duc-dap-an.pdf",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Thống kê chiều cao (đơn vị: centimét) của 36 học sinh khối 12 ta được mẫu số liệu ghép nhóm như sau<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Nhóm chiều cao</th><th>[160;163)</th><th>[163;166)</th><th>[166;169)</th><th>[169;172)</th><th>[172;175)</th><th>Cộng</th></tr><tr><td>Tần số</td><td>7</td><td>11</td><td>9</td><td>7</td><td>2</td><td>$n=36$</td></tr></table>Trung vị của mẫu số liệu ghép nhóm trên là",
      "options": [
        "165",
        "167",
        "166",
        "164"
      ],
      "answer": 2,
      "giaiThich": "$n=36$, vị trí trung vị $18$ thuộc nhóm $[163;166)$ (tần số tích lũy trước đó là $7$). $M_e=163+\\dfrac{18-7}{11}\\cdot3=166$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a=(2;1;-2)$ và $\\vec b=(1;-1;2)$. Tọa độ của vectơ $\\vec a-\\vec b$ là",
      "options": [
        "$(-1;-2;4)$",
        "$(1;0;0)$",
        "$(1;2;0)$",
        "$(1;2;-4)$"
      ],
      "answer": 3,
      "giaiThich": "Trừ từng tọa độ: $(2-1;\\,1-(-1);\\,-2-2)=(1;2;-4)$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a=3\\vec i-5\\vec j-7\\vec k$. Tọa độ của vectơ $\\vec a$ là",
      "options": [
        "$(3;5;7)$",
        "$(3;-5;7)$",
        "$(3;-5;-7)$",
        "$(-3;5;7)$"
      ],
      "answer": 2,
      "giaiThich": "Hệ số của $\\vec i,\\vec j,\\vec k$ lần lượt là $3,-5,-7$."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Khẳng định nào dưới đây đúng? (hình hộp chữ nhật $ABCD.A'B'C'D'$ như hình vẽ trong đề gốc)",
      "options": [
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=\\overrightarrow{AC'}$",
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=3\\overrightarrow{AC'}$",
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=3\\overrightarrow{C'A}$",
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=\\overrightarrow{C'A}$"
      ],
      "answer": 0,
      "giaiThich": "Quy tắc hình hộp: tổng ba vectơ cạnh xuất phát từ $A$ bằng vectơ đường chéo $\\overrightarrow{AC'}$."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Hàm số nào trong các hàm số dưới đây có đồ thị như hình vẽ bên?<svg viewBox=\"0 0 320 200\" width=\"320\" style=\"display:block;margin:8px auto\"><line x1=\"20\" y1=\"100\" x2=\"310\" y2=\"100\" stroke=\"#333\"/><line x1=\"110\" y1=\"190\" x2=\"110\" y2=\"10\" stroke=\"#333\"/><path d=\"M55,25 C75,90 90,165 110,172 C140,180 165,120 205,55 C225,25 255,25 270,60 C282,90 285,150 290,185\" fill=\"none\" stroke=\"#333\" stroke-width=\"2\"/><circle cx=\"65\" cy=\"40\" r=\"3\" fill=\"red\"/><circle cx=\"235\" cy=\"40\" r=\"3\" fill=\"red\"/><circle cx=\"285\" cy=\"172\" r=\"3\" fill=\"red\"/><text x=\"55\" y=\"115\">-1</text><text x=\"230\" y=\"115\">2</text><text x=\"278\" y=\"115\">3</text><text x=\"118\" y=\"45\">2</text><text x=\"118\" y=\"175\">-2</text><text x=\"300\" y=\"95\">x</text><text x=\"118\" y=\"20\">y</text></svg>",
      "options": [
        "$y=-x^3+3x^2-2$",
        "$y=x^3-3x^2-2$",
        "$y=-x^3-3x^2-2$",
        "$y=-x^3+3x^2+2$"
      ],
      "answer": 0,
      "giaiThich": "Đồ thị đi xuống ở hai đầu nên hệ số $x^3$ âm; cực tiểu tại $x=0$ với $y=-2$, cực đại tại $x=2$ với $y=2$: khớp $y=-x^3+3x^2-2$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Một nhà sách thống kê số tiền (đơn vị: chục nghìn đồng) mà 44 khách hàng đã mua trong một ngày, số liệu được ghi lại trong bảng bên dưới<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Nhóm</th><th>[40;45)</th><th>[45;50)</th><th>[50;55)</th><th>[55;60)</th><th>[60;65)</th><th>[65;70)</th><th>Cộng</th></tr><tr><td>Tần số</td><td>4</td><td>14</td><td>8</td><td>10</td><td>6</td><td>2</td><td>$n=44$</td></tr></table>Phương sai của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần chục) là",
      "options": [
        "46,1",
        "53,2",
        "6,8",
        "47,1"
      ],
      "answer": 0,
      "giaiThich": "Giá trị đại diện $42{,}5;47{,}5;\\dots;67{,}5$, trung bình $\\bar x\\approx53{,}18$. Phương sai $\\approx46{,}13\\approx46{,}1$."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Hai mẫu số liệu ghép nhóm $M_1,M_2$ có bảng tần số ghép nhóm như sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th></th><th>Nhóm</th><th>[8;10)</th><th>[10;12)</th><th>[12;14)</th><th>[14;16)</th><th>[16;18)</th></tr><tr><td>$M_1$</td><td>Tần số</td><td>3</td><td>4</td><td>8</td><td>6</td><td>4</td></tr><tr><td>$M_2$</td><td>Tần số</td><td>6</td><td>8</td><td>16</td><td>12</td><td>8</td></tr></table>Gọi $s_1,s_2$ lần lượt là độ lệch chuẩn của mẫu số liệu ghép nhóm $M_1,M_2$. Phát biểu nào sau đây là đúng?",
      "options": [
        "$s_1=s_2$",
        "$2s_1=s_2$",
        "$4s_1=s_2$",
        "$s_1=2s_2$"
      ],
      "answer": 0,
      "giaiThich": "Mọi tần số của $M_2$ gấp đôi $M_1$ nên tỉ lệ tần số không đổi; trung bình và phương sai như nhau, do đó $s_1=s_2$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Trong không gian $(Oxyz)$, cho ba điểm $A(1;2;3),B(4;5;6),C(-2;2;0)$. Tọa độ trọng tâm của tam giác $ABC$ bằng",
      "options": [
        "$(1;3;3)$",
        "$(0;3;3)$",
        "$(3;9;9)$",
        "$(1;0;0)$"
      ],
      "answer": 0,
      "giaiThich": "Trung bình cộng tọa độ ba đỉnh: $\\left(\\dfrac{1+4-2}{3};\\dfrac{2+5+2}{3};\\dfrac{3+6+0}{3}\\right)=(1;3;3)$."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Tiệm cận ngang của đồ thị hàm số $y=\\dfrac{3x-3}{x-3}$ là đường thẳng có phương trình",
      "options": [
        "$y=1$",
        "$y=-3$",
        "$y=2$",
        "$y=3$"
      ],
      "answer": 3,
      "giaiThich": "$\\lim_{x\\to\\pm\\infty}y=3$ nên tiệm cận ngang là $y=3$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình sau<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$-\\infty$</td><td>$\\nearrow$</td><td>$4$</td><td>$\\searrow$</td><td>$-3$</td><td>$\\nearrow$</td><td>$8$</td><td>$\\searrow$</td><td>$-\\infty$</td></tr></table>Giá trị lớn nhất của hàm số $f(x)$ trên đoạn $[-\\infty;0]$ là",
      "options": [
        "4",
        "2",
        "-3",
        "8"
      ],
      "answer": 0,
      "giaiThich": "Trên $(-\\infty;0]$ hàm đạt giá trị lớn nhất $4$ tại $x=-1$ (đề gốc in $[-\\infty;0]$)."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Thống kê chiều cao (đơn vị: centimét) của 36 học sinh khối 12 ta được mẫu số liệu ghép nhóm như sau<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Nhóm chiều cao</th><th>[160;163)</th><th>[163;166)</th><th>[166;169)</th><th>[169;172)</th><th>[172;175)</th><th>Cộng</th></tr><tr><td>Tần số</td><td>6</td><td>11</td><td>9</td><td>7</td><td>3</td><td>$n=36$</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm trên là",
      "options": [
        "15",
        "12",
        "4",
        "11"
      ],
      "answer": 0,
      "giaiThich": "Khoảng biến thiên $=175-160=15$."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình sau<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$\\Vert$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$+\\infty$</td><td>$\\searrow$</td><td>$3$</td><td>$\\nearrow$</td><td>$+\\infty\\ \\Vert\\ -\\infty$</td><td>$\\nearrow$</td><td>$-1$</td><td>$\\searrow$</td><td>$-\\infty$</td></tr></table>Hàm số $f(x)$ đồng biến trên khoảng nào dưới đây?",
      "options": [
        "$(-2;2)$",
        "$(0;2)$",
        "$(3;+\\infty)$",
        "$(-\\infty;-1)$"
      ],
      "answer": 1,
      "giaiThich": "$f'(x)>0$ trên $(-2;0)$ và $(0;2)$; trong các phương án chỉ $(0;2)$ nằm trọn trong một khoảng đồng biến."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như hình sau:<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-3$</td><td></td><td>$1$</td><td></td><td>$4$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$+\\infty$</td><td>$\\searrow$</td><td>$-2$</td><td>$\\nearrow$</td><td>$3$</td><td>$\\searrow$</td><td>$1$</td><td>$\\nearrow$</td><td>$+\\infty$</td></tr></table>",
      "statements": [
        {
          "text": "Hàm số $f(x)$ nghịch biến trên $(1;3)$.",
          "answer": true
        },
        {
          "text": "Giá trị cực đại của hàm số $f(x)$ là $f(1)$.",
          "answer": true
        },
        {
          "text": "Hàm số $f(x)$ có đúng hai điểm cực trị.",
          "answer": false
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[1;5]$ bằng $1$.",
          "answer": true
        }
      ],
      "giaiThich": "a) $f'<0$ trên $(1;4)$ nên nghịch biến trên $(1;3)$: Đúng. b) $f$ đạt cực đại tại $x=1$, giá trị cực đại $f(1)=3$: Đúng. c) Có ba điểm cực trị $x=-3,1,4$: Sai. d) Trên $[1;5]$, giá trị nhỏ nhất là $f(4)=1$: Đúng."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Cho hàm số $y=\\dfrac{ax+b}{x-c}\\ (a,b,c\\in\\mathbb{R})$ có bảng biến thiên như sau:<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$y'$</td><td></td><td>$+$</td><td>$\\Vert$</td><td>$+$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$y$</td><td>$2$</td><td>$\\nearrow$</td><td>$+\\infty\\ \\Vert\\ -\\infty$</td><td>$\\nearrow$</td><td>$2$</td></tr></table>",
      "statements": [
        {
          "text": "Hàm số nghịch biến trên từng khoảng xác định.",
          "answer": false
        },
        {
          "text": " $c=2$.",
          "answer": false
        },
        {
          "text": " $a+c=5$.",
          "answer": true
        },
        {
          "text": "Tiệm cận ngang của đồ thị hàm số đã cho là đường thẳng có phương trình $y=2$.",
          "answer": true
        }
      ],
      "giaiThich": "$y'>0$ nên hàm đồng biến trên từng khoảng xác định: a) Sai. Tiệm cận đứng $x=3$ nên $c=3$: b) Sai. Tiệm cận ngang $y=2$ nên $a=2$, $a+c=5$: c), d) Đúng."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Thầy An thống kê lại số giờ chơi mạng xã hội trong 1 tuần của học sinh lớp 12A ở bảng sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Số giờ</th><th>[0;3)</th><th>[3;6)</th><th>[6;9)</th><th>[9;12)</th></tr><tr><td>Số học sinh</td><td>3</td><td>10</td><td>14</td><td>23</td></tr></table>",
      "statements": [
        {
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên là $\\dfrac{279}{460}$.",
          "answer": false
        },
        {
          "text": "Tứ phân vị thứ nhất của mẫu số liệu gốc thuộc $[0;3)$.",
          "answer": false
        },
        {
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $11$ (giờ).",
          "answer": false
        },
        {
          "text": "Phương sai của mẫu số liệu ghép nhóm trên là $7{,}9236$.",
          "answer": true
        }
      ],
      "giaiThich": "$n=50$. $Q_1=3+\\dfrac{12{,}5-3}{10}\\cdot3=5{,}85$ (thuộc $[3;6)$), $Q_3=9+\\dfrac{37{,}5-27}{23}\\cdot3\\approx10{,}37$, khoảng tứ phân vị $\\approx4{,}52\\ne\\dfrac{279}{460}$: a), b) Sai. Khoảng biến thiên $12-0=12$: c) Sai. $\\bar x=7{,}92$, phương sai $=7{,}9236$: d) Đúng."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $A(0;0;0),B(3;0;0),D(0;3;0),A'(0;0;3)$. Gọi $G=(a;b;c)$ là trọng tâm tam giác $ABD$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AC}=(3;3;0)$.",
          "answer": true
        },
        {
          "text": "$\\overrightarrow{AC'}=(3;3;3)$.",
          "answer": true
        },
        {
          "text": "$\\overrightarrow{BD}=(3;-3;0)$.",
          "answer": false
        },
        {
          "text": "$a+2b+c=5$.",
          "answer": false
        }
      ],
      "giaiThich": "$C(3;3;0),C'(3;3;3)$ nên a), b) Đúng. $\\overrightarrow{BD}=(-3;3;0)$: c) Sai. $G=(1;1;0)$ nên $a+2b+c=3\\ne5$: d) Sai."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Tìm hiểu thời gian sử dụng điện thoại trong tuần đầu tháng 9/2025 của kỳ nghỉ hè lớp chủ nhiệm. GVCN thu được kết quả sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Thời gian (giờ)</th><th>[0;5)</th><th>[5;10)</th><th>[10;15)</th><th>[15;20)</th><th>[20;25)</th><th>[25;30]</th></tr><tr><td>Số học sinh</td><td>2</td><td>6</td><td>8</td><td>9</td><td>3</td><td>2</td></tr></table>Tìm khoảng tứ phân vị của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).",
      "dapAn": "9,03",
      "giaiThich": "$n=30$. $Q_1=5+\\dfrac{7{,}5-2}{6}\\cdot5\\approx9{,}58$; $Q_3=15+\\dfrac{22{,}5-16}{9}\\cdot5\\approx18{,}61$. Khoảng tứ phân vị $\\approx9{,}03$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Bộ phận sản xuất của một công ty xác định chi phí để sản xuất $x$ sản phẩm được cho bởi biểu thức $T(x)=x^2-20x+400$ (nghìn đồng). Nếu $x$ sản phẩm đều được bán hết và giá bán mỗi sản phẩm là 100 nghìn đồng thì lợi nhuận lớn nhất mà công ty thu được là bao nhiêu?",
      "dapAn": "3200",
      "giaiThich": "Lợi nhuận $L(x)=100x-T(x)=-x^2+120x-400=-(x-60)^2+3200\\le3200$ (nghìn đồng), đạt tại $x=60$."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Trong một thí nghiệm y học, người ta cấy 1000 vi khuẩn vào môi trường dinh dưỡng. Bằng thực nghiệm, người ta xác định được số lượng vi khuẩn thay đổi theo thời gian bởi công thức: $N(t)=1000+\\dfrac{8100t}{8100+t^2}$ (con) trong đó $t$ là thời gian tính bằng giây. Tính số lượng vi khuẩn lớn nhất kể từ khi thực hiện cấy vi khuẩn vào môi trường dinh dưỡng.",
      "dapAn": "1045",
      "giaiThich": "$8100+t^2\\ge2\\cdot90t$ (AM–GM) nên $\\dfrac{8100t}{8100+t^2}\\le45$, đẳng thức khi $t=90$. Vậy $N_{\\max}=1045$ con."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec a=(2;-1;-3)$ và $\\vec b=(1;3;5)$. Tính tích vô hướng $\\vec a.(\\vec a+\\vec b)$.",
      "dapAn": "-2",
      "giaiThich": "$\\vec a+\\vec b=(3;2;2)$; tích vô hướng $=2\\cdot3+(-1)\\cdot2+(-3)\\cdot2=-2$."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Cho hàm số $y=f(x)=\\dfrac{x^2+3x}{x-1}$ có đồ thị $(C)$. Điểm $I(a;b)$ là tâm đối xứng của $(C)$. Tìm giá trị của $a+2b$.",
      "dapAn": "11",
      "giaiThich": "$y=x+4+\\dfrac{4}{x-1}$: tiệm cận đứng $x=1$, tiệm cận xiên $y=x+4$, giao điểm $I(1;5)$. Vậy $a+2b=11$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Trong không gian $Oxyz$, một máy bay đang bay ở tại vị trí $A(400;200;10)$. Theo hành trình dự định, máy bay sẽ phải bay qua vị trí $B(700;200;10)$. Tuy nhiên do thời tiết xấu, máy bay phải chuyển hướng bay đến vị trí $C(800;400;8)$. Hỏi trong quãng thời gian tránh vùng thời tiết xấu, máy bay đã phải bay chệch hướng dự định một góc bao nhiêu độ? (kết quả làm tròn đến hàng phần mười).",
      "dapAn": "26,6",
      "giaiThich": "$\\overrightarrow{AB}=(300;0;0)$, $\\overrightarrow{AC}=(400;200;-2)$. $\\cos\\widehat{BAC}=\\dfrac{400}{\\sqrt{400^2+200^2+4}}\\approx0{,}8944$, góc $\\approx26{,}6^\\circ$."
    }
  ]
},
{
  "id": "gdtx-chau-duc-1202",
  "nhom": "gdtx",
  "title": "Đề kiểm tra cuối học kì I Toán 12 – Trung tâm GDTX-DN-GTVL Châu Đức (TP.HCM) – Mã đề 1202",
  "moTa": "Trung tâm GDTX-DN-GTVL Châu Đức, Sở GD&ĐT TP Hồ Chí Minh (đề của trung tâm, không phải đề chung của Sở) · năm học 2025–2026 theo nguồn đăng (đề gốc không in năm học) · mã đề 1202",
  "thoiGianPhut": 90,
  "pdfDe": "gdtx-chau-duc-1202-de.pdf",
  "pdfDapAn": "gdtx-chau-duc-dap-an.pdf",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Trong không gian với hệ tọa độ $(Oxyz)$, cho hai điểm $A(2;-1;5);B(5;-5;7)$. Độ dài đoạn thẳng $AB$ bằng",
      "options": [
        "229",
        "$\\sqrt{229}$",
        "$\\sqrt{29}$",
        "29"
      ],
      "answer": 2,
      "giaiThich": "$AB=\\sqrt{(5-2)^2+(-5+1)^2+(7-5)^2}=\\sqrt{9+16+4}=\\sqrt{29}$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a=-3\\vec i+5\\vec j+7\\vec k$. Tọa độ của vectơ $\\vec a$ là",
      "options": [
        "$(-3;5;7)$",
        "$(3;-5;7)$",
        "$(3;-5;-7)$",
        "$(3;5;7)$"
      ],
      "answer": 0,
      "giaiThich": "Hệ số của $\\vec i,\\vec j,\\vec k$ lần lượt là $-3,5,7$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Hàm số nào trong các hàm số dưới đây có đồ thị như hình vẽ bên dưới<svg viewBox=\"0 0 320 200\" width=\"320\" style=\"display:block;margin:8px auto\"><line x1=\"20\" y1=\"130\" x2=\"310\" y2=\"130\" stroke=\"#333\"/><line x1=\"170\" y1=\"190\" x2=\"170\" y2=\"10\" stroke=\"#333\"/><line x1=\"20\" y1=\"95\" x2=\"310\" y2=\"95\" stroke=\"#888\"/><line x1=\"140\" y1=\"190\" x2=\"140\" y2=\"10\" stroke=\"#888\"/><path d=\"M25,92 C90,90 130,70 137,15\" fill=\"none\" stroke=\"#c00\" stroke-width=\"2\"/><path d=\"M143,190 C150,140 175,118 230,108 C265,102 295,98 308,97\" fill=\"none\" stroke=\"#c00\" stroke-width=\"2\"/><text x=\"128\" y=\"145\">-1</text><text x=\"176\" y=\"92\">2</text><text x=\"300\" y=\"125\">x</text><text x=\"178\" y=\"20\">y</text></svg>",
      "options": [
        "$y=x^3-3x-1$",
        "$y=\\dfrac{2x+1}{x+1}$",
        "$y=\\dfrac{2x-1}{x+1}$",
        "$y=\\dfrac{2x^2+3x+2}{x+1}$"
      ],
      "answer": 2,
      "giaiThich": "Đồ thị có tiệm cận đứng $x=-1$, tiệm cận ngang $y=2$ và cắt trục tung tại $y=-1$: khớp $y=\\dfrac{2x-1}{x+1}$ (tại $x=0$, $y=-1$)."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Giá đóng cửa của một cổ phiếu là giá của cổ phiếu đó cuối một phiên giao dịch. Bảng thống kê giá đóng cửa (đơn vị: nghìn đồng) của hai mã cổ phiếu $A$ và $B$ được cho bởi bảng sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Giá đóng cửa</th><th>[120;122)</th><th>[122;124)</th><th>[124;126)</th><th>[126;128)</th><th>[128;130)</th></tr><tr><td>Số ngày giao dịch của mã cổ phiếu $A$</td><td>8</td><td>9</td><td>12</td><td>10</td><td>11</td></tr><tr><td>Số ngày giao dịch của mã cổ phiếu $B$</td><td>16</td><td>4</td><td>3</td><td>6</td><td>21</td></tr></table>Gọi $s_1,s_2$ lần lượt là độ lệch chuẩn của mẫu số liệu ghép nhóm $A_1,A_2$. Phát biểu nào sau đây là đúng?",
      "options": [
        "$s_1<s_2$",
        "$s_1\\le s_2$",
        "$s_1=s_2$",
        "$s_1>s_2$"
      ],
      "answer": 0,
      "giaiThich": "Phương sai của $A$ là $7{,}5216$ ($s_1\\approx2{,}74$), của $B$ là $12{,}4096$ ($s_2\\approx3{,}52$) nên $s_1<s_2$. (Lưu ý: phương án B $s_1\\le s_2$ cũng đúng về mặt logic; đáp án công bố chọn A.)"
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Giá đóng cửa của một cổ phiếu là giá của cổ phiếu đó cuối một phiên giao dịch. Bảng thống kê giá đóng cửa (đơn vị: nghìn đồng) của mã cổ phiếu $A$ và $B$ được cho bởi bảng sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Giá đóng cửa</th><th>[120;122)</th><th>[122;124)</th><th>[124;126)</th><th>[126;128)</th><th>[128;130)</th></tr><tr><td>Số ngày giao dịch của mã cổ phiếu $A$</td><td>8</td><td>9</td><td>12</td><td>10</td><td>11</td></tr></table>Tứ phân vị thứ nhất của mẫu số liệu về giá đóng cửa của mã cổ phiếu $A$ là.",
      "options": [
        "128",
        "126",
        "123",
        "124"
      ],
      "answer": 2,
      "giaiThich": "$n=50$, vị trí $Q_1$ là $12{,}5$ thuộc nhóm $[122;124)$: $Q_1=122+\\dfrac{12{,}5-8}{9}\\cdot2=123$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a=(2;1;-2)$ và $\\vec b=(1;-1;2)$. Tọa độ của vectơ $\\vec a+\\vec b$ là",
      "options": [
        "$(1;2;-4)$",
        "$(1;0;0)$",
        "$(-1;-2;4)$",
        "$(3;0;0)$"
      ],
      "answer": 3,
      "giaiThich": "Cộng từng tọa độ: $(3;0;0)$."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Thống kê chiều cao (đơn vị: centimét) của 36 cây trồng trong một khu vườn ươm cây giống ta được mẫu số liệu ghép nhóm như sau<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Nhóm chiều cao</th><th>[150;153)</th><th>[153;156)</th><th>[156;159)</th><th>[159;162)</th><th>[162;165)</th><th>[165;168)</th><th>Cộng</th></tr><tr><td>Tần số</td><td>11</td><td>6</td><td>9</td><td>3</td><td>6</td><td>1</td><td>$n=36$</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm trên là",
      "options": [
        "15",
        "11",
        "18",
        "12"
      ],
      "answer": 2,
      "giaiThich": "Khoảng biến thiên $=168-150=18$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Tiệm cận ngang của đồ thị hàm số $y=\\dfrac{4x-3}{x-2}$ là đường thẳng có phương trình",
      "options": [
        "$y=4$",
        "$x=2$",
        "$y=1$",
        "$y=2$"
      ],
      "answer": 0,
      "giaiThich": "$\\lim_{x\\to\\pm\\infty}y=4$ nên tiệm cận ngang là $y=4$."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ). Khẳng định nào dưới đây đúng? (hình hộp chữ nhật $ABCD.A'B'C'D'$ như hình vẽ trong đề gốc)",
      "options": [
        "$\\overrightarrow{CB}+\\overrightarrow{CD}+\\overrightarrow{CC'}=\\overrightarrow{CA'}$",
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=3\\overrightarrow{AC'}$",
        "$\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}=3\\overrightarrow{C'A}$",
        "$\\overrightarrow{CB}+\\overrightarrow{CD}+\\overrightarrow{CC'}=\\overrightarrow{C'A}$"
      ],
      "answer": 0,
      "giaiThich": "Quy tắc hình hộp với đỉnh $C$: $\\overrightarrow{CB}+\\overrightarrow{CD}+\\overrightarrow{CC'}=\\overrightarrow{CA'}$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Mỗi ngày bác Hương đều đi bộ để rèn luyện sức khỏe. Quãng đường đi bộ mỗi ngày (đơn vị: km) của bác Hương trong 20 ngày được thống kê lại ở bảng sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Quãng đường (km)</th><th>[2,7; 3,0)</th><th>[3,0; 3,3)</th><th>[3,3; 3,6)</th><th>[3,6; 3,9)</th><th>[3,9; 4,2)</th></tr><tr><td>Số ngày</td><td>3</td><td>6</td><td>5</td><td>4</td><td>2</td></tr></table>Tính giá trị của phương sai (làm tròn đến chữ số thập phân thứ hai)",
      "options": [
        "1,13",
        "0,39",
        "3,39",
        "0,13"
      ],
      "answer": 3,
      "giaiThich": "Giá trị đại diện $2{,}85;3{,}15;3{,}45;3{,}75;4{,}05$, $\\bar x=3{,}39$, phương sai $=0{,}1314\\approx0{,}13$."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình sau<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$\\Vert$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$+\\infty$</td><td>$\\searrow$</td><td>$3$</td><td>$\\nearrow$</td><td>$+\\infty\\ \\Vert\\ -\\infty$</td><td>$\\nearrow$</td><td>$-1$</td><td>$\\searrow$</td><td>$-\\infty$</td></tr></table>Hàm số $f(x)$ nghịch biến biến trên khoảng nào dưới đây?",
      "options": [
        "$(3;+\\infty)$",
        "$(-2;2)$",
        "$(-\\infty;-1)$",
        "$(-2;0)$"
      ],
      "answer": 0,
      "giaiThich": "$f'(x)<0$ trên $(-\\infty;-2)$ và $(2;+\\infty)$; $(3;+\\infty)$ nằm trong khoảng nghịch biến thứ hai."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình sau<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-1$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$-\\infty$</td><td>$\\nearrow$</td><td>$4$</td><td>$\\searrow$</td><td>$-3$</td><td>$\\nearrow$</td><td>$8$</td><td>$\\searrow$</td><td>$-\\infty$</td></tr></table>Giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-1;2]$ là",
      "options": [
        "8",
        "-3",
        "2",
        "4"
      ],
      "answer": 1,
      "giaiThich": "Trên $[-1;2]$ hàm giảm từ $4$ xuống $-3$ rồi tăng lên $8$; giá trị nhỏ nhất là $-3$ tại $x=0$."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như hình sau:<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$-3$</td><td></td><td>$1$</td><td></td><td>$4$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f'(x)$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$f(x)$</td><td>$+\\infty$</td><td>$\\searrow$</td><td>$-2$</td><td>$\\nearrow$</td><td>$3$</td><td>$\\searrow$</td><td>$1$</td><td>$\\nearrow$</td><td>$+\\infty$</td></tr></table>",
      "statements": [
        {
          "text": "Hàm số $f(x)$ có đúng ba điểm cực trị.",
          "answer": true
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-3;4]$ bằng $3$.",
          "answer": false
        },
        {
          "text": "Hàm số $f(x)$ đồng biến trên $(1;3)$.",
          "answer": false
        },
        {
          "text": "Giá trị cực tiểu của hàm số $f(x)$ là $f(1)$.",
          "answer": false
        }
      ],
      "giaiThich": "a) Ba điểm cực trị $x=-3,1,4$: Đúng. b) Giá trị nhỏ nhất trên $[-3;4]$ là $f(-3)=-2$: Sai. c) $f$ nghịch biến trên $(1;4)$: Sai. d) $f(1)=3$ là giá trị cực đại: Sai."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có $A(0;0;0),B(3;0;0),D(0;3;0),A'(0;0;3)$. Gọi $G=(a;b;c)$ là trọng tâm tam giác $ABD$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AC}=(3;3;0)$.",
          "answer": true
        },
        {
          "text": "$a-2b+c=3$.",
          "answer": false
        },
        {
          "text": "$\\overrightarrow{AC'}=(-3;3;-3)$.",
          "answer": false
        },
        {
          "text": "$\\overrightarrow{BD}=(-3;3;0)$.",
          "answer": true
        }
      ],
      "giaiThich": "$C(3;3;0),C'(3;3;3),G=(1;1;0)$. a) Đúng; $a-2b+c=-1$: b) Sai; $\\overrightarrow{AC'}=(3;3;3)$: c) Sai; $\\overrightarrow{BD}=(-3;3;0)$: d) Đúng."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Cô Phương thống kê lại số giờ chơi thể thao trong 1 tuần của học sinh lớp 10C ở bảng sau:<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Số giờ</th><th>[0;3)</th><th>[3;6)</th><th>[6;9)</th><th>[9;12)</th></tr><tr><td>Số học sinh</td><td>3</td><td>10</td><td>14</td><td>23</td></tr></table>",
      "statements": [
        {
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $12$ (giờ).",
          "answer": true
        },
        {
          "text": "Tứ phân vị thứ nhất của mẫu số liệu gốc thuộc $[3;6)$.",
          "answer": true
        },
        {
          "text": "Phương sai của mẫu số liệu ghép nhóm trên là $7{,}9236$.",
          "answer": true
        },
        {
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên là $\\dfrac{681}{460}$.",
          "answer": false
        }
      ],
      "giaiThich": "Khoảng biến thiên $12$: a) Đúng. $Q_1=5{,}85\\in[3;6)$: b) Đúng. $\\bar x=7{,}92$, phương sai $7{,}9236$: c) Đúng. $Q_3\\approx10{,}37$, khoảng tứ phân vị $\\approx4{,}52\\ne\\dfrac{681}{460}$: d) Sai."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Cho hàm số $y=\\dfrac{ax+b}{x-c}\\ (a,b,c\\in\\mathbb{R})$ có bảng biến thiên như sau:<table border=\"0\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px auto\"><tr><td style=\"border-right:1px solid #333\">$x$</td><td>$-\\infty$</td><td></td><td>$3$</td><td></td><td>$+\\infty$</td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$y'$</td><td></td><td>$+$</td><td>$\\Vert$</td><td>$+$</td><td></td></tr><tr style=\"border-top:1px solid #333\"><td style=\"border-right:1px solid #333\">$y$</td><td>$2$</td><td>$\\nearrow$</td><td>$+\\infty\\ \\Vert\\ -\\infty$</td><td>$\\nearrow$</td><td>$2$</td></tr></table>",
      "statements": [
        {
          "text": "Tiệm cận đứng của đồ thị hàm số đã cho là đường thẳng có phương trình $x=3$.",
          "answer": true
        },
        {
          "text": " $c=-3$.",
          "answer": false
        },
        {
          "text": "Hàm số đồng biến trên R.",
          "answer": false
        },
        {
          "text": " $a+c=5$.",
          "answer": true
        }
      ],
      "giaiThich": "Tiệm cận đứng $x=3$ nên $c=3$: a) Đúng, b) Sai. Hàm không xác định tại $x=3$ nên không đồng biến trên $\\mathbb{R}$ (chỉ trên từng khoảng xác định): c) Sai. Tiệm cận ngang $y=2$ nên $a=2$, $a+c=5$: d) Đúng."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Bộ phận sản xuất của một công ty xác định chi phí để sản xuất $x$ sản phẩm được cho bởi biểu thức $T(x)=x^2-20x+400$ (nghìn đồng). Giả sử $x$ sản phẩm đều được bán hết và giá bán mỗi sản phẩm là 100 nghìn đồng thì ta được lợi nhuận lớn nhất, hãy tìm $x$?",
      "dapAn": "60",
      "giaiThich": "Lợi nhuận $L(x)=100x-T(x)=-x^2+120x-400=-(x-60)^2+3200$, lớn nhất khi $x=60$ sản phẩm."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Trong một thí nghiệm y học, người ta cấy 1100 vi khuẩn vào môi trường dinh dưỡng. Bằng thực nghiệm, người ta xác định được số lượng vi khuẩn thay đổi theo thời gian bởi công thức: $N(t)=1100+\\dfrac{9100t}{100+t^2}$ (con) trong đó $t$ là thời gian tính bằng giây. Tính thời gian $t$ để số lượng vi khuẩn lớn nhất kể từ khi thực hiện cấy vi khuẩn vào môi trường dinh dưỡng.",
      "dapAn": "10",
      "giaiThich": "$100+t^2\\ge20t$ (AM–GM) nên phần tăng $\\le\\dfrac{9100}{20}=455$, đẳng thức khi $t=10$ giây."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Cho hàm số $f(x)=\\dfrac{x^2-3x}{x+1}$ có đồ thị $(C)$. Điểm $I(a;b)$ là tâm đối xứng của $(C)$. Tìm giá trị của $a-2b$.",
      "dapAn": "9",
      "giaiThich": "$f(x)=x-4+\\dfrac{4}{x+1}$: tiệm cận đứng $x=-1$, tiệm cận xiên $y=x-4$, giao điểm $I(-1;-5)$. Vậy $a-2b=9$."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Trong không gian $(Oxyz)$, một máy bay đang bay ở tại vị trí $M(300;100;8)$. Theo hành trình dự định, máy bay sẽ phải bay qua vị trí $N(600;100;8)$. Tuy nhiên do thời tiết xấu, máy bay phải chuyển hướng bay đến vị trí $P(700;300;6)$. Hỏi trong quãng thời gian tránh vùng thời tiết xấu, máy bay đã phải bay chệch hướng dự định một góc bao nhiêu độ? (kết quả làm tròn đến hàng phần mười).",
      "dapAn": "26,6",
      "giaiThich": "$\\overrightarrow{MN}=(300;0;0)$, $\\overrightarrow{MP}=(400;200;-2)$. $\\cos\\widehat{NMP}=\\dfrac{400}{\\sqrt{400^2+200^2+4}}\\approx0{,}8944$, góc $\\approx26{,}6^\\circ$."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Trong không gian tọa độ $(Oxyz)$, cho hai vectơ $\\vec u=(2;1;3)$ và $\\vec v=(1;-3;-5)$. Tính tích vô hướng $(\\vec u+\\vec v).\\vec u$.",
      "dapAn": "-2",
      "giaiThich": "$\\vec u+\\vec v=(3;-2;-2)$; tích vô hướng với $\\vec u$: $3\\cdot2+(-2)\\cdot1+(-2)\\cdot3=-2$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Điều tra của chủ nông trường về chiều cao (đơn vị: mét) của 200 cây keo 3 năm tuổi được cho ở biểu đồ dưới đây<table border=\"1\" cellspacing=\"0\" cellpadding=\"4\" style=\"border-collapse:collapse;text-align:center;margin:8px 0\"><tr><th>Nhóm</th><th>[8,5; 8,8)</th><th>[8,8; 9,1)</th><th>[9,1; 9,4)</th><th>[9,4; 9,7)</th><th>[9,7; 10)</th></tr><tr><td>Số cây</td><td>20</td><td>35</td><td>60</td><td>55</td><td>30</td></tr><tr><td>Tần số tích lũy</td><td>20</td><td>55</td><td>115</td><td>170</td><td>200</td></tr></table>Tìm khoảng tứ phân vị của mẫu số liệu trên (làm tròn kết quả đến hàng phần trăm).",
      "dapAn": "0,53",
      "giaiThich": "$Q_1=8{,}8+\\dfrac{50-20}{35}\\cdot0{,}3\\approx9{,}06$; $Q_3=9{,}4+\\dfrac{150-115}{55}\\cdot0{,}3\\approx9{,}59$. Khoảng tứ phân vị $\\approx0{,}53$."
    }
  ]
},
{
  "id": "gdtx-duong-kinh-hai-phong-2024-2025",
  "nhom": "gdtx",
  "title": "Đề kiểm tra cuối học kỳ I Toán 12 GDTX — Trung tâm GDNN–GDTX Dương Kinh (Hải Phòng) 2024–2025",
  "moTa": "Trung tâm GDNN–GDTX Dương Kinh, Sở GD&ĐT Hải Phòng · năm học 2024–2025 · không ghi mã đề",
  "thoiGianPhut": 90,
  "pdfDe": "gdtx-duong-kinh-2024-2025.pdf",
  "pdfDapAn": "gdtx-duong-kinh-2024-2025.pdf",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ xác định trên $\\mathbb{R}$ và có bảng biến thiên như hình vẽ sau<table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #888;padding:4px 14px\">$x$</td><td style=\"border:1px solid #888;padding:4px 14px\">$-\\infty$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">6</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">7</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">$+\\infty$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$y'$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">+</td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\">−</td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\">+</td><td style=\"border:1px solid #888;padding:4px 14px\"></td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$y$</td><td style=\"border:1px solid #888;padding:4px 14px\">$-\\infty$</td><td style=\"border:1px solid #888;padding:4px 14px\">↗</td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\">↘</td><td style=\"border:1px solid #888;padding:4px 14px\">−2</td><td style=\"border:1px solid #888;padding:4px 14px\">↗</td><td style=\"border:1px solid #888;padding:4px 14px\">$+\\infty$</td></tr></table>Điểm cực đại của hàm số $y=f(x)$ là",
      "options": [
        "$x=7$.",
        "$x=-2$.",
        "$x=0$.",
        "$x=6$."
      ],
      "answer": 3,
      "giaiThich": "$y'$ đổi dấu từ dương sang âm khi qua $x=6$ nên hàm số đạt cực đại tại $x=6$."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Cho hàm số $f(x)$ liên tục trên $[-1;5]$ và có đồ thị trên đoạn $[-1;5]$ như hình vẽ bên dưới. Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-1;5]$ bằng<div style=\"text-align:center\"><svg width=\"340\" height=\"230\" viewBox=\"0 0 340 230\" xmlns=\"http://www.w3.org/2000/svg\" font-size=\"13\"><line x1=\"30\" y1=\"126\" x2=\"325\" y2=\"126\" stroke=\"#333\"/><line x1=\"100\" y1=\"205\" x2=\"100\" y2=\"15\" stroke=\"#333\"/><text x=\"318\" y=\"120\">x</text><text x=\"106\" y=\"22\">y</text><path d=\"M60,190 C70,120 85,94 100,94 C120,94 140,190 180,190 C215,190 235,30 268,30 C290,30 295,70 300,94\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><line x1=\"60\" y1=\"190\" x2=\"100\" y2=\"190\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"180\" y1=\"190\" x2=\"180\" y2=\"126\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"100\" y1=\"30\" x2=\"268\" y2=\"30\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"300\" y1=\"94\" x2=\"100\" y2=\"94\" stroke=\"#999\" stroke-dasharray=\"4\"/><text x=\"52\" y=\"142\">−1</text><text x=\"86\" y=\"142\">0</text><text x=\"176\" y=\"142\">2</text><text x=\"296\" y=\"142\">5</text><text x=\"82\" y=\"98\">1</text><text x=\"82\" y=\"34\">3</text><text x=\"76\" y=\"196\">−2</text></svg></div>",
      "options": [
        "$-1$.",
        "$4$.",
        "$1$.",
        "$2$."
      ],
      "answer": 2,
      "giaiThich": "Từ đồ thị, giá trị lớn nhất bằng $3$, giá trị nhỏ nhất bằng $-2$; tổng bằng $3+(-2)=1$."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau<table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #888;padding:4px 14px\">$x$</td><td style=\"border:1px solid #888;padding:4px 14px\">$-\\infty$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">1</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">$+\\infty$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$f'(x)$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">+</td><td style=\"border:1px solid #888;padding:4px 14px\">‖</td><td style=\"border:1px solid #888;padding:4px 14px\">+</td><td style=\"border:1px solid #888;padding:4px 14px\"></td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$f(x)$</td><td style=\"border:1px solid #888;padding:4px 14px\">2</td><td style=\"border:1px solid #888;padding:4px 14px\">↗ $+\\infty$</td><td style=\"border:1px solid #888;padding:4px 14px\">‖</td><td style=\"border:1px solid #888;padding:4px 14px\">3 ↗</td><td style=\"border:1px solid #888;padding:4px 14px\">5</td></tr></table>Tổng số đường tiệm cận ngang và đường tiệm cận đứng của đồ thị hàm số đã cho là",
      "options": [
        "$3$.",
        "$2$.",
        "$4$.",
        "$1$."
      ],
      "answer": 0,
      "giaiThich": "Khi $x\\to-\\infty$, $f(x)\\to2$; khi $x\\to+\\infty$, $f(x)\\to5$ nên có hai tiệm cận ngang $y=2$, $y=5$. Khi $x\\to1^-$, $f(x)\\to+\\infty$ nên có một tiệm cận đứng $x=1$. Tổng số là $3$."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Cho hàm số $y=\\dfrac{ax+b}{cx-1}$ có đồ thị như hình vẽ bên dưới. Giá trị của tổng $S=a+b+c$ bằng<div style=\"text-align:center\"><svg width=\"340\" height=\"230\" viewBox=\"0 0 340 230\" xmlns=\"http://www.w3.org/2000/svg\" font-size=\"13\"><line x1=\"20\" y1=\"90\" x2=\"325\" y2=\"90\" stroke=\"#333\"/><line x1=\"150\" y1=\"215\" x2=\"150\" y2=\"10\" stroke=\"#333\"/><text x=\"318\" y=\"84\">x</text><text x=\"156\" y=\"18\">y</text><text x=\"138\" y=\"106\">O</text><line x1=\"195\" y1=\"10\" x2=\"195\" y2=\"215\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"20\" y1=\"135\" x2=\"325\" y2=\"135\" stroke=\"#999\" stroke-dasharray=\"4\"/><path d=\"M198,12 C205,60 220,82 240,90 C270,102 300,118 325,126\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><path d=\"M20,142 C80,150 130,160 160,180 C180,195 190,205 193,218\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><text x=\"190\" y=\"106\">1</text><text x=\"236\" y=\"106\">2</text><text x=\"118\" y=\"168\">−1</text><text x=\"132\" y=\"186\">−2</text></svg></div>",
      "options": [
        "$S=0$.",
        "$S=-2$.",
        "$S=2$.",
        "$S=4$."
      ],
      "answer": 2,
      "giaiThich": "Tiệm cận đứng $x=1$ cho $c=1$; tiệm cận ngang $y=-1$ cho $a/c=-1$, tức $a=-1$; đồ thị cắt trục hoành tại $x=2$ nên $2a+b=0$, tức $b=2$. Vậy $S=-1+2+1=2$."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Cho hàm số $y=f(x)$ có đạo hàm $f'(x)=(x+1)(2x-5)^2$ với mọi $x\\in\\mathbb{R}$. Hàm số đã cho nghịch biến trên khoảng nào?",
      "options": [
        "$(-\\infty;-1)$.",
        "$(-1;3)$.",
        "$(-1;+\\infty)$.",
        "$(-3;1)$."
      ],
      "answer": 0,
      "giaiThich": "$(2x-5)^2\\ge0$ nên dấu của $f'(x)$ là dấu của $x+1$; $f'(x)<0$ khi $x<-1$, hàm số nghịch biến trên $(-\\infty;-1)$."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Đường cong trong hình vẽ bên là đồ thị của hàm số nào dưới đây?<div style=\"text-align:center\"><svg width=\"340\" height=\"230\" viewBox=\"0 0 340 230\" xmlns=\"http://www.w3.org/2000/svg\" font-size=\"13\"><line x1=\"20\" y1=\"150\" x2=\"325\" y2=\"150\" stroke=\"#333\"/><line x1=\"150\" y1=\"220\" x2=\"150\" y2=\"10\" stroke=\"#333\"/><text x=\"318\" y=\"144\">x</text><text x=\"156\" y=\"18\">y</text><text x=\"138\" y=\"166\">O</text><line x1=\"195\" y1=\"10\" x2=\"195\" y2=\"220\" stroke=\"#c00\" stroke-width=\"1\"/><line x1=\"20\" y1=\"105\" x2=\"325\" y2=\"105\" stroke=\"#c00\" stroke-width=\"1\"/><path d=\"M198,12 C210,70 240,92 325,100\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><path d=\"M20,112 C90,120 150,140 175,175 C188,195 192,210 193,222\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><text x=\"190\" y=\"166\">1</text><text x=\"132\" y=\"109\">1</text></svg></div>",
      "options": [
        "$y=\\dfrac{x+2}{x+1}$.",
        "$y=\\dfrac{x-1}{x+1}$.",
        "$y=\\dfrac{-2x+1}{x-1}$.",
        "$y=\\dfrac{x+1}{x-1}$."
      ],
      "answer": 3,
      "giaiThich": "Đồ thị có tiệm cận đứng $x=1$ và tiệm cận ngang $y=1$, chỉ phương án D thỏa mãn cả hai."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$. Tính tổng $\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{A'C'}$.",
      "options": [
        "$2\\overrightarrow{AA'}$.",
        "$\\vec{0}$.",
        "$2\\overrightarrow{AC}$.",
        "$2\\overrightarrow{C'A'}$."
      ],
      "answer": 2,
      "giaiThich": "$\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$ và $\\overrightarrow{A'C'}=\\overrightarrow{AC}$ nên tổng bằng $2\\overrightarrow{AC}$."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Trong không gian với hệ tọa độ $Oxyz$, cho điểm $A$ thỏa mãn $\\overrightarrow{OA}=2\\vec{i}-3\\vec{j}+4\\vec{k}$ và $B(2;1;4)$. Tọa độ của vectơ $\\overrightarrow{BA}$ là",
      "options": [
        "$(0;-4;0)$.",
        "$(4;-2;8)$.",
        "$(-1;-1;2)$.",
        "$(-2;-2;4)$."
      ],
      "answer": 0,
      "giaiThich": "$A(2;-3;4)$ nên $\\overrightarrow{BA}=(2-2;-3-1;4-4)=(0;-4;0)$."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Cho lăng trụ đứng $ABC.A'B'C'$. Đáy là tam giác $ABC$ vuông tại $B$. Khi đó góc giữa vectơ $\\overrightarrow{BA}$ và vectơ $\\overrightarrow{B'C'}$ bằng bao nhiêu?",
      "options": [
        "$45^\\circ$.",
        "$120^\\circ$.",
        "$90^\\circ$.",
        "$30^\\circ$."
      ],
      "answer": 2,
      "giaiThich": "$\\overrightarrow{B'C'}=\\overrightarrow{BC}$ mà $BA\\perp BC$ (tam giác $ABC$ vuông tại $B$) nên góc bằng $90^\\circ$."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho điểm $A(2;-3;5)$. Tìm tọa độ $A'$ là điểm đối xứng với $A$ qua trục $Oy$.",
      "options": [
        "$A'(2;3;5)$.",
        "$A'(2;-3;-5)$.",
        "$A'(-2;-3;5)$.",
        "$A'(-2;-3;-5)$."
      ],
      "answer": 3,
      "giaiThich": "Đối xứng qua trục $Oy$ giữ nguyên tung độ, đổi dấu hoành độ và cao độ: $A'(-2;-3;-5)$."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Thời gian tập nhảy mỗi ngày trong thời gian gần đây của Cô Minh Hiền được thống kê lại ở bảng sau:<table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #888;padding:4px 14px\">Thời gian (phút)</td><td style=\"border:1px solid #888;padding:4px 14px\">[20; 25)</td><td style=\"border:1px solid #888;padding:4px 14px\">[25; 30)</td><td style=\"border:1px solid #888;padding:4px 14px\">[30; 35)</td><td style=\"border:1px solid #888;padding:4px 14px\">[35; 40)</td><td style=\"border:1px solid #888;padding:4px 14px\">[40; 45)</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">Số ngày</td><td style=\"border:1px solid #888;padding:4px 14px\">6</td><td style=\"border:1px solid #888;padding:4px 14px\">6</td><td style=\"border:1px solid #888;padding:4px 14px\">4</td><td style=\"border:1px solid #888;padding:4px 14px\">1</td><td style=\"border:1px solid #888;padding:4px 14px\">1</td></tr></table>Khoảng biến thiên của mẫu số liệu ghép nhóm là",
      "options": [
        "$25$.",
        "$20$.",
        "$15$.",
        "$30$."
      ],
      "answer": 0,
      "giaiThich": "Khoảng biến thiên của mẫu ghép nhóm bằng đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: $45-20=25$."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Xét mẫu số liệu ghép nhóm cho bởi bảng sau<table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #888;padding:4px 14px\">Nhóm</td><td style=\"border:1px solid #888;padding:4px 14px\">$[u_1;u_2)$</td><td style=\"border:1px solid #888;padding:4px 14px\">$[u_2;u_3)$</td><td style=\"border:1px solid #888;padding:4px 14px\">…</td><td style=\"border:1px solid #888;padding:4px 14px\">$[u_k;u_{k+1})$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">Giá trị đại diện</td><td style=\"border:1px solid #888;padding:4px 14px\">$c_1$</td><td style=\"border:1px solid #888;padding:4px 14px\">$c_2$</td><td style=\"border:1px solid #888;padding:4px 14px\">…</td><td style=\"border:1px solid #888;padding:4px 14px\">$c_k$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">Tần số</td><td style=\"border:1px solid #888;padding:4px 14px\">$n_1$</td><td style=\"border:1px solid #888;padding:4px 14px\">$n_2$</td><td style=\"border:1px solid #888;padding:4px 14px\">…</td><td style=\"border:1px solid #888;padding:4px 14px\">$n_k$</td></tr></table>Chọn khẳng định sai",
      "options": [
        "Cỡ mẫu là $n=n_1+n_2+\\ldots+n_k$.",
        "Số trung bình của mẫu số liệu ghép nhóm là $\\bar{x}=\\dfrac{n_1c_1+n_2c_2+\\ldots+n_kc_k}{n}$.",
        "Phương sai của mẫu số liệu ghép nhóm là $s^2=\\dfrac{1}{n}\\left(n_1c_1^2+n_2c_2^2+\\ldots+n_kc_k^2-\\bar{x}^2\\right)$.",
        "Độ lệch chuẩn của mẫu số liệu ghép nhóm là căn bậc hai số học của phương sai."
      ],
      "answer": 2,
      "giaiThich": "Công thức đúng là $s^2=\\dfrac{n_1c_1^2+\\ldots+n_kc_k^2}{n}-\\bar{x}^2$; phương án C đặt cả $-\\bar{x}^2$ trong ngoặc nhân với $\\dfrac1n$ nên sai."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Cho hàm số $y=f(x)=ax^3+bx^2+cx+d$ có đồ thị như hình vẽ dưới đây:<div style=\"text-align:center\"><svg width=\"340\" height=\"230\" viewBox=\"0 0 340 230\" xmlns=\"http://www.w3.org/2000/svg\" font-size=\"13\"><line x1=\"20\" y1=\"180\" x2=\"325\" y2=\"180\" stroke=\"#333\"/><line x1=\"200\" y1=\"215\" x2=\"200\" y2=\"10\" stroke=\"#333\"/><text x=\"318\" y=\"174\">x</text><text x=\"206\" y=\"18\">y</text><text x=\"186\" y=\"196\">O</text><path d=\"M70,200 C85,150 95,125 110,112 C135,95 160,125 200,125 C225,125 240,95 252,55\" fill=\"none\" stroke=\"#1a56db\" stroke-width=\"2\"/><line x1=\"90\" y1=\"125\" x2=\"200\" y2=\"125\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"90\" y1=\"125\" x2=\"90\" y2=\"180\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"145\" y1=\"70\" x2=\"200\" y2=\"70\" stroke=\"#999\" stroke-dasharray=\"4\"/><line x1=\"145\" y1=\"70\" x2=\"145\" y2=\"180\" stroke=\"#999\" stroke-dasharray=\"4\"/><circle cx=\"90\" cy=\"125\" r=\"3\"/><circle cx=\"145\" cy=\"70\" r=\"3\"/><circle cx=\"200\" cy=\"125\" r=\"3\"/><text x=\"80\" y=\"196\">−2</text><text x=\"136\" y=\"196\">−1</text><text x=\"208\" y=\"74\">2</text><text x=\"208\" y=\"129\">1</text></svg></div>",
      "statements": [
        {
          "text": "Hàm số đồng biến trên khoảng $(-\\infty;-1)$.",
          "answer": false
        },
        {
          "text": "Hàm số đạt cực tiểu tại $x=1$.",
          "answer": false
        },
        {
          "text": "Đồ thị hàm số cắt trục $Oy$ tại điểm có tọa độ $(0;1)$.",
          "answer": true
        },
        {
          "text": "$2a+3b+c=9$.",
          "answer": false
        }
      ],
      "giaiThich": "Đồ thị qua $(-2;1)$, $(-1;2)$, $(0;1)$ và đạt cực tiểu tại $x=0$ nên $d=1$, $c=f'(0)=0$, từ đó $a=1$, $b=2$, tức $f(x)=x^3+2x^2+1$. Khi đó $f'(x)=3x^2+4x$, hàm số đồng biến trên $(-\\infty;-\\tfrac43)$ và $(0;+\\infty)$, cực tiểu tại $x=0$; $2a+3b+c=8\\ne9$. Vậy a) Sai, b) Sai, c) Đúng, d) Sai."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Cho hàm số $y=\\dfrac{2x^2-2x+2}{-x+1}$ có đồ thị $(C)$.",
      "statements": [
        {
          "text": "Hàm số nghịch biến trên khoảng $(-\\infty;0)\\cup(2;+\\infty)$.",
          "answer": false
        },
        {
          "text": "Giá trị nhỏ nhất của hàm số trên đoạn $\\left[\\dfrac32;\\dfrac52\\right]$ bằng $-\\dfrac{19}{3}$.",
          "answer": false
        },
        {
          "text": "Đồ thị hàm số $(C)$ có tiệm cận xiên là đường thẳng $2x+y=0$.",
          "answer": true
        },
        {
          "text": "Góc giữa hai đường tiệm cận của đồ thị hàm số bằng $45^\\circ$.",
          "answer": false
        }
      ],
      "giaiThich": "$y=-2x-\\dfrac{2}{x-1}$, $y'=\\dfrac{-2x(x-2)}{(x-1)^2}$; hàm số nghịch biến trên từng khoảng $(-\\infty;0)$ và $(2;+\\infty)$ nhưng không nghịch biến trên hợp của chúng (hợp không phải một khoảng và hàm số không xác định tại $x=1$). Trên $\\left[\\tfrac32;\\tfrac52\\right]$ các giá trị tại $\\tfrac32,2,\\tfrac52$ lần lượt là $-7,-6,-\\tfrac{19}{3}$ nên giá trị nhỏ nhất là $-7$. Tiệm cận xiên $y=-2x$, tiệm cận đứng $x=1$; góc giữa chúng khoảng $26^\\circ33'$. Vậy a) Sai, b) Sai, c) Đúng, d) Sai."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}=(-6;4;1)$ và $\\vec{b}=(10;2;1)$ và điểm $A(8;-1;0)$.",
      "statements": [
        {
          "text": "Ta có $\\vec{a}=-6\\vec{i}+4\\vec{j}+\\vec{k}$.",
          "answer": true
        },
        {
          "text": "Tọa độ vectơ $\\vec{a}+3\\vec{b}=(24;10;4)$.",
          "answer": true
        },
        {
          "text": "Điểm đối xứng của $A$ qua $Oy$ là $A'(-8;-1;0)$.",
          "answer": true
        },
        {
          "text": "Góc giữa vectơ $\\vec{a}$ và vectơ $\\vec{b}$ nhỏ hơn $90^\\circ$.",
          "answer": false
        }
      ],
      "giaiThich": "$\\vec{a}+3\\vec{b}=(-6+30;4+6;1+3)=(24;10;4)$; đối xứng qua $Oy$ đổi dấu hoành độ và cao độ nên $A'(-8;-1;0)$; $\\vec{a}\\cdot\\vec{b}=-60+8+1=-51<0$ nên góc giữa hai vectơ lớn hơn $90^\\circ$. Vậy a) Đúng, b) Đúng, c) Đúng, d) Sai."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Thống kê lại thu nhập trong một tháng của nhân viên hai công ty A và B (đơn vị: triệu đồng) được thể hiện trong biểu đồ dưới đây<div style=\"text-align:center\"><svg width=\"450\" height=\"230\" viewBox=\"0 0 450 230\" xmlns=\"http://www.w3.org/2000/svg\" font-size=\"13\"><line x1=\"45\" y1=\"200\" x2=\"430\" y2=\"200\" stroke=\"#333\"/><line x1=\"45\" y1=\"200\" x2=\"45\" y2=\"15\" stroke=\"#333\"/><rect x=\"65\" y=\"159\" width=\"26\" height=\"41\" fill=\"#7b8cff\"/><rect x=\"93\" y=\"146\" width=\"26\" height=\"54\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"69\" y=\"151\">12</text><text x=\"97\" y=\"138\">16</text><text x=\"65\" y=\"216\">[5;9)</text><rect x=\"140\" y=\"47\" width=\"26\" height=\"153\" fill=\"#7b8cff\"/><rect x=\"168\" y=\"64\" width=\"26\" height=\"136\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"144\" y=\"39\">45</text><text x=\"172\" y=\"56\">40</text><text x=\"140\" y=\"216\">[9;13)</text><rect x=\"215\" y=\"146\" width=\"26\" height=\"54\" fill=\"#7b8cff\"/><rect x=\"243\" y=\"101\" width=\"26\" height=\"99\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"219\" y=\"138\">16</text><text x=\"247\" y=\"93\">29</text><text x=\"215\" y=\"216\">[13;17)</text><rect x=\"290\" y=\"152\" width=\"26\" height=\"48\" fill=\"#7b8cff\"/><rect x=\"318\" y=\"149\" width=\"26\" height=\"51\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"294\" y=\"144\">14</text><text x=\"322\" y=\"141\">15</text><text x=\"290\" y=\"216\">[17;21)</text><rect x=\"365\" y=\"176\" width=\"26\" height=\"24\" fill=\"#7b8cff\"/><rect x=\"393\" y=\"159\" width=\"26\" height=\"41\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"369\" y=\"168\">7</text><text x=\"397\" y=\"151\">12</text><text x=\"365\" y=\"216\">[21;25)</text><rect x=\"330\" y=\"18\" width=\"14\" height=\"14\" fill=\"#7b8cff\"/><text x=\"348\" y=\"30\">Công ty A</text><rect x=\"330\" y=\"38\" width=\"14\" height=\"14\" fill=\"#bbb\" stroke=\"#666\"/><text x=\"348\" y=\"50\">Công ty B</text><text x=\"8\" y=\"20\">(Số nhân viên)</text><text x=\"392\" y=\"216\">(triệu đồng)</text></svg></div>",
      "statements": [
        {
          "text": "Có 14 nhân viên của công ty A thu nhập từ 17 triệu đồng đến 21 triệu đồng trong một tháng.",
          "answer": true
        },
        {
          "text": "Thu nhập trung bình mỗi tháng của nhân viên công ty A cao hơn nhân viên công ty B.",
          "answer": false
        },
        {
          "text": "Nếu so sánh về phương sai thì thu nhập mỗi tháng của nhân viên công ty A ít phân tán hơn nhân viên công ty B.",
          "answer": true
        },
        {
          "text": "Nếu so sánh về khoảng tứ phân vị thì thu nhập trung bình mỗi tháng của công ty B đồng đều hơn công ty A.",
          "answer": false
        }
      ],
      "giaiThich": "Tần số công ty A là $12,45,16,14,7$ ($n=94$), công ty B là $16,40,29,15,12$ ($n=112$), giá trị đại diện $7,11,15,19,23$. Trung bình: $\\bar{x}_A\\approx13{,}26<\\bar{x}_B\\approx13{,}82$. Phương sai: $s_A^2\\approx19{,}93<s_B^2\\approx22{,}47$ nên A ít phân tán hơn theo phương sai. Khoảng tứ phân vị: $\\Delta_{Q,A}\\approx6{,}35<\\Delta_{Q,B}\\approx6{,}66$ nên theo tiêu chí này A đồng đều hơn B, ý d) Sai (đáp án công bố của đề ghi ý d) Đúng — xem ghi chú kiểm chứng). Vậy a) Đúng, b) Sai, c) Đúng, d) Sai."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Cho hàm số $f(x)=x^3-3mx^2+10$, trong đó $m$ là số nguyên dương. Tìm $m$ để giá trị nhỏ nhất của hàm số trên nửa khoảng $[0;+\\infty)$ bằng $6$.",
      "dapAn": "1",
      "giaiThich": "$f'(x)=3x^2-6mx=3x(x-2m)$; trên $[0;+\\infty)$ hàm số đạt giá trị nhỏ nhất tại $x=2m$, giá trị $f(2m)=10-4m^3$. Đặt $10-4m^3=6$ được $m^3=1$, $m=1$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Cho hàm số $y=f(x)$ có bảng biến thiên như sau<table style=\"border-collapse:collapse;margin:8px auto;text-align:center\"><tr><td style=\"border:1px solid #888;padding:4px 14px\">$x$</td><td style=\"border:1px solid #888;padding:4px 14px\">$-\\infty$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">1</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">$+\\infty$</td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$f'(x)$</td><td style=\"border:1px solid #888;padding:4px 14px\"></td><td style=\"border:1px solid #888;padding:4px 14px\">−</td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\">+</td><td style=\"border:1px solid #888;padding:4px 14px\">0</td><td style=\"border:1px solid #888;padding:4px 14px\">−</td><td style=\"border:1px solid #888;padding:4px 14px\"></td></tr><tr><td style=\"border:1px solid #888;padding:4px 14px\">$f(x)$</td><td style=\"border:1px solid #888;padding:4px 14px\">4</td><td style=\"border:1px solid #888;padding:4px 14px\">↘</td><td style=\"border:1px solid #888;padding:4px 14px\">−1</td><td style=\"border:1px solid #888;padding:4px 14px\">↗</td><td style=\"border:1px solid #888;padding:4px 14px\">3</td><td style=\"border:1px solid #888;padding:4px 14px\">↘</td><td style=\"border:1px solid #888;padding:4px 14px\">2</td></tr></table>Biết đồ thị hàm số $g(x)=f\\left(\\sqrt{x^2+2x}-x\\right)$ có hai đường tiệm cận ngang là $y=a$ và $y=b$, trong đó $a<b$. Tính $S=a-100b$.",
      "dapAn": "-298",
      "giaiThich": "Khi $x\\to+\\infty$, $\\sqrt{x^2+2x}-x\\to1$ nên $g(x)\\to f(1)=3$. Khi $x\\to-\\infty$, $\\sqrt{x^2+2x}-x\\to+\\infty$ nên $g(x)\\to2$. Vậy $a=2$, $b=3$ và $S=2-100\\cdot3=-298$."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Người ta muốn xây một cái bể hình hộp đứng có thể tích $V=18\\ (\\text{m}^3)$, biết đáy bể là hình chữ nhật có chiều dài gấp $3$ lần chiều rộng và bể không có nắp. Hỏi cần xây bể có chiều cao $h$ bằng bao nhiêu mét để nguyên liệu xây dựng là ít nhất?",
      "dapAn": "1,5",
      "giaiThich": "Gọi chiều rộng đáy là $w$ thì chiều dài $3w$, $h=\\dfrac{18}{3w^2}=\\dfrac6{w^2}$. Diện tích vật liệu $S=3w^2+2h(w+3w)=3w^2+\\dfrac{48}{w}$, nhỏ nhất khi $S'=6w-\\dfrac{48}{w^2}=0$, tức $w=2$, khi đó $h=\\dfrac6{4}=1{,}5$ m."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Có bao nhiêu giá trị nguyên của tham số $m\\in[-2024;2024]$ để đồ thị hàm số $y=x^3-3mx+3$ và đường thẳng $y=3x+1$ có duy nhất một điểm chung?",
      "dapAn": "2024",
      "giaiThich": "Phương trình hoành độ giao điểm $x^3-3(m+1)x+2=0$ có duy nhất một nghiệm thực khi và chỉ khi $m<0$ (với $m=0$ phương trình thành $(x-1)^2(x+2)=0$, có hai nghiệm phân biệt). Các số nguyên $m\\in[-2024;2024]$ thỏa mãn là $-2024,\\ldots,-1$: có $2024$ giá trị."
    },
    {
      "phan": "III",
      "so": 5,
      "type": "short",
      "q": "Cho hình hộp $ABCD.A'B'C'D'$. Gọi $M$, $N$ lần lượt là các điểm trên đoạn $AC$ và $C'D$ sao cho $DN=\\dfrac13DC'$, $AM=\\dfrac23AC$. Khi phân tích $\\overrightarrow{BN}=x\\overrightarrow{BA}+y\\overrightarrow{BC}+z\\overrightarrow{BB'}$ thì giá trị $x+y+z$ bằng bao nhiêu?",
      "dapAn": "2",
      "giaiThich": "$\\overrightarrow{BN}=\\overrightarrow{BA}+\\overrightarrow{AD}+\\overrightarrow{DN}=\\overrightarrow{BA}+\\overrightarrow{BC}+\\dfrac13\\left(\\overrightarrow{BB'}-\\overrightarrow{BA}\\right)=\\dfrac23\\overrightarrow{BA}+\\overrightarrow{BC}+\\dfrac13\\overrightarrow{BB'}$. Vậy $x+y+z=\\dfrac23+1+\\dfrac13=2$."
    },
    {
      "phan": "III",
      "so": 6,
      "type": "short",
      "q": "Trong không gian với một hệ trục tọa độ cho trước (đơn vị đo lấy theo kilômét), ra đa phát hiện một chiếc máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(800;500;7)$ đến điểm $B(940;550;9)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau $5$ phút tiếp theo là $C(x;y;z)$. Tính $x+y+z$.",
      "dapAn": "1595",
      "giaiThich": "Trong $5$ phút máy bay đi thêm nửa quãng $\\overrightarrow{AB}=(140;50;2)$, tức $(70;25;1)$, nên $C=(1010;575;10)$ và $x+y+z=1595$."
    }
  ]
},
{
  "id": "gdtx-dong-nai-1202",
  "nhom": "gdtx",
  "title": "Đề cuối HK1 Toán 12 GDTX – Đồng Nai (mã 1202)",
  "moTa": "Sở GD&ĐT TP. Đồng Nai · hệ Giáo dục thường xuyên (GDTX) · Kiểm tra cuối học kỳ I, năm học 2026–2027 · mã đề 1202 · Thử sức trước kỳ thi – cô Nguyễn Thị Thuý",
  "thoiGianPhut": 90,
  "pdfDe": "",
  "pdfDapAn": "",
  "questions": [
    {
      "phan": "I",
      "so": 1,
      "type": "mcq",
      "q": "Bảng số liệu ghép nhóm sau đây ghi lại thời gian sử dụng điện thoại mỗi ngày của học sinh một lớp 12:<div class=\"fig\"><table class=\"data-table\"><tr><th>Thời gian (phút)</th><td>[30; 60)</td><td>[60; 90)</td><td>[90; 120)</td><td>[120; 150)</td></tr><tr><th>Số học sinh</th><td>5</td><td>15</td><td>12</td><td>8</td></tr></table></div>Khoảng biến thiên của mẫu số liệu trên bằng bao nhiêu phút?",
      "options": [
        "$150$",
        "$60$",
        "$120$",
        "$90$"
      ],
      "answer": 2,
      "giaiThich": "Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 150 - 30 = 120$ phút. Chọn C."
    },
    {
      "phan": "I",
      "so": 2,
      "type": "mcq",
      "q": "Cho hàm số $y = \\dfrac{2x+1}{x-3}$. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là",
      "options": [
        "$y = 2$",
        "$x = 3$",
        "$x = -3$",
        "$y = 3$"
      ],
      "answer": 1,
      "giaiThich": "Mẫu số bằng $0$ tại $x = 3$ và tử số tại đó khác $0$, nên đồ thị có tiệm cận đứng $x = 3$. Chọn B."
    },
    {
      "phan": "I",
      "so": 3,
      "type": "mcq",
      "q": "Cho hàm số $y = f(x)$ có bảng xét dấu của đạo hàm như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$-2$</td><td></td><td>$1$</td><td></td><td>$+\\infty$</td></tr><tr><td>$f'(x)$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr></table></div>Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "options": [
        "$(-\\infty;\\ -2)$",
        "$(-2;\\ 1)$",
        "$(-\\infty;\\ 1)$",
        "$(-2;\\ +\\infty)$"
      ],
      "answer": 0,
      "giaiThich": "$f'(x) > 0$ trên $(-\\infty;\\ -2)$ và $(1;\\ +\\infty)$ nên hàm số đồng biến trên từng khoảng này; trong các phương án chỉ có $(-\\infty;\\ -2)$. Chọn A."
    },
    {
      "phan": "I",
      "so": 4,
      "type": "mcq",
      "q": "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba\"><line x1=\"30\" y1=\"75\" x2=\"315\" y2=\"75\" stroke=\"#333\" stroke-width=\"1.4\"/><line x1=\"172\" y1=\"237\" x2=\"172\" y2=\"12\" stroke=\"#333\" stroke-width=\"1.4\"/><text x=\"307\" y=\"91\" font-size=\"15\" font-style=\"italic\">x</text><text x=\"180\" y=\"25\" font-size=\"15\" font-style=\"italic\">y</text><text x=\"158\" y=\"91\" font-size=\"14\" font-style=\"italic\">O</text><line x1=\"108\" y1=\"71\" x2=\"108\" y2=\"79\" stroke=\"#333\"/><text x=\"103\" y=\"93\" font-size=\"14\">−1</text><line x1=\"237\" y1=\"71\" x2=\"237\" y2=\"79\" stroke=\"#333\"/><text x=\"232\" y=\"93\" font-size=\"14\">1</text><line x1=\"168\" y1=\"133\" x2=\"176\" y2=\"133\" stroke=\"#333\"/><text x=\"142\" y=\"138\" font-size=\"14\">−2</text><line x1=\"168\" y1=\"191\" x2=\"176\" y2=\"191\" stroke=\"#333\"/><text x=\"142\" y=\"196\" font-size=\"14\">−4</text><line x1=\"237\" y1=\"75\" x2=\"237\" y2=\"191\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"172\" y1=\"191\" x2=\"237\" y2=\"191\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><path d=\"M46.2,178.3 L49.0,168.1 L51.8,158.5 L54.6,149.6 L57.4,141.2 L60.2,133.4 L63.0,126.1 L65.8,119.5 L68.6,113.3 L71.5,107.7 L74.3,102.5 L77.1,97.9 L79.9,93.8 L82.7,90.1 L85.5,86.8 L88.3,84.0 L91.1,81.7 L93.9,79.7 L96.7,78.1 L99.5,76.9 L102.3,76.1 L105.1,75.6 L107.9,75.5 L110.8,75.6 L113.6,76.1 L116.4,76.9 L119.2,78.0 L122.0,79.3 L124.8,80.9 L127.6,82.8 L130.4,84.8 L133.2,87.1 L136.0,89.6 L138.8,92.2 L141.6,95.0 L144.4,98.0 L147.2,101.1 L150.0,104.4 L152.9,107.7 L155.7,111.2 L158.5,114.7 L161.3,118.3 L164.1,122.0 L166.9,125.7 L169.7,129.4 L172.5,133.2 L175.3,136.9 L178.1,140.6 L180.9,144.3 L183.7,148.0 L186.5,151.6 L189.3,155.1 L192.1,158.6 L195.0,162.0 L197.8,165.2 L200.6,168.3 L203.4,171.3 L206.2,174.1 L209.0,176.7 L211.8,179.2 L214.6,181.5 L217.4,183.5 L220.2,185.4 L223.0,187.0 L225.8,188.3 L228.6,189.4 L231.4,190.2 L234.2,190.7 L237.1,190.8 L239.9,190.7 L242.7,190.2 L245.5,189.4 L248.3,188.2 L251.1,186.6 L253.9,184.7 L256.7,182.3 L259.5,179.5 L262.3,176.2 L265.1,172.6 L267.9,168.4 L270.7,163.8 L273.5,158.6 L276.4,153.0 L279.2,146.9 L282.0,140.2 L284.8,132.9 L287.6,125.1 L290.4,116.8 L293.2,107.8 L296.0,98.2 L298.8,88.0\" fill=\"none\" stroke=\"#1565c0\" stroke-width=\"2.4\"/></svg></div>",
      "options": [
        "$y = x^3 - 3x + 2$",
        "$y = x^3 - 3x$",
        "$y = x^3 - 3x - 2$",
        "$y = -x^3 + 3x - 2$"
      ],
      "answer": 2,
      "giaiThich": "Nhánh phải đi lên nên hệ số của $x^3$ dương; đồ thị cắt $Oy$ tại $-2$ nên hệ số tự do là $-2$. Kiểm tra: $y(-1)=0$, $y(1)=-4$ khớp hình vẽ. Chọn C."
    },
    {
      "phan": "I",
      "so": 5,
      "type": "mcq",
      "q": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[-1;\\ 3]$ và có đồ thị như hình vẽ bên. Giá trị nhỏ nhất của hàm số $y = f(x)$ trên đoạn $[-1;\\ 3]$ bằng<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số trên đoạn [-1;3]\"><line x1=\"45\" y1=\"121\" x2=\"320\" y2=\"121\" stroke=\"#333\" stroke-width=\"1.4\"/><line x1=\"130\" y1=\"237\" x2=\"130\" y2=\"12\" stroke=\"#333\" stroke-width=\"1.4\"/><text x=\"312\" y=\"137\" font-size=\"15\" font-style=\"italic\">x</text><text x=\"137\" y=\"25\" font-size=\"15\" font-style=\"italic\">y</text><text x=\"115\" y=\"137\" font-size=\"14\" font-style=\"italic\">O</text><line x1=\"80\" y1=\"117\" x2=\"80\" y2=\"125\" stroke=\"#333\"/><text x=\"75\" y=\"139\" font-size=\"14\">−1</text><line x1=\"230\" y1=\"117\" x2=\"230\" y2=\"125\" stroke=\"#333\"/><text x=\"225\" y=\"139\" font-size=\"14\">2</text><line x1=\"280\" y1=\"117\" x2=\"280\" y2=\"125\" stroke=\"#333\"/><text x=\"275\" y=\"139\" font-size=\"14\">3</text><text x=\"137\" y=\"52\" font-size=\"14\">13/6</text><text x=\"88\" y=\"206\" font-size=\"14\">−7/3</text><line x1=\"80\" y1=\"121\" x2=\"80\" y2=\"47\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"230\" y1=\"121\" x2=\"230\" y2=\"201\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"280\" y1=\"121\" x2=\"280\" y2=\"182\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"80\" y1=\"47\" x2=\"130\" y2=\"47\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"130\" y1=\"201\" x2=\"230\" y2=\"201\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><path d=\"M80.0,47.2 L82.2,50.7 L84.4,54.2 L86.7,57.7 L88.9,61.2 L91.1,64.7 L93.3,68.1 L95.6,71.5 L97.8,74.9 L100.0,78.3 L102.2,81.6 L104.4,84.9 L106.7,88.2 L108.9,91.5 L111.1,94.7 L113.3,98.0 L115.6,101.2 L117.8,104.3 L120.0,107.4 L122.2,110.5 L124.4,113.6 L126.7,116.6 L128.9,119.6 L131.1,122.6 L133.3,125.5 L135.6,128.4 L137.8,131.2 L140.0,134.0 L142.2,136.8 L144.4,139.5 L146.7,142.1 L148.9,144.8 L151.1,147.3 L153.3,149.9 L155.6,152.4 L157.8,154.8 L160.0,157.2 L162.2,159.5 L164.4,161.8 L166.7,164.0 L168.9,166.2 L171.1,168.3 L173.3,170.4 L175.6,172.4 L177.8,174.3 L180.0,176.2 L182.2,178.0 L184.4,179.8 L186.7,181.5 L188.9,183.1 L191.1,184.7 L193.3,186.2 L195.6,187.7 L197.8,189.0 L200.0,190.3 L202.2,191.6 L204.4,192.7 L206.7,193.8 L208.9,194.8 L211.1,195.8 L213.3,196.6 L215.6,197.4 L217.8,198.1 L220.0,198.8 L222.2,199.3 L224.4,199.8 L226.7,200.2 L228.9,200.5 L231.1,200.7 L233.3,200.9 L235.6,200.9 L237.8,200.9 L240.0,200.8 L242.2,200.6 L244.4,200.3 L246.7,199.9 L248.9,199.4 L251.1,198.8 L253.3,198.2 L255.6,197.4 L257.8,196.6 L260.0,195.6 L262.2,194.6 L264.4,193.4 L266.7,192.1 L268.9,190.8 L271.1,189.3 L273.3,187.8 L275.6,186.1 L277.8,184.3 L280.0,182.5\" fill=\"none\" stroke=\"#1565c0\" stroke-width=\"2.4\"/><circle cx=\"80\" cy=\"47\" r=\"3.2\" fill=\"#1565c0\"/><circle cx=\"280\" cy=\"182\" r=\"3.2\" fill=\"#1565c0\"/></svg></div>",
      "options": [
        "$-\\dfrac{7}{3}$",
        "$-\\dfrac{7}{6}$",
        "$2$",
        "$\\dfrac{13}{6}$"
      ],
      "answer": 0,
      "giaiThich": "Điểm thấp nhất của đồ thị trên đoạn $[-1;\\ 3]$ là $\\left(2;\\ -\\dfrac{7}{3}\\right)$ nên giá trị nhỏ nhất bằng $-\\dfrac{7}{3}$. Chọn A."
    },
    {
      "phan": "I",
      "so": 6,
      "type": "mcq",
      "q": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ kèm theo). Tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng vectơ nào sau đây?<div class=\"fig\"><svg viewBox=\"0 0 370 245\" class=\"svg-fig\" role=\"img\" aria-label=\"Hình hộp chữ nhật ABCD.A'B'C'D'\"><polygon points=\"60,215 245,215 245,105 60,105\" fill=\"#e3f2fd\" stroke=\"none\"/><polygon points=\"245,215 335,165 335,55 245,105\" fill=\"#bbdefb\" stroke=\"none\"/><polygon points=\"60,105 245,105 335,55 150,55\" fill=\"#f5f9ff\" stroke=\"none\"/><line x1=\"60\" y1=\"215\" x2=\"245\" y2=\"215\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"245\" y1=\"215\" x2=\"335\" y2=\"165\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"335\" y1=\"165\" x2=\"335\" y2=\"55\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"335\" y1=\"55\" x2=\"150\" y2=\"55\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"55\" x2=\"60\" y2=\"105\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"105\" x2=\"60\" y2=\"215\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"245\" y1=\"215\" x2=\"245\" y2=\"105\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"105\" x2=\"245\" y2=\"105\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"245\" y1=\"105\" x2=\"335\" y2=\"55\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"165\" x2=\"60\" y2=\"215\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"165\" x2=\"335\" y2=\"165\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"165\" x2=\"150\" y2=\"55\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"158\" y=\"169\" font-size=\"16\" font-style=\"italic\">A</text><text x=\"44\" y=\"231\" font-size=\"16\" font-style=\"italic\">B</text><text x=\"249\" y=\"233\" font-size=\"16\" font-style=\"italic\">C</text><text x=\"343\" y=\"169\" font-size=\"16\" font-style=\"italic\">D</text><text x=\"146\" y=\"47\" font-size=\"16\" font-style=\"italic\">A′</text><text x=\"38\" y=\"109\" font-size=\"16\" font-style=\"italic\">B′</text><text x=\"247\" y=\"121\" font-size=\"16\" font-style=\"italic\">C′</text><text x=\"341\" y=\"47\" font-size=\"16\" font-style=\"italic\">D′</text></svg></div>",
      "options": [
        "$\\overrightarrow{A'C}$",
        "$\\overrightarrow{CC'}$",
        "$\\overrightarrow{AC'}$",
        "$\\overrightarrow{AC}$"
      ],
      "answer": 2,
      "giaiThich": "Theo quy tắc hình hộp, $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$. Chọn C."
    },
    {
      "phan": "I",
      "so": 7,
      "type": "mcq",
      "q": "Bảng số liệu ghép nhóm sau đây ghi lại số kilômét đi bộ mỗi tuần của một nhóm người cao tuổi:<div class=\"fig\"><table class=\"data-table\"><tr><th>Quãng đường (km)</th><td>[5; 10)</td><td>[10; 15)</td><td>[15; 20)</td><td>[20; 25)</td></tr><tr><th>Số người</th><td>6</td><td>14</td><td>10</td><td>4</td></tr></table></div>Giá trị đại diện (đơn vị: km) của nhóm $[10;\\ 15)$ là",
      "options": [
        "$10$",
        "$12{,}5$",
        "$5$",
        "$15$"
      ],
      "answer": 1,
      "giaiThich": "Giá trị đại diện là trung điểm của nhóm: $\\dfrac{10+15}{2} = 12{,}5$ km. Chọn B."
    },
    {
      "phan": "I",
      "so": 8,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai vectơ $\\vec u = (1;\\ 2;\\ 3)$ và $\\vec v = (2;\\ 0;\\ -1)$. Tích vô hướng $\\vec u \\cdot \\vec v$ bằng",
      "options": [
        "$-1$",
        "$5$",
        "$1$",
        "$-5$"
      ],
      "answer": 0,
      "giaiThich": "$\\vec u \\cdot \\vec v = 1\\cdot2 + 2\\cdot0 + 3\\cdot(-1) = -1$. Chọn A."
    },
    {
      "phan": "I",
      "so": 9,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho vectơ $\\vec a = (3;\\ 0;\\ 4)$. Độ dài của vectơ $\\vec a$ bằng",
      "options": [
        "$5$",
        "$\\sqrt{7}$",
        "$25$",
        "$7$"
      ],
      "answer": 0,
      "giaiThich": "$|\\vec a| = \\sqrt{3^2+0^2+4^2} = \\sqrt{25} = 5$. Chọn A."
    },
    {
      "phan": "I",
      "so": 10,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho hai điểm $A(1;\\ 3;\\ 2)$ và $B(3;\\ 1;\\ 4)$. Tọa độ trung điểm của đoạn thẳng $AB$ là",
      "options": [
        "$(1;\\ -1;\\ 1)$",
        "$(2;\\ 2;\\ 3)$",
        "$(4;\\ 4;\\ 6)$",
        "$(2;\\ -2;\\ 2)$"
      ],
      "answer": 1,
      "giaiThich": "Trung điểm có tọa độ $\\left(\\dfrac{1+3}{2};\\ \\dfrac{3+1}{2};\\ \\dfrac{2+4}{2}\\right) = (2;\\ 2;\\ 3)$. Chọn B."
    },
    {
      "phan": "I",
      "so": 11,
      "type": "mcq",
      "q": "Trong không gian $Oxyz$, cho điểm $M(2;\\ -3;\\ 5)$. Tọa độ của vectơ $\\overrightarrow{OM}$ là",
      "options": [
        "$(5;\\ -3;\\ 2)$",
        "$(-2;\\ 3;\\ -5)$",
        "$(2;\\ 3;\\ 5)$",
        "$(2;\\ -3;\\ 5)$"
      ],
      "answer": 3,
      "giaiThich": "Tọa độ của $\\overrightarrow{OM}$ chính là tọa độ của điểm $M$: $(2;\\ -3;\\ 5)$. Chọn D."
    },
    {
      "phan": "I",
      "so": 12,
      "type": "mcq",
      "q": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:<div class=\"fig\"><table class=\"bbt\"><tr><td>$x$</td><td>$-\\infty$</td><td></td><td>$0$</td><td></td><td>$2$</td><td></td><td>$+\\infty$</td></tr><tr><td>$y'$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr><tr><td>$y$</td><td>$+\\infty$</td><td class=\"arrow\">↘</td><td>$-1$</td><td class=\"arrow\">↗</td><td>$3$</td><td class=\"arrow\">↘</td><td>$-\\infty$</td></tr></table></div>Điểm cực đại của hàm số đã cho là",
      "options": [
        "$x = 0$",
        "$x = 2$",
        "$x = -1$",
        "$x = 3$"
      ],
      "answer": 1,
      "giaiThich": "$y'$ đổi dấu từ $+$ sang $-$ khi $x$ qua $2$ nên điểm cực đại là $x = 2$ (giá trị cực đại bằng $3$). Chọn B."
    },
    {
      "phan": "II",
      "so": 1,
      "type": "tf",
      "q": "Trong không gian $Oxyz$, cho bốn điểm $A(1;\\ 0;\\ 2)$, $B(2;\\ 2;\\ 4)$, $C(2;\\ 1;\\ 5)$ và $D(1;\\ -1;\\ 3)$.",
      "statements": [
        {
          "text": "$\\overrightarrow{AB} = (1;\\ 2;\\ 2)$.",
          "answer": true
        },
        {
          "text": "$\\overrightarrow{AB} = \\overrightarrow{CD}$.",
          "answer": false
        },
        {
          "text": "Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 1$.",
          "answer": false
        },
        {
          "text": "$ABCD$ là một hình chữ nhật.",
          "answer": true
        }
      ],
      "giaiThich": "<b>a) Đúng.</b> $\\overrightarrow{AB} = (2-1;\\ 2-0;\\ 4-2) = (1;\\ 2;\\ 2)$.<br><b>b) Sai.</b> $\\overrightarrow{CD} = (-1;\\ -2;\\ -2) = -\\overrightarrow{AB}$.<br><b>c) Sai.</b> $\\overrightarrow{AD} = (0;\\ -1;\\ 1)$ nên $\\overrightarrow{AB}\\cdot\\overrightarrow{AD} = 0 - 2 + 2 = 0$.<br><b>d) Đúng.</b> $\\overrightarrow{AB} = \\overrightarrow{DC}$ nên $ABCD$ là hình bình hành, lại có $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$ nên là hình chữ nhật."
    },
    {
      "phan": "II",
      "so": 2,
      "type": "tf",
      "q": "Một trung tâm thể thao thống kê độ tuổi của các học viên tham gia lớp bơi lội, kết quả được cho ở bảng sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Độ tuổi</th><td>[10; 20)</td><td>[20; 30)</td><td>[30; 40)</td><td>[40; 50)</td></tr><tr><th>Số học viên</th><td>8</td><td>15</td><td>12</td><td>5</td></tr></table></div>",
      "statements": [
        {
          "text": "Cỡ mẫu $N = 40$.",
          "answer": true
        },
        {
          "text": "Giá trị đại diện của nhóm $[40;\\ 50)$ là $40$.",
          "answer": false
        },
        {
          "text": "Độ tuổi trung bình của các học viên là $30$.",
          "answer": false
        },
        {
          "text": "Độ lệch chuẩn của mẫu số liệu ghép nhóm trên bằng $9{,}4$ (kết quả làm tròn đến hàng phần chục).",
          "answer": true
        }
      ],
      "giaiThich": "Giá trị đại diện của bốn nhóm là $15;\\ 25;\\ 35;\\ 45$.<br><b>a) Đúng.</b> $N = 8+15+12+5 = 40$.<br><b>b) Sai.</b> Giá trị đại diện của nhóm $[40;\\ 50)$ là $\\dfrac{40+50}{2} = 45$.<br><b>c) Sai.</b> $\\bar{x} = \\dfrac{8\\cdot15+15\\cdot25+12\\cdot35+5\\cdot45}{40} = 28{,}5$.<br><b>d) Đúng.</b> Phương sai $s^2 = \\dfrac{8\\cdot15^2+15\\cdot25^2+12\\cdot35^2+5\\cdot45^2}{40} - 28{,}5^2 = 87{,}75$ nên $s = \\sqrt{87{,}75} \\approx 9{,}4$."
    },
    {
      "phan": "II",
      "so": 3,
      "type": "tf",
      "q": "Cho hàm số bậc ba $y = f(x)$ có đồ thị như hình vẽ:<div class=\"fig\"><svg viewBox=\"0 0 340 260\" class=\"svg-fig\" role=\"img\" aria-label=\"Đồ thị hàm số bậc ba\"><line x1=\"45\" y1=\"124\" x2=\"320\" y2=\"124\" stroke=\"#333\" stroke-width=\"1.4\"/><line x1=\"121\" y1=\"237\" x2=\"121\" y2=\"12\" stroke=\"#333\" stroke-width=\"1.4\"/><text x=\"312\" y=\"140\" font-size=\"15\" font-style=\"italic\">x</text><text x=\"128\" y=\"25\" font-size=\"15\" font-style=\"italic\">y</text><text x=\"106\" y=\"140\" font-size=\"14\" font-style=\"italic\">O</text><line x1=\"238\" y1=\"120\" x2=\"238\" y2=\"128\" stroke=\"#333\"/><text x=\"233\" y=\"142\" font-size=\"14\">2</text><line x1=\"117\" y1=\"62\" x2=\"125\" y2=\"62\" stroke=\"#333\"/><text x=\"91\" y=\"67\" font-size=\"14\">2</text><line x1=\"117\" y1=\"187\" x2=\"125\" y2=\"187\" stroke=\"#333\"/><text x=\"91\" y=\"192\" font-size=\"14\">−2</text><line x1=\"238\" y1=\"124\" x2=\"238\" y2=\"187\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><line x1=\"121\" y1=\"187\" x2=\"238\" y2=\"187\" stroke=\"#888\" stroke-dasharray=\"4 3\"/><path d=\"M71.3,148.9 L73.9,139.4 L76.4,130.5 L78.9,122.3 L81.5,114.6 L84.0,107.5 L86.5,101.1 L89.1,95.1 L91.6,89.7 L94.1,84.9 L96.7,80.5 L99.2,76.7 L101.8,73.3 L104.3,70.4 L106.8,68.0 L109.4,66.0 L111.9,64.4 L114.4,63.2 L117.0,62.5 L119.5,62.1 L122.0,62.0 L124.6,62.3 L127.1,63.0 L129.6,63.9 L132.2,65.2 L134.7,66.7 L137.3,68.5 L139.8,70.6 L142.3,72.9 L144.9,75.4 L147.4,78.1 L149.9,81.1 L152.5,84.2 L155.0,87.4 L157.5,90.9 L160.1,94.4 L162.6,98.1 L165.1,101.8 L167.7,105.7 L170.2,109.6 L172.7,113.6 L175.3,117.6 L177.8,121.7 L180.4,125.7 L182.9,129.8 L185.4,133.8 L188.0,137.8 L190.5,141.8 L193.0,145.7 L195.6,149.5 L198.1,153.2 L200.6,156.8 L203.2,160.3 L205.7,163.6 L208.2,166.8 L210.8,169.8 L213.3,172.6 L215.9,175.2 L218.4,177.6 L220.9,179.7 L223.5,181.6 L226.0,183.3 L228.5,184.6 L231.1,185.7 L233.6,186.5 L236.1,186.9 L238.7,187.0 L241.2,186.7 L243.7,186.1 L246.3,185.1 L248.8,183.7 L251.3,181.8 L253.9,179.6 L256.4,176.8 L259.0,173.7 L261.5,170.0 L264.0,165.9 L266.6,161.2 L269.1,156.0 L271.6,150.3 L274.2,144.0 L276.7,137.2 L279.2,129.8 L281.8,121.7 L284.3,113.1 L286.8,103.8 L289.4,93.9 L291.9,83.3 L294.5,72.1 L297.0,60.1 L299.5,47.5\" fill=\"none\" stroke=\"#1565c0\" stroke-width=\"2.4\"/></svg></div>",
      "statements": [
        {
          "text": "Hàm số đã cho nghịch biến trên khoảng $(0;\\ 2)$.",
          "answer": true
        },
        {
          "text": "Điểm cực đại của hàm số là $x = 2$.",
          "answer": false
        },
        {
          "text": "Giá trị lớn nhất của hàm số trên đoạn $[0;\\ 2]$ bằng $2$.",
          "answer": true
        },
        {
          "text": "Phương trình $f'(x) = 0$ có đúng một nghiệm.",
          "answer": false
        }
      ],
      "giaiThich": "Từ đồ thị: điểm cực đại $x = 0$ với $y_{CĐ} = 2$, điểm cực tiểu $x = 2$ với $y_{CT} = -2$.<br><b>a) Đúng.</b> Trên $(0;\\ 2)$ đồ thị đi xuống.<br><b>b) Sai.</b> Điểm cực đại là $x = 0$.<br><b>c) Đúng.</b> Hàm số nghịch biến trên $[0;\\ 2]$ nên giá trị lớn nhất là $f(0) = 2$.<br><b>d) Sai.</b> Có hai điểm cực trị nên $f'(x) = 0$ có hai nghiệm $x = 0$ và $x = 2$."
    },
    {
      "phan": "II",
      "so": 4,
      "type": "tf",
      "q": "Một người thợ cơ khí nhận làm một cái thùng bằng tôn dạng hình hộp chữ nhật không có nắp. Thùng có đáy là hình vuông cạnh $x$ (m), chiều cao là $h$ (m), thể tích $V = hx^2 = 4$ m³ và bỏ qua phần tôn dùng để gấp mép, ghép nối (tham khảo hình vẽ kèm theo).<div class=\"fig\"><svg viewBox=\"0 0 385 240\" class=\"svg-fig\" role=\"img\" aria-label=\"Thùng tôn không nắp đáy vuông\"><polygon points=\"70,205 240,205 240,80 70,80\" fill=\"#eceff1\" stroke=\"none\"/><polygon points=\"240,205 320,150 320,25 240,80\" fill=\"#b0bec5\" stroke=\"none\"/><polygon points=\"150,25 70,80 240,80 320,25\" fill=\"#90a4ae\" stroke=\"none\"/><polygon points=\"150,150 70,205 240,205 320,150\" fill=\"#cfd8dc\" stroke=\"none\"/><line x1=\"70\" y1=\"205\" x2=\"240\" y2=\"205\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"240\" y1=\"205\" x2=\"320\" y2=\"150\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"70\" y1=\"205\" x2=\"70\" y2=\"80\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"240\" y1=\"205\" x2=\"240\" y2=\"80\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"320\" y1=\"150\" x2=\"320\" y2=\"25\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"70\" y1=\"80\" x2=\"240\" y2=\"80\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"240\" y1=\"80\" x2=\"320\" y2=\"25\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"320\" y1=\"25\" x2=\"150\" y2=\"25\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"25\" x2=\"70\" y2=\"80\" stroke=\"#37474f\" stroke-width=\"1.8\"/><line x1=\"150\" y1=\"150\" x2=\"70\" y2=\"205\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"150\" x2=\"320\" y2=\"150\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"25\" stroke=\"#37474f\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><text x=\"140\" y=\"228\" font-size=\"15\" font-style=\"italic\">x (m)</text><text x=\"262\" y=\"196\" font-size=\"15\" font-style=\"italic\">x (m)</text><text x=\"330\" y=\"92\" font-size=\"15\" font-style=\"italic\">h (m)</text></svg></div>",
      "statements": [
        {
          "text": "Diện tích đáy thùng là $x^2$ (m²).",
          "answer": true
        },
        {
          "text": "Diện tích xung quanh của thùng là $S_{xq} = 4xh$ (m²).",
          "answer": true
        },
        {
          "text": "Chiều cao $h$ của thùng tính theo cạnh đáy $x$ là $h = \\dfrac{4}{x^2}$ (m).",
          "answer": true
        },
        {
          "text": "Để diện tích tôn cần dùng là nhỏ nhất, thợ cơ khí cần chọn cạnh đáy có kích thước $x = 1$ m.",
          "answer": false
        }
      ],
      "giaiThich": "<b>a) Đúng.</b> Đáy hình vuông cạnh $x$ có diện tích $x^2$.<br><b>b) Đúng.</b> Bốn mặt bên là hình chữ nhật $x \\times h$ nên $S_{xq} = 4xh$.<br><b>c) Đúng.</b> Từ $hx^2 = 4$ suy ra $h = \\dfrac{4}{x^2}$.<br><b>d) Sai.</b> Diện tích tôn $S(x) = x^2 + 4xh = x^2 + \\dfrac{16}{x}$ ($x>0$); $S'(x) = 2x - \\dfrac{16}{x^2} = 0 \\Leftrightarrow x = 2$. Tôn ít nhất khi $x = 2$ m (khi đó $h = 1$ m), không phải $x = 1$ m."
    },
    {
      "phan": "III",
      "so": 1,
      "type": "short",
      "q": "Gọi $x_1$ và $x_2$ là hai điểm cực trị của hàm số $y = x^3 - 3x^2 + 2$. Giá trị của biểu thức $x_1 + x_2$ bằng bao nhiêu?",
      "dapAn": "2",
      "giaiThich": "$y' = 3x^2 - 6x = 3x(x-2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$, hai điểm cực trị là $0$ và $2$ nên $x_1 + x_2 = 2$."
    },
    {
      "phan": "III",
      "so": 2,
      "type": "short",
      "q": "Một nhóm gồm 40 học sinh ghi lại số giờ tự học mỗi tuần dưới dạng bảng số liệu ghép nhóm sau:<div class=\"fig\"><table class=\"data-table\"><tr><th>Số giờ</th><td>[0; 4)</td><td>[4; 8)</td><td>[8; 12)</td><td>[12; 16)</td></tr><tr><th>Tần số</th><td>6</td><td>14</td><td>12</td><td>8</td></tr></table></div>Khoảng tứ phân vị (đơn vị: giờ) của mẫu số liệu trên bằng bao nhiêu (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần chục)?",
      "dapAn": "6,2",
      "giaiThich": "Tần số tích lũy: $6;\\ 20;\\ 32;\\ 40$. $Q_1$ thuộc nhóm $[4;\\ 8)$: $Q_1 = 4 + \\dfrac{10-6}{14}\\cdot4 = \\dfrac{36}{7}$. $Q_3$ thuộc nhóm $[8;\\ 12)$: $Q_3 = 8 + \\dfrac{30-20}{12}\\cdot4 = \\dfrac{34}{3}$. Khoảng tứ phân vị $\\Delta_Q = \\dfrac{34}{3} - \\dfrac{36}{7} = \\dfrac{130}{21} \\approx 6{,}2$ giờ."
    },
    {
      "phan": "III",
      "so": 3,
      "type": "short",
      "q": "Cho hai lực kéo $\\vec F_1$ và $\\vec F_2$ cùng tác động vào một chất điểm, có phương vuông góc với nhau ($\\vec F_1 \\perp \\vec F_2$), có độ lớn lần lượt là $|\\vec F_1| = 5$ N và $|\\vec F_2| = 12$ N. Độ lớn của hợp lực $\\vec F = \\vec F_1 + \\vec F_2$ bằng bao nhiêu N?",
      "dapAn": "13",
      "giaiThich": "Vì $\\vec F_1 \\perp \\vec F_2$ nên $|\\vec F|^2 = |\\vec F_1|^2 + |\\vec F_2|^2 = 25 + 144 = 169$, vậy $|\\vec F| = 13$ N."
    },
    {
      "phan": "III",
      "so": 4,
      "type": "short",
      "q": "Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x+1}{x-1}$ lần lượt có phương trình là $x = a$ và $y = b$. Giá trị của $a + b$ bằng bao nhiêu?",
      "dapAn": "3",
      "giaiThich": "Tiệm cận đứng $x = 1$ nên $a = 1$; tiệm cận ngang $y = 2$ nên $b = 2$. Vậy $a + b = 3$."
    },
    {
      "phan": "IV",
      "so": 1,
      "type": "essay",
      "q": "Tìm giá trị nhỏ nhất của hàm số $y = x^3 - 3x$ trên đoạn $[0;\\ 3]$.",
      "dapAn": "$\\min\\limits_{[0;\\,3]} y = -2$, đạt tại $x = 1$",
      "giaiThich": "$y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1$ (thuộc $(0;\\ 3)$) hoặc $x = -1$ (loại).<br>$y(0) = 0$, $y(1) = -2$, $y(3) = 18$. So sánh ba giá trị, giá trị nhỏ nhất trên đoạn $[0;\\ 3]$ là $-2$, đạt tại $x = 1$."
    },
    {
      "phan": "IV",
      "so": 2,
      "type": "essay",
      "q": "Trong không gian $Oxyz$, cho tam giác $ABC$ có trọng tâm $G$. Biết tọa độ $A(1;\\ 0;\\ 0)$, $B(0;\\ 2;\\ 0)$ và $G(0;\\ 0;\\ 3)$. Tìm tọa độ của điểm $C$.",
      "dapAn": "$C(-1;\\ -2;\\ 9)$",
      "giaiThich": "Vì $G$ là trọng tâm nên $x_C = 3x_G - x_A - x_B = -1$, $y_C = 3y_G - y_A - y_B = -2$, $z_C = 3z_G - z_A - z_B = 9$. Vậy $C(-1;\\ -2;\\ 9)$."
    }
  ]
}
];
