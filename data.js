const EXAMS = [
  {
    "id": "ma-de-101",
    "title": "MÃ ĐỀ 101 (601)",
    "subtitle": "12 câu TN (có mô hình nguyên tử) • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Lớp electron thứ 3 có tên là",
        "options": [
          "K.",
          "L.",
          "M.",
          "N."
        ],
        "answer": 2,
        "explain": "Thứ tự các lớp: n=1 (K), n=2 (L), n=3 (M), n=4 (N)."
      },
      {
        "q": "Cho Na (Z = 11), Mg (Z = 12), Al (Z = 13), thứ tự tính base giảm dần của các hydroxide tương ứng là:",
        "options": [
          "NaOH &gt; Mg(OH)<sub>2</sub> &gt; Al(OH)<sub>3</sub>",
          "Al(OH)<sub>3</sub> &gt; NaOH &gt; Mg(OH)<sub>2</sub>.",
          "Mg(OH)<sub>2</sub> &gt; NaOH &gt; Al(OH)<sub>3</sub>.",
          "Al(OH)<sub>3</sub> &gt; Mg(OH)<sub>2</sub> &gt; NaOH."
        ],
        "answer": 0,
        "explain": "Trong một chu kì, từ trái sang phải tính kim loại giảm dần → tính base giảm dần."
      },
      {
        "q": "Vỏ nguyên tử của nitrogen (N) có 7 electron. Số proton trong nguyên tử nitrogen (N) là",
        "options": [
          "14.",
          "7.",
          "8.",
          "10."
        ],
        "answer": 1,
        "explain": "Nguyên tử trung hoà về điện nên số p = số e = 7."
      },
      {
        "q": "Quá trình nào sau đây biểu diễn sự hình thành ion của nguyên tử Mg (Z = 12) theo quy tắc octet?",
        "options": [
          "Mg + 2e → Mg<sup>2–</sup>.",
          "Mg → Mg<sup>2+</sup> + 2e.",
          "Mg + 6e → Mg<sup>6–</sup>.",
          "Mg + 2e → Mg<sup>2+</sup>."
        ],
        "answer": 1,
        "explain": "Mg có 2e lớp ngoài cùng, xu hướng nhường 2e tạo cation Mg<sup>2+</sup>."
      },
      {
        "q": "Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng số",
        "options": [
          "electron.",
          "lớp electron.",
          "electron hoá trị.",
          "electron lớp ngoài cùng."
        ],
        "answer": 1,
        "explain": "Định nghĩa chu kì trong bảng tuần hoàn."
      },
      {
        "q": "Nguyên tử X có 17 proton trong hạt nhân và số khối bằng 37. Kí hiệu nguyên tử của X là",
        "options": [
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>17</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>17</span><span>37</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>20</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>20</span><span>17</span></span>X</span>"
        ],
        "answer": 0,
        "explain": "Kí hiệu nguyên tử: số khối A ở trên (37), số hiệu Z ở dưới (17)."
      },
      {
        "q": "Nguyên tử có mô hình cấu tạo sau sẽ có xu hướng tạo thành ion mang điện tích nào khi nó thoả mãn quy tắc octet?",
        "figure": "<svg viewBox=\"0 0 220 220\" width=\"190\" height=\"190\" font-family=\"Arial, sans-serif\">\n  <!-- 3 concentric shells -->\n  <circle cx=\"110\" cy=\"110\" r=\"92\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"68\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"46\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <!-- Nucleus -->\n  <circle cx=\"110\" cy=\"110\" r=\"30\" fill=\"#1d4ed8\"/>\n  <text x=\"110\" y=\"106\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">13p</text>\n  <text x=\"110\" y=\"124\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">14n</text>\n  <!-- Shell 1 (K): 2 electrons -->\n  <circle cx=\"110\" cy=\"64\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"156\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 2 (L): 8 electrons -->\n  <circle cx=\"110\" cy=\"42\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"178\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"178\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"42\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 3 (M): 3 electrons -->\n  <circle cx=\"110\" cy=\"18\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"175\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"45\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n</svg>",
        "caption": "Hình: Mô hình cấu tạo nguyên tử Al (13p, 14n; 2 – 8 – 3 electron)",
        "options": [
          "3+",
          "5+",
          "3–",
          "5–"
        ],
        "answer": 0,
        "explain": "Lớp ngoài cùng có 3 electron nên xu hướng nhường 3e tạo ion 3+ (Al<sup>3+</sup>)."
      },
      {
        "q": "Với các nguyên tố nhóm A, trong một chu kì, theo chiều tăng của điện tích hạt nhân thì",
        "options": [
          "Tính kim loại tăng dần.",
          "Tính phi kim giảm dần.",
          "Độ âm điện tăng dần.",
          "Bán kính nguyên tử tăng dần."
        ],
        "answer": 2,
        "explain": "Trong 1 chu kì, theo chiều Z tăng: bán kính giảm, độ âm điện và tính phi kim tăng."
      },
      {
        "q": "Nguyên tố R có số hiệu nguyên tử bằng 15. Oxide cao nhất của R có dạng",
        "options": [
          "RO",
          "R<sub>2</sub>O<sub>3</sub>",
          "RO<sub>3</sub>",
          "R<sub>2</sub>O<sub>5</sub>"
        ],
        "answer": 3,
        "explain": "Z = 15 (P) thuộc nhóm VA → oxide cao nhất là R<sub>2</sub>O<sub>5</sub>."
      },
      {
        "q": "Tổng số electron tối đa trong phân lớp p là",
        "options": [
          "2.",
          "6.",
          "10.",
          "14."
        ],
        "answer": 1,
        "explain": "Phân lớp s: 2e; p: 6e; d: 10e; f: 14e."
      },
      {
        "q": "Liên kết được tạo thành bằng lực hút tĩnh điện giữa các ion mang điện tích trái dấu là liên kết",
        "options": [
          "ion.",
          "kim loại.",
          "cộng hoá trị.",
          "hydrogen."
        ],
        "answer": 0,
        "explain": "Định nghĩa liên kết ion."
      },
      {
        "q": "Đại lượng đặc trưng cho khả năng hút electron của nguyên tử các nguyên tố khi hình thành liên kết hoá học là",
        "options": [
          "tính kim loại.",
          "tính phi kim.",
          "điện tích hạt nhân.",
          "độ âm điện."
        ],
        "answer": 3,
        "explain": "Định nghĩa độ âm điện."
      }
    ],
    "part2": [
      {
        "q": "Cho ô nguyên tố sau trong bảng tuần hoàn:",
        "figure": "<svg viewBox=\"0 0 130 130\" width=\"126\" height=\"126\" font-family=\"Arial, sans-serif\">\n  <rect x=\"6\" y=\"6\" width=\"118\" height=\"118\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n  <text x=\"18\" y=\"30\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"bold\">12</text>\n  <text x=\"65\" y=\"72\" text-anchor=\"middle\" fill=\"#1d4ed8\" font-size=\"36\" font-weight=\"bold\">Mg</text>\n  <text x=\"65\" y=\"96\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"600\">Magnesium</text>\n  <text x=\"65\" y=\"114\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">24,32</text>\n</svg>",
        "items": [
          {
            "text": "Magnesium có kí hiệu là Mg, nguyên tử có 12 proton, nguyên tử khối trung bình là 24,32.",
            "answer": true
          },
          {
            "text": "Magnesium thuộc ô số 12, chu kì 3, nhóm IIA trong bảng tuần hoàn.",
            "answer": true
          },
          {
            "text": "Magnesium có thể tạo thành ion Mg<sup>2+</sup> có cấu hình electron giống khí hiếm Neon.",
            "answer": true
          },
          {
            "text": "Magnesium là nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn.",
            "answer": false
          }
        ],
        "explain": "Nguyên tố có độ âm điện lớn nhất là Fluorine (F)."
      },
      {
        "q": "Để thoả mãn quy tắc octet khi hình thành liên kết hoá học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron.",
        "items": [
          {
            "text": "Khi nguyên tử nhường hay nhận electron sẽ trở thành phần tử mang điện gọi là ion.",
            "answer": true
          },
          {
            "text": "Nguyên tử kim loại có khuynh hướng nhường electron để trở thành ion dương (cation).",
            "answer": true
          },
          {
            "text": "Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
            "answer": true
          },
          {
            "text": "Nguyên tử phi kim có khuynh hướng nhận electron để trở thành ion âm (anion).",
            "answer": true
          }
        ],
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part3": [
      {
        "q": "Chu kì 5 của bảng hệ thống tuần hoàn hiện nay có bao nhiêu nguyên tố hoá học?",
        "answers": [
          "18"
        ],
        "explain": "Chu kì 4 và 5 đều có 18 nguyên tố."
      },
      {
        "q": "Trong tự nhiên hydrogen có 3 đồng vị bền: <sup>1</sup>H; <sup>2</sup>H; <sup>3</sup>H còn bromine có 2 đồng vị bền: <sup>79</sup>Br và <sup>81</sup>Br. Số lượng phân tử HBr có thể tạo thành là bao nhiêu?",
        "answers": [
          "6"
        ],
        "explain": "3 × 2 = 6 phân tử HBr khác nhau."
      },
      {
        "q": "Cho các nguyên tố <sub>13</sub>Al, <sub>11</sub>Na, <sub>12</sub>Mg và các giá trị bán kính (pm): 160; 143; 186. Giá trị bán kính phù hợp cho nguyên tố Mg là?",
        "answers": [
          "160"
        ],
        "explain": "Bán kính giảm dần: Na (186) &gt; Mg (160) &gt; Al (143)."
      },
      {
        "q": "Nguyên tử potassium (Z = 19) có xu hướng nhường bao nhiêu electron để đạt lớp vỏ thoả mãn quy tắc octet?",
        "answers": [
          "1"
        ],
        "explain": "K (2, 8, 8, 1) có 1e lớp ngoài cùng → nhường 1e tạo K<sup>+</sup>."
      }
    ],
    "part4": [
      {
        "q": "Cho Na (Z = 11), Cl (Z = 17). Mô tả sự tạo thành liên kết ion trong Sodium chloride (NaCl).",
        "solution": "Na → Na<sup>+</sup> + 1e\nCl + 1e → Cl<sup>–</sup>\nNa<sup>+</sup> + Cl<sup>–</sup> → NaCl (lực hút tĩnh điện giữa 2 ion trái dấu)."
      },
      {
        "q": "Nhôm (aluminium) nằm ở ô số 13 trong bảng tuần hoàn.\na) Viết cấu hình electron của aluminium.\nb) Viết công thức của oxide cao nhất, hydroxide của aluminium.",
        "solution": "a) Cấu hình electron của Al (Z = 13): 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup> (hoặc [Ne] 3s<sup>2</sup> 3p<sup>1</sup>).\nb) Oxide cao nhất: Al<sub>2</sub>O<sub>3</sub>.\nHydroxide tương ứng: Al(OH)<sub>3</sub>."
      },
      {
        "q": "Kim loại R thuộc nhóm IIA. Cho 1,44 g R tác dụng hết với dd HCl, thu được 1,4874 L khí (đkc).\na) Xác định R.\nb) Cho 2,56 g hỗn hợp X (gồm R và oxide cao nhất) phản ứng vừa đủ với dd HCl 24% thu được dd muối Y và 0,9916 L khí (đkc). Tính C% của dd muối Y.",
        "solution": "a) n(H<sub>2</sub>) = 0,06 mol = n(R) → M<sub>R</sub> = 1,44/0,06 = 24 → R là Mg.\nb) n(Mg) = 0,04 mol (0,96 g) → m(MgO) = 1,6 g (0,04 mol).\nTổng n(HCl) = 0,16 mol → m(dd HCl 24%) ≈ 24,33 g.\nm(dd sau) = 2,56 + 24,33 – 0,08 = 26,81 g.\nm(MgCl<sub>2</sub>) = 0,08 × 95 = 7,6 g → C% ≈ 28,35%."
      }
    ]
  },
  {
    "id": "ma-de-102",
    "title": "MÃ ĐỀ 102 (602)",
    "subtitle": "12 câu TN (có mô hình nguyên tử) • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Với các nguyên tố nhóm A, trong một chu kì, theo chiều tăng của điện tích hạt nhân thì",
        "options": [
          "Tính kim loại tăng dần.",
          "Tính phi kim giảm dần.",
          "Độ âm điện tăng dần.",
          "Bán kính nguyên tử tăng dần."
        ],
        "answer": 2,
        "explain": "Trong 1 chu kì, theo chiều Z tăng: bán kính giảm, độ âm điện và tính phi kim tăng."
      },
      {
        "q": "Nguyên tử X có 17 proton trong hạt nhân và số khối bằng 37. Kí hiệu nguyên tử của X là",
        "options": [
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>17</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>17</span><span>37</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>20</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>20</span><span>17</span></span>X</span>"
        ],
        "answer": 0,
        "explain": "Kí hiệu nguyên tử: số khối A ở trên (37), số hiệu Z ở dưới (17)."
      },
      {
        "q": "Nguyên tố R có số hiệu nguyên tử bằng 15. Oxide cao nhất của R có dạng",
        "options": [
          "RO",
          "R<sub>2</sub>O<sub>3</sub>",
          "RO<sub>3</sub>",
          "R<sub>2</sub>O<sub>5</sub>"
        ],
        "answer": 3,
        "explain": "Z = 15 (P) thuộc nhóm VA → oxide cao nhất là R<sub>2</sub>O<sub>5</sub>."
      },
      {
        "q": "Tổng số electron tối đa trong phân lớp p là",
        "options": [
          "2.",
          "6.",
          "10.",
          "14."
        ],
        "answer": 1,
        "explain": "Phân lớp s: 2e; p: 6e; d: 10e; f: 14e."
      },
      {
        "q": "Nguyên tử có mô hình cấu tạo sau sẽ có xu hướng tạo thành ion mang điện tích nào khi nó thoả mãn quy tắc octet?",
        "figure": "<svg viewBox=\"0 0 220 220\" width=\"190\" height=\"190\" font-family=\"Arial, sans-serif\">\n  <!-- 3 concentric shells -->\n  <circle cx=\"110\" cy=\"110\" r=\"92\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"68\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"46\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <!-- Nucleus -->\n  <circle cx=\"110\" cy=\"110\" r=\"30\" fill=\"#1d4ed8\"/>\n  <text x=\"110\" y=\"106\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">13p</text>\n  <text x=\"110\" y=\"124\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">14n</text>\n  <!-- Shell 1 (K): 2 electrons -->\n  <circle cx=\"110\" cy=\"64\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"156\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 2 (L): 8 electrons -->\n  <circle cx=\"110\" cy=\"42\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"178\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"178\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"42\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 3 (M): 3 electrons -->\n  <circle cx=\"110\" cy=\"18\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"175\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"45\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n</svg>",
        "caption": "Hình: Mô hình cấu tạo nguyên tử Al (13p, 14n; 2 – 8 – 3 electron)",
        "options": [
          "3+",
          "5+",
          "3–",
          "5–"
        ],
        "answer": 0,
        "explain": "Lớp ngoài cùng có 3 electron nên xu hướng nhường 3e tạo ion 3+ (Al<sup>3+</sup>)."
      },
      {
        "q": "Vỏ nguyên tử của nitrogen (N) có 7 electron. Số proton trong nguyên tử nitrogen (N) là",
        "options": [
          "14.",
          "7.",
          "8.",
          "10."
        ],
        "answer": 1,
        "explain": "Nguyên tử trung hoà về điện nên số p = số e = 7."
      },
      {
        "q": "Đại lượng đặc trưng cho khả năng hút electron của nguyên tử các nguyên tố khi hình thành liên kết hoá học là",
        "options": [
          "tính kim loại.",
          "tính phi kim.",
          "điện tích hạt nhân.",
          "độ âm điện."
        ],
        "answer": 3,
        "explain": "Định nghĩa độ âm điện."
      },
      {
        "q": "Quá trình nào sau đây biểu diễn sự hình thành ion của nguyên tử Mg (Z = 12) theo quy tắc octet?",
        "options": [
          "Mg + 2e → Mg<sup>2–</sup>.",
          "Mg → Mg<sup>2+</sup> + 2e.",
          "Mg + 6e → Mg<sup>6–</sup>.",
          "Mg + 2e → Mg<sup>2+</sup>."
        ],
        "answer": 1,
        "explain": "Mg có 2e lớp ngoài cùng, xu hướng nhường 2e tạo cation Mg<sup>2+</sup>."
      },
      {
        "q": "Lớp electron thứ 3 có tên là",
        "options": [
          "K.",
          "L.",
          "M.",
          "N."
        ],
        "answer": 2,
        "explain": "Thứ tự các lớp: n=1 (K), n=2 (L), n=3 (M), n=4 (N)."
      },
      {
        "q": "Cho Na (Z = 11), Mg (Z = 12), Al (Z = 13), thứ tự tính base giảm dần của các hydroxide tương ứng là:",
        "options": [
          "NaOH &gt; Mg(OH)<sub>2</sub> &gt; Al(OH)<sub>3</sub>",
          "Al(OH)<sub>3</sub> &gt; NaOH &gt; Mg(OH)<sub>2</sub>.",
          "Mg(OH)<sub>2</sub> &gt; NaOH &gt; Al(OH)<sub>3</sub>.",
          "Al(OH)<sub>3</sub> &gt; Mg(OH)<sub>2</sub> &gt; NaOH."
        ],
        "answer": 0,
        "explain": "Trong một chu kì, từ trái sang phải tính kim loại giảm dần → tính base giảm dần."
      },
      {
        "q": "Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng số",
        "options": [
          "electron.",
          "lớp electron.",
          "electron hoá trị.",
          "electron lớp ngoài cùng."
        ],
        "answer": 1,
        "explain": "Định nghĩa chu kì trong bảng tuần hoàn."
      },
      {
        "q": "Liên kết được tạo thành bằng lực hút tĩnh điện giữa các ion mang điện tích trái dấu là liên kết",
        "options": [
          "ion.",
          "kim loại.",
          "cộng hoá trị.",
          "hydrogen."
        ],
        "answer": 0,
        "explain": "Định nghĩa liên kết ion."
      }
    ],
    "part2": [
      {
        "q": "Để thoả mãn quy tắc octet khi hình thành liên kết hoá học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron.",
        "items": [
          {
            "text": "Khi nguyên tử nhường hay nhận electron sẽ trở thành phần tử mang điện gọi là ion.",
            "answer": true
          },
          {
            "text": "Nguyên tử kim loại có khuynh hướng nhường electron để trở thành ion âm (anion).",
            "answer": false
          },
          {
            "text": "Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
            "answer": true
          },
          {
            "text": "Nguyên tử phi kim có khuynh hướng nhận electron để trở thành ion dương (cation).",
            "answer": false
          }
        ],
        "explain": "Kim loại nhường e tạo ion DƯƠNG (cation); phi kim nhận e tạo ion ÂM (anion)."
      },
      {
        "q": "Cho ô nguyên tố sau trong bảng tuần hoàn:",
        "figure": "<svg viewBox=\"0 0 130 130\" width=\"126\" height=\"126\" font-family=\"Arial, sans-serif\">\n  <rect x=\"6\" y=\"6\" width=\"118\" height=\"118\" rx=\"10\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/>\n  <text x=\"18\" y=\"30\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"bold\">16</text>\n  <text x=\"65\" y=\"72\" text-anchor=\"middle\" fill=\"#ca8a04\" font-size=\"36\" font-weight=\"bold\">S</text>\n  <text x=\"65\" y=\"96\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"600\">Sulfur</text>\n  <text x=\"65\" y=\"114\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">32,21</text>\n</svg>",
        "items": [
          {
            "text": "Sulfur có kí hiệu là S, nguyên tử có 16 proton, nguyên tử khối trung bình là 32,21.",
            "answer": true
          },
          {
            "text": "Sulfur thuộc ô số 16, chu kì 3, nhóm VIA trong bảng tuần hoàn.",
            "answer": true
          },
          {
            "text": "Sulfur có thể tạo thành ion S<sup>2–</sup> có cấu hình electron giống khí hiếm Argon.",
            "answer": true
          },
          {
            "text": "Sulfur là nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn.",
            "answer": false
          }
        ],
        "explain": "Nguyên tố có độ âm điện lớn nhất là Fluorine (F)."
      }
    ],
    "part3": [
      {
        "q": "Nguyên tử sodium (Z = 11) có xu hướng nhường bao nhiêu electron để đạt lớp vỏ thoả mãn quy tắc octet?",
        "answers": [
          "1"
        ],
        "explain": "Na (2, 8, 1) → nhường 1e tạo Na<sup>+</sup>."
      },
      {
        "q": "Cho các nguyên tố <sub>13</sub>Al, <sub>11</sub>Na, <sub>12</sub>Mg và các giá trị bán kính (pm): 160; 143; 186. Giá trị bán kính phù hợp cho nguyên tố Al là?",
        "answers": [
          "143"
        ],
        "explain": "Al có điện tích hạt nhân lớn nhất → bán kính nhỏ nhất (143 pm)."
      },
      {
        "q": "Trong tự nhiên hydrogen có 3 đồng vị bền: <sup>1</sup>H; <sup>2</sup>H; <sup>3</sup>H còn bromine có 2 đồng vị bền: <sup>79</sup>Br và <sup>81</sup>Br. Số lượng phân tử HBr có thể tạo thành là bao nhiêu?",
        "answers": [
          "6"
        ],
        "explain": "3 × 2 = 6 phân tử."
      },
      {
        "q": "Chu kì 3 của bảng hệ thống tuần hoàn hiện nay có bao nhiêu nguyên tố hoá học?",
        "answers": [
          "8"
        ],
        "explain": "Chu kì 2 và 3 đều có 8 nguyên tố."
      }
    ],
    "part4": [
      {
        "q": "Nhôm (aluminium) nằm ở ô số 13 trong bảng tuần hoàn.\na) Viết cấu hình electron của aluminium.\nb) Viết công thức của oxide cao nhất, hydroxide của aluminium.",
        "solution": "a) Cấu hình electron của Al (Z = 13): 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup> (hoặc [Ne] 3s<sup>2</sup> 3p<sup>1</sup>).\nb) Oxide cao nhất: Al<sub>2</sub>O<sub>3</sub>.\nHydroxide tương ứng: Al(OH)<sub>3</sub>."
      },
      {
        "q": "Cho K (Z = 19), F (Z = 9). Mô tả sự tạo thành liên kết ion (KF / NaCl theo đề gốc).",
        "solution": "K → K<sup>+</sup> + 1e; F + 1e → F<sup>–</sup> → K<sup>+</sup> + F<sup>–</sup> → KF (lực hút tĩnh điện)."
      },
      {
        "q": "Kim loại Q thuộc nhóm IIA. Cho 2,16 g Q tác dụng hết với dd HCl, thu được 2,2311 L khí (đkc).\na) Xác định Q.\nb) Cho 3,84 g hỗn hợp X (gồm Q và oxide cao nhất) phản ứng vừa đủ với dd HCl 32% thu được dd muối G và 1,4874 L khí (đkc). Tính C% của dd muối G.",
        "solution": "a) n(H<sub>2</sub>) = 0,09 mol → M<sub>Q</sub> = 24 → Q là Mg.\nb) C% tương tự: n(Mg) = 0,06 mol; n(MgO) = 0,06 mol → n(MgCl<sub>2</sub>) = 0,12 mol (11,4 g)."
      }
    ]
  },
  {
    "id": "ma-de-103",
    "title": "MÃ ĐỀ 103 (603)",
    "subtitle": "12 câu TN (có mô hình nguyên tử) • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Liên kết được tạo thành bằng lực hút tĩnh điện giữa các ion mang điện tích trái dấu là liên kết",
        "options": [
          "ion.",
          "kim loại.",
          "cộng hoá trị.",
          "hydrogen."
        ],
        "answer": 0,
        "explain": "Định nghĩa liên kết ion."
      },
      {
        "q": "Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng số",
        "options": [
          "electron.",
          "lớp electron.",
          "electron hoá trị.",
          "electron lớp ngoài cùng."
        ],
        "answer": 1,
        "explain": "Định nghĩa chu kì trong bảng tuần hoàn."
      },
      {
        "q": "Lớp electron thứ 3 có tên là",
        "options": [
          "K.",
          "L.",
          "M.",
          "N."
        ],
        "answer": 2,
        "explain": "Thứ tự các lớp: n=1 (K), n=2 (L), n=3 (M), n=4 (N)."
      },
      {
        "q": "Nguyên tố R có số hiệu nguyên tử bằng 15. Oxide cao nhất của R có dạng",
        "options": [
          "RO",
          "R<sub>2</sub>O<sub>3</sub>",
          "RO<sub>3</sub>",
          "R<sub>2</sub>O<sub>5</sub>"
        ],
        "answer": 3,
        "explain": "Z = 15 (P) thuộc nhóm VA → oxide cao nhất là R<sub>2</sub>O<sub>5</sub>."
      },
      {
        "q": "Đại lượng đặc trưng cho khả năng hút electron của nguyên tử các nguyên tố khi hình thành liên kết hoá học là",
        "options": [
          "tính kim loại.",
          "tính phi kim.",
          "điện tích hạt nhân.",
          "độ âm điện."
        ],
        "answer": 3,
        "explain": "Định nghĩa độ âm điện."
      },
      {
        "q": "Tổng số electron tối đa trong phân lớp p là",
        "options": [
          "2.",
          "6.",
          "10.",
          "14."
        ],
        "answer": 1,
        "explain": "Phân lớp s: 2e; p: 6e; d: 10e; f: 14e."
      },
      {
        "q": "Vỏ nguyên tử của nitrogen (N) có 7 electron. Số proton trong nguyên tử nitrogen (N) là",
        "options": [
          "14.",
          "7.",
          "8.",
          "10."
        ],
        "answer": 1,
        "explain": "Nguyên tử trung hoà về điện nên số p = số e = 7."
      },
      {
        "q": "Nguyên tử có mô hình cấu tạo sau sẽ có xu hướng tạo thành ion mang điện tích nào khi nó thoả mãn quy tắc octet?",
        "figure": "<svg viewBox=\"0 0 220 220\" width=\"190\" height=\"190\" font-family=\"Arial, sans-serif\">\n  <!-- 3 concentric shells -->\n  <circle cx=\"110\" cy=\"110\" r=\"92\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"68\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"46\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <!-- Nucleus -->\n  <circle cx=\"110\" cy=\"110\" r=\"30\" fill=\"#1d4ed8\"/>\n  <text x=\"110\" y=\"106\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">13p</text>\n  <text x=\"110\" y=\"124\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">14n</text>\n  <!-- Shell 1 (K): 2 electrons -->\n  <circle cx=\"110\" cy=\"64\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"156\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 2 (L): 8 electrons -->\n  <circle cx=\"110\" cy=\"42\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"178\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"178\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"42\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 3 (M): 3 electrons -->\n  <circle cx=\"110\" cy=\"18\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"175\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"45\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n</svg>",
        "caption": "Hình: Mô hình cấu tạo nguyên tử Al (13p, 14n; 2 – 8 – 3 electron)",
        "options": [
          "3+",
          "5+",
          "3–",
          "5–"
        ],
        "answer": 0,
        "explain": "Lớp ngoài cùng có 3 electron nên xu hướng nhường 3e tạo ion 3+ (Al<sup>3+</sup>)."
      },
      {
        "q": "Quá trình nào sau đây biểu diễn sự hình thành ion của nguyên tử Mg (Z = 12) theo quy tắc octet?",
        "options": [
          "Mg + 2e → Mg<sup>2–</sup>.",
          "Mg → Mg<sup>2+</sup> + 2e.",
          "Mg + 6e → Mg<sup>6–</sup>.",
          "Mg + 2e → Mg<sup>2+</sup>."
        ],
        "answer": 1,
        "explain": "Mg có 2e lớp ngoài cùng, xu hướng nhường 2e tạo cation Mg<sup>2+</sup>."
      },
      {
        "q": "Nguyên tử X có 17 proton trong hạt nhân và số khối bằng 37. Kí hiệu nguyên tử của X là",
        "options": [
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>17</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>17</span><span>37</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>20</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>20</span><span>17</span></span>X</span>"
        ],
        "answer": 0,
        "explain": "Kí hiệu nguyên tử: số khối A ở trên (37), số hiệu Z ở dưới (17)."
      },
      {
        "q": "Cho Na (Z = 11), Mg (Z = 12), Al (Z = 13), thứ tự tính base giảm dần của các hydroxide tương ứng là:",
        "options": [
          "NaOH &gt; Mg(OH)<sub>2</sub> &gt; Al(OH)<sub>3</sub>",
          "Al(OH)<sub>3</sub> &gt; NaOH &gt; Mg(OH)<sub>2</sub>.",
          "Mg(OH)<sub>2</sub> &gt; NaOH &gt; Al(OH)<sub>3</sub>.",
          "Al(OH)<sub>3</sub> &gt; Mg(OH)<sub>2</sub> &gt; NaOH."
        ],
        "answer": 0,
        "explain": "Trong một chu kì, từ trái sang phải tính kim loại giảm dần → tính base giảm dần."
      },
      {
        "q": "Với các nguyên tố nhóm A, trong một chu kì, theo chiều tăng của điện tích hạt nhân thì",
        "options": [
          "Tính kim loại tăng dần.",
          "Tính phi kim giảm dần.",
          "Độ âm điện tăng dần.",
          "Bán kính nguyên tử tăng dần."
        ],
        "answer": 2,
        "explain": "Trong 1 chu kì, theo chiều Z tăng: bán kính giảm, độ âm điện và tính phi kim tăng."
      }
    ],
    "part2": [
      {
        "q": "Cho ô nguyên tố sau trong bảng tuần hoàn:",
        "figure": "<svg viewBox=\"0 0 130 130\" width=\"126\" height=\"126\" font-family=\"Arial, sans-serif\">\n  <rect x=\"6\" y=\"6\" width=\"118\" height=\"118\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#15803d\" stroke-width=\"2.5\"/>\n  <text x=\"18\" y=\"30\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"bold\">11</text>\n  <text x=\"65\" y=\"72\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"36\" font-weight=\"bold\">Na</text>\n  <text x=\"65\" y=\"96\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"600\">Sodium</text>\n  <text x=\"65\" y=\"114\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">22,99</text>\n</svg>",
        "items": [
          {
            "text": "Sodium có kí hiệu là Na, nguyên tử có 11 proton, nguyên tử khối trung bình là 22,99.",
            "answer": true
          },
          {
            "text": "Sodium thuộc ô số 11, chu kì 3, nhóm IA trong bảng tuần hoàn.",
            "answer": true
          },
          {
            "text": "Sodium có thể tạo thành ion Na<sup>+</sup> có cấu hình electron giống khí hiếm Neon.",
            "answer": true
          },
          {
            "text": "Sodium là nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn.",
            "answer": false
          }
        ],
        "explain": "Nguyên tố có độ âm điện lớn nhất là Fluorine (F)."
      },
      {
        "q": "Để thoả mãn quy tắc octet khi hình thành liên kết hoá học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron.",
        "items": [
          {
            "text": "Khi nguyên tử nhường hay nhận electron sẽ trở thành phần tử mang điện gọi là ion.",
            "answer": true
          },
          {
            "text": "Nguyên tử kim loại có khuynh hướng nhường electron để trở thành ion âm (anion).",
            "answer": false
          },
          {
            "text": "Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
            "answer": true
          },
          {
            "text": "Nguyên tử phi kim có khuynh hướng nhận electron để trở thành ion dương (cation).",
            "answer": false
          }
        ],
        "explain": "Kim loại nhường e tạo ion DƯƠNG (cation); phi kim nhận e tạo ion ÂM (anion)."
      }
    ],
    "part3": [
      {
        "q": "Trong tự nhiên hydrogen có 3 đồng vị bền: <sup>1</sup>H; <sup>2</sup>H; <sup>3</sup>H còn bromine có 2 đồng vị bền: <sup>79</sup>Br và <sup>81</sup>Br. Số lượng phân tử HBr có thể tạo thành là bao nhiêu?",
        "answers": [
          "6"
        ],
        "explain": "3 × 2 = 6 phân tử."
      },
      {
        "q": "Nguyên tử oxygen (Z = 8) có xu hướng nhường bao nhiêu electron để đạt lớp vỏ thoả mãn quy tắc octet?",
        "answers": [
          "0"
        ],
        "explain": "Oxygen là phi kim (6e lớp ngoài cùng), có xu hướng NHẬN 2e chứ không nhường (0)."
      },
      {
        "q": "Chu kì 2 của bảng hệ thống tuần hoàn hiện nay có bao nhiêu nguyên tố hoá học?",
        "answers": [
          "8"
        ],
        "explain": "Chu kì 2 có 8 nguyên tố (từ Li đến Ne)."
      },
      {
        "q": "Cho các nguyên tố <sub>13</sub>Al, <sub>11</sub>Na, <sub>12</sub>Mg và các giá trị bán kính (pm): 160; 143; 186. Giá trị bán kính phù hợp cho nguyên tố Na là?",
        "answers": [
          "186"
        ],
        "explain": "Na có bán kính lớn nhất trong 3 nguyên tố (186 pm)."
      }
    ],
    "part4": [
      {
        "q": "Cho Ca (Z = 20), Cl (Z = 17). Mô tả sự tạo thành liên kết ion (CaCl<sub>2</sub> / NaCl theo đề gốc).",
        "solution": "Ca → Ca<sup>2+</sup> + 2e; 2Cl + 2e → 2Cl<sup>–</sup> → Ca<sup>2+</sup> + 2Cl<sup>–</sup> → CaCl<sub>2</sub>."
      },
      {
        "q": "Nhôm (aluminium) nằm ở ô số 13 trong bảng tuần hoàn.\na) Viết cấu hình electron của aluminium.\nb) Viết công thức của oxide cao nhất, hydroxide của aluminium.",
        "solution": "a) Cấu hình electron của Al (Z = 13): 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup> (hoặc [Ne] 3s<sup>2</sup> 3p<sup>1</sup>).\nb) Oxide cao nhất: Al<sub>2</sub>O<sub>3</sub>.\nHydroxide tương ứng: Al(OH)<sub>3</sub>."
      },
      {
        "q": "Kim loại G thuộc nhóm IIA. Cho 2,88 g G tác dụng hết với dd HCl, thu được 2,9748 L khí (đkc).\na) Xác định G.\nb) Cho 5,12 g hỗn hợp X (gồm G và oxide cao nhất) phản ứng vừa đủ với dd HCl 32% thu được dd muối J và 1,9832 L khí (đkc). Tính C% của dd muối J.",
        "solution": "a) n(H<sub>2</sub>) = 0,12 mol → M<sub>G</sub> = 24 → G là Mg.\nb) n(Mg) = 0,08 mol; n(MgO) = 0,08 mol → n(MgCl<sub>2</sub>) = 0,16 mol (15,2 g)."
      }
    ]
  },
  {
    "id": "ma-de-104",
    "title": "MÃ ĐỀ 104 (604)",
    "subtitle": "12 câu TN (có mô hình nguyên tử) • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Đại lượng đặc trưng cho khả năng hút electron của nguyên tử các nguyên tố khi hình thành liên kết hoá học là",
        "options": [
          "tính kim loại.",
          "tính phi kim.",
          "điện tích hạt nhân.",
          "độ âm điện."
        ],
        "answer": 3,
        "explain": "Định nghĩa độ âm điện."
      },
      {
        "q": "Quá trình nào sau đây biểu diễn sự hình thành ion của nguyên tử Mg (Z = 12) theo quy tắc octet?",
        "options": [
          "Mg + 2e → Mg<sup>2–</sup>.",
          "Mg → Mg<sup>2+</sup> + 2e.",
          "Mg + 6e → Mg<sup>6–</sup>.",
          "Mg + 2e → Mg<sup>2+</sup>."
        ],
        "answer": 1,
        "explain": "Mg có 2e lớp ngoài cùng, xu hướng nhường 2e tạo cation Mg<sup>2+</sup>."
      },
      {
        "q": "Chu kì là dãy các nguyên tố mà nguyên tử của chúng có cùng số",
        "options": [
          "electron.",
          "lớp electron.",
          "electron hoá trị.",
          "electron lớp ngoài cùng."
        ],
        "answer": 1,
        "explain": "Định nghĩa chu kì trong bảng tuần hoàn."
      },
      {
        "q": "Vỏ nguyên tử của nitrogen (N) có 7 electron. Số proton trong nguyên tử nitrogen (N) là",
        "options": [
          "14.",
          "7.",
          "8.",
          "10."
        ],
        "answer": 1,
        "explain": "Nguyên tử trung hoà về điện nên số p = số e = 7."
      },
      {
        "q": "Liên kết được tạo thành bằng lực hút tĩnh điện giữa các ion mang điện tích trái dấu là liên kết",
        "options": [
          "ion.",
          "kim loại.",
          "cộng hoá trị.",
          "hydrogen."
        ],
        "answer": 0,
        "explain": "Định nghĩa liên kết ion."
      },
      {
        "q": "Cho Na (Z = 11), Mg (Z = 12), Al (Z = 13), thứ tự tính base giảm dần của các hydroxide tương ứng là:",
        "options": [
          "NaOH &gt; Mg(OH)<sub>2</sub> &gt; Al(OH)<sub>3</sub>",
          "Al(OH)<sub>3</sub> &gt; NaOH &gt; Mg(OH)<sub>2</sub>.",
          "Mg(OH)<sub>2</sub> &gt; NaOH &gt; Al(OH)<sub>3</sub>.",
          "Al(OH)<sub>3</sub> &gt; Mg(OH)<sub>2</sub> &gt; NaOH."
        ],
        "answer": 0,
        "explain": "Trong một chu kì, từ trái sang phải tính kim loại giảm dần → tính base giảm dần."
      },
      {
        "q": "Nguyên tố R có số hiệu nguyên tử bằng 15. Oxide cao nhất của R có dạng",
        "options": [
          "RO",
          "R<sub>2</sub>O<sub>3</sub>",
          "RO<sub>3</sub>",
          "R<sub>2</sub>O<sub>5</sub>"
        ],
        "answer": 3,
        "explain": "Z = 15 (P) thuộc nhóm VA → oxide cao nhất là R<sub>2</sub>O<sub>5</sub>."
      },
      {
        "q": "Lớp electron thứ 3 có tên là",
        "options": [
          "K.",
          "L.",
          "M.",
          "N."
        ],
        "answer": 2,
        "explain": "Thứ tự các lớp: n=1 (K), n=2 (L), n=3 (M), n=4 (N)."
      },
      {
        "q": "Với các nguyên tố nhóm A, trong một chu kì, theo chiều tăng của điện tích hạt nhân thì",
        "options": [
          "Tính kim loại tăng dần.",
          "Tính phi kim giảm dần.",
          "Độ âm điện tăng dần.",
          "Bán kính nguyên tử tăng dần."
        ],
        "answer": 2,
        "explain": "Trong 1 chu kì, theo chiều Z tăng: bán kính giảm, độ âm điện và tính phi kim tăng."
      },
      {
        "q": "Nguyên tử có mô hình cấu tạo sau sẽ có xu hướng tạo thành ion mang điện tích nào khi nó thoả mãn quy tắc octet?",
        "figure": "<svg viewBox=\"0 0 220 220\" width=\"190\" height=\"190\" font-family=\"Arial, sans-serif\">\n  <!-- 3 concentric shells -->\n  <circle cx=\"110\" cy=\"110\" r=\"92\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"68\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <circle cx=\"110\" cy=\"110\" r=\"46\" fill=\"none\" stroke=\"#0f766e\" stroke-width=\"3\"/>\n  <!-- Nucleus -->\n  <circle cx=\"110\" cy=\"110\" r=\"30\" fill=\"#1d4ed8\"/>\n  <text x=\"110\" y=\"106\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">13p</text>\n  <text x=\"110\" y=\"124\" text-anchor=\"middle\" fill=\"#ffffff\" font-weight=\"bold\" font-size=\"14\">14n</text>\n  <!-- Shell 1 (K): 2 electrons -->\n  <circle cx=\"110\" cy=\"64\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"156\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 2 (L): 8 electrons -->\n  <circle cx=\"110\" cy=\"42\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"178\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"158\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"110\" cy=\"178\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"158\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"42\" cy=\"110\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"62\" cy=\"62\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <!-- Shell 3 (M): 3 electrons -->\n  <circle cx=\"110\" cy=\"18\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"175\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n  <circle cx=\"45\" cy=\"175\" r=\"6.5\" fill=\"#f97316\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n</svg>",
        "caption": "Hình: Mô hình cấu tạo nguyên tử Al (13p, 14n; 2 – 8 – 3 electron)",
        "options": [
          "3+",
          "5+",
          "3–",
          "5–"
        ],
        "answer": 0,
        "explain": "Lớp ngoài cùng có 3 electron nên xu hướng nhường 3e tạo ion 3+ (Al<sup>3+</sup>)."
      },
      {
        "q": "Tổng số electron tối đa trong phân lớp p là",
        "options": [
          "2.",
          "6.",
          "10.",
          "14."
        ],
        "answer": 1,
        "explain": "Phân lớp s: 2e; p: 6e; d: 10e; f: 14e."
      },
      {
        "q": "Nguyên tử X có 17 proton trong hạt nhân và số khối bằng 37. Kí hiệu nguyên tử của X là",
        "options": [
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>17</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>17</span><span>37</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>37</span><span>20</span></span>X</span>",
          "<span class=\"nuclide\"><span class=\"nuclide-nums\"><span>20</span><span>17</span></span>X</span>"
        ],
        "answer": 0,
        "explain": "Kí hiệu nguyên tử: số khối A ở trên (37), số hiệu Z ở dưới (17)."
      }
    ],
    "part2": [
      {
        "q": "Để thoả mãn quy tắc octet khi hình thành liên kết hoá học, các nguyên tử có xu hướng nhường, nhận hoặc góp chung electron.",
        "items": [
          {
            "text": "Khi nguyên tử nhường hay nhận electron sẽ trở thành phần tử mang điện gọi là ion.",
            "answer": true
          },
          {
            "text": "Nguyên tử kim loại có khuynh hướng nhường electron để trở thành ion âm (anion).",
            "answer": false
          },
          {
            "text": "Liên kết ion là liên kết được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu.",
            "answer": true
          },
          {
            "text": "Nguyên tử phi kim có khuynh hướng nhận electron để trở thành ion dương (cation).",
            "answer": false
          }
        ],
        "explain": "Kim loại nhường e tạo ion DƯƠNG (cation); phi kim nhận e tạo ion ÂM (anion)."
      },
      {
        "q": "Cho ô nguyên tố sau trong bảng tuần hoàn:",
        "figure": "<svg viewBox=\"0 0 130 130\" width=\"126\" height=\"126\" font-family=\"Arial, sans-serif\">\n  <rect x=\"6\" y=\"6\" width=\"118\" height=\"118\" rx=\"10\" fill=\"#f0fdf4\" stroke=\"#15803d\" stroke-width=\"2.5\"/>\n  <text x=\"18\" y=\"30\" fill=\"#1e293b\" font-size=\"16\" font-weight=\"bold\">11</text>\n  <text x=\"65\" y=\"72\" text-anchor=\"middle\" fill=\"#15803d\" font-size=\"36\" font-weight=\"bold\">Na</text>\n  <text x=\"65\" y=\"96\" text-anchor=\"middle\" fill=\"#1e293b\" font-size=\"14\" font-weight=\"600\">Sodium</text>\n  <text x=\"65\" y=\"114\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">22,99</text>\n</svg>",
        "items": [
          {
            "text": "Sodium có kí hiệu là Na, nguyên tử có 11 proton, nguyên tử khối trung bình là 22,99.",
            "answer": true
          },
          {
            "text": "Sodium thuộc ô số 11, chu kì 3, nhóm IA trong bảng tuần hoàn.",
            "answer": true
          },
          {
            "text": "Sodium có thể tạo thành ion Na<sup>+</sup> có cấu hình electron giống khí hiếm Neon.",
            "answer": true
          },
          {
            "text": "Sodium là nguyên tố có độ âm điện lớn nhất trong bảng tuần hoàn.",
            "answer": false
          }
        ],
        "explain": "Nguyên tố có độ âm điện lớn nhất là Fluorine (F)."
      }
    ],
    "part3": [
      {
        "q": "Cho các nguyên tố <sub>13</sub>Al, <sub>11</sub>Na, <sub>12</sub>Mg và các giá trị bán kính (pm): 160; 143; 186. Giá trị bán kính phù hợp cho nguyên tố Na là?",
        "answers": [
          "186"
        ],
        "explain": "Na có bán kính lớn nhất (186 pm)."
      },
      {
        "q": "Nguyên tử calcium (Z = 20) có xu hướng nhường bao nhiêu electron để đạt lớp vỏ thoả mãn quy tắc octet?",
        "answers": [
          "2"
        ],
        "explain": "Ca (2, 8, 8, 2) nhường 2e tạo ion Ca<sup>2+</sup>."
      },
      {
        "q": "Chu kì 4 của bảng hệ thống tuần hoàn hiện nay có bao nhiêu nguyên tố hoá học?",
        "answers": [
          "18"
        ],
        "explain": "Chu kì 4 có 18 nguyên tố."
      },
      {
        "q": "Trong tự nhiên hydrogen có 3 đồng vị bền: <sup>1</sup>H; <sup>2</sup>H; <sup>3</sup>H còn bromine có 2 đồng vị bền: <sup>79</sup>Br và <sup>81</sup>Br. Số lượng phân tử HBr có thể tạo thành là bao nhiêu?",
        "answers": [
          "6"
        ],
        "explain": "3 × 2 = 6 phân tử."
      }
    ],
    "part4": [
      {
        "q": "Nhôm (aluminium) nằm ở ô số 13 trong bảng tuần hoàn.\na) Viết cấu hình electron của aluminium.\nb) Viết công thức của oxide cao nhất, hydroxide của aluminium.",
        "solution": "a) Cấu hình electron của Al (Z = 13): 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>1</sup> (hoặc [Ne] 3s<sup>2</sup> 3p<sup>1</sup>).\nb) Oxide cao nhất: Al<sub>2</sub>O<sub>3</sub>.\nHydroxide tương ứng: Al(OH)<sub>3</sub>."
      },
      {
        "q": "Cho Mg (Z = 12), F (Z = 9). Mô tả sự tạo thành liên kết ion (MgF<sub>2</sub> / NaCl theo đề gốc).",
        "solution": "Mg → Mg<sup>2+</sup> + 2e; 2F + 2e → 2F<sup>–</sup> → Mg<sup>2+</sup> + 2F<sup>–</sup> → MgF<sub>2</sub>."
      },
      {
        "q": "Kim loại R thuộc nhóm IIA. Cho 3,6 g R tác dụng hết với dd HCl, thu được 3,7185 L khí (đkc).\na) Xác định R.\nb) Cho 6,4 g hỗn hợp X (gồm R và oxide cao nhất) phản ứng vừa đủ với dd HCl 28% thu được dd muối Q và 2,479 L khí (đkc). Tính C% của dd muối Q.",
        "solution": "a) n(H<sub>2</sub>) = 0,15 mol → M<sub>R</sub> = 24 → R là Mg.\nb) n(Mg) = 0,1 mol; n(MgO) = 0,1 mol → n(MgCl<sub>2</sub>) = 0,2 mol (19 g)."
      }
    ]
  }
];
