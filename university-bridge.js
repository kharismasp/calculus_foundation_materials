(() => {
  'use strict';

  const pair = parts => parts.raw[0].split('§').map(part => part.trim());
  const tex = parts => parts.raw[0];
  const q = (prompt, hints, working, answer, expected='') => ({
    prompt:prompt[0], promptId:prompt[1], hintsEn:hints.map(p=>p[0]), hints:hints.map(p=>p[1]),
    workingEn:working[0], workingId:working[1],
    answer:Array.isArray(answer)?answer[0]:answer, answerId:Array.isArray(answer)?answer[1]:answer, expected,
    target:'Value requested', targetId:'Nilai yang diminta'
  });
  const add = (id,title,idea,link,formula,concept,prompt,steps,practice,feedback,explore=false) => {
    window.LESSONS[id] = {id,title:title[0],titleId:title[1],idea,link,formula,explore,feedback,
      concept:concept.map(p=>p[0]),ind:concept.map(p=>p[1]),
      example:{prompt:prompt[0],promptId:prompt[1],stepsEn:steps.map(p=>p[0]),steps:steps.map(p=>p[1])},
      practice:practice.map((item,i)=>({...item,level:['core','challenge','advanced'][i]}))};
  };

  add('10.0', pair`What does a limit measure? § Apa yang diukur oleh limit?`,
    pair`Imagine moving along a graph toward a point. A limit asks what the heights are approaching. § Bayangkan berjalan di sepanjang grafik menuju suatu titik. Limit menanyakan nilai yang didekati oleh tinggi grafiknya.`,
    pair`This is the same “getting closer” idea as the secant in 7.1. Here we follow the height first; in 10.1 we follow the slope. § Ini ide “makin dekat” seperti pada garis sekan di 7.1. Di sini amati tinggi grafik dulu. Di 10.1, perhatikan gradiennya.`,
    tex`\lim_{x\to a^-} f(x)=\lim_{x\to a^+} f(x)=L\quad\Longrightarrow\quad\lim_{x\to a}f(x)=L`,
    [
      pair`Read the left and right separately. Start at a point beside ⟦a⟧, then move closer in smaller steps. What height do you see on each side? § Baca kiri dan kanan secara terpisah. Mulai di samping ⟦a⟧, lalu ambil langkah makin kecil. Tinggi berapa yang didekati dari tiap sisi?`,
      pair`An open circle can have a limit. A solid dot records ⟦f(a)⟧. To be continuous at ⟦a⟧, the two sides must approach that same dot. § Lingkaran kosong masih bisa punya limit. Titik penuh mencatat ⟦f(a)⟧. Agar fungsi kontinu di ⟦a⟧, limit dari kedua sisi harus sama dengan nilai di titik penuh.`,
      pair`If the sides approach different heights, the two-sided limit does not exist. If the values grow without bound, describe the direction as ⟦+\infty⟧ or ⟦-\infty⟧. § Jika kedua sisi menuju tinggi berbeda, limit dua sisinya tidak ada. Jika nilainya terus membesar atau mengecil tanpa batas, tulis arahnya sebagai ⟦+\infty⟧ atau ⟦-\infty⟧.`,
      pair`For a limit as ⟦x\to\infty⟧, follow the graph farther to the right. A small factor such as ⟦1/x⟧ can shrink a bounded term to zero. § Saat ⟦x\to\infty⟧, ikuti grafik makin jauh ke kanan. Faktor seperti ⟦1/x⟧ dapat membuat suku yang terbatas mengecil menuju nol.`
    ],
    pair`Let ⟦f(x)=(x^2-1)/(x-1)⟧ for ⟦x\ne1⟧ and ⟦f(1)=5⟧. Find the limit at ⟦1⟧ and decide if ⟦f⟧ is continuous there. § Untuk ⟦x\ne1⟧, ⟦f(x)=(x^2-1)/(x-1)⟧, dan ⟦f(1)=5⟧. Cari limit di ⟦1⟧ dan tentukan apakah ⟦f⟧ kontinu di sana.`,
    [pair`Factor the numerator as ⟦(x-1)(x+1)⟧. We can cancel ⟦x-1⟧ at the nearby points because they have ⟦x\ne1⟧. § Faktorkan pembilang menjadi ⟦(x-1)(x+1)⟧. Kita boleh mencoret ⟦x-1⟧ di titik sekitar ⟦1⟧ karena di sana ⟦x\ne1⟧.`,
     pair`From both sides, ⟦x+1\to2⟧. The dot at ⟦(1,5)⟧ records a separate value. § Dari kedua sisi, ⟦x+1\to2⟧. Titik di ⟦(1,5)⟧ menunjukkan nilai fungsi yang diberikan di ⟦x=1⟧.`,
     pair`The limit is ⟦2⟧; continuity fails because ⟦2\ne5⟧. To repair it, set ⟦f(1)=2⟧. § Limitnya ⟦2⟧. Fungsi tidak kontinu karena ⟦2\ne5⟧. Agar kontinu, tetapkan ⟦f(1)=2⟧.`],
    [q(pair`Find the value of ⟦f(2)⟧ that makes ⟦f(x)=(x^2-4)/(x-2)⟧ continuous at ⟦2⟧. § Tentukan nilai ⟦f(2)⟧ agar ⟦f(x)=(x^2-4)/(x-2)⟧ kontinu di ⟦2⟧.`,
      [pair`Factor the difference of squares. § Faktorkan selisih dua kuadrat.`],pair`The nearby expression is ⟦x+2⟧, which approaches ⟦4⟧. § Di sekitarnya, fungsi sama dengan ⟦x+2⟧, yang mendekati ⟦4⟧.`,tex`⟦4⟧`,'4'),
     q(pair`For ⟦x<0⟧, ⟦g(x)=x+2⟧. For ⟦x\ge0⟧, ⟦g(x)=x^2+1⟧. Find both one-sided limits and decide if the two-sided limit exists. § Untuk ⟦x<0⟧, ⟦g(x)=x+2⟧. Untuk ⟦x\ge0⟧, ⟦g(x)=x^2+1⟧. Cari limit kiri dan kanan, lalu periksa apakah limit dua sisi ada.`,
      [pair`Read each side using its own formula. § Baca tiap sisi dengan rumusnya sendiri.`],pair`The left side approaches ⟦2⟧ and the right side approaches ⟦1⟧. Changing the value at zero cannot make the sides agree. § Dari kiri hasilnya ⟦2⟧ dan dari kanan ⟦1⟧. Mengubah nilai di nol tidak membuat kedua sisi cocok.`,tex`⟦\lim_{x\to0^-}g(x)=2,\quad\lim_{x\to0^+}g(x)=1⟧`),
     q(pair`Find ⟦\lim_{x\to\infty}(2x+\cos x)/x⟧. Give a bound that explains why. § Cari ⟦\lim_{x\to\infty}(2x+\cos x)/x⟧. Beri batas yang menjelaskan hasilnya.`,
      [pair`For ⟦x>0⟧, bound the second term between ⟦-1/x⟧ and ⟦1/x⟧. § Untuk ⟦x>0⟧, apit suku kedua di antara ⟦-1/x⟧ dan ⟦1/x⟧.`],pair`Both bounds tend to zero. The term ⟦\cos x/x⟧ is squeezed to zero, leaving ⟦2⟧. § Kedua batas menuju nol. Suku ⟦\cos x/x⟧ terjepit menuju nol, sehingga tersisa ⟦2⟧.`,tex`⟦2⟧`,'2')],
    'Baca nilai di sekitar titik dulu. Baru setelah itu periksa apakah nilai tepat di titik sama dengan limitnya.',true);

  const limits=window.LESSONS['12.2'];
  limits.concept[0]='Try direct substitution if both functions are continuous at the point and the denominator is nonzero. At infinity, compare how the terms grow.';
  limits.ind[0]='Coba substitusi langsung jika kedua fungsi kontinu di titik tersebut dan penyebutnya tak nol. Untuk limit di tak hingga, bandingkan laju tumbuh suku-sukunya.';
  limits.ind.push(tex`Jika rasio turunan tidak punya limit, aturan L’Hôpital tidak memberi kesimpulan. Contoh ⟦(x+\cos x)/x=1+\cos x/x\to1⟧ karena ⟦\cos x⟧ terbatas, walau rasio turunannya berosilasi.`);
  limits.concept.push(tex`When the derivative quotient has no limit, L’Hôpital gives no conclusion. For example, ⟦(x+\cos x)/x=1+\cos x/x\to1⟧ because ⟦\cos x⟧ is bounded, even though the derivative quotient oscillates.`);
  limits.proofs=[{title:pair`Why the conjugate clears a radical § Kenapa bentuk sekawan membantu?`,
    idea:pair`When ⟦\sqrt{1+x}-1⟧ is near zero, rewrite the difference as a product before trying to divide by ⟦x⟧. § Ketika ⟦\sqrt{1+x}-1⟧ mendekati nol, ubah selisihnya ke bentuk perkalian sebelum membagi dengan ⟦x⟧.`,
    steps:[
      [...pair`Multiplying by the conjugate produces a difference of squares. § Kalikan dengan bentuk sekawan agar muncul selisih dua kuadrat.`,tex`(\sqrt{1+x}-1)(\sqrt{1+x}+1)=x`],
      [...pair`Work at nearby points where ⟦x\ne0⟧. Now the numerator and denominator share a factor of ⟦x⟧. § Gunakan titik sekitar nol dengan ⟦x\ne0⟧. Sekarang pembilang dan penyebut punya faktor ⟦x⟧ yang sama.`,tex`\frac{\sqrt{1+x}-1}{x}=\frac{1}{\sqrt{1+x}+1}\quad(x\ne0)`],
      [...pair`The new denominator tends to two, so direct substitution now works. § Penyebut barunya mendekati dua, jadi sekarang bisa disubstitusi langsung.`,tex`\lim_{x\to0}\frac{\sqrt{1+x}-1}{x}=\frac12`]
    ]}];
  const parts=window.LESSONS['11.4'];
  parts.concept.push(tex`Sometimes integration by parts needs two rounds. If a logarithm power drops each time, keep reducing it. If sine and cosine alternate and the original definite integral returns, give it a name and solve the resulting equation.`);
  parts.ind.push(tex`Kadang integral parsial perlu dua putaran. Jika pangkat logaritmanya terus turun, ulangi sampai sederhana. Jika sinus dan kosinus bergantian lalu integral tentu awal muncul lagi, beri nama pada integral itu dan selesaikan persamaannya.`);
  parts.practice.push({...q(
    pair`Find ⟦\int_0^1x^2e^x\,dx⟧ by using parts twice. § Cari ⟦\int_0^1x^2e^x\,dx⟧ dengan integral parsial dua kali.`,
    [pair`Choose the polynomial as ⟦u⟧ so its degree drops. § Pilih polinom sebagai ⟦u⟧ agar derajatnya turun.`],
    pair`The first step gives ⟦x^2e^x-2\int xe^x\,dx⟧. The second gives ⟦\int xe^x\,dx=(x-1)e^x+C⟧. Evaluate ⟦[(x^2-2x+2)e^x]_0^1⟧. § Langkah pertama memberi ⟦x^2e^x-2\int xe^x\,dx⟧. Dari langkah kedua, ⟦\int xe^x\,dx=(x-1)e^x+C⟧. Hitung ⟦[(x^2-2x+2)e^x]_0^1⟧.`,tex`⟦e-2⟧`),level:'advanced'});
  const implicit=window.LESSONS['12.1'];
  implicit.concept.push(tex`For a second derivative, differentiate the equation containing ⟦y'⟧ before substituting the point. In a product such as ⟦xy'⟧, the result has two terms ⟦y'+xy''⟧.`);
  implicit.ind.push(tex`Untuk turunan kedua, turunkan persamaan yang memuat ⟦y'⟧ sebelum memasukkan koordinat titik. Pada hasil kali seperti ⟦xy'⟧, muncul dua suku ⟦y'+xy''⟧.`);
  const models=window.LESSONS['12.3'];
  models.concept.push(tex`If the rate contains a gap such as ⟦y'=x(5-y)⟧, name the gap ⟦z=5-y⟧ first. Then ⟦z'=-xz⟧, with the equilibrium ⟦z=0⟧ included.`);
  models.ind.push(tex`Jika laju memuat selisih seperti ⟦y'=x(5-y)⟧, beri nama ⟦z=5-y⟧ pada selisih itu. Maka ⟦z'=-xz⟧, dengan ⟦z=0⟧ sebagai solusi setimbang.`);

  implicit.practice.push({...q(
    pair`On ⟦x^2+y^2=25⟧, find ⟦y''⟧ at ⟦(0,5)⟧. § Pada ⟦x^2+y^2=25⟧, cari ⟦y''⟧ di ⟦(0,5)⟧.`,
    [pair`Differentiate ⟦x+yy'=0⟧ before substituting the point. § Turunkan ⟦x+yy'=0⟧ sebelum memasukkan titik.`],
    pair`At the point, ⟦y'=-x/y=0⟧. Differentiating once more gives ⟦1+(y')^2+yy''=0⟧, so ⟦1+5y''=0⟧. § Di titik itu, ⟦y'=-x/y=0⟧. Turunkan sekali lagi sehingga ⟦1+(y')^2+yy''=0⟧, lalu dapat ⟦1+5y''=0⟧.`,tex`⟦-1/5⟧`,'-1/5'),level:'challenge'});
  models.practice.push({...q(
    pair`Solve ⟦y'=2(3-y)⟧, ⟦y(0)=1⟧. What is the equilibrium? § Selesaikan ⟦y'=2(3-y)⟧, ⟦y(0)=1⟧. Apa solusi setimbangnya?`,
    [pair`Set ⟦z=3-y⟧. What equation does ⟦z⟧ satisfy? § Ambil ⟦z=3-y⟧. Persamaan apa yang dipenuhi ⟦z⟧?`],
    pair`⟦z'=-2z⟧ and ⟦z(0)=2⟧ give ⟦z=2e^{-2x}⟧. The equilibrium is ⟦z=0⟧, or ⟦y=3⟧. § ⟦z'=-2z⟧ dan ⟦z(0)=2⟧ memberi ⟦z=2e^{-2x}⟧. Solusi setimbangnya ⟦z=0⟧, atau ⟦y=3⟧.`,tex`⟦y=3-2e^{-2x}\quad (y_{\mathrm{eq}}=3)⟧`),level:'challenge'});
})();
