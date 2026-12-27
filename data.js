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
  }
];
