window.LESSONS = {
  "7.1": {
    "id": "7.1",
    "title": "Derivatives and gradient functions",
    "route": "Kelas · demo grafik",
    "page": 191,
    "practice": [
      {
        "level": "core",
        "prompt": "Differentiate y = 4x³ − 2x + 5.",
        "answer": "12x² − 2.",
        "hints": [
          "Turunkan setiap suku, termasuk konstanta.",
          "Kalikan 4 dengan 3 untuk suku pertama. Turunan konstanta adalah nol."
        ],
        "working": "4x³ ↦ 12x²; −2x ↦ −2; 5 ↦ 0.",
        "promptId": "Tentukan turunan y = 4x³ − 2x + 5.",
        "hintsEn": [
          "Work term by term.",
          "Apply the power rule to the cubic. A constant has derivative zero."
        ],
        "workingEn": "The three derivatives are 12x², −2, and 0.",
        "answerId": "12x² − 2."
      },
      {
        "level": "challenge",
        "prompt": "Find dy/dx for y = 3√x − 2/x², where x > 0.",
        "answer": "3/(2√x) + 4/x³.",
        "hints": [
          "Ubah akar dan pecahan menjadi pangkat.",
          "Tulis 3x¹ᐟ² − 2x⁻²."
        ],
        "working": "Turunkan kedua suku. Negatif dikali pangkat negatif memberi +4x⁻³.",
        "promptId": "Tentukan dy/dx untuk y = 3√x − 2/x², dengan x > 0.",
        "hintsEn": [
          "Rewrite the radical and reciprocal as powers.",
          "Use 3x¹ᐟ² − 2x⁻²."
        ],
        "workingEn": "The negative coefficient on the second term times the negative exponent becomes positive.",
        "answerId": "3/(2√x) + 4/x³."
      },
      {
        "level": "advanced",
        "prompt": "Find all points on y = x³ − 3x² + 2 where the gradient is 9.",
        "answer": "(−1, −2) and (3, 2).",
        "hints": [
          "Informasi 9 adalah gradien, jadi buat persamaan pada f′.",
          "3x² − 6x = 9, sehingga (x − 3)(x + 1) = 0."
        ],
        "working": "Cari x = −1, 3. Masukkan masing-masing ke f untuk memperoleh tinggi titik.",
        "promptId": "Tentukan semua titik pada y = x³ − 3x² + 2 yang memiliki gradien 9.",
        "hintsEn": [
          "The given value belongs to the derivative.",
          "Write 3x² − 6x = 9 and factor the resulting quadratic."
        ],
        "workingEn": "The roots are −1 and 3. Substitute both into the original function to find the y-coordinates.",
        "answerId": "(−1, −2) dan (3, 2)."
      }
    ],
    "goal": "Menghubungkan chord gradient, tangent gradient, dan nilai f′ pada suatu titik.",
    "teach": "Pada y = x², tahan P di x = 1 dan dekatkan Q dari kanan atau kiri. Hitung rise/run untuk satu posisi, lalu baca gradien yang didekati. Pindah ke aturan pangkat untuk mendapatkan f′. Tegaskan bahwa f(1) mengukur tinggi dan f′(1) mengukur slope.",
    "interact": "Tampilkan chord, run, dan rise. Siswa menebak slope sebelum Q bergerak. Contoh x(Q) = 2, 1.5, dan 1.1 menghasilkan chord slopes 3, 2.5, dan 2.1 menuju 2.",
    "feedback": "Jika siswa mengisi koordinat dengan nilai gradien, minta mereka substitusikan x ke persamaan asli untuk memperoleh y.",
    "formula": "m_{\\mathrm{chord}}=\\dfrac{\\Delta y}{\\Delta x},\\qquad \\dfrac{\\mathrm{d}}{\\mathrm{d}x}x^n=nx^{n-1}",
    "example": {
      "prompt": "Differentiate y = 3x² + 4/x.",
      "steps": [
        "Tulis pecahan sebagai pangkat. y = 3x² + 4x⁻¹ dengan x ≠ 0.",
        "Kalikan tiap koefisien dengan pangkatnya, lalu kurangi pangkat satu.",
        "y′ = 6x − 4x⁻² = 6x − 4/x². Pertahankan domain x ≠ 0."
      ],
      "promptId": "Tentukan turunan y = 3x² + 4/x.",
      "stepsEn": [
        "Rewrite the fraction first: 4/x = 4x⁻¹, with x ≠ 0.",
        "Multiply each coefficient by its power and reduce the power by one.",
        "The result is 6x − 4x⁻², or 6x − 4/x²."
      ]
    },
    "titleId": "Turunan dan fungsi gradien",
    "idea": [
      "The height of a curve and the slope at that point are different quantities. The derivative gives the slope at each input.",
      "Tinggi kurva di suatu titik dan kemiringannya adalah dua besaran yang berbeda. Turunan memberi gradien di setiap nilai x."
    ],
    "link": [
      "In Series we compared consecutive values. Here we compare two points on a curve, then bring the points close together.",
      "Di materi barisan kita membandingkan nilai yang berurutan. Sekarang kita bandingkan dua titik pada kurva, lalu dekatkan keduanya."
    ],
    "concept": [
      "A chord through two points has rise divided by run.",
      "As the moving point approaches the fixed point, the chord's slope approaches the tangent slope for a smooth curve.",
      "Use the power rule to get a gradient function and check it against what you see."
    ],
    "ind": [
      "Gradien tali busur yang menghubungkan dua titik adalah perubahan y dibagi perubahan x.",
      "Pada kurva yang mulus, saat titik kedua mendekati titik pertama, gradien tali busur mendekati gradien garis singgung.",
      "Gunakan aturan pangkat untuk mendapat fungsi gradien, lalu bandingkan dengan grafik."
    ]
  },
  "7.2": {
    "id": "7.2",
    "title": "The chain rule",
    "route": "Kelas · teknik inti",
    "page": 198,
    "practice": [
      {
        "level": "core",
        "prompt": "Differentiate y = (3x − 2)⁵.",
        "answer": "15(3x − 2)⁴.",
        "hints": [
          "Apa yang ada tepat di dalam kurung?",
          "u = 3x − 2, sehingga du/dx = 3."
        ],
        "working": "Kalikan 5u⁴ dengan 3, lalu kembalikan u.",
        "promptId": "Tentukan turunan y = (3x − 2)⁵.",
        "hintsEn": [
          "Identify the expression inside the fifth power.",
          "Take u = 3x − 2, so du/dx = 3."
        ],
        "workingEn": "The outer derivative is 5u⁴. Multiply by 3, then put 3x − 2 back in.",
        "answerId": "15(3x − 2)⁴."
      },
      {
        "level": "challenge",
        "prompt": "Find dy/dx for y = √(x² + 8).",
        "answer": "x/√(x² + 8).",
        "hints": [
          "Tulis akar sebagai pangkat 1/2.",
          "Fungsi luar memberi (1/2)u⁻¹ᐟ² dan fungsi dalam memberi 2x."
        ],
        "working": "Kalikan dan sederhanakan ke bentuk akar.",
        "promptId": "Tentukan dy/dx untuk y = √(x² + 8).",
        "hintsEn": [
          "Rewrite the square root as a power of 1/2.",
          "The outer derivative is (1/2)u⁻¹ᐟ². The inner derivative is 2x."
        ],
        "workingEn": "Multiply the two factors and rewrite the result with a radical.",
        "answerId": "x/√(x² + 8)."
      },
      {
        "level": "advanced",
        "prompt": "The gradient of y = √(kx + 4) at x = 0 is 3/2. Find k.",
        "answer": "At x = 0, the gradient is k/4. Thus k = 6.",
        "hints": [
          "Gunakan gradien di x = 0 setelah turunannya diperoleh.",
          "y′ = k/[2√(kx + 4)]. Masukkan x = 0."
        ],
        "working": "Penyebut di x = 0 adalah 4, jadi k/4 = 3/2.",
        "target": "Value of k",
        "expected": "6",
        "promptId": "Gradien kurva y = √(kx + 4) di x = 0 adalah 3/2. Tentukan k.",
        "hintsEn": [
          "Differentiate before putting in x = 0.",
          "Find y′ = k/[2√(kx + 4)]."
        ],
        "workingEn": "At x = 0 the denominator equals 4. Solve k/4 = 3/2.",
        "answerId": "k = 6."
      }
    ],
    "goal": "Mengenali fungsi inside dan outside, lalu menyertakan kedua faktor turunan pada hasil.",
    "teach": "Pada y = (3x − 2)⁵, tulis u = 3x − 2 dan y = u⁵. Ajarkan “differentiate outside, keep inside, multiply by the derivative of inside.” Gunakan akar sebagai pangkat 1/2 pada contoh berikutnya.",
    "interact": "Siswa menyorot inside, memilih pangkat outside, lalu mengisi dua kotak untuk turunan. Warna yang sama mengikuti inside dari soal sampai hasil.",
    "feedback": "Jika faktor akhir hilang, buka hanya kotak “Turunan of fungsi dalam”. Arahkan siswa kembali ke ekspresi awal sebelum membandingkan koefisien.",
    "formula": "\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=\\dfrac{\\mathrm{d}y}{\\mathrm{d}u}\\,\\dfrac{\\mathrm{d}u}{\\mathrm{d}x}",
    "example": {
      "prompt": "Differentiate y = (3x² + 1)⁴.",
      "steps": [
        "Misalkan u = 3x² + 1 sebagai fungsi dalam. Fungsi luarnya adalah y = u⁴.",
        "Turunan fungsi luar adalah 4u³. Turunan fungsi dalam adalah 6x.",
        "Kalikan dan kembalikan u. y′ = 24x(3x² + 1)³."
      ],
      "promptId": "Tentukan turunan y = (3x² + 1)⁴.",
      "stepsEn": [
        "Let u = 3x² + 1, so the outer function is y = u⁴.",
        "The outer derivative is 4u³ and the inner derivative is 6x.",
        "Multiply and replace u. The result is 24x(3x² + 1)³."
      ]
    },
    "titleId": "Aturan rantai",
    "idea": [
      "A function of a function has two sources of change. Multiply the outside rate by the inside rate.",
      "Jika satu fungsi berada di dalam fungsi lain, keduanya ikut memengaruhi laju perubahan. Kalikan turunan fungsi luar dengan turunan fungsi dalam."
    ],
    "link": [
      "The power rule handles a power of x. If the base is itself an expression in x, identify the inner function first.",
      "Aturan pangkat menangani pangkat x. Jika yang dipangkatkan adalah sebuah ekspresi, mulai dengan menamai bentuk di dalamnya."
    ],
    "concept": [
      "Replace the inside expression by u. This makes the outer operation easier to see.",
      "Differentiate the outside as a function of u. Differentiate the inside as a function of x.",
      "Multiply the two results and replace u by the original expression."
    ],
    "ind": [
      "Namai ekspresi di dalam dengan u. Dengan begitu, bentuk fungsi luarnya terlihat jelas.",
      "Turunkan fungsi luar terhadap u dan fungsi dalam terhadap x.",
      "Kalikan kedua turunan, lalu ganti u dengan ekspresi awal."
    ]
  },
  "7.3": {
    "id": "7.3",
    "title": "Tangents and normals",
    "route": "Kelas · soal utama",
    "page": 201,
    "practice": [
      {
        "level": "core",
        "prompt": "Find the tangent to y = x² + x at x = 2.",
        "answer": "y − 6 = 5(x − 2).",
        "hints": [
          "Tulis titik dan gradien sebagai dua informasi terpisah.",
          "Evaluasi f(2) dan f′(2) untuk f(x) = x² + x."
        ],
        "working": "Titik (2, 6) dan gradien 5 memberi persamaan titik-gradien.",
        "target": "Tangent slope",
        "expected": "5",
        "promptId": "Tentukan persamaan garis singgung kurva y = x² + x di x = 2.",
        "hintsEn": [
          "Find both the point and the slope.",
          "Evaluate f(2) and f′(2)."
        ],
        "workingEn": "Use the point (2, 6) and slope 5 in the point-slope equation.",
        "answerId": "y − 6 = 5(x − 2)."
      },
      {
        "level": "challenge",
        "prompt": "Find the normal to y = √(3x + 1) at x = 1.",
        "answer": "The point is (1, 2). The slopes are 3/4 and −4/3. Normal is y − 2 = −4(x − 1)/3.",
        "hints": [
          "Turunkan akar sebelum mencari gradien garis normal.",
          "Di x = 1, y = 2 dan y′ = 3/(2√(3x + 1))."
        ],
        "working": "mₜ = 3/4 memberi mₙ = −4/3. Gunakan garis melalui (1,2).",
        "target": "Normal slope",
        "expected": "−4/3",
        "promptId": "Tentukan persamaan garis normal kurva y = √(3x + 1) di x = 1.",
        "hintsEn": [
          "Differentiate the square root first.",
          "At x = 1, y = 2. The derivative is 3/[2√(3x + 1)]."
        ],
        "workingEn": "The tangent slope is 3/4, so the normal slope is −4/3. Use the line through (1, 2).",
        "answerId": "Gradien singgung 3/4, gradien normal −4/3. Persamaannya y − 2 = −4(x − 1)/3."
      },
      {
        "level": "advanced",
        "prompt": "A normal to y = x² − 2x + 3 is parallel to y = −x/4 + 2. Find its equation.",
        "answer": "f′(x) = 4 gives x = 3 and y = 6. Normal is y − 6 = −(x − 3)/4.",
        "hints": [
          "Normal sejajar berarti gradien garis normal diketahui.",
          "mₙ = −1/4, sehingga gradien garis singgung 4."
        ],
        "working": "Selesaikan 2x − 2 = 4 agar x = 3. Hitung y = 6 dan pakai bentuk titik–gradien.",
        "target": "x-coordinate of contact",
        "expected": "3",
        "promptId": "Garis normal kurva y = x² − 2x + 3 sejajar dengan y = −x/4 + 2. Tentukan persamaannya.",
        "hintsEn": [
          "Parallel lines give you the normal slope.",
          "The normal slope is −1/4, so the tangent slope is 4."
        ],
        "workingEn": "Solve 2x − 2 = 4 to get x = 3. The point is (3, 6).",
        "answerId": "y − 6 = −(x − 3)/4."
      }
    ],
    "goal": "Menentukan point, slope, dan equation secara berurutan, termasuk kasus normal vertikal.",
    "teach": "Dapatkan (a, f(a)) dan m = f′(a). Untuk tangent, pakai m. Untuk normal saat m ≠ 0, pakai −1/m. Susun y − y₁ = m(x − x₁). Pada m = 0, visual menunjukkan normal x = a.",
    "interact": "Siswa pilih tangent atau normal pada grafik. Garis bergerak sampai melalui titik pilihan. Persamaan tetap tertutup sampai siswa mengisi titik dan gradien atau memilih “vertical”.",
    "feedback": "Untuk kesalahan tanda, perlihatkan dua garis yang sama-sama menurun dan tanyakan apakah keduanya bisa tegak lurus.",
    "formula": "y-y_1=m(x-x_1),\\qquad m_{\\mathrm{normal}}=-\\dfrac{1}{m_{\\mathrm{tangent}}}",
    "example": {
      "prompt": "Find the tangent and normal to y = x² at x = 1.",
      "steps": [
        "Titik kontaknya (1, 1). Turunan y′ = 2x memberi gradien garis singgung 2.",
        "Substitusi titik dan gradien ke y − 1 = 2(x − 1). Jadi garis singgung y = 2x − 1.",
        "Normal memakai gradien −1/2 melalui titik yang sama, jadi y = −x/2 + 3/2."
      ],
      "promptId": "Tentukan garis singgung dan garis normal kurva y = x² di x = 1.",
      "stepsEn": [
        "The contact point is (1, 1). Differentiate to get y′ = 2x, so the slope is 2 there.",
        "Substitute into the point-slope equation. The tangent is y = 2x − 1.",
        "The normal has slope −1/2 through the same point. Its equation is y = −x/2 + 3/2."
      ]
    },
    "titleId": "Garis singgung dan garis normal",
    "idea": [
      "A line needs a point and a slope. Both the tangent and normal use the same contact point.",
      "Persamaan garis perlu satu titik dan satu gradien. Garis singgung dan garis normal melalui titik yang sama."
    ],
    "link": [
      "The derivative from 7.1 or 7.2 gives a slope. Combine it with the point on the original curve to write a line.",
      "Turunan dari 7.1 atau 7.2 memberi gradien. Gabungkan hasil itu dengan titik pada kurva asal untuk membuat persamaan garis."
    ],
    "concept": [
      "At x = a the point is (a, f(a)) and the tangent slope is f′(a).",
      "A non-horizontal tangent and its normal have slopes whose product is −1.",
      "If the tangent is horizontal, its normal is the vertical line x = a."
    ],
    "ind": [
      "Di x = a, titik kontaknya (a, f(a)), sedangkan gradien garis singgungnya f′(a).",
      "Jika garis singgung tidak horizontal, hasil kali gradien garis singgung dan normal adalah −1.",
      "Jika garis singgung horizontal, garis normalnya vertikal dengan persamaan x = a."
    ]
  },
  "7.4": {
    "id": "7.4",
    "title": "Second derivatives",
    "route": "Kelas · pengantar ke Ch. 8",
    "page": 205,
    "practice": [
      {
        "level": "core",
        "prompt": "Find f′(x) and f″(x) for f(x) = x⁴ − 2x³ + x.",
        "answer": "4x³ − 6x² + 1 and 12x² − 12x.",
        "hints": [
          "Turunkan dua kali, satu baris per langkah.",
          "Gunakan aturan pangkat pada f, kemudian pada hasil f′."
        ],
        "working": "Turunan dari 4x³ adalah 12x², dari −6x² adalah −12x, dan dari 1 adalah nol.",
        "promptId": "Tentukan f′(x) dan f″(x) untuk f(x) = x⁴ − 2x³ + x.",
        "hintsEn": [
          "Differentiate twice, one line at a time.",
          "First apply the power rule to f, then to f′."
        ],
        "workingEn": "In the second step, 4x³ gives 12x², −6x² gives −12x, and 1 gives 0.",
        "answerId": "f′(x) = 4x³ − 6x² + 1 dan f″(x) = 12x² − 12x."
      },
      {
        "level": "challenge",
        "prompt": "For f(x) = x³ − 3x, find f′(2) and f″(2). Describe the slope near x = 2.",
        "answer": "f′(2) = 9, f″(2) = 12. The curve rises and its slope increases locally.",
        "hints": [
          "Hitung f′(2) dan f″(2) terpisah.",
          "f′ = 3x² − 3 dan f″ = 6x."
        ],
        "working": "Tanda f′ positif menunjukkan naik. Tanda f″ positif menunjukkan gradien meningkat lokal.",
        "target": "Value of f″(2)",
        "expected": "12",
        "promptId": "Untuk f(x) = x³ − 3x, tentukan f′(2) dan f″(2). Jelaskan gradien di sekitar x = 2.",
        "hintsEn": [
          "Find both derivative functions before substituting.",
          "Use f′ = 3x² − 3 and f″ = 6x."
        ],
        "workingEn": "A positive f′ means the curve rises. A positive f″ means its slope is increasing near the point.",
        "answerId": "f′(2) = 9 dan f″(2) = 12. Kurva naik dan gradiennya bertambah di sekitar x = 2."
      },
      {
        "level": "advanced",
        "prompt": "Find the minimum value of the gradient of y = x³ − 6x² + 15x and where it occurs.",
        "answer": "f′(x) = 3(x − 2)² + 3. Minimum gradient is 3 at x = 2.",
        "hints": [
          "Yang diminimumkan adalah fungsi f′.",
          "Lengkapi kuadrat untuk 3x² − 12x + 15."
        ],
        "working": "Bentuknya 3(x − 2)² + 3. Kuadrat minimum bernilai nol.",
        "target": "Minimum gradient",
        "expected": "3",
        "promptId": "Tentukan nilai minimum gradien y = x³ − 6x² + 15x dan lokasi terjadinya.",
        "hintsEn": [
          "Minimise the derivative function.",
          "Complete the square for 3x² − 12x + 15."
        ],
        "workingEn": "This is 3(x − 2)² + 3. The square is zero at x = 2.",
        "answerId": "Gradien minimum 3, terjadi saat x = 2."
      }
    ],
    "goal": "Menghitung f″ dan mengartikannya sebagai perubahan gradien lokal.",
    "teach": "Tulis f → f′ → f″. Gunakan kurva yang sedang naik dan makin curam untuk menunjukkan f′ positif dan f″ positif. Ulangi pada kurva yang masih naik tetapi gradiennya mengecil. Hubungkan dengan penggunaan f″ untuk klasifikasi nanti.",
    "interact": "Geser titik pada y = x³ − 3x. Tampilkan tangent pada titik itu dan pada dua titik dekatnya. Siswa pilih apakah slope bertambah atau berkurang ketika x bertambah.",
    "feedback": "Jika siswa memasukkan x ke f untuk mencari minimum gradien, tampilkan tiga label “curve height”, “gradien”, dan “change in gradien”.",
    "formula": "f(x)\\ \\to\\ f'(x)\\ \\to\\ f''(x),\\qquad f''(x)=\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}",
    "example": {
      "prompt": "Find the first and second derivatives of y = (2x − 1)⁴.",
      "steps": [
        "Gunakan aturan rantai. Turunan 2x − 1 adalah 2.",
        "y′ = 4(2x − 1)³·2 = 8(2x − 1)³.",
        "Turunkan lagi. y″ = 8·3(2x − 1)²·2 = 48(2x − 1)²."
      ],
      "promptId": "Tentukan turunan pertama dan kedua y = (2x − 1)⁴.",
      "stepsEn": [
        "The inner derivative of 2x − 1 is 2.",
        "The first derivative is 4(2x − 1)³·2 = 8(2x − 1)³.",
        "Differentiate again: 8·3(2x − 1)²·2 = 48(2x − 1)²."
      ]
    },
    "titleId": "Turunan kedua",
    "idea": [
      "The second derivative measures how the slope changes as x increases.",
      "Turunan kedua mengukur bagaimana gradien berubah saat x bertambah."
    ],
    "link": [
      "In 7.3 we used one slope to draw a line. Now compare the slopes of neighbouring tangents.",
      "Di 7.3, satu nilai gradien cukup untuk menggambar garis singgung. Sekarang bandingkan gradien di beberapa titik yang berdekatan."
    ],
    "concept": [
      "The first derivative measures the slope of the original curve.",
      "Differentiate f′ once more. The result f″ measures the slope of the gradient function.",
      "A positive f″ means the slope increases locally. Read f′ separately to tell whether the original curve is rising."
    ],
    "ind": [
      "Turunan pertama memberi gradien kurva asal.",
      "Turunkan f′ sekali lagi. Hasilnya, f″, mengukur perubahan gradien.",
      "Jika f″ positif, gradien bertambah di sekitar titik itu. Untuk mengetahui apakah kurva naik, lihat tanda f′."
    ]
  },
  "8.1": {
    "id": "8.1",
    "title": "Increasing and decreasing functions",
    "route": "Kelas · baca grafik",
    "page": 213,
    "practice": [
      {
        "level": "core",
        "prompt": "The sign of f′ is +, −, + across intervals separated by −2 and 1. On which interval is f decreasing?",
        "answer": "−2 < x < 1.",
        "hints": [
          "Baca tanda interval dari kiri ke kanan.",
          "Tanda minus berada di interval kedua."
        ],
        "working": "Interval kedua dibatasi −2 dan 1 dengan tanda f′ negatif di dalamnya.",
        "promptId": "Tanda f′ pada tiga interval yang dipisahkan oleh −2 dan 1 adalah positif, negatif, positif. Pada interval mana f menurun?",
        "hintsEn": [
          "Read the sign chart from left to right.",
          "A negative sign appears only in the middle interval."
        ],
        "workingEn": "The middle interval lies strictly between −2 and 1.",
        "answerId": "−2 < x < 1."
      },
      {
        "level": "challenge",
        "prompt": "Find the intervals where the gradient of f(x) = x³ − 3x² − 9x is positive.",
        "answer": "f′(x) = 3(x + 1)(x − 3). Positive for x < −1 or x > 3.",
        "hints": [
          "Tentukan tanda dari faktor-faktor f′.",
          "Faktorkan 3x² − 6x − 9 sebagai 3(x + 1)(x − 3)."
        ],
        "working": "Dua faktor memiliki tanda sama di luar akar. Tuliskan x < −1 atau x > 3.",
        "promptId": "Tentukan interval saat gradien f(x) = x³ − 3x² − 9x positif.",
        "hintsEn": [
          "Look for the sign of a product.",
          "Factor f′ as 3(x + 1)(x − 3)."
        ],
        "workingEn": "The two linear factors have the same sign outside the roots.",
        "answerId": "x < −1 atau x > 3."
      },
      {
        "level": "advanced",
        "prompt": "Show that f(x) = x³ − 3x² + 4x is increasing for all real x.",
        "answer": "f′(x) = 3(x − 1)² + 1 > 0 for every real x.",
        "hints": [
          "Cari bentuk turunan yang tandanya jelas untuk semua x.",
          "Lengkapi kuadrat pada 3x² − 6x + 4."
        ],
        "working": "f′ = 3(x − 1)² + 1. Kuadrat tak negatif, jadi hasilnya selalu positif.",
        "promptId": "Buktikan bahwa f(x) = x³ − 3x² + 4x naik untuk semua x real.",
        "hintsEn": [
          "Find a form of the derivative whose sign is easy to see.",
          "Complete the square in 3x² − 6x + 4."
        ],
        "workingEn": "Then f′ = 3(x − 1)² + 1. The square is nonnegative, so the derivative stays positive.",
        "answerId": "f′(x) = 3(x − 1)² + 1 > 0 untuk setiap x real."
      }
    ],
    "goal": "Menggunakan tanda f′ di seluruh interval untuk menjelaskan arah grafik.",
    "teach": "Baca kiri ke kanan. Cocokkan slope positif dengan rising dan slope negatif dengan falling. Untuk sign chart, tandai akar f′ dan batas domain terlebih dahulu. Tentukan tanda setiap interval dari faktor atau bentuk yang sudah disederhanakan.",
    "interact": "Siswa klik interval pada grafik untuk mengisi tanda + atau −. Setelah memilih, tampilkan tangent di salah satu titik untuk menguji prediksinya.",
    "feedback": "Jika bukti hanya berisi beberapa nilai uji tanpa alasan tanda tetap, arahkan siswa ke faktor dan batas interval, atau ke bentuk kuadrat sempurna.",
    "formula": "f'(x)>0\\ \\Rightarrow\\ \\text{increasing}\\qquad f'(x)<0\\ \\Rightarrow\\ \\text{decreasing}",
    "example": {
      "prompt": "Find where f(x) = x³ − 3x has positive and negative slope.",
      "steps": [
        "f′(x) = 3x² − 3 = 3(x − 1)(x + 1).",
        "Titik −1 dan 1 membagi garis bilangan. Tanda faktor memberi pola +, −, +.",
        "Gradien positif untuk x < −1 atau x > 1. Gradien negatif untuk −1 < x < 1."
      ],
      "promptId": "Tentukan interval dengan gradien positif dan negatif untuk f(x) = x³ − 3x.",
      "stepsEn": [
        "Factor the derivative as f′(x) = 3(x − 1)(x + 1).",
        "Split the number line at −1 and 1. The signs are positive, negative, positive.",
        "Slope is positive when x < −1 or x > 1, and negative when −1 < x < 1."
      ]
    },
    "titleId": "Fungsi naik dan turun",
    "idea": [
      "The sign of the derivative tells you which way the curve moves as you read it from left to right.",
      "Tanda turunan menunjukkan apakah kurva naik atau turun saat dibaca dari kiri ke kanan."
    ],
    "link": [
      "In Chapter 7 the derivative gave a slope at one point. Use its sign across an interval to describe a whole stretch of the graph.",
      "Di Bab 7, turunan memberi gradien di satu titik. Sekarang gunakan tandanya sepanjang interval untuk membaca arah kurva."
    ],
    "concept": [
      "A positive gradient means the graph rises. A negative gradient means it falls.",
      "Find where f′ is zero or undefined. These points, together with the domain, mark possible breaks in the sign chart.",
      "Determine the sign on each interval. A single zero of f′ does not automatically make the graph turn."
    ],
    "ind": [
      "Gradien positif berarti grafik naik. Gradien negatif berarti grafik turun.",
      "Temukan titik dengan f′ nol atau tak terdefinisi. Gunakan titik-titik ini dan batas domain untuk membagi garis bilangan.",
      "Tentukan tanda pada tiap interval. Satu titik dengan f′ nol belum tentu membuat grafik berbalik arah."
    ]
  },
  "8.2": {
    "id": "8.2",
    "title": "Stationary points",
    "route": "Kelas · soal utama",
    "page": 216,
    "practice": [
      {
        "level": "core",
        "prompt": "Find and classify the stationary point of y = x² − 6x + 5.",
        "answer": "(3, −4), a minimum.",
        "hints": [
          "Cari x saat garis singgung horizontal.",
          "f′ = 2x − 6 dan f″ = 2."
        ],
        "working": "x = 3 memberi f(3) = −4. f″ positif, jadi minimum.",
        "target": "x-coordinate",
        "expected": "3",
        "promptId": "Tentukan dan klasifikasikan titik stasioner y = x² − 6x + 5.",
        "hintsEn": [
          "A stationary point has slope zero.",
          "Use f′ = 2x − 6 and f″ = 2."
        ],
        "workingEn": "At x = 3, f(3) = −4. A positive second derivative gives a minimum.",
        "answerId": "(3, −4), minimum lokal."
      },
      {
        "level": "challenge",
        "prompt": "Find the coordinates and nature of the stationary points of y = x³ − 3x² + 2.",
        "answer": "(0, 2) is a maximum and (2, −2) is a minimum.",
        "hints": [
          "Faktorkan turunan dan simpan semua akar.",
          "f′ = 3x(x − 2); f″ = 6x − 6."
        ],
        "working": "Di x = 0 dapat (0, 2) dengan f″ < 0. Di x = 2 dapat (2, −2) dengan f″ > 0.",
        "promptId": "Tentukan koordinat dan jenis titik stasioner y = x³ − 3x² + 2.",
        "hintsEn": [
          "Factor the derivative and keep both roots.",
          "Use f′ = 3x(x − 2) and f″ = 6x − 6."
        ],
        "workingEn": "Evaluate f and f″ separately at x = 0 and x = 2.",
        "answerId": "(0, 2) maksimum lokal dan (2, −2) minimum lokal."
      },
      {
        "level": "advanced",
        "prompt": "Sketch y = x³ − 3x. Show its intercepts and label its stationary points.",
        "answer": "x-intercepts at −√3, 0, √3. Local maximum (−1, 2), local minimum (1, −2).",
        "hints": [
          "Sketsa memerlukan titik potong sumbu dan perubahan arah.",
          "Faktorkan f = x(x² − 3); cari juga akar f′ = 3x² − 3."
        ],
        "working": "Akar f memberi tiga titik potong sumbu. Gradien nol pada x = ±1; cek f dan tanda f″ untuk kedua titik.",
        "promptId": "Sketsakan y = x³ − 3x. Tandai titik potong sumbu dan titik stasionernya.",
        "hintsEn": [
          "A sketch needs intercepts as well as turning points.",
          "Factor f as x(x² − 3), then solve f′(x) = 0."
        ],
        "workingEn": "The roots of f give three intercepts. At x = −1 and 1, use the second derivative to classify the turning points.",
        "answerId": "Titik potong sumbu-x di −√3, 0, √3. Maksimum lokal (−1, 2) dan minimum lokal (1, −2)."
      }
    ],
    "goal": "Menentukan lokasi, koordinat, dan nature masing-masing titik stasioner.",
    "teach": "Selesaikan f′ = 0 dan pakai f untuk memperoleh y. Pada tiap kandidat, cek tanda f″ atau perubahan tanda f′. Jika f″ = 0, gunakan sign chart. Sebagai demonstrasi, f(x) = x⁴ punya minimum di x = 0 karena slope berubah dari negatif menjadi positif.",
    "interact": "Siswa klik lokasi yang tampak datar, lalu isi koordinat dan pilih alasan klasifikasi. Tombol “Check signs” menampilkan tanda di kiri dan kanan setelah siswa membuat prediksi.",
    "feedback": "Jika jawaban hanya berisi x, tampilkan format pasangan kosong (x, y). Untuk klasifikasi, beri ruang menulis nilai f″ atau perubahan tanda.",
    "formula": "f'(x)=0,\\qquad f''(x)<0\\ \\Rightarrow\\ \\mathrm{max},\\qquad f''(x)>0\\ \\Rightarrow\\ \\mathrm{min}",
    "example": {
      "prompt": "Find and classify the stationary point of y = x² − 4x + 1.",
      "steps": [
        "f′ = 2x − 4 = 0 memberi kandidat x = 2.",
        "Substitusi ke f: 4 − 8 + 1 = −3. Titiknya (2, −3).",
        "f″ = 2 > 0. Maka (2, −3) adalah minimum lokal."
      ],
      "promptId": "Tentukan dan klasifikasikan titik stasioner y = x² − 4x + 1.",
      "stepsEn": [
        "Set f′ = 2x − 4 equal to zero. This gives x = 2.",
        "Substitute into f: 4 − 8 + 1 = −3. The point is (2, −3).",
        "The second derivative is 2, which is positive. The point is a local minimum."
      ]
    },
    "titleId": "Titik stasioner",
    "idea": [
      "A stationary point has a horizontal tangent. Decide whether it is a maximum or a minimum by the behaviour around it.",
      "Titik stasioner memiliki garis singgung horizontal. Tentukan apakah titik itu maksimum atau minimum dari perilaku kurva di sekitarnya."
    ],
    "link": [
      "The sign chart from 8.1 becomes a classification tool: check whether the curve changes direction on either side of a flat tangent.",
      "Gunakan tabel tanda dari 8.1 untuk klasifikasi. Periksa apakah kurva berubah arah di kedua sisi garis singgung horizontal."
    ],
    "concept": [
      "Solve f′(x) = 0 to find candidate x-values. Substitute into f to obtain the coordinates.",
      "At a stationary point a positive f″ gives a local minimum and a negative f″ gives a local maximum.",
      "If f″ is zero, check how the sign of f′ changes. For example, x⁴ has a minimum at zero even though f″ is zero there."
    ],
    "ind": [
      "Selesaikan f′(x) = 0 untuk mencari kandidat x. Masukkan nilainya ke f untuk mendapat koordinat titik.",
      "Di titik stasioner, f″ positif memberi minimum lokal, sedangkan f″ negatif memberi maksimum lokal.",
      "Jika f″ nol, periksa perubahan tanda f′. Misalnya, x⁴ tetap punya minimum di nol meskipun f″ juga nol di titik itu."
    ]
  },
  "8.3": {
    "id": "8.3",
    "title": "Practical maximum and minimum problems",
    "route": "Kelas · fokus setup",
    "page": 221,
    "practice": [
      {
        "level": "core",
        "prompt": "A wall forms one side of a rectangular pen. The other three sides use 36 m of fencing. If width is x, express the area in terms of x.",
        "answer": "A = x(36 − 2x), with 0 < x < 18.",
        "hints": [
          "Berapa sisi pagar yang lebarnya x?",
          "Tulis 2x + L = 36 dan A = xL."
        ],
        "working": "Substitusi L = 36 − 2x. Kedua ukuran harus positif, jadi 0 < x < 18.",
        "promptId": "Satu sisi kandang berbentuk persegi panjang menempel pada dinding. Tiga sisi lainnya memakai pagar sepanjang 36 m. Jika lebarnya x, nyatakan luasnya dalam x.",
        "hintsEn": [
          "Count how many fenced sides have length x.",
          "Use 2x + L = 36 and A = xL."
        ],
        "workingEn": "Substitute L = 36 − 2x. Both dimensions are positive, so 0 < x < 18.",
        "answerId": "A(x) = x(36 − 2x), dengan 0 < x < 18."
      },
      {
        "level": "challenge",
        "prompt": "Repeat with 40 m of fencing. Find the dimensions and maximum area.",
        "answer": "Width 10 m and length 20 m. Maximum area 200 m², with A″ = −4.",
        "hints": [
          "Optimalkan fungsi area dari model tiga sisi.",
          "A(x) = 40x − 2x², sehingga A′ = 40 − 4x."
        ],
        "working": "Turunan nol di x = 10 dan A″ = −4. Panjang 40 − 2x = 20; area 200.",
        "target": "Maximum area, in m²",
        "expected": "200",
        "promptId": "Gunakan pagar sepanjang 40 m pada kandang yang sama. Tentukan ukuran dan luas terbesarnya.",
        "hintsEn": [
          "Write the area in terms of one variable.",
          "Use A(x) = 40x − 2x² and differentiate."
        ],
        "workingEn": "A′ is zero at x = 10 and A″ = −4. The other side is 20, giving 200 square metres.",
        "answerId": "Lebar 10 m, panjang 20 m, luas maksimum 200 m²."
      },
      {
        "level": "advanced",
        "prompt": "With the same 40 m of fencing, the width must be 4 to 8 m inclusive. Find the largest area and its dimensions.",
        "answer": "A′ > 0 on [4, 8]. Width 8 m, length 24 m, area 192 m².",
        "hints": [
          "Cari optimum di antara lebar yang diizinkan.",
          "Pada [4, 8], A′ = 40 − 4x tetap positif."
        ],
        "working": "A meningkat di seluruh interval. Pilih x = 8; panjang 24 dan area 192.",
        "target": "Maximum area, in m²",
        "expected": "192",
        "promptId": "Dengan pagar 40 m, lebar kandang dibatasi antara 4 m dan 8 m, termasuk kedua ujungnya. Tentukan luas terbesar dan ukurannya.",
        "hintsEn": [
          "Check which widths are actually allowed.",
          "On [4, 8], A′ = 40 − 4x stays positive."
        ],
        "workingEn": "The area increases throughout this interval. Use x = 8 and L = 24.",
        "answerId": "Lebar 8 m, panjang 24 m, luas maksimum 192 m²."
      }
    ],
    "goal": "Membangun fungsi satu variabel dari constraint, lalu menafsirkan ukuran optimal.",
    "teach": "Gambar persegi panjang menempel pada dinding, dengan dua sisi pendek dan satu sisi panjang yang dipagar. Tulis constraint panjang pagar, nyatakan panjang sebagai fungsi x, lalu bentuk A(x). Tentukan domain ukuran. Bandingkan kandidat stasioner dengan endpoint jika keduanya diizinkan.",
    "interact": "Slider x mengubah sisi pasangannya dan menyorot titik pada grafik A(x). Grafik area terbuka setelah siswa memilih constraint dan fungsi area yang cocok.",
    "feedback": "Jika optimum dipilih di luar batas, minta siswa menandai domain yang diizinkan pada grafik sebelum memilih kandidat.",
    "formula": "2x+L=P,\\qquad A(x)=xL=x(P-2x)",
    "example": {
      "prompt": "A rectangular garden against a wall has 48 m of fencing for the other three sides. Find its greatest area.",
      "steps": [
        "Dua lebar dan satu panjang memenuhi 2x + L = 48, sehingga L = 48 − 2x. Kedua ukuran positif jika 0 < x < 24.",
        "Luasnya A(x) = x(48 − 2x). Samakan A′ = 48 − 4x dengan nol untuk mendapat x = 12.",
        "Turunan berubah dari positif menjadi negatif di x = 12. Panjangnya 24 m, sehingga luas maksimumnya 288 m²."
      ],
      "promptId": "Sebidang kebun persegi panjang menempel pada dinding, dengan pagar 48 m untuk tiga sisi. Tentukan luas terbesarnya.",
      "stepsEn": [
        "Two widths and one length are fenced, so 2x + L = 48. The length is L = 48 − 2x.",
        "The area is A(x) = x(48 − 2x). Solve A′ = 48 − 4x = 0 to obtain x = 12.",
        "The derivative changes from positive to negative there. The other side is 24 m and the maximum area is 288 m²."
      ]
    },
    "titleId": "Maksimum dan minimum dalam konteks",
    "idea": [
      "Optimisation starts with a model. Build one expression for the quantity you want to maximise or minimise.",
      "Optimasi dimulai dengan model. Nyatakan besaran yang ingin dimaksimumkan atau diminimumkan sebagai fungsi satu variabel."
    ],
    "link": [
      "You can now classify points on a given curve. Here you first build the curve from the problem’s conditions.",
      "Kamu sudah bisa mengklasifikasikan titik pada kurva. Di sini, bentuk fungsi kurvanya dulu dari informasi soal."
    ],
    "concept": [
      "Mark the unknown lengths on a sketch. Use the fixed total or constraint to express one length in terms of another.",
      "Write the objective as a function of one variable. State the allowed range for that variable.",
      "Find stationary candidates and compare endpoints when the problem allows them. Interpret the result in the original units."
    ],
    "ind": [
      "Tandai ukuran yang belum diketahui pada sketsa. Gunakan batasan, seperti panjang pagar tetap, untuk menulis satu ukuran dalam bentuk ukuran lainnya.",
      "Tulis besaran yang dicari sebagai fungsi satu variabel. Tentukan juga rentang nilai variabel itu.",
      "Cari titik stasioner dan bandingkan dengan titik ujung jika diizinkan oleh soal. Tulis hasil dengan satuan yang sesuai."
    ]
  },
  "8.4": {
    "id": "8.4",
    "title": "Rates of change",
    "route": "Kelas · pengantar connected rates",
    "page": 227,
    "practice": [
      {
        "level": "core",
        "prompt": "A particle has displacement s = t² + 2t metres. Find its velocity at t = 3 seconds.",
        "answer": "8 m/s.",
        "hints": [
          "Kecepatan sesaat adalah turunan displacement.",
          "ds/dt = 2t + 2."
        ],
        "working": "Pada t = 3, hasilnya 8 m/s.",
        "target": "Velocity, in m/s",
        "expected": "8",
        "promptId": "Perpindahan partikel adalah s = t² + 2t meter. Tentukan kecepatannya saat t = 3 detik.",
        "hintsEn": [
          "Differentiate displacement to get velocity.",
          "Use ds/dt = 2t + 2."
        ],
        "workingEn": "Substitute t = 3.",
        "answerId": "8 m/s."
      },
      {
        "level": "challenge",
        "prompt": "A particle has s = t³ − 3t² + 6t metres. When is its velocity 6 m/s for t ≥ 0?",
        "answer": "t = 0 s or t = 2 s.",
        "hints": [
          "Buat persamaan pada kecepatan.",
          "3t² − 6t + 6 = 6."
        ],
        "working": "Faktorkan 3t(t − 2) = 0. Kedua nilai waktu memenuhi domain t ≥ 0.",
        "promptId": "Perpindahan partikel adalah s = t³ − 3t² + 6t meter. Untuk t ≥ 0, kapan kecepatannya 6 m/s?",
        "hintsEn": [
          "Form an equation for the velocity.",
          "Set 3t² − 6t + 6 equal to 6."
        ],
        "workingEn": "Factor 3t(t − 2) = 0. Both times are in the domain.",
        "answerId": "t = 0 atau t = 2 detik."
      },
      {
        "level": "advanced",
        "prompt": "A tank contains V = 180 − 12t + t² litres for 0 ≤ t ≤ 6 minutes. At t = 4, state its rate of change and explain whether the loss is speeding up or slowing down.",
        "answer": "Rate −4 L/min. V″ = 2 L/min², so V′ is becoming less negative and the loss is slowing.",
        "hints": [
          "Gunakan tanda dari V′ dan perubahan V′.",
          "V′ = −12 + 2t dan V″ = 2."
        ],
        "working": "V′(4) negatif, tetapi V″ positif. Laju kehilangan mengecil karena V′ mendekati nol.",
        "target": "Signed rate, in L/min",
        "expected": "−4",
        "promptId": "Volume tangki adalah V = 180 − 12t + t² liter untuk 0 ≤ t ≤ 6 menit. Saat t = 4, nyatakan laju perubahannya dan jelaskan apakah kehilangan volume makin cepat atau makin lambat.",
        "hintsEn": [
          "Use the sign of V′ and the change in V′.",
          "V′ = −12 + 2t and V″ = 2."
        ],
        "workingEn": "V′(4) is negative, but V″ is positive. As V′ comes closer to zero, the loss slows down.",
        "answerId": "Laju perubahan −4 L/menit. Kehilangan volume melambat karena V′ bertambah menuju nol."
      }
    ],
    "goal": "Membedakan average dan instantaneous rate, serta membaca tanda dan satuan.",
    "teach": "Pada grafik s terhadap t, slope chord memberi laju rata-rata dan slope tangent memberi laju sesaat. Gunakan satuan di sumbu untuk membangun satuan turunan. Nilai negatif mengartikan besaran menurun pada saat tersebut.",
    "interact": "Pilih jendela waktu dan prediksi apakah laju rata-rata lebih besar atau lebih kecil dari laju di awal. Geser endpoint untuk melihat bagaimana kedua slope mendekat.",
    "feedback": "Jika siswa menjawab “decreases at −4”, modelkan dua bentuk yang konsisten, “dV/dt = −4 L/min” atau “is decreasing at 4 L/min at that instant”.",
    "formula": "v_{\\mathrm{avg}}=\\dfrac{\\Delta s}{\\Delta t},\\qquad v=\\dfrac{\\mathrm{d}s}{\\mathrm{d}t}",
    "example": {
      "prompt": "For s = 3t² + 2t, find the rate at t = 4.",
      "steps": [
        "Laju sesaat adalah turunan terhadap t.",
        "ds/dt = 6t + 2.",
        "Saat t = 4, nilainya 26. Jika s dalam metres dan t dalam seconds, satuannya m/s."
      ],
      "promptId": "Jika s = 3t² + 2t, tentukan laju perubahan s saat t = 4.",
      "stepsEn": [
        "The instantaneous rate is the derivative with respect to t.",
        "Differentiate to get ds/dt = 6t + 2.",
        "At t = 4 the rate is 26, in metres per second if s is in metres and t in seconds."
      ]
    },
    "titleId": "Laju perubahan",
    "idea": [
      "A derivative tells you how fast one quantity changes with respect to another. Its sign and units give the interpretation.",
      "Turunan memberi laju perubahan suatu besaran terhadap besaran lain. Tanda dan satuannya membantu menafsirkan hasil."
    ],
    "link": [
      "In optimisation, a zero derivative marked a candidate. Now we interpret general derivative values as rates.",
      "Pada optimasi, turunan nol menandai kandidat. Sekarang tafsirkan nilai turunan lainnya sebagai laju perubahan."
    ],
    "concept": [
      "Average rate uses the difference in values over a time interval.",
      "Instantaneous rate uses the tangent slope at a single time.",
      "Take the unit on the vertical axis and divide by the unit on the horizontal axis. A negative rate means the value is decreasing."
    ],
    "ind": [
      "Laju rata-rata memakai selisih nilai selama suatu selang waktu.",
      "Laju sesaat memakai gradien garis singgung pada satu waktu.",
      "Bagi satuan sumbu vertikal dengan satuan sumbu horizontal. Laju negatif berarti nilainya sedang berkurang."
    ]
  },
  "8.5": {
    "id": "8.5",
    "title": "Practical connected rates",
    "route": "Kelas · satu soal terarah",
    "page": 230,
    "practice": [
      {
        "level": "core",
        "prompt": "A circle has radius 3 cm, increasing at 2 cm/s. Find the rate of change of area.",
        "answer": "12π cm²/s.",
        "hints": [
          "Luas berubah karena radius berubah.",
          "Kalikan dA/dr = 2πr dengan dr/dt = 2."
        ],
        "working": "Di r = 3, produknya 12π cm²/s.",
        "target": "Area rate, in cm²/s",
        "expected": "12*pi",
        "promptId": "Jari-jari lingkaran adalah 3 cm dan bertambah 2 cm/s. Tentukan laju perubahan luasnya.",
        "hintsEn": [
          "Area changes because the radius changes.",
          "Multiply dA/dr = 2πr by dr/dt = 2."
        ],
        "workingEn": "At r = 3 the product is 12π.",
        "answerId": "12π cm²/s."
      },
      {
        "level": "challenge",
        "prompt": "A sphere has radius 2 cm, decreasing at 0.5 cm/s. Find dV/dt.",
        "answer": "−8π cm³/s using V = 4πr³/3.",
        "hints": [
          "Gunakan laju radius bertanda negatif untuk penyusutan.",
          "dV/dr = 4πr² dan dr/dt = −0.5."
        ],
        "working": "Di r = 2, kalikan 16π dengan −0.5 sehingga dV/dt = −8π.",
        "target": "Volume rate, in cm³/s",
        "expected": "−8*pi",
        "promptId": "Jari-jari bola adalah 2 cm dan berkurang 0.5 cm/s. Tentukan dV/dt.",
        "hintsEn": [
          "A shrinking radius has a negative signed rate.",
          "Use dV/dr = 4πr² and dr/dt = −0.5."
        ],
        "workingEn": "At r = 2, multiply 16π by −0.5.",
        "answerId": "−8π cm³/s."
      },
      {
        "level": "advanced",
        "prompt": "For a tank, V = πh³/12 cm³. Water flows in at 8π cm³/s. Find dh/dt when V = 16π/3 cm³.",
        "answer": "h = 4 cm, dV/dh = 4π cm², so dh/dt = 2 cm/s.",
        "hints": [
          "Cari h pada volume yang disebut sebelum mengevaluasi turunan.",
          "πh³/12 = 16π/3 memberi h = 4. Hitung dV/dh."
        ],
        "working": "dV/dh = πh²/4. Bagi 8π cm³/s dengan 4π cm² untuk mendapat 2 cm/s.",
        "target": "Height rate, in cm/s",
        "expected": "2",
        "promptId": "Untuk sebuah tangki, V = πh³/12 cm³. Air masuk dengan laju 8π cm³/s. Tentukan dh/dt saat V = 16π/3 cm³.",
        "hintsEn": [
          "Find the height at the given volume first.",
          "Set πh³/12 = 16π/3 to get h = 4. Then find dV/dh."
        ],
        "workingEn": "At h = 4, dV/dh = 4π. Divide the volume rate by this factor.",
        "answerId": "2 cm/s."
      }
    ],
    "goal": "Menentukan dua besaran yang terhubung, mengaitkan turunannya, dan memilih saat evaluasi.",
    "teach": "Catat besaran yang diketahui, besaran yang diminta, dan hubungan aljabarnya. Untuk lingkaran, tulis A(r), turunkan terhadap r, lalu hubungkan dengan waktu. Pada soal terbalik, gunakan dV/dt dan dV/dh untuk memperoleh dh/dt.",
    "interact": "Siswa menyusun panah “time → radius → area” dengan label laju. Setelah hubungan benar, kolom satuan muncul untuk membantu memeriksa hasil kali.",
    "feedback": "Jika angka untuk h disubstitusi sebelum menurunkan, ajak siswa menulis hubungan V(h) selama h berubah. Evaluasi turunannya setelah itu.",
    "formula": "\\dfrac{\\mathrm{d}A}{\\mathrm{d}t}=\\dfrac{\\mathrm{d}A}{\\mathrm{d}r}\\dfrac{\\mathrm{d}r}{\\mathrm{d}t}",
    "example": {
      "prompt": "A circle grows at 2 cm/s. Find dA/dt at radius 4 cm.",
      "steps": [
        "Gambar hubungan t → r → A. Untuk lingkaran A = πr².",
        "Turunkan terhadap r: dA/dr = 2πr. Gabungkan dA/dt = 2πr·dr/dt.",
        "Saat r = 4 dan dr/dt = 2, dA/dt = 16π cm²/s."
      ],
      "promptId": "Jari-jari lingkaran bertambah 2 cm/s. Tentukan laju perubahan luas saat jari-jarinya 4 cm.",
      "stepsEn": [
        "Area depends on radius: A = πr². Radius depends on time.",
        "Find dA/dr = 2πr, then multiply by dr/dt.",
        "At r = 4 the result is 2π·4·2 = 16π square centimetres per second."
      ]
    },
    "titleId": "Laju perubahan yang berkaitan",
    "idea": [
      "A changed radius can change an area or volume. Use the chain rule to connect each step to time.",
      "Perubahan jari-jari dapat mengubah luas atau volume. Pakai aturan rantai untuk menghubungkan setiap laju dengan waktu."
    ],
    "link": [
      "Build on the units in 8.4. Use them to track which rates to multiply or divide.",
      "Gunakan satuan dari 8.4 untuk mengecek laju mana yang perlu dikalikan atau dibagi."
    ],
    "concept": [
      "Write which quantity changes directly with time and which quantity depends on it.",
      "Differentiate the geometry relation, then multiply by the given time rate. If the question gives the resulting rate, rearrange to find the missing one.",
      "Substitute the current radius, height, or volume after forming the derivative relationship."
    ],
    "ind": [
      "Tulis besaran yang berubah terhadap waktu dan besaran yang bergantung padanya.",
      "Turunkan hubungan geometrinya, lalu kalikan dengan laju yang diberikan. Jika soal memberi laju hasil, susun ulang persamaannya.",
      "Masukkan jari-jari, tinggi, atau volume saat itu setelah hubungan turunannya terbentuk."
    ]
  },
  "9.1": {
    "id": "9.1",
    "title": "Integration as reverse differentiation",
    "route": "Kelas · teknik inti",
    "page": 239,
    "practice": [
      {
        "level": "core",
        "prompt": "Find ∫(6x² − 4x + 3) dx.",
        "answer": "2x³ − 2x² + 3x + C.",
        "hints": [
          "Integrasikan setiap suku secara terpisah.",
          "6x² menjadi 6x³/3. Ingat 3 = 3x⁰."
        ],
        "working": "Sederhanakan semua suku dan tambahkan C.",
        "promptId": "Tentukan ∫(6x² − 4x + 3) dx.",
        "hintsEn": [
          "Integrate term by term.",
          "The first term becomes 6x³/3. The constant is 3x⁰."
        ],
        "workingEn": "Simplify each term and include C.",
        "answerId": "2x³ − 2x² + 3x + C."
      },
      {
        "level": "challenge",
        "prompt": "Find ∫(4√x + 3/x²) dx for x > 0.",
        "answer": "(8/3)x√x − 3/x + C.",
        "hints": [
          "Tulis 4x¹ᐟ² + 3x⁻².",
          "Pangkat barunya 3/2 dan −1."
        ],
        "working": "Bagi 4 dengan 3/2 dan 3 dengan −1. Tulis hasil dengan + C.",
        "promptId": "Tentukan ∫(4√x + 3/x²) dx untuk x > 0.",
        "hintsEn": [
          "Rewrite the integrand as powers.",
          "Use 4x¹ᐟ² + 3x⁻². The new powers are 3/2 and −1."
        ],
        "workingEn": "Divide 4 by 3/2 and 3 by −1. Include the constant.",
        "answerId": "(8/3)x√x − 3/x + C."
      },
      {
        "level": "advanced",
        "prompt": "A student claims that ∫x⁻³ dx = 1/(2x²) + C. Show what goes wrong and correct the answer.",
        "answer": "Its derivative is −x⁻³. The correct result is −1/(2x²) + C.",
        "hints": [
          "Turunkan kandidat untuk melihat tandanya.",
          "1/(2x²) = (1/2)x⁻². Turunannya −x⁻³."
        ],
        "working": "Ganti tanda antiturunan agar diferensiasi kembali menghasilkan +x⁻³.",
        "promptId": "Seorang siswa menulis ∫x⁻³ dx = 1/(2x²) + C. Tunjukkan kesalahannya dan perbaiki jawabannya.",
        "hintsEn": [
          "Differentiate the proposed answer.",
          "Write 1/(2x²) as (1/2)x⁻². Its derivative has a negative sign."
        ],
        "workingEn": "Change the sign so that differentiating gives x⁻³.",
        "answerId": "−1/(2x²) + C."
      }
    ],
    "goal": "Memulihkan antiderivative dan menggunakan diferensiasi untuk memeriksa hasil.",
    "teach": "Tanyakan “What function has derivative 6x²?” Hubungkan pangkat tiga dan faktor 3 dengan prosedur integrasi. Pakai aturan pangkat untuk pangkat rasional selain −1. Sertakan konstanta C pada indefinite integral.",
    "interact": "Dua kolom memperlihatkan turunan dan antiderivative. Tombol “Differentiate my result” memperlihatkan bagaimana kandidat di contoh berubah kembali ke integrand.",
    "feedback": "Jika koefisien keliru, minta siswa menurunkan satu suku saja dan mencocokkan koefisiennya dengan integran.",
    "formula": "\\int x^n\\,\\mathrm{d}x=\\dfrac{x^{n+1}}{n+1}+C\\qquad(n\\ne-1)",
    "example": {
      "prompt": "Find ∫(9x² − 2x + 4) dx and check by differentiating.",
      "steps": [
        "Naikkan pangkat tiap suku satu tingkat, lalu bagi dengan pangkat baru.",
        "Hasilnya 3x³ − x² + 4x + C. Semua nilai C memberi turunan yang sama.",
        "Diferensiasi memberi 9x² − 2x + 4, sama dengan integran semula."
      ],
      "promptId": "Tentukan ∫(9x² − 2x + 4) dx, lalu periksa dengan mendiferensialkan hasilnya.",
      "stepsEn": [
        "Increase the power of each term by one and divide by that new power.",
        "The result is 3x³ − x² + 4x + C. Changing C does not change the derivative.",
        "Differentiate to recover 9x² − 2x + 4."
      ]
    },
    "titleId": "Integral sebagai kebalikan turunan",
    "idea": [
      "An antiderivative answers a backward question: which function would give this derivative?",
      "Antiturunan menjawab pertanyaan terbalik: fungsi apa yang turunannya sama dengan bentuk yang diberikan?"
    ],
    "link": [
      "Earlier you found slope from a function. Now start with the slope and work back to the function.",
      "Sebelumnya kita mencari gradien dari fungsi. Sekarang mulai dari gradien dan cari kembali fungsinya."
    ],
    "concept": [
      "To undo the power rule, raise the power by one and divide by the new power.",
      "Terms that differ only by a constant have the same derivative. Write + C for that family of answers.",
      "Check by differentiating. This power rule does not apply at exponent −1."
    ],
    "ind": [
      "Untuk membalik aturan pangkat, naikkan pangkat satu, lalu bagi dengan pangkat yang baru.",
      "Fungsi yang hanya berbeda konstanta memiliki turunan sama. Tulis + C untuk mewakili semua kemungkinan.",
      "Periksa hasil dengan menurunkannya kembali. Aturan pangkat ini tidak berlaku saat pangkatnya −1."
    ]
  },
  "9.2": {
    "id": "9.2",
    "title": "Finding the constant of integration",
    "route": "Kelas · soal ujian",
    "page": 244,
    "practice": [
      {
        "level": "core",
        "prompt": "Given f′(x) = 6x − 4 and f(1) = 5, find f(x).",
        "answer": "f(x) = 3x² − 4x + 6.",
        "hints": [
          "Kondisi f(1) berlaku pada fungsi yang dipulihkan.",
          "Integrasikan ke 3x² − 4x + C."
        ],
        "working": "Pada x = 1, −1 + C = 5. Masukkan C ke persamaan.",
        "target": "Constant C",
        "expected": "6",
        "promptId": "Diketahui f′(x) = 6x − 4 dan f(1) = 5. Tentukan f(x).",
        "hintsEn": [
          "The condition gives the value of the function after integration.",
          "Integrate to get 3x² − 4x + C."
        ],
        "workingEn": "At x = 1, −1 + C = 5. Substitute the resulting constant.",
        "answerId": "f(x) = 3x² − 4x + 6."
      },
      {
        "level": "challenge",
        "prompt": "Given f′(x) = 3√x + 4/x³ for x > 0 and f(1) = 2, find f(x).",
        "answer": "f(x) = 2x√x − 2/x² + 2.",
        "hints": [
          "Tulis pangkat pecahan dalam bentuk yang mudah diintegralkan.",
          "F(x) = 2x√x − 2/x² + C."
        ],
        "working": "Saat x = 1, dua suku pertama saling hapus. Maka C = 2.",
        "target": "Constant C",
        "expected": "2",
        "promptId": "Diketahui f′(x) = 3√x + 4/x³ untuk x > 0 dan f(1) = 2. Tentukan f(x).",
        "hintsEn": [
          "Rewrite fractional and negative powers first.",
          "Integrate to obtain 2x√x − 2/x² + C."
        ],
        "workingEn": "The first two terms cancel at x = 1. The constant must be 2.",
        "answerId": "f(x) = 2x√x − 2/x² + 2."
      },
      {
        "level": "advanced",
        "prompt": "Given f′(x) = 2ax + 3, f(1) = 5 and f(2) = 12, find both a and C in the antiderivative.",
        "answer": "a + C = 2 and 4a + C = 6, so a = 4/3 and C = 2/3.",
        "hints": [
          "Dua kondisi titik memberi dua persamaan.",
          "f(x) = ax² + 3x + C. Substitusi x = 1 dan x = 2."
        ],
        "working": "Dapat a + C = 2 dan 4a + C = 6. Kurangkan agar 3a = 4, lalu cari C.",
        "target": "Parameter a",
        "expected": "4/3",
        "promptId": "Diketahui f′(x) = 2ax + 3, f(1) = 5, dan f(2) = 12. Tentukan a dan C pada antiturunannya.",
        "hintsEn": [
          "Each given point gives one equation.",
          "Substitute both inputs into f(x) = ax² + 3x + C."
        ],
        "workingEn": "The equations are a + C = 2 and 4a + C = 6. Subtract to get 3a = 4.",
        "answerId": "a = 4/3 dan C = 2/3."
      }
    ],
    "goal": "Memahami C sebagai pergeseran vertikal dan menggunakan titik yang diketahui untuk menentukannya.",
    "teach": "Gambar beberapa kurva F(x) + C dan tunjukkan bahwa gradiennya sama pada x yang sama. Integralkan f′, pilih kurva yang melewati titik, lalu tulis kembali f(x) dengan C yang sudah ditentukan.",
    "interact": "Slider C menggeser satu kurva. Siswa memprediksi ke atas atau ke bawah, lalu menggeser kurva sampai melewati titik yang ditandai.",
    "feedback": "Jika titik dimasukkan ke f′ saat mencari C, sorot bahwa f(1) adalah tinggi kurva, lalu arahkan ke hasil integrasi.",
    "formula": "f(x)=F(x)+C,\\qquad C=f(x_0)-F(x_0)",
    "example": {
      "prompt": "Given dy/dx = 4x and y(2) = 5, find y(x).",
      "steps": [
        "Integrasikan 4x agar y = 2x² + C.",
        "Substitusi kondisi y(2) = 5: 8 + C = 5, sehingga C = −3.",
        "Persamaan kurva y = 2x² − 3. Cek bahwa x = 2 benar-benar memberi y = 5."
      ],
      "promptId": "Diketahui dy/dx = 4x dan y(2) = 5. Tentukan y(x).",
      "stepsEn": [
        "Integrate 4x to get y = 2x² + C.",
        "The point gives 5 = 8 + C, so C = −3.",
        "The curve is y = 2x² − 3. Substituting x = 2 returns y = 5."
      ]
    },
    "titleId": "Menentukan konstanta integrasi",
    "idea": [
      "An antiderivative gives a family of curves. One known point can select the curve that fits.",
      "Antiturunan menghasilkan sekumpulan kurva. Satu titik yang diketahui bisa menentukan kurva yang tepat."
    ],
    "link": [
      "Section 9.1 added an unknown constant. Here a known point tells us what it is.",
      "Di 9.1 kita menambahkan konstanta yang belum diketahui. Sekarang gunakan informasi titik untuk menentukan nilainya."
    ],
    "concept": [
      "Integrate the given derivative to find an expression with C.",
      "A point gives the function’s height at one input. Substitute it into the antiderivative.",
      "Solve for C, write the full equation, and check that it passes through the point."
    ],
    "ind": [
      "Integralkan fungsi gradien untuk mendapat persamaan yang masih memuat C.",
      "Titik yang diketahui memberi tinggi fungsi pada satu nilai x. Masukkan titik itu ke hasil integral.",
      "Hitung C, tulis persamaan lengkap, lalu cek apakah kurva melewati titik tersebut."
    ]
  },
  "9.3": {
    "id": "9.3",
    "title": "Integration of powers of a linear expression",
    "route": "Kelas · contoh singkat",
    "page": 247,
    "practice": [
      {
        "level": "core",
        "prompt": "Find ∫(2x + 1)³ dx.",
        "answer": "(2x + 1)⁴/8 + C.",
        "hints": [
          "Pangkat baru empat dan gradien bagian dalam dua.",
          "Gunakan penyebut 4·2."
        ],
        "working": "Tulis (2x + 1)⁴/8 + C dan cek faktor saat diturunkan.",
        "promptId": "Tentukan ∫(2x + 1)³ dx.",
        "hintsEn": [
          "Use the new power and the inner slope.",
          "The factors in the denominator are 4 and 2."
        ],
        "workingEn": "Write the result and differentiate to check the scale.",
        "answerId": "(2x + 1)⁴/8 + C."
      },
      {
        "level": "challenge",
        "prompt": "Find ∫5/(3x + 1)² dx for x > 0.",
        "answer": "−5/[3(3x + 1)] + C.",
        "hints": [
          "Tulis 5(3x + 1)⁻².",
          "Pangkat baru −1 dan faktor bagian dalam 3."
        ],
        "working": "Penyebut −3 memberi −5/[3(3x + 1)] + C.",
        "promptId": "Tentukan ∫5/(3x + 1)² dx untuk x > 0.",
        "hintsEn": [
          "Rewrite the integrand with a negative power.",
          "Use 5(3x + 1)⁻². The new power is −1 and the inner slope is 3."
        ],
        "workingEn": "Divide by −1 and by 3.",
        "answerId": "−5/[3(3x + 1)] + C."
      },
      {
        "level": "advanced",
        "prompt": "For a > 0, an antiderivative of (ax + 2)⁻² is −1/[4(ax + 2)]. Find a and justify it by differentiating.",
        "answer": "The derivative is (a/4)(ax + 2)⁻², so a = 4.",
        "hints": [
          "Turunkan antiturunan yang diberi sambil membawa a.",
          "Hasil turunannya (a/4)(ax + 2)⁻²."
        ],
        "working": "Samakan koefisien a/4 dengan 1.",
        "target": "Value of a",
        "expected": "4",
        "promptId": "Untuk a > 0, salah satu antiturunan (ax + 2)⁻² adalah −1/[4(ax + 2)]. Tentukan a dan jelaskan dengan mendiferensialkan.",
        "hintsEn": [
          "Differentiate the antiderivative provided.",
          "The result is (a/4)(ax + 2)⁻²."
        ],
        "workingEn": "Match a/4 with the coefficient 1 in the integrand.",
        "answerId": "a = 4."
      }
    ],
    "goal": "Menerapkan reverse chain rule pada (ax + b)ⁿ dan memeriksa faktor skala.",
    "teach": "Turunkan (ax + b)ⁿ⁺¹ untuk melihat dua faktor yang muncul, yaitu n + 1 dan a. Balik keduanya saat mengintegralkan. Gunakan a ≠ 0 dan n ≠ −1 pada domain ekspresi. Pertahankan bracket saat pengecekan.",
    "interact": "Siswa memilih “new power”, “divide by new power”, dan “divide by inner slope”. Ketika satu faktor dilewati, turunan cek memperlihatkan selisih skala.",
    "feedback": "Jika faktor 1/a hilang, tampilkan hasil cek dengan aturan rantai dan minta siswa memperbaiki hanya skala luarnya.",
    "formula": "\\int (ax+b)^n\\,\\mathrm{d}x=\\dfrac{(ax+b)^{n+1}}{a(n+1)}+C\\quad(a\\ne0,\\ n\\ne-1)",
    "example": {
      "prompt": "Find ∫(3x + 2)⁴ dx.",
      "steps": [
        "Pertahankan ekspresi di dalam kurung dan naikkan pangkatnya menjadi lima.",
        "Bagi dengan 5 dari aturan pangkat dan dengan 3 dari turunan bagian dalam.",
        "Jawaban (3x + 2)⁵/15 + C. Saat diturunkan, faktor 5·3 membatalkan 15."
      ],
      "promptId": "Tentukan ∫(3x + 2)⁴ dx.",
      "stepsEn": [
        "Keep the brackets and raise the exponent from 4 to 5.",
        "The new power gives a factor of 5 and the inner derivative gives 3. Divide by both.",
        "The result is (3x + 2)⁵/15 + C. Differentiating cancels 5·3 against 15."
      ]
    },
    "titleId": "Integral pangkat bentuk linear",
    "idea": [
      "Undoing the chain rule means dividing by the inner slope as well as by the new power.",
      "Untuk membalik aturan rantai, bagi dengan gradien fungsi dalam dan pangkat yang baru."
    ],
    "link": [
      "The power rule from 9.1 still applies. Use the chain rule from 7.2 to account for the extra factor.",
      "Aturan pangkat dari 9.1 tetap dipakai. Gunakan kembali aturan rantai di 7.2 untuk menangani faktor tambahannya."
    ],
    "concept": [
      "Leave the linear expression inside the brackets.",
      "Raise the power by one. Divide by that new power and by the inner slope a.",
      "Differentiate the answer to see both factors cancel."
    ],
    "ind": [
      "Pertahankan ekspresi linear di dalam kurung.",
      "Naikkan pangkat satu. Bagi dengan pangkat baru dan gradien fungsi dalam, yaitu a.",
      "Turunkan kembali jawabannya untuk melihat kedua faktor itu saling menghapus."
    ]
  },
  "9.4": {
    "id": "9.4",
    "title": "Further indefinite integration",
    "route": "Review mandiri · soal “hence”",
    "page": 249,
    "practice": [
      {
        "level": "core",
        "prompt": "Differentiate (1 + x²)³. Hence find ∫x(1 + x²)² dx.",
        "answer": "Derivative 6x(1 + x²)². Integral (1 + x²)³/6 + C.",
        "hints": [
          "Kerjakan bagian turunan dulu; hasilnya menentukan bentuk integral.",
          "d[(1 + x²)³]/dx = 6x(1 + x²)²."
        ],
        "working": "Integran meminta x, sehingga kalikan antiturunan dasar dengan 1/6.",
        "promptId": "Tentukan turunan (1 + x²)³. Gunakan hasilnya untuk mencari ∫x(1 + x²)² dx.",
        "hintsEn": [
          "The derivative from the first part suggests the form of the answer.",
          "The derivative is 6x(1 + x²)²."
        ],
        "workingEn": "The integrand needs x instead of 6x, so scale the antiderivative by 1/6.",
        "answerId": "Turunannya 6x(1 + x²)². Integral: (1 + x²)³/6 + C."
      },
      {
        "level": "challenge",
        "prompt": "Differentiate (2x² + 1)⁵. Hence find ∫3x(2x² + 1)⁴ dx.",
        "answer": "Derivative 20x(2x² + 1)⁴. Integral 3(2x² + 1)⁵/20 + C.",
        "hints": [
          "Bandingkan faktor luar pada kedua bagian.",
          "Turunannya 20x(2x² + 1)⁴, integran-nya 3x(2x² + 1)⁴."
        ],
        "working": "Kalikan 20x dengan 3/20 agar menjadi 3x. Maka antiturunan memakai skala 3/20.",
        "target": "Multiplier of (2x² + 1)⁵",
        "expected": "3/20",
        "promptId": "Tentukan turunan (2x² + 1)⁵. Gunakan hasilnya untuk mencari ∫3x(2x² + 1)⁴ dx.",
        "hintsEn": [
          "Compare the coefficients outside the matching brackets.",
          "The derivative contains 20x. The integrand contains 3x."
        ],
        "workingEn": "Multiply the antiderivative by 3/20 to get the required coefficient.",
        "answerId": "Turunannya 20x(2x² + 1)⁴. Integral: 3(2x² + 1)⁵/20 + C."
      },
      {
        "level": "advanced",
        "prompt": "Find ∫(4x − 1)(2x² − x + 3)⁻² dx and verify your answer.",
        "answer": "−1/(2x² − x + 3) + C. Its derivative contains the required factor 4x − 1.",
        "hints": [
          "Turunan 2x² − x + 3 sudah terlihat pada integran.",
          "Untuk u = 2x² − x + 3, turunan −u⁻¹ memberi u⁻²u′."
        ],
        "working": "Gunakan −1/(2x² − x + 3) + C. Diferensiasi memberi faktor 4x − 1.",
        "promptId": "Tentukan ∫(4x − 1)(2x² − x + 3)⁻² dx dan periksa jawabannya.",
        "hintsEn": [
          "Look for the derivative of the bracket in the integrand.",
          "For u = 2x² − x + 3, differentiating −1/u gives u⁻²u′."
        ],
        "workingEn": "Check that differentiating −1/(2x² − x + 3) returns the factor 4x − 1.",
        "answerId": "−1/(2x² − x + 3) + C."
      }
    ],
    "goal": "Menggunakan turunan ekspresi yang sudah diberikan sebagai petunjuk bentuk antiderivative.",
    "teach": "Untuk bagian (a), tandai inner expression dan cari turunannya. Untuk bagian (b), sejajarkan hasil (a) dengan integrand. Tentukan faktor pengali yang dibutuhkan dan cek hasil dengan menurunkan kembali.",
    "interact": "Sorot bracket dan faktor di luarnya secara terpisah. Siswa pilih faktor yang menyamakan derivatif hasil (a) dengan integrand pada (b).",
    "feedback": "Jika bagian (a) diulang tanpa mengubah skala, tanyakan “What do you multiply 20x by to get 3x?”",
    "formula": "\\frac{\\mathrm{d}}{\\mathrm{d}x}[g(x)]^n=n[g(x)]^{n-1}g'(x)",
    "example": {
      "prompt": "Differentiate (x² + 3)⁵, then find ∫x(x² + 3)⁴ dx.",
      "steps": [
        "Gunakan aturan rantai pada (x² + 3)⁵. Turunannya 5(x² + 3)⁴·2x.",
        "Bandingkan 10x(x² + 3)⁴ dengan integran. Kita perlu tepat sepersepuluh hasil itu.",
        "Jadi integralnya (x² + 3)⁵/10 + C. Diferensiasi mengembalikan faktor x."
      ],
      "promptId": "Tentukan turunan (x² + 3)⁵. Gunakan hasilnya untuk mencari ∫x(x² + 3)⁴ dx.",
      "stepsEn": [
        "The chain rule gives 5(x² + 3)⁴·2x.",
        "The desired integrand has x where the derivative has 10x. Multiply the antiderivative by 1/10.",
        "The answer is (x² + 3)⁵/10 + C. Check the outside factor by differentiating."
      ]
    },
    "titleId": "Integral tak tentu lanjutan",
    "idea": [
      "When the integrand contains an inside function and its derivative, a known derivative can guide the integration.",
      "Jika integran memuat fungsi dalam beserta turunannya, gunakan hasil turunan yang diketahui sebagai petunjuk."
    ],
    "link": [
      "In 9.3 the inside derivative was constant. With a nonlinear inside, look for its derivative as a factor in the integrand.",
      "Di 9.3, turunan fungsi dalam berupa konstanta. Jika fungsi dalamnya tidak linear, cari turunannya sebagai faktor pada integran."
    ],
    "concept": [
      "Identify the bracket and differentiate a likely antiderivative.",
      "Line up that derivative with the integrand and compare the factor outside the bracket.",
      "Adjust the numerical multiplier. Then differentiate the result as a check."
    ],
    "ind": [
      "Kenali bagian dalam kurung dan turunkan kandidat antiturunannya.",
      "Bandingkan hasil turunan dengan integran. Amati faktor yang berada di luar kurung.",
      "Sesuaikan pengalinya, lalu periksa hasil dengan menurunkannya kembali."
    ]
  },
  "9.5": {
    "id": "9.5",
    "title": "Definite integration",
    "route": "Kelas · dasar untuk area",
    "page": 250,
    "practice": [
      {
        "level": "core",
        "prompt": "Evaluate ∫₀²(3x² + 1) dx.",
        "answer": "10.",
        "hints": [
          "Cari antiturunan lalu evaluasi dua titik ujung.",
          "F(x) = x³ + x."
        ],
        "working": "F(2) = 10 dan F(0) = 0. Selisihnya 10.",
        "target": "Value of the integral",
        "expected": "10",
        "promptId": "Hitung ∫₀²(3x² + 1) dx.",
        "hintsEn": [
          "Find an antiderivative, then evaluate both bounds.",
          "Use F(x) = x³ + x."
        ],
        "workingEn": "At the endpoints F(2) = 10 and F(0) = 0. Take the difference.",
        "answerId": "10."
      },
      {
        "level": "challenge",
        "prompt": "Find the exact value of ∫₀²√(2x + 5) dx.",
        "answer": "(27 − 5√5)/3.",
        "hints": [
          "Pertahankan bentuk akar untuk jawaban eksak.",
          "F(x) = (2x + 5)³ᐟ²/3."
        ],
        "working": "Di x = 2, pembilang 9³ᐟ² = 27. Di x = 0, pembilang 5³ᐟ² = 5√5.",
        "target": "Exact value (sqrt allowed)",
        "expected": "(27-5*sqrt(5))/3",
        "promptId": "Tentukan nilai eksak ∫₀²√(2x + 5) dx.",
        "hintsEn": [
          "Keep the radical in exact form.",
          "An antiderivative is (2x + 5)³ᐟ²/3."
        ],
        "workingEn": "At x = 2 the numerator is 27. At x = 0 it is 5√5.",
        "answerId": "(27 − 5√5)/3."
      },
      {
        "level": "advanced",
        "prompt": "Given b > 1 and ∫₁ᵇ2x dx = 15, find b.",
        "answer": "b² − 1 = 15 and b > 1, so b = 4.",
        "hints": [
          "Letakkan b di tempat batas atas.",
          "F(x) = x² sehingga hasilnya b² − 1."
        ],
        "working": "b² = 16. Pilih akar positif yang memenuhi b > 1.",
        "target": "Upper bound b",
        "expected": "4",
        "promptId": "Diketahui b > 1 dan ∫₁ᵇ2x dx = 15. Tentukan b.",
        "hintsEn": [
          "The unknown is the upper bound.",
          "With F(x) = x², the integral is b² − 1."
        ],
        "workingEn": "Solve b² = 16, then keep the root that satisfies b > 1.",
        "answerId": "b = 4."
      }
    ],
    "goal": "Menyusun F(b) − F(a) dengan urutan batas dan tanda yang benar.",
    "teach": "Pisahkan langkah: cari F, evaluasi di batas atas, evaluasi di batas bawah, dan kurangkan dengan bracket. Tunjukkan bahwa konstanta yang sama saling hapus. Gunakan satu contoh dengan nilai F(a) yang negatif.",
    "interact": "Siswa isi tiga slot “upper”, “lower”, “difference”. Setelah mengisi kedua nilai, UI menampilkan format pengurangan dengan bracket di sekitar nilai kedua.",
    "feedback": "Jika batas tertukar, arahkan siswa membaca posisi batas pada simbol integral sebelum mengecek aritmetika.",
    "formula": "\\int_a^b f(x)\\,\\mathrm{d}x=[F(x)]_a^b=F(b)-F(a)",
    "example": {
      "prompt": "Evaluate ∫ from 1 to 3 of 2x dx.",
      "steps": [
        "Ambil satu antiturunan F(x) = x².",
        "Evaluasi di dua batas: F(3) = 9 dan F(1) = 1.",
        "Kurangkan dalam urutan atas lalu bawah. Nilainya 9 − 1 = 8."
      ],
      "promptId": "Hitung ∫₁³ 2x dx.",
      "stepsEn": [
        "Take the antiderivative F(x) = x².",
        "Evaluate it at each bound: F(3) = 9 and F(1) = 1.",
        "Subtract the lower-bound value from the upper-bound value. The result is 8."
      ]
    },
    "titleId": "Integral tentu",
    "idea": [
      "A definite integral compares values of an antiderivative at two bounds. The order of the subtraction matters.",
      "Integral tentu memakai nilai antiturunan di dua batas. Urutan pengurangannya penting."
    ],
    "link": [
      "The previous topics found antiderivatives. Here use one antiderivative to evaluate accumulation over an interval.",
      "Materi sebelumnya mencari antiturunan. Sekarang gunakan antiturunan untuk menghitung akumulasi pada suatu interval."
    ],
    "concept": [
      "Find any antiderivative F of the integrand.",
      "Evaluate F at each bound separately. Subtract the value at the lower bound from the value at the upper bound.",
      "The same C appears in both values and cancels."
    ],
    "ind": [
      "Cari salah satu antiturunan F dari integran.",
      "Hitung F di masing-masing batas. Kurangi nilai di batas atas dengan nilai di batas bawah.",
      "Konstanta C yang sama muncul di kedua nilai sehingga saling menghapus."
    ]
  },
  "9.6": {
    "id": "9.6",
    "title": "Area under a curve",
    "route": "Kelas · visual inti",
    "page": 253,
    "practice": [
      {
        "level": "core",
        "prompt": "Find the area bounded by y = x + 1, the x-axis, x = 0 and x = 2.",
        "answer": "4 square units.",
        "hints": [
          "Cek dulu posisi grafik terhadap sumbu.",
          "x + 1 positif pada interval [0, 2]."
        ],
        "working": "Integralkan x + 1 dari 0 sampai 2: [x²/2 + x] memberi 4.",
        "target": "Area",
        "expected": "4",
        "promptId": "Hitung luas daerah yang dibatasi y = x + 1, sumbu-x, x = 0, dan x = 2.",
        "hintsEn": [
          "Check the curve’s position relative to the axis.",
          "The curve is above the axis throughout [0, 2]."
        ],
        "workingEn": "Integrate x + 1 on [0, 2], using x²/2 + x.",
        "answerId": "4 satuan luas."
      },
      {
        "level": "challenge",
        "prompt": "For y = x − 1 on [0, 2], find the signed integral and the total area between the line and the x-axis.",
        "answer": "Signed integral 0. Total area 1.",
        "hints": [
          "Cari lokasi perubahan tanda sebelum menjumlah.",
          "Garis menyilang di x = 1. Dua daerahnya segitiga kongruen."
        ],
        "working": "Masing-masing luas 1/2. Integral bertanda −1/2 + 1/2; area 1/2 + 1/2.",
        "target": "Total geometric area",
        "expected": "1",
        "promptId": "Untuk y = x − 1 pada [0, 2], tentukan integral bertanda dan luas total terhadap sumbu-x.",
        "hintsEn": [
          "Find where the curve changes sign.",
          "It crosses at x = 1 and forms two equal triangles."
        ],
        "workingEn": "Both have area 1/2. For the integral, use −1/2 + 1/2. For total area, add both magnitudes.",
        "answerId": "Integral bertanda 0. Luas total 1."
      },
      {
        "level": "advanced",
        "prompt": "Find the area between y = 2√x and the y-axis for 1 ≤ y ≤ 3.",
        "answer": "x = y²/4. Integrating this width with respect to y gives 13/6.",
        "hints": [
          "Batas diberikan dalam y. Bayangkan irisan horizontal.",
          "Ubah y = 2√x menjadi x = y²/4."
        ],
        "working": "Lebar dari sumbu-y ke kurva y²/4. Integralkan dari y = 1 sampai y = 3.",
        "target": "Area",
        "expected": "13/6",
        "promptId": "Tentukan luas antara y = 2√x dan sumbu-y pada 1 ≤ y ≤ 3.",
        "hintsEn": [
          "The bounds are given in y. Use a horizontal slice.",
          "Rewrite the curve as x = y²/4."
        ],
        "workingEn": "The width from the y-axis is y²/4. Integrate from y = 1 to y = 3.",
        "answerId": "13/6 satuan luas."
      }
    ],
    "goal": "Menerjemahkan luas geometris ke integral dengan tanda dan arah irisan yang sesuai.",
    "teach": "Gunakan y = x − 1 pada [0, 2]. Tunjukkan dua bagian yang setara luasnya tetapi berlawanan kontribusinya pada integral bertanda. Untuk luas geometris, pecah di x = 1. Pada contoh terhadap y, gunakan lebar horizontal.",
    "interact": "Siswa arsiri kedua bagian dan memilih “signed integral” atau “geometric area”. Diagram menjaga besar daerah yang sama dan mengganti cara kontribusinya dijumlahkan.",
    "feedback": "Jika siswa mengambil nilai mutlak setelah seluruh integral, tunjukkan dua kontribusi yang sudah saling hapus. Minta mereka menghitung luas tiap bagian.",
    "formula": "I=\\int_a^b f(x)\\,\\mathrm{d}x\\qquad A=\\int_a^b \\lvert f(x)\\rvert\\,\\mathrm{d}x",
    "example": {
      "prompt": "For y = x − 2 on [0, 4], find the signed integral and the total area between the line and the x-axis.",
      "steps": [
        "Selesaikan x − 2 = 0. Pecah di x = 2. Segitiga kiri di bawah sumbu, sedangkan segitiga kanan di atas sumbu.",
        "Setiap segitiga memiliki alas 2 dan tinggi 2, sehingga masing-masing luasnya 2. Kontribusi bertandanya −2 dan +2.",
        "Integral bertanda ⟦(-2)+2=0⟧. Luas geometris ⟦2+2=4⟧ satuan persegi. Kedua daerah tetap memiliki luas walaupun integralnya nol."
      ],
      "promptId": "Untuk y = x − 2 pada [0, 4], hitung integral bertanda dan luas total terhadap sumbu-x.",
      "stepsEn": [
        "Solve x − 2 = 0. Split at x = 2. The left triangle is below the axis and the right triangle is above it.",
        "Each triangle has base 2 and height 2, so each has area 2. The signed contributions are −2 and +2.",
        "The signed integral is ⟦(-2)+2=0⟧. The geometric area is ⟦2+2=4⟧ square units. Both shaded regions are still there when the integral is zero."
      ]
    },
    "titleId": "Luas antara kurva dan sumbu",
    "idea": [
      "For the same shaded region, a definite integral gives a signed total. Geometric area measures the size of the region.",
      "Untuk daerah arsiran yang sama, integral tentu menghitung total bertanda. Luas geometris mengukur besar daerahnya."
    ],
    "link": [
      "In 9.5, F(b) − F(a) gave the value of an integral. Before calling that value an area, check where the graph lies relative to the x-axis.",
      "Di 9.5, F(b) − F(a) memberi nilai integral. Sebelum memakai nilai itu sebagai luas, periksa letak kurva terhadap sumbu-x."
    ],
    "concept": [
      "Mark the bounds and split the interval where the graph crosses the x-axis. The graph has one sign on each resulting piece.",
      "For a signed integral, add the contributions as they are. Above the axis counts positive. Below the axis counts negative.",
      "For geometric area, take the magnitude of each piece before adding. Taking the absolute value of the final total can miss pieces that already cancelled."
    ],
    "ind": [
      "Tandai batasnya dan pecah interval di titik potong sumbu-x tempat tanda berubah. Pada tiap bagian, tanda y tetap sama.",
      "Untuk integral bertanda, jumlahkan kontribusi sesuai tandanya. Di atas sumbu, y positif. Di bawah sumbu, y negatif.",
      "Untuk luas geometris, ambil nilai mutlak tiap bagian sebelum menjumlahkan. Jika nilai mutlak baru diambil di akhir, bagian yang sudah saling menghapus akan hilang."
    ]
  },
  "9.7": {
    "id": "9.7",
    "title": "Area bounded by a curve and a line or two curves",
    "route": "Kelas · soal utama",
    "page": 260,
    "practice": [
      {
        "level": "core",
        "prompt": "Find the area between y = 3 − x and y = x + 1 for 0 ≤ x ≤ 1.",
        "answer": "Integral of 2 − 2x gives 1.",
        "hints": [
          "Bandingkan kedua garis di dalam interval.",
          "Pada x = 1/2, 3 − x di atas x + 1."
        ],
        "working": "Tinggi irisan 2 − 2x. Integral dari 0 sampai 1 memberi 1.",
        "target": "Area",
        "expected": "1",
        "promptId": "Tentukan luas antara y = 3 − x dan y = x + 1 pada 0 ≤ x ≤ 1.",
        "hintsEn": [
          "Compare the heights at an interior x-value.",
          "At x = 1/2, the line y = 3 − x is higher."
        ],
        "workingEn": "The height is 2 − 2x. Integrate it from x = 0 to x = 1.",
        "answerId": "1 satuan luas."
      },
      {
        "level": "challenge",
        "prompt": "Find the exact area enclosed by y = 4 − x² and y = x + 2.",
        "answer": "Intersections at x = −2 and 1. Integrate 2 − x − x² to get 9/2.",
        "hints": [
          "Cari titik potong sebelum menulis batas.",
          "4 − x² = x + 2 memberi (x + 2)(x − 1) = 0."
        ],
        "working": "Pada x = 0 parabola di atas. Evaluasi integral 2 − x − x² pada [−2, 1].",
        "target": "Exact area",
        "expected": "9/2",
        "promptId": "Tentukan luas eksak daerah yang dibatasi y = 4 − x² dan y = x + 2.",
        "hintsEn": [
          "Find the intersections before setting the limits.",
          "Equate the functions to get (x + 2)(x − 1) = 0."
        ],
        "workingEn": "At x = 0 the parabola is above the line. Integrate 2 − x − x² on [−2, 1].",
        "answerId": "9/2 satuan luas."
      },
      {
        "level": "advanced",
        "prompt": "Find the area enclosed by y = x², its tangent at x = 1, and the y-axis.",
        "answer": "Tangent y = 2x − 1. Integrate (x − 1)² from 0 to 1 to get 1/3.",
        "hints": [
          "Temukan garis singgung terlebih dahulu.",
          "Di x = 1, titik (1,1) dan gradien 2 memberi y = 2x − 1."
        ],
        "working": "Daerah antara x = 0 dan 1 punya tinggi x² − (2x − 1) = (x − 1)², integralnya 1/3.",
        "target": "Area",
        "expected": "1/3",
        "promptId": "Tentukan luas daerah yang dibatasi y = x², garis singgungnya di x = 1, dan sumbu-y.",
        "hintsEn": [
          "Find the tangent before building the region.",
          "Use contact point (1, 1) and slope 2 to get y = 2x − 1."
        ],
        "workingEn": "The strip height is x² − (2x − 1) = (x − 1)². Integrate from 0 to 1.",
        "answerId": "1/3 satuan luas."
      }
    ],
    "goal": "Menentukan daerah tertutup, titik potong, dan tinggi irisan sebelum menghitung luas.",
    "teach": "Sketsa dua grafik. Cari titik potong dengan menyamakan persamaan. Pilih satu x di interior untuk menentukan grafik atas dan bawah pada interval itu. Pecah interval jika urutannya berubah. Tulis batas dan integrand sebelum evaluasi.",
    "interact": "Siswa klik daerah dan pilih “top” serta “bottom”. Strip vertikal di dalam daerah menunjukkan tinggi sebagai selisih dua nilai y, tanpa membuka hasil luas.",
    "feedback": "Untuk integran yang terbalik, minta siswa memilih satu irisan di tengah daerah dan mencatat nilai y yang lebih tinggi.",
    "formula": "A=\\int_a^b\\bigl[y_{\\mathrm{top}}(x)-y_{\\mathrm{bottom}}(x)\\bigr]\\,\\mathrm{d}x",
    "example": {
      "prompt": "Find the area bounded by y = 4x and y = x².",
      "steps": [
        "Samakan 4x = x². Akar 0 dan 4 menjadi batas.",
        "Pada x = 2, 4x = 8 dan x² = 4. Garis berada di atas di interval itu.",
        "Integrasikan 4x − x² dari 0 sampai 4. Hasilnya 32/3 satuan luas."
      ],
      "promptId": "Tentukan luas daerah yang dibatasi y = 4x dan y = x².",
      "stepsEn": [
        "Set 4x = x². Its roots give the bounds x = 0 and x = 4.",
        "At x = 2, the line has height 8 and the parabola has height 4. This identifies the line as the upper boundary.",
        "Integrate 4x − x² over [0, 4]. The area is 32/3 square units."
      ]
    },
    "titleId": "Luas antara dua grafik",
    "idea": [
      "An area is built by adding thin strips. For vertical strips, each height is the upper y-value minus the lower one.",
      "Luas dapat dibayangkan sebagai kumpulan irisan tipis. Tinggi tiap irisan vertikal adalah nilai y di atas dikurangi nilai y di bawah."
    ],
    "link": [
      "In 9.6 one boundary was an axis. Replace that axis by a second graph and measure the gap between the two.",
      "Di 9.6, salah satu batasnya adalah sumbu. Sekarang ganti sumbu dengan grafik kedua dan ukur jarak antargrafik."
    ],
    "concept": [
      "Sketch or inspect the region and find its boundaries. Intersections often give the limits.",
      "Pick an interior x-value to identify the top and bottom graphs. Split the interval if the order changes.",
      "Use top minus bottom on each interval. Even if both graphs lie below the x-axis, the difference between the upper and lower y-values is positive."
    ],
    "ind": [
      "Sketsakan daerah dan cari batasnya. Titik potong sering menjadi batas integral.",
      "Ambil satu nilai x di dalam daerah untuk mengenali grafik atas dan bawah. Pecah interval jika urutannya berubah.",
      "Di tiap interval, integralkan nilai y atas dikurangi nilai y bawah. Selisih ini tetap positif jika kedua grafik berada di bawah sumbu-x."
    ]
  },
  "9.8": {
    "id": "9.8",
    "title": "Improper integrals",
    "route": "Kelas · demo singkat",
    "page": 264,
    "practice": [
      {
        "level": "core",
        "prompt": "Rewrite ∫₁^∞ x⁻² dx using a limit and a finite upper bound.",
        "answer": "⟦\\displaystyle\\lim_{b\\to\\infty}\\int_1^b x^{-2}\\,\\mathrm{d}x⟧.",
        "hints": [
          "∞ menandakan proses menuju tak hingga.",
          "Gunakan batas atas b yang berhingga."
        ],
        "working": "Taruh limit b → ∞ di depan definite integral dari 1 sampai b.",
        "promptId": "Tulis ulang ∫₁^∞ x⁻² dx menggunakan limit dan batas atas berhingga.",
        "hintsEn": [
          "Think of infinity as a direction in which the bound moves.",
          "Use a finite upper bound b."
        ],
        "workingEn": "Put the limit as b approaches infinity in front of the definite integral.",
        "answerId": "⟦\\displaystyle\\lim_{b\\to\\infty}\\int_1^b x^{-2}\\,\\mathrm{d}x⟧."
      },
      {
        "level": "challenge",
        "prompt": "Evaluate the improper integral ∫₀⁴x⁻¹ᐟ² dx.",
        "answer": "lim as ε → 0⁺ of (4 − 2√ε), which equals 4.",
        "hints": [
          "Batas bawah 0 perlu didekati dari kanan.",
          "Gunakan ε > 0 dan F(x) = 2√x."
        ],
        "working": "Integral berhingga 4 − 2√ε. Ambil limit ε → 0⁺.",
        "target": "Value of the integral",
        "expected": "4",
        "promptId": "Hitung integral tak wajar ∫₀⁴x⁻¹ᐟ² dx.",
        "hintsEn": [
          "Approach the lower endpoint from the right.",
          "Use ε > 0 and antiderivative F(x) = 2√x."
        ],
        "workingEn": "The finite integral is 4 − 2√ε. Take the limit as ε approaches 0 from above.",
        "answerId": "4."
      },
      {
        "level": "advanced",
        "prompt": "Compare ∫₁^∞ x⁻³ᐟ² dx with ∫₁^∞ x⁻¹ᐟ² dx. State which converges and justify both results.",
        "answer": "The first tends to 2. The second has partial integral 2√b − 2, which grows without bound.",
        "hints": [
          "Bandingkan perilaku antiturunan ketika b membesar.",
          "Untuk pangkat −3/2 dapat −2/√x. Untuk −1/2 dapat 2√x."
        ],
        "working": "Pada [1, b], hasil pertama adalah 2 − 2/√b, yang mendekati 2. Hasil kedua adalah 2√b − 2, yang bertambah tanpa batas.",
        "target": "Value of the convergent integral",
        "expected": "2",
        "promptId": "Bandingkan ∫₁^∞ x⁻³ᐟ² dx dan ∫₁^∞ x⁻¹ᐟ² dx. Tentukan mana yang konvergen dan jelaskan kedua hasilnya.",
        "hintsEn": [
          "Compare how the two antiderivatives behave as b increases.",
          "The antiderivatives are −2/√x and 2√x."
        ],
        "workingEn": "Over [1, b] the first is 2 − 2/√b, which tends to 2. The other equals 2√b − 2 and grows without bound.",
        "answerId": "Integral pertama konvergen ke 2. Integral kedua divergen."
      }
    ],
    "goal": "Menulis batas sementara dan menjelaskan apa yang terjadi saat batas itu mendekati endpoint.",
    "teach": "Pisahkan dua kasus: batas atas tak hingga dan integrand yang tak terdefinisi di endpoint. Gunakan b yang menuju ∞ atau ε yang menuju 0 dari kanan. Evaluasi integral berhingga dulu, lalu baca limit dari ekspresi yang diperoleh.",
    "interact": "Slider membuat b makin besar atau ε makin kecil. Siswa prediksi apakah total mendekati angka tetap. Sesudah itu tampilkan bentuk simbolik untuk menjelaskan perilakunya.",
    "feedback": "Jika ∞ dimasukkan seperti bilangan biasa, ganti ujungnya dengan b dan minta siswa menulis nilai integral untuk suatu b berhingga.",
    "formula": "\\int_1^\\infty f(x)\\,\\mathrm{d}x=\\lim_{b\\to\\infty}\\int_1^b f(x)\\,\\mathrm{d}x",
    "example": {
      "prompt": "Evaluate ∫ from 1 to ∞ of x⁻² dx.",
      "steps": [
        "Ganti ∞ dengan batas sementara b yang berhingga.",
        "Integralkan x⁻² dari 1 ke b. Hasilnya 1 − 1/b.",
        "Saat b → ∞, 1/b → 0. Integral improper konvergen ke 1."
      ],
      "promptId": "Hitung ∫₁^∞ x⁻² dx.",
      "stepsEn": [
        "Replace infinity with a finite upper bound b.",
        "The antiderivative is −1/x, giving 1 − 1/b on the finite interval.",
        "As b approaches infinity, 1/b approaches zero, so the improper integral equals 1."
      ]
    },
    "titleId": "Integral tak wajar",
    "idea": [
      "An infinite or undefined endpoint can be approached by finite integrals. The answer depends on their limiting behaviour.",
      "Batas tak hingga atau titik yang tidak terdefinisi bisa didekati lewat integral berhingga. Jawabannya ditentukan oleh perilaku limitnya."
    ],
    "link": [
      "The bounded regions you integrated earlier had ordinary endpoints. Now move a safe endpoint toward a boundary where direct evaluation fails.",
      "Daerah sebelumnya memiliki batas yang bisa langsung dievaluasi. Sekarang gunakan batas sementara untuk mendekati batas yang bermasalah."
    ],
    "concept": [
      "Replace an infinite upper bound by a finite b. If an integrand is undefined at a left endpoint, use a temporary bound to its right.",
      "Evaluate the finite integral first.",
      "Take the limit. If it approaches a finite number, the improper integral converges."
    ],
    "ind": [
      "Ganti batas atas tak hingga dengan b yang berhingga. Jika integran tidak terdefinisi di batas kiri, mulai dari titik sementara di kanannya.",
      "Hitung integral berhingga terlebih dahulu.",
      "Ambil limitnya. Integral tak wajar konvergen jika limitnya merupakan bilangan berhingga."
    ]
  },
  "9.9": {
    "id": "9.9",
    "title": "Volumes of revolution",
    "route": "Kelas · demo sumbu dan radius",
    "page": 268,
    "practice": [
      {
        "level": "core",
        "prompt": "Rotate the region under y = x on 0 ≤ x ≤ 2 about the x-axis. Find the volume.",
        "answer": "8π/3 cubic units.",
        "hints": [
          "Jarak vertikal ke sumbu-x adalah radius.",
          "Untuk garis y = x, luas disk di posisi x adalah πx²."
        ],
        "working": "Integralkan πx² dari 0 sampai 2.",
        "target": "Exact volume",
        "expected": "8*pi/3",
        "promptId": "Daerah di bawah y = x pada 0 ≤ x ≤ 2 diputar terhadap sumbu-x. Tentukan volumenya.",
        "hintsEn": [
          "The radius is the vertical distance to the x-axis.",
          "At position x, the cross-section has area πx²."
        ],
        "workingEn": "Integrate πx² from 0 to 2.",
        "answerId": "8π/3 satuan volume."
      },
      {
        "level": "challenge",
        "prompt": "Rotate the region between x = √(y + 1) and the y-axis for 0 ≤ y ≤ 3 about the y-axis. Find the volume.",
        "answer": "π times the integral of y + 1 from 0 to 3, giving 15π/2.",
        "hints": [
          "Rotasi sekitar y-axis memakai irisan horizontal.",
          "R = x = √(y + 1). Radius dalam nol."
        ],
        "working": "Luas disk π(y + 1). Integralkan dari y = 0 sampai y = 3.",
        "target": "Exact volume",
        "expected": "15*pi/2",
        "promptId": "Daerah antara x = √(y + 1) dan sumbu-y pada 0 ≤ y ≤ 3 diputar terhadap sumbu-y. Tentukan volumenya.",
        "hintsEn": [
          "Use horizontal strips for rotation about the y-axis.",
          "The outer radius is √(y + 1) and the inner radius is zero."
        ],
        "workingEn": "Integrate the area π(y + 1) with respect to y from 0 to 3.",
        "answerId": "15π/2 satuan volume."
      },
      {
        "level": "advanced",
        "prompt": "Rotate the region between y = 5 − x² and y = 1 for 0 ≤ x ≤ 2 about the x-axis. Find the volume in terms of π.",
        "answer": "Integrand is π[(5 − x²)² − 1]. The volume is 416π/15.",
        "hints": [
          "Daerah terpisah dari sumbu-x, jadi ada lubang.",
          "Jari-jari luar 5 − x² dan jari-jari dalam 1."
        ],
        "working": "Kembangkan R² − r² = 24 − 10x² + x⁴. Integralkan di [0, 2] lalu kalikan π.",
        "target": "Exact volume",
        "expected": "416*pi/15",
        "promptId": "Daerah antara y = 5 − x² dan y = 1 pada 0 ≤ x ≤ 2 diputar terhadap sumbu-x. Nyatakan volumenya dalam π.",
        "hintsEn": [
          "The gap above the axis makes a washer.",
          "The outer radius is 5 − x² and the inner radius is 1."
        ],
        "workingEn": "Expand R² − r² as 24 − 10x² + x⁴. Integrate on [0, 2] and multiply by π.",
        "answerId": "416π/15 satuan volume."
      }
    ],
    "goal": "Memilih arah irisan dan radius yang benar untuk disk atau washer tentang sumbu koordinat.",
    "teach": "Putar satu strip tegak lurus sumbu rotasi. Untuk sumbu-x, gunakan dx dan radius vertikal. Untuk sumbu-y, gunakan dy dan radius horizontal. Jika daerah punya celah dari sumbu, gunakan luas irisan π(R² − r²).",
    "interact": "Tombol “Rotate about x” dan “Rotate about y” mengganti arah strip. Siswa tandai radius dari sumbu ke batas terjauh dan, bila ada, paling dekat sebelum mensimulasikan satu irisan.",
    "feedback": "Jika siswa memilih tinggi daerah sebagai satu radius washer, minta mereka mengukur dua jarak terpisah dari sumbu putar.",
    "formula": "A_{\\mathrm{slice}}=\\pi(R^2-r^2),\\qquad V=\\int_a^b A_{\\mathrm{slice}}\\,\\mathrm{d}u\\quad(u=x\\text{ or }u=y)",
    "example": {
      "prompt": "Rotate the region below y = √x from x = 0 to 4 about the x-axis. Find the volume.",
      "steps": [
        "Irisan vertikal berputar terhadap sumbu-x. Radius luarnya √x dan radius dalamnya 0.",
        "Luas disk π(√x)² = πx. Jumlahkan disk terhadap x dari 0 ke 4.",
        "V = π[x²/2] dari 0 ke 4 = 8π satuan volume."
      ],
      "promptId": "Daerah di bawah y = √x pada 0 ≤ x ≤ 4 diputar terhadap sumbu-x. Tentukan volumenya.",
      "stepsEn": [
        "A vertical strip rotates around the x-axis. Its outer radius is √x and its inner radius is zero.",
        "The disk area is π(√x)² = πx. Integrate it over x from 0 to 4.",
        "The volume is 8π cubic units."
      ]
    },
    "titleId": "Volume benda putar",
    "idea": [
      "A full turn of a single strip makes one cross-section. The volume comes from adding all those cross-sections along the rotation axis.",
      "Satu irisan yang diputar penuh membentuk satu penampang. Volume didapat dengan menjumlahkan semua penampang sepanjang sumbu putar."
    ],
    "link": [
      "In 9.7, each strip contributed a height to the area. Here each strip becomes a disk or a washer. Its cross-sectional area is what you integrate.",
      "Di 9.7, luas didapat dari tinggi tiap irisan. Di sini, tiap irisan menjadi cakram atau cincin. Yang diintegralkan adalah luas penampangnya."
    ],
    "concept": [
      "Locate the rotation axis. Use a vertical strip for the x-axis and a horizontal strip for the y-axis, so each strip is perpendicular to the axis.",
      "Measure both radii from the rotation axis. The farther end gives R and the closer end gives r. If the strip meets the axis at an end, r = 0 and the section is a solid disk.",
      "A strip separated from the axis sweeps out a washer. Subtract the missing disk from the outer disk. Integrate that area over x for the x-axis or over y for the y-axis."
    ],
    "ind": [
      "Tentukan sumbu putarnya dulu. Untuk sumbu-x, ambil irisan vertikal. Untuk sumbu-y, ambil irisan horizontal. Irisannya harus tegak lurus sumbu putar.",
      "Ukur kedua jari-jari dari sumbu putar. Ujung yang lebih jauh memberi R, dan ujung yang lebih dekat memberi r. Jika ujung irisan menyentuh sumbu, r = 0 dan penampangnya berupa cakram penuh.",
      "Jika ada jarak antara irisan dan sumbu, penampangnya berbentuk cincin. Kurangi luas cakram luar dengan luas lubangnya. Integralkan terhadap x untuk sumbu-x atau terhadap y untuk sumbu-y."
    ]
  }
};
