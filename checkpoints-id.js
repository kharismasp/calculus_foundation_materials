
(() => {
  const localized = {
    7:[
      ['Tentukan turunan 4x⁵ − 3x + 1.',['20x⁴ − 3','Gunakan aturan pangkat pada tiap suku. Turunan 1 adalah nol.']],
      ['Tentukan turunan 6/x² untuk x ≠ 0.',['−12/x³','Tulis sebagai 6x⁻², lalu kalikan koefisien dengan −2.']],
      ['Tentukan turunan (3x − 2)⁴.',['12(3x − 2)³','Turunkan pangkat luar, lalu kalikan dengan turunan bagian dalam, yaitu 3.']],
      ['Tentukan gradien y = x² di x = −3.',['−6','Turunkan menjadi y′ = 2x, lalu substitusi x = −3.']],
      ['Tentukan turunan kedua y = 2x³ − x².',['12x − 2','Turunan pertama adalah 6x² − 2x. Turunkan sekali lagi.']],
      ['Suatu kurva memiliki persamaan y = x³ − 2x + 4.',
        ['Tentukan dy/dx.','3x² − 2','Gunakan aturan pangkat. Turunan konstanta adalah nol.'],
        ['Tentukan gradien di x = 2.','10','Substitusi x = 2 ke 3x² − 2.'],
        ['Tentukan persamaan garis singgung di x = 2.','y = 10x − 12','Gunakan titik (2, 8) dan gradien 10 pada persamaan garis.'],
        ['Tentukan persamaan garis normal di x = 2.','y = −x/10 + 41/5','Gunakan gradien −1/10 melalui titik (2, 8).']],
      ['Kurva y = ax² + bx + 3 melewati (2, 11) dan memiliki gradien 6 di titik itu.',
        ['Tunjukkan bahwa 4a + 2b = 8.','4a + 2b = 8.','Substitusi x = 2 dan y = 11 ke persamaan kurva.'],
        ['Bentuk persamaan kedua dalam a dan b.','4a + b = 6','Turunannya 2ax + b. Saat x = 2, nilainya 6.'],
        ['Gunakan kedua persamaan untuk menentukan a dan b.','a = 1 dan b = 2.','Kurangkan persamaan gradien dari persamaan titik untuk mencari b. Masukkan kembali untuk mencari a.']]
    ],
    8:[
      ['Tentukan koordinat x dari titik stasioner y = x² − 8x + 1.',['4','Samakan turunan 2x − 8 dengan nol.']],
      ['Tentukan kapan f′(x) > 0 jika f(x) = x² − 4x.',['x > 2','Selesaikan 2x − 4 > 0.']],
      ['Klasifikasikan titik stasioner dengan f″ = −3.',['Maksimum lokal','Turunan kedua di titik stasioner itu negatif.']],
      ['Jika s = 2t³, tentukan ds/dt saat t = 2.',['24','Gunakan ds/dt = 6t², lalu substitusi t = 2.']],
      ['Jari-jari lingkaran adalah 3 cm dan bertambah 1 cm/s. Tentukan dA/dt.',['6π cm²/s','Kalikan dA/dr = 2πr dengan 1 cm/s.']],
      ['Diberikan kurva y = x³ − 6x² + 9x + 1.',
        ['Tentukan turunan pertama dan kedua.','3x² − 12x + 9 dan 6x − 12','Gunakan aturan pangkat dua kali. Tulis hasil tiap langkah.'],
        ['Tentukan titik-titik stasioner.','(1, 5) dan (3, 1)','Faktorkan f′ menjadi 3(x − 1)(x − 3), lalu hitung y untuk kedua akar.'],
        ['Klasifikasikan kedua titik.','Maksimum lokal (1, 5), minimum lokal (3, 1).','Gunakan f″(1) = −6 dan f″(3) = 6.'],
        ['Tentukan kapan gradiennya negatif.','1 < x < 3','Kedua faktor linear dari f′ memiliki tanda berlawanan di antara akarnya.']],
      ['Kebun berbentuk persegi panjang menempel pada dinding. Pagar 60 m menutupi tiga sisinya. Lebar yang tegak lurus dinding adalah x.',
        ['Nyatakan panjang dalam x.','60 − 2x','Dua lebar dan satu panjang memenuhi 2x + L = 60.'],
        ['Tunjukkan bahwa A = 60x − 2x².','A = 60x − 2x²','Kalikan x dengan 60 − 2x lalu jabarkan.'],
        ['Tentukan x yang membuat luas maksimum dan jelaskan.','x = 15 m','Selesaikan A′ = 60 − 4x = 0. Karena A″ = −4, parabola membuka ke bawah.'],
        ['Tentukan luas maksimum.','450 m²','Untuk x = 15, didapat L = 30. Kalikan 15 dengan 30.']]
    ],
    9:[
      ['Integralkan 6x² − 4x + 5 terhadap x.',['2x³ − 2x² + 5x + C','Naikkan setiap pangkat satu tingkat, lalu bagi dengan pangkat baru. Sertakan C.']],
      ['Integralkan (2x + 1)⁻³ terhadap x.',['−1/[4(2x + 1)²] + C','Bagi dengan pangkat baru −2 dan gradien bagian dalam, yaitu 2.']],
      ['Hitung ⟦\\int_0^2 3x^2\\,\\mathrm{d}x⟧.',['8','Antiturunannya x³. Hitung 2³ − 0³.']],
      ['Hitung ⟦\\int_1^\\infty x^{-3}\\,\\mathrm{d}x⟧.',['1/2','Gunakan batas atas sementara b. Hitung 1/2 − 1/(2b²), lalu ambil limit.']],
      ['Hitung luas di bawah y = 2x dari x = 0 sampai x = 4.',['16','Integralkan 2x, yang tak negatif sepanjang interval itu.']],
      ['Sebuah kurva memiliki dy/dx = 6x − 4 dan melewati (1, 3).',
        ['Integralkan dy/dx.','y = 3x² − 4x + C','Balik aturan pangkat pada masing-masing suku.'],
        ['Tentukan C.','C = 4','Gunakan 3 = 3 − 4 + C.'],
        ['Tulis persamaan kurva.','y = 3x² − 4x + 4','Masukkan C = 4 ke antiturunannya.'],
        ['Tentukan titik stasioner.','(2/3, 8/3)','Samakan 6x − 4 dengan nol, lalu hitung y saat x = 2/3.']],
      ['Daerah R berada di antara y = x² dan y = 4x.',
        ['Tentukan koordinat kedua titik potong.','(0, 0) dan (4, 16)','Samakan x² dengan 4x. Faktorkan x(x − 4) = 0, lalu cari y.'],
        ['Tentukan luas eksak daerah R.','32/3 satuan luas','Integralkan grafik atas dikurangi grafik bawah, yaitu 4x − x², pada [0, 4].'],
        ['Tentukan volume eksak saat R diputar terhadap sumbu-x.','2048π/15 satuan volume','Integralkan π[(4x)² − (x²)²] pada [0, 4]. Jari-jari dalamnya x².']]
    ]
  };
  function add(question,[prompt,...parts]){
    question.promptId=prompt;
    parts.forEach((translation,i)=>{
      const part=question.parts[i];
      if(part.prompt)[part.promptId,part.answerId,part.workingId]=translation;
      else [part.answerId,part.workingId]=translation;
    });
  }
  for(const [chapter,questions] of Object.entries(localized)){
    questions.forEach((q,i)=>add(window.CHECKPOINTS[chapter][i],q));
  }
  add(window.BRIDGE,['Kurva memiliki persamaan y = x²(3 − x) untuk 0 ≤ x ≤ 3.',
    ['Tentukan titik stasioner dengan 0 < x < 3.','(2, 4)','f′(x) = 3x(2 − x). Satu-satunya akar pada (0, 3) adalah x = 2. Nilai f(2) adalah 4.'],
    ['Klasifikasikan titik itu dan tentukan persamaan garis singgungnya.','Maksimum lokal. Garis singgung y = 4.','Karena f″(2) = −6, titiknya maksimum lokal. Garis singgung horizontal melalui (2, 4).'],
    ['Tentukan luas eksak yang dibatasi kurva, garis singgung, dan sumbu-y.','4 satuan luas','Integralkan 4 − x²(3 − x) pada [0, 2]. Antiturunan 4x − x³ + x⁴/4 memberi hasil 4.']]);
})();

