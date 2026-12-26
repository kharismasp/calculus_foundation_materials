(() => {
  'use strict';
  const pair = strings => strings.raw[0].split('§').map(text=>text.trim());
  const lessons = {};
  const quiz = (prompt,options,correct,feedback) => ({prompt,options,correct,feedback});
  const plan = (prompt,hint,comparison) => ({prompt,hint,comparison});
  const solve = (prompt,hints,steps) => ({prompt,hints,steps});
  const add = (id,recognise,setup,independent) => {lessons[id]={recognise,setup,independent};};

  add('10.0',
    quiz(pair`As ⟦x\to2⟧, the graph approaches height ⟦3⟧ from the left and height ⟦5⟧ from the right. The filled dot is at ⟦(2,3)⟧. What is the two-sided limit? § Saat ⟦x\to2⟧, grafik mendekati tinggi ⟦3⟧ dari kiri dan ⟦5⟧ dari kanan. Titik penuhnya di ⟦(2,3)⟧. Berapa limit dua sisinya?`,
      [pair`⟦3⟧ § ⟦3⟧`,pair`⟦4⟧ § ⟦4⟧`,pair`There is no two-sided limit. § Limit dua sisi tidak ada.`],2,
      [pair`That is the value of the function at ⟦2⟧ and also the left-hand limit. Check the right-hand limit too. § Itu nilai fungsi di ⟦2⟧ sekaligus limit kiri. Periksa juga limit kanannya.`,pair`A two-sided limit requires both sides to approach the same height. Averaging the heights does not make them agree. § Limit dua sisi ada jika kedua sisi menuju tinggi yang sama. Merata-ratakan tingginya tidak membuat kedua sisi sama.`,pair`The two sides approach different heights, so there is no two-sided limit. § Kedua sisi menuju tinggi yang berbeda, jadi limit dua sisinya tidak ada.`]),
    plan(pair`A function equals ⟦3-x⟧ for ⟦x<1⟧ and ⟦x^2+1⟧ for ⟦x>1⟧. Write the two one-sided limits at ⟦1⟧. § Suatu fungsi bernilai ⟦3-x⟧ untuk ⟦x<1⟧ dan ⟦x^2+1⟧ untuk ⟦x>1⟧. Tulis limit kiri dan kanan di ⟦1⟧.`,
      pair`Take the limit of each formula on its own side. § Ambil limit setiap rumus di sisi yang sesuai.`,
      pair`⟦\lim_{x\to1^-}(3-x)=2⟧ and ⟦\lim_{x\to1^+}(x^2+1)=2⟧. Both sides reach ⟦2⟧, so the two-sided limit exists. § ⟦\lim_{x\to1^-}(3-x)=2⟧ dan ⟦\lim_{x\to1^+}(x^2+1)=2⟧. Kedua sisi menuju ⟦2⟧, jadi limit dua sisinya ada.`),
    solve(pair`Let ⟦f(x)=ax+1⟧ for ⟦x<2⟧, ⟦f(x)=x^2-1⟧ for ⟦x>2⟧, and ⟦f(2)=b⟧. Find ⟦a,b⟧ so that ⟦f⟧ is continuous at ⟦2⟧. § Diketahui ⟦f(x)=ax+1⟧ untuk ⟦x<2⟧, ⟦f(x)=x^2-1⟧ untuk ⟦x>2⟧, dan ⟦f(2)=b⟧. Cari ⟦a,b⟧ agar ⟦f⟧ kontinu di ⟦2⟧.`,
      [pair`Match the left and right limits first. § Samakan limit kiri dan kanan dulu.`,pair`The right-hand limit is ⟦3⟧. What must the left-hand limit and the filled dot equal? § Limit kanannya ⟦3⟧. Berapa nilai limit kiri dan titik penuhnya agar kontinu?`],
      [pair`The left limit is ⟦2a+1⟧ and the right limit is ⟦3⟧. Setting them equal gives ⟦a=1⟧. § Limit kiri ⟦2a+1⟧ dan limit kanan ⟦3⟧. Menyamakan keduanya memberi ⟦a=1⟧.`,pair`Continuity requires the value at ⟦2⟧ to match the common limit, so ⟦b=3⟧. § Agar kontinu, nilai fungsi di ⟦2⟧ harus sama dengan limitnya, jadi ⟦b=3⟧.`]));

  add('10.1',
    quiz(pair`Secant slopes at a point approach ⟦-1⟧ from the left and ⟦1⟧ from the right. What can you infer about the derivative? § Gradien sekan di suatu titik mendekati ⟦-1⟧ dari kiri dan ⟦1⟧ dari kanan. Apa kesimpulan tentang turunannya?`,
      [pair`The derivative is ⟦0⟧. § Turunannya ⟦0⟧.`,pair`The derivative does not exist there. § Turunannya tidak ada di titik itu.`,pair`The derivative is ⟦1⟧. § Turunannya ⟦1⟧.`],1,
      [pair`Zero is the average of the two slopes. The derivative needs a single slope approached from both sides. § Nol adalah rata-rata kedua gradien. Turunan perlu satu gradien yang didekati dari kedua sisi.`,pair`The one-sided slopes disagree, so there is no derivative at that point. § Gradien dari kedua sisi berbeda, jadi turunannya tidak ada di titik itu.`,pair`That uses the right-hand slope. The left-hand slope must approach the same number. § Itu memakai gradien dari kanan. Gradien dari kiri juga harus menuju angka yang sama.`]),
    plan(pair`For ⟦f(x)=x^2+1⟧ at ⟦x=1⟧, write and simplify the secant quotient using ⟦h\ne0⟧. § Untuk ⟦f(x)=x^2+1⟧ di ⟦x=1⟧, tulis dan sederhanakan rasio sekan dengan ⟦h\ne0⟧.`,
      pair`Subtract the original height before dividing by ⟦h⟧. § Kurangi dengan tinggi awal sebelum membagi dengan ⟦h⟧.`,
      pair`⟦\dfrac{(1+h)^2+1-2}{h}=\dfrac{2h+h^2}{h}=2+h⟧. The tangent slope is what this expression approaches as ⟦h\to0⟧. § ⟦\dfrac{(1+h)^2+1-2}{h}=\dfrac{2h+h^2}{h}=2+h⟧. Gradien garis singgung adalah nilai yang didekati bentuk ini saat ⟦h\to0⟧.`),
    solve(pair`Use the definition of the derivative to find the slope of ⟦f(x)=x^2-3x⟧ at ⟦x=2⟧. Then write the tangent equation. § Gunakan definisi turunan untuk mencari gradien ⟦f(x)=x^2-3x⟧ di ⟦x=2⟧. Lalu tulis persamaan garis singgungnya.`,
      [pair`The tangent passes through ⟦(2,f(2))⟧. Find that point first. § Garis singgung melewati ⟦(2,f(2))⟧. Cari titik itu dulu.`,pair`Expanding gives ⟦f(2+h)-f(2)=h+h^2⟧. § Setelah dijabarkan, ⟦f(2+h)-f(2)=h+h^2⟧.`],
      [pair`The point is ⟦(2,-2)⟧. The secant quotient is ⟦1+h⟧, so the slope tends to ⟦1⟧. § Titiknya ⟦(2,-2)⟧. Rasio sekannya ⟦1+h⟧, jadi gradiennya mendekati ⟦1⟧.`,pair`Using the point and slope gives ⟦y+2=x-2⟧, or ⟦y=x-4⟧. § Dengan titik dan gradien itu, ⟦y+2=x-2⟧, atau ⟦y=x-4⟧.`]));

  add('10.2',
    quiz(pair`When differentiating ⟦\sin(3x-\pi/2)⟧ in radians, what factor comes from the angle? § Saat menurunkan ⟦\sin(3x-\pi/2)⟧ dalam radian, faktor apa yang berasal dari sudutnya?`,
      [pair`⟦1⟧ § ⟦1⟧`,pair`⟦3⟧ § ⟦3⟧`,pair`⟦-\pi/2⟧ § ⟦-\pi/2⟧`],1,
      [pair`The angle would change at rate ⟦1⟧ if it were just ⟦x⟧. Here it changes three times as fast. § Kalau sudutnya hanya ⟦x⟧, lajunya ⟦1⟧. Di sini sudutnya berubah tiga kali lebih cepat.`,pair`The angle’s derivative is ⟦3⟧. Multiply it by the derivative of the outer sine. § Turunan sudutnya ⟦3⟧. Kalikan dengan turunan sinus sebagai fungsi luar.`,pair`The angle shift is constant, so its derivative is zero. Look at the coefficient of ⟦x⟧. § Pergeseran sudutnya konstan, jadi turunannya nol. Perhatikan koefisien ⟦x⟧.`]),
    plan(pair`For ⟦y=\cos(2x)⟧, write the derivative and use its sign to decide whether the graph rises or falls at ⟦x=\pi/6⟧. § Untuk ⟦y=\cos(2x)⟧, tulis turunan dan gunakan tandanya untuk menentukan apakah grafik sedang naik atau turun di ⟦x=\pi/6⟧.`,
      pair`Cosine differentiates to negative sine before the inner factor is included. § Turunan kosinus menghasilkan sinus bertanda minus. Lalu masukkan faktor dari turunan sudut.`,
      pair`⟦y'=-2\sin(2x)⟧. At ⟦x=\pi/6⟧, the sine of ⟦\pi/3⟧ is positive, so the graph falls. § ⟦y'=-2\sin(2x)⟧. Di ⟦x=\pi/6⟧, sinus dari ⟦\pi/3⟧ positif, jadi grafik sedang turun.`),
    solve(pair`Find the tangent to ⟦y=2\cos(3x)⟧ at ⟦x=\pi/9⟧. Give the equation in exact form. § Cari garis singgung ⟦y=2\cos(3x)⟧ di ⟦x=\pi/9⟧. Tulis persamaannya dalam bentuk eksak.`,
      [pair`Use the original function for the height and its derivative for the slope. § Gunakan fungsi awal untuk mencari tinggi dan turunannya untuk mencari gradien.`,pair`The angle at the point is ⟦\pi/3⟧. Use ⟦\cos(\pi/3)=1/2⟧ and ⟦\sin(\pi/3)=\sqrt3/2⟧. § Sudut di titik itu ⟦\pi/3⟧. Gunakan ⟦\cos(\pi/3)=1/2⟧ dan ⟦\sin(\pi/3)=\sqrt3/2⟧.`],
      [pair`The point is ⟦(\pi/9,1)⟧. The derivative ⟦-6\sin(3x)⟧ gives slope ⟦-3\sqrt3⟧ there. § Titiknya ⟦(\pi/9,1)⟧. Turunan ⟦-6\sin(3x)⟧ memberi gradien ⟦-3\sqrt3⟧ di titik itu.`,pair`The line is ⟦y-1=-3\sqrt3(x-\pi/9)⟧. § Persamaan garisnya ⟦y-1=-3\sqrt3(x-\pi/9)⟧.`]));

  add('10.3',
    quiz(pair`Which values of ⟦x⟧ make ⟦\ln(5-x)⟧ defined in the real numbers? § Untuk nilai ⟦x⟧ mana ⟦\ln(5-x)⟧ terdefinisi dalam bilangan real?`,
      [pair`⟦x<5⟧ § ⟦x<5⟧`,pair`⟦x\le5⟧ § ⟦x\le5⟧`,pair`⟦x>5⟧ § ⟦x>5⟧`],0,
      [pair`The input of the logarithm must be positive, so ⟦5-x>0⟧ gives ⟦x<5⟧. § Masukan logaritmanya harus positif. Dari ⟦5-x>0⟧, diperoleh ⟦x<5⟧.`,pair`At ⟦x=5⟧ the input is zero. A real logarithm needs a strictly positive input. § Saat ⟦x=5⟧, masukannya nol. Logaritma real perlu masukan yang positif.`,pair`Try ⟦x=6⟧. The input becomes negative. Solve ⟦5-x>0⟧. § Coba ⟦x=6⟧. Masukannya menjadi negatif. Selesaikan ⟦5-x>0⟧.`]),
    plan(pair`Write the derivative of ⟦\ln(7-2x)⟧ as a product of the outer derivative and the inner derivative. § Tulis turunan ⟦\ln(7-2x)⟧ sebagai hasil kali turunan fungsi luar dan turunan fungsi dalam.`,
      pair`For ⟦\ln u⟧, the outer derivative is ⟦1/u⟧. § Untuk ⟦\ln u⟧, turunan fungsi luarnya ⟦1/u⟧.`,
      pair`The product is ⟦\dfrac1{7-2x}\cdot(-2)\qquad(x<7/2)⟧. The minus sign comes from the inner derivative. § Hasil kalinya ⟦\dfrac1{7-2x}\cdot(-2)\qquad(x<7/2)⟧. Tanda minus berasal dari turunan fungsi dalam.`),
    solve(pair`Let ⟦f(x)=e^{2x}-\ln(1+x)⟧. Find its real domain and its tangent at ⟦x=0⟧. § Diketahui ⟦f(x)=e^{2x}-\ln(1+x)⟧. Tentukan domain real dan garis singgungnya di ⟦x=0⟧.`,
      [pair`Only the logarithm restricts the domain. § Syarat domain datang dari bagian logaritma.`,pair`At zero, ⟦e^0=1⟧ and ⟦\ln1=0⟧. Use the chain rule before substituting zero into the derivative. § Di nol, ⟦e^0=1⟧ dan ⟦\ln1=0⟧. Pakai aturan rantai sebelum memasukkan nol ke turunan.`],
      [pair`The domain is ⟦x>-1⟧ and ⟦f(0)=1⟧. § Domainnya ⟦x>-1⟧ dan ⟦f(0)=1⟧.`,pair`⟦f'(x)=2e^{2x}-1/(1+x)⟧, so ⟦f'(0)=1⟧. The tangent is ⟦y=1+x⟧. § ⟦f'(x)=2e^{2x}-1/(1+x)⟧, jadi ⟦f'(0)=1⟧. Garis singgungnya ⟦y=1+x⟧.`]));

  add('10.4',
    quiz(pair`Which derivative accounts for both changing factors in ⟦xe^x⟧? § Turunan mana yang memperhitungkan kedua faktor yang berubah pada ⟦xe^x⟧?`,
      [pair`⟦e^x⟧ § ⟦e^x⟧`,pair`⟦xe^x⟧ § ⟦xe^x⟧`,pair`⟦e^x+xe^x⟧ § ⟦e^x+xe^x⟧`],2,
      [pair`That is the term from differentiating ⟦x⟧. Add the term from differentiating ⟦e^x⟧. § Itu suku dari menurunkan ⟦x⟧. Tambahkan suku dari menurunkan ⟦e^x⟧.`,pair`That is the term from differentiating ⟦e^x⟧. Add the term from differentiating ⟦x⟧. § Itu suku dari menurunkan ⟦e^x⟧. Tambahkan suku dari menurunkan ⟦x⟧.`,pair`Each factor contributes one term, giving ⟦e^x+xe^x⟧. § Tiap faktor menyumbang satu suku, sehingga hasilnya ⟦e^x+xe^x⟧.`]),
    plan(pair`Set up the quotient rule for ⟦e^x/(1+x)⟧. Write the numerator as a difference before simplifying. § Susun aturan hasil bagi untuk ⟦e^x/(1+x)⟧. Tulis pembilangnya sebagai selisih sebelum menyederhanakan.`,
      pair`Start with denominator times the derivative of the numerator. § Mulai dari penyebut dikali turunan pembilang.`,
      pair`The derivative is ⟦\dfrac{(1+x)e^x-e^x\cdot1}{(1+x)^2}⟧. Both numerator terms share ⟦e^x⟧. § Turunannya ⟦\dfrac{(1+x)e^x-e^x\cdot1}{(1+x)^2}⟧. Kedua suku pembilang punya faktor ⟦e^x⟧.`),
    solve(pair`Find the positive ⟦x⟧-coordinate of a stationary point of ⟦f(x)=(x+1)/(x^2+1)⟧. Use the sign of ⟦f'⟧ to classify that point. § Cari koordinat ⟦x⟧ positif dari titik stasioner ⟦f(x)=(x+1)/(x^2+1)⟧. Gunakan tanda ⟦f'⟧ untuk menentukan jenis titiknya.`,
      [pair`After using the quotient rule, focus on the sign of the numerator. § Setelah memakai aturan hasil bagi, fokus pada tanda pembilang.`,pair`The numerator simplifies to ⟦1-2x-x^2=2-(x+1)^2⟧. § Pembilangnya menjadi ⟦1-2x-x^2=2-(x+1)^2⟧.`],
      [pair`Set ⟦2-(x+1)^2=0⟧. The positive root is ⟦x=\sqrt2-1⟧. § Buat ⟦2-(x+1)^2=0⟧. Akar positifnya ⟦x=\sqrt2-1⟧.`,pair`Near this point the numerator changes from positive to negative, and the denominator remains positive. So the point is a local maximum. § Di sekitar titik ini, pembilang berubah dari positif ke negatif dan penyebut tetap positif. Jadi titik itu maksimum lokal.`]));

  add('11.1',
    quiz(pair`Which function has derivative ⟦\cos(4x)⟧? § Fungsi mana yang turunannya ⟦\cos(4x)⟧?`,
      [pair`⟦\sin(4x)⟧ § ⟦\sin(4x)⟧`,pair`⟦\tfrac14\sin(4x)⟧ § ⟦\tfrac14\sin(4x)⟧`,pair`⟦4\sin(4x)⟧ § ⟦4\sin(4x)⟧`],1,
      [pair`Differentiating this gives ⟦4\cos(4x)⟧. Find a coefficient that cancels the extra factor. § Saat diturunkan, hasilnya ⟦4\cos(4x)⟧. Cari koefisien yang meniadakan faktor tambahan itu.`,pair`The chain rule supplies a factor of ⟦4⟧, which cancels the ⟦1/4⟧. § Aturan rantai memberi faktor ⟦4⟧, yang habis dengan ⟦1/4⟧.`,pair`Differentiating this introduces another factor of ⟦4⟧. A smaller coefficient is needed. § Saat diturunkan, muncul satu faktor ⟦4⟧ lagi. Dibutuhkan koefisien yang lebih kecil.`]),
    plan(pair`Find the constant ⟦A⟧ so that the derivative of ⟦Ae^{-3x}⟧ equals ⟦e^{-3x}⟧. § Cari konstanta ⟦A⟧ agar turunan ⟦Ae^{-3x}⟧ sama dengan ⟦e^{-3x}⟧.`,
      pair`Differentiating the exponent contributes ⟦-3⟧. § Turunan pangkatnya menyumbang faktor ⟦-3⟧.`,
      pair`The derivative is ⟦-3Ae^{-3x}⟧. Match its coefficient to ⟦1⟧, giving ⟦A=-1/3⟧. § Turunannya ⟦-3Ae^{-3x}⟧. Samakan koefisiennya dengan ⟦1⟧, sehingga ⟦A=-1/3⟧.`),
    solve(pair`On ⟦x<0⟧, find ⟦\int\bigl(3\cos(2x)-2e^{-x}+4/x\bigr)\,dx⟧. Check the logarithm term by differentiating. § Pada ⟦x<0⟧, cari ⟦\int\bigl(3\cos(2x)-2e^{-x}+4/x\bigr)\,dx⟧. Cek suku logaritmanya dengan cara menurunkannya.`,
      [pair`Integrate term by term. Check the factors from the inner functions ⟦2x⟧ and ⟦-x⟧. § Integralkan satu per satu. Cek faktor dari fungsi dalam ⟦2x⟧ dan ⟦-x⟧.`,pair`For negative ⟦x⟧, ⟦|x|=-x⟧ is positive, so use ⟦\ln(-x)⟧. § Untuk ⟦x⟧ negatif, ⟦|x|=-x⟧ bernilai positif, jadi gunakan ⟦\ln(-x)⟧.`],
      [pair`The antiderivative is ⟦\tfrac32\sin(2x)+2e^{-x}+4\ln|x|+C⟧. § Antiturunannya ⟦\tfrac32\sin(2x)+2e^{-x}+4\ln|x|+C⟧.`,pair`On this interval, differentiating ⟦4\ln(-x)⟧ gives ⟦4\cdot(-1)/(-x)=4/x⟧. § Pada interval ini, turunan ⟦4\ln(-x)⟧ adalah ⟦4\cdot(-1)/(-x)=4/x⟧.`]));

  add('11.2',
    quiz(pair`For ⟦\int x(1+x^2)^5\,dx⟧, which substitution uses the factor ⟦x\,dx⟧ most directly? § Untuk ⟦\int x(1+x^2)^5\,dx⟧, substitusi mana yang langsung memanfaatkan faktor ⟦x\,dx⟧?`,
      [pair`⟦u=1+x^2⟧ § ⟦u=1+x^2⟧`,pair`⟦u=x^5⟧ § ⟦u=x^5⟧`,pair`⟦u=1+x⟧ § ⟦u=1+x⟧`],0,
      [pair`Then ⟦du=2x\,dx⟧, so ⟦x\,dx=du/2⟧ and the remaining factor is ⟦u^5⟧. § Maka ⟦du=2x\,dx⟧, sehingga ⟦x\,dx=du/2⟧ dan faktor sisanya menjadi ⟦u^5⟧.`,pair`This produces ⟦5x^4\,dx⟧. Look for an inner function whose derivative is proportional to ⟦x⟧. § Ini menghasilkan ⟦5x^4\,dx⟧. Cari fungsi dalam yang turunannya sebanding dengan ⟦x⟧.`,pair`This gives ⟦du=dx⟧ and leaves the square inside the bracket. Try keeping the squared expression together. § Ini memberi ⟦du=dx⟧ dan bentuk kuadratnya masih tersisa di dalam kurung. Coba ambil seluruh isi kurung.`]),
    plan(pair`Rewrite ⟦\int_0^2 x/(1+x^2)\,dx⟧ in the variable ⟦u=1+x^2⟧. Stop at the new integral. § Tulis ulang ⟦\int_0^2 x/(1+x^2)\,dx⟧ dalam variabel ⟦u=1+x^2⟧. Cukup sampai bentuk integral baru.`,
      pair`Change both the factor ⟦x\,dx⟧ and the two bounds. § Ubah faktor ⟦x\,dx⟧ sekaligus kedua batasnya.`,
      pair`⟦x\,dx=du/2⟧, with ⟦u(0)=1⟧ and ⟦u(2)=5⟧. The new integral is ⟦\tfrac12\int_1^5du/u⟧. § ⟦x\,dx=du/2⟧, dengan ⟦u(0)=1⟧ dan ⟦u(2)=5⟧. Integral barunya ⟦\tfrac12\int_1^5du/u⟧.`),
    solve(pair`Evaluate ⟦\int_0^{\pi/2}\sin x\,(2+\cos x)^3\,dx⟧. Show how the bounds and the sign change. § Hitung ⟦\int_0^{\pi/2}\sin x\,(2+\cos x)^3\,dx⟧. Tunjukkan perubahan batas dan tandanya.`,
      [pair`The derivative of the expression inside the cubed bracket is a multiple of ⟦\sin x⟧. § Turunan isi kurung yang dipangkatkan tiga adalah kelipatan dari ⟦\sin x⟧.`,pair`With ⟦u=2+\cos x⟧, the bounds are ⟦3,2⟧ and ⟦\sin x\,dx=-du⟧. § Dengan ⟦u=2+\cos x⟧, batasnya menjadi ⟦3,2⟧ dan ⟦\sin x\,dx=-du⟧.`],
      [pair`The integral becomes ⟦-\int_3^2u^3\,du=\int_2^3u^3\,du⟧. Swapping the bounds accounts for the minus sign. § Integral menjadi ⟦-\int_3^2u^3\,du=\int_2^3u^3\,du⟧. Tanda minus hilang saat kedua batas ditukar.`,pair`The result is ⟦[u^4/4]_2^3=(81-16)/4=65/4⟧. § Hasilnya ⟦[u^4/4]_2^3=(81-16)/4=65/4⟧.`]));

  add('11.3',
    quiz(pair`Two parts of a velocity graph have signed integrals ⟦+5\,\mathrm{m}⟧ and ⟦-3\,\mathrm{m}⟧. What are the displacement and the distance, in that order? § Dua bagian grafik kecepatan memiliki integral bertanda ⟦+5\,\mathrm{m}⟧ dan ⟦-3\,\mathrm{m}⟧. Berapa perpindahan dan jarak tempuhnya, sesuai urutan itu?`,
      [pair`⟦8\,\mathrm{m},\ 2\,\mathrm{m}⟧ § ⟦8\,\mathrm{m},\ 2\,\mathrm{m}⟧`,pair`⟦2\,\mathrm{m},\ 2\,\mathrm{m}⟧ § ⟦2\,\mathrm{m},\ 2\,\mathrm{m}⟧`,pair`⟦2\,\mathrm{m},\ 8\,\mathrm{m}⟧ § ⟦2\,\mathrm{m},\ 8\,\mathrm{m}⟧`],2,
      [pair`The values are swapped. Displacement keeps the signs, while distance adds the magnitudes. § Urutannya tertukar. Perpindahan mempertahankan tanda, sedangkan jarak menjumlahkan besar keduanya.`,pair`The displacement is ⟦2\,\mathrm{m}⟧. The backward part still contributes ⟦3\,\mathrm{m}⟧ to the distance. § Perpindahannya ⟦2\,\mathrm{m}⟧. Gerak mundur tetap menyumbang ⟦3\,\mathrm{m}⟧ pada jarak tempuh.`,pair`Displacement is ⟦5-3=2\,\mathrm{m}⟧. Distance is ⟦5+3=8\,\mathrm{m}⟧. § Perpindahannya ⟦5-3=2\,\mathrm{m}⟧. Jarak tempuhnya ⟦5+3=8\,\mathrm{m}⟧.`]),
    plan(pair`On ⟦0\le t\le4⟧, velocity is ⟦v(t)=(t-1)(t-3)⟧. Mark the split points and write the signs on the resulting intervals. § Pada ⟦0\le t\le4⟧, kecepatannya ⟦v(t)=(t-1)(t-3)⟧. Tandai titik pembagi dan tulis tanda kecepatan di tiap interval.`,
      pair`Try one test point between consecutive zeros and at either side. § Coba satu titik uji di antara kedua nol dan di masing-masing sisi luarnya.`,
      pair`Split at ⟦t=1⟧ and ⟦t=3⟧. The signs are positive, negative, positive in that order. § Bagi di ⟦t=1⟧ dan ⟦t=3⟧. Urutan tandanya positif, negatif, lalu positif.`),
    solve(pair`A particle has velocity ⟦v(t)=t(t-2)\,\mathrm{m/s}⟧ from ⟦t=0⟧ to ⟦t=3\,\mathrm{s}⟧. Find the displacement and total distance. Explain why they differ. § Kecepatan partikel adalah ⟦v(t)=t(t-2)\,\mathrm{m/s}⟧ dari ⟦t=0⟧ sampai ⟦t=3\,\mathrm{s}⟧. Cari perpindahan dan jarak tempuh total. Jelaskan kenapa hasilnya berbeda.`,
      [pair`Velocity changes sign at ⟦t=2⟧ inside the interval. § Kecepatan berganti tanda di ⟦t=2⟧, di dalam interval.`,pair`Use the antiderivative ⟦F(t)=t^3/3-t^2⟧ on each side of ⟦2⟧. § Gunakan antiturunan ⟦F(t)=t^3/3-t^2⟧ di masing-masing sisi ⟦2⟧.`],
      [pair`⟦F(0)=F(3)=0⟧ and ⟦F(2)=-4/3⟧. The two signed contributions are ⟦-4/3\,\mathrm{m}⟧ and ⟦+4/3\,\mathrm{m}⟧. § ⟦F(0)=F(3)=0⟧ dan ⟦F(2)=-4/3⟧. Kedua kontribusi bertandanya ⟦-4/3\,\mathrm{m}⟧ dan ⟦+4/3\,\mathrm{m}⟧.`,pair`They cancel for displacement, which is ⟦0\,\mathrm{m}⟧. Their magnitudes add for distance, giving ⟦8/3\,\mathrm{m}⟧. § Keduanya saling meniadakan untuk perpindahan, yang bernilai ⟦0\,\mathrm{m}⟧. Besar keduanya dijumlahkan untuk jarak, sehingga diperoleh ⟦8/3\,\mathrm{m}⟧.`]));

  add('11.4',
    quiz(pair`Which choice makes the next integral simpler when applying integration by parts to ⟦\int x\cos(3x)\,dx⟧? § Pilihan mana yang membuat integral berikutnya lebih sederhana saat memakai integral parsial pada ⟦\int x\cos(3x)\,dx⟧?`,
      [pair`⟦u=\cos(3x),\ dv=x\,dx⟧ § ⟦u=\cos(3x),\ dv=x\,dx⟧`,pair`⟦u=x,\ dv=\cos(3x)\,dx⟧ § ⟦u=x,\ dv=\cos(3x)\,dx⟧`,pair`⟦u=1,\ dv=x\cos(3x)\,dx⟧ § ⟦u=1,\ dv=x\cos(3x)\,dx⟧`],1,
      [pair`Integrating ⟦x\,dx⟧ raises the polynomial degree. Try differentiating the polynomial. § Mengintegralkan ⟦x\,dx⟧ menaikkan derajat polinom. Coba turunkan bagian polinomnya.`,pair`This gives ⟦du=dx⟧, so the remaining integral contains sine with no polynomial factor. § Ini memberi ⟦du=dx⟧, jadi integral sisanya memuat sinus tanpa faktor polinom.`,pair`Finding ⟦v⟧ with this choice already requires computing the original integral. § Mencari ⟦v⟧ dengan pilihan ini sudah membutuhkan integral awal.`]),
    plan(pair`Set up partial fractions for ⟦1/[x(x+3)]⟧ and clear the denominators. Stop before finding the coefficients. § Susun bentuk pecahan parsial untuk ⟦1/[x(x+3)]⟧, lalu hilangkan penyebutnya. Berhenti sebelum mencari koefisien.`,
      pair`There are two distinct linear factors. Give each factor its own fraction. § Ada dua faktor linear yang berbeda. Buat satu pecahan untuk masing-masing faktor.`,
      pair`Start with ⟦A/x+B/(x+3)⟧. Multiplying by ⟦x(x+3)⟧ gives ⟦1=A(x+3)+Bx⟧. § Mulai dari ⟦A/x+B/(x+3)⟧. Kalikan dengan ⟦x(x+3)⟧ untuk mendapatkan ⟦1=A(x+3)+Bx⟧.`),
    solve(pair`Evaluate ⟦\int_0^1\dfrac{2x+1}{(x+1)(x+2)}\,dx⟧ exactly. Show how you find the partial-fraction coefficients. § Hitung ⟦\int_0^1\dfrac{2x+1}{(x+1)(x+2)}\,dx⟧ secara eksak. Tunjukkan cara mencari koefisien pecahan parsialnya.`,
      [pair`Use fractions with denominators ⟦x+1⟧ and ⟦x+2⟧. § Gunakan pecahan berpenyebut ⟦x+1⟧ dan ⟦x+2⟧.`,pair`After clearing denominators, substitute ⟦x=-1⟧ and ⟦x=-2⟧ into the polynomial identity. § Setelah menghilangkan penyebut, substitusikan ⟦x=-1⟧ dan ⟦x=-2⟧ ke identitas polinomnya.`],
      [pair`⟦2x+1=A(x+2)+B(x+1)⟧. At ⟦x=-1⟧ it gives ⟦A=-1⟧, and at ⟦x=-2⟧ it gives ⟦B=3⟧. § ⟦2x+1=A(x+2)+B(x+1)⟧. Saat ⟦x=-1⟧ diperoleh ⟦A=-1⟧, dan saat ⟦x=-2⟧ diperoleh ⟦B=3⟧.`,pair`Evaluate ⟦[-\ln(x+1)+3\ln(x+2)]_0^1=-\ln2+3\ln(3/2)=\ln(27/16)⟧. § Hitung ⟦[-\ln(x+1)+3\ln(x+2)]_0^1=-\ln2+3\ln(3/2)=\ln(27/16)⟧.`]));

  const mixed = [
    solve(pair`Let ⟦f(x)=(2x+1)e^{-x}⟧. Find and classify its stationary point for ⟦x\ge0⟧. Then find the exact area under the curve from ⟦x=0⟧ to ⟦x=1⟧. § Diketahui ⟦f(x)=(2x+1)e^{-x}⟧. Cari titik stasioner pada ⟦x\ge0⟧ dan tentukan jenisnya. Lalu cari luas eksak di bawah kurva dari ⟦x=0⟧ ke ⟦x=1⟧.`,
      [pair`For the stationary point, differentiate each factor once. For the area, check the sign of the original function and choose an integration technique. § Untuk titik stasioner, turunkan satu faktor pada tiap suku. Untuk luas, cek tanda fungsi awal dan pilih teknik integral.`,pair`After differentiating, factor out ⟦e^{-x}⟧. For the integral, take ⟦u=2x+1⟧ and ⟦dv=e^{-x}\,dx⟧. § Setelah menurunkan, keluarkan faktor ⟦e^{-x}⟧. Untuk integral, ambil ⟦u=2x+1⟧ dan ⟦dv=e^{-x}\,dx⟧.`],
      [pair`⟦f'(x)=(1-2x)e^{-x}⟧ changes from positive to negative at ⟦x=1/2⟧. Hence ⟦(1/2,2e^{-1/2})⟧ is a local maximum. § ⟦f'(x)=(1-2x)e^{-x}⟧ berubah dari positif ke negatif di ⟦x=1/2⟧. Jadi ⟦(1/2,2e^{-1/2})⟧ adalah maksimum lokal.`,pair`The curve is above the axis on ⟦[0,1]⟧. Integration by parts gives antiderivative ⟦-(2x+3)e^{-x}⟧, so the area is ⟦3-5/e⟧. § Kurva berada di atas sumbu pada ⟦[0,1]⟧. Integral parsial memberi antiturunan ⟦-(2x+3)e^{-x}⟧, sehingga luasnya ⟦3-5/e⟧.`]),
    solve(pair`A particle has velocity ⟦v(t)=2\cos(2t)-1\,\mathrm{m/s}⟧ on ⟦0\le t\le\pi/2⟧. When does it change direction? Find its exact displacement and total distance. § Kecepatan partikel adalah ⟦v(t)=2\cos(2t)-1\,\mathrm{m/s}⟧ pada ⟦0\le t\le\pi/2⟧. Kapan partikel berbalik arah? Cari perpindahan dan jarak tempuh total dalam bentuk eksak.`,
      [pair`Find where ⟦\cos(2t)=1/2⟧ on this interval. Check both sides of that point. § Cari saat ⟦\cos(2t)=1/2⟧ pada interval ini. Periksa kedua sisi titik itu.`,pair`An antiderivative is ⟦F(t)=\sin(2t)-t⟧. Use it at the start, the turning time and the end. § Salah satu antiturunannya ⟦F(t)=\sin(2t)-t⟧. Hitung nilainya saat mulai, saat berbalik arah, dan saat akhir.`],
      [pair`The velocity changes from positive to negative at ⟦t=\pi/6\,\mathrm{s}⟧. The three antiderivative values are ⟦0\,,\ \sqrt3/2-\pi/6\,,\ -\pi/2⟧. § Kecepatan berubah dari positif ke negatif di ⟦t=\pi/6\,\mathrm{s}⟧. Ketiga nilai antiturunannya ⟦0\,,\ \sqrt3/2-\pi/6\,,\ -\pi/2⟧.`,pair`Displacement is ⟦-\pi/2\,\mathrm{m}⟧. Distance is ⟦2F(\pi/6)-F(\pi/2)=\sqrt3+\pi/6\,\mathrm{m}⟧. § Perpindahannya ⟦-\pi/2\,\mathrm{m}⟧. Jarak tempuhnya ⟦2F(\pi/6)-F(\pi/2)=\sqrt3+\pi/6\,\mathrm{m}⟧.`])
  ];
  window.CalculusPractice={lessons,mixed};
})();
