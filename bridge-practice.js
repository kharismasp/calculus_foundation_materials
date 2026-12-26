(() => {
  'use strict';
  const b = strings => strings.raw[0].split('§').map(s=>s.trim());
  const lessons = {};
  const quiz = (prompt, options, correct, feedback) => ({prompt,options,correct,feedback});
  const plan = (prompt,hint,comparison) => ({prompt,hint,comparison});
  const solve = (prompt,hints,steps) => ({prompt,hints,steps});
  const add = (id,recognise,setup,independent) => {lessons[id]={recognise,setup,independent};};

  add('10.0',
    quiz(b`Both sides approach height ⟦2⟧. The filled dot at ⟦x=0⟧ has height ⟦7⟧. What is the two-sided limit? § Dari kiri dan kanan, tinggi grafik mendekati ⟦2⟧. Titik penuh di ⟦x=0⟧ tingginya ⟦7⟧. Berapa limit dua sisinya?`,
      [b`⟦2⟧ § ⟦2⟧`,b`⟦7⟧ § ⟦7⟧`,b`It does not exist. § Limitnya tidak ada.`],0,
      [b`Both sides head to ⟦2⟧, so the limit is ⟦2⟧. The value at zero is separate. § Kedua sisi menuju ⟦2⟧, jadi limitnya ⟦2⟧. Nilai tepat di nol adalah informasi yang berbeda.`,
       b`⟦7⟧ is the value at the point. Follow the heights just to either side. § ⟦7⟧ adalah nilai di titiknya. Ikuti tinggi grafik dari samping kiri dan kanan.`,
       b`The heights from both sides agree, even though the filled dot is elsewhere. § Kedua sisi menuju tinggi yang sama, meskipun titik penuhnya berada di tempat lain.`]),
    plan(b`A function is ⟦3+x^2⟧ for ⟦x<0⟧ and ⟦4-x⟧ for ⟦x\ge0⟧. Write the two limits you would compare. § Fungsi bernilai ⟦3+x^2⟧ untuk ⟦x<0⟧ dan ⟦4-x⟧ untuk ⟦x\ge0⟧. Tulis dua limit yang perlu dibandingkan.`,
      b`Choose the formula from each side of zero. § Pilih rumus yang berlaku di tiap sisi nol.`,
      b`On the left, ⟦\lim_{x\to0^-}(3+x^2)=3⟧. On the right, ⟦\lim_{x\to0^+}(4-x)=4⟧. Compare ⟦3⟧ with ⟦4⟧. § Dari kiri, ⟦\lim_{x\to0^-}(3+x^2)=3⟧. Dari kanan, ⟦\lim_{x\to0^+}(4-x)=4⟧. Bandingkan ⟦3⟧ dengan ⟦4⟧.`),
    solve(b`Decide whether ⟦\lim_{x\to1}|x-1|/(x-1)⟧ exists. Explain your decision. § Tentukan apakah ⟦\lim_{x\to1}|x-1|/(x-1)⟧ ada. Jelaskan alasannya.`,
      [b`What is the sign of ⟦x-1⟧ on each side? § Apa tanda ⟦x-1⟧ pada masing-masing sisi?`,b`Below ⟦1⟧, write ⟦|x-1|=-(x-1)⟧. § Saat ⟦x<1⟧, tulis ⟦|x-1|=-(x-1)⟧.`],
      [b`On the left, the ratio is always ⟦-1⟧. On the right it is always ⟦1⟧. § Di kiri, rasionya selalu ⟦-1⟧. Di kanan, rasionya selalu ⟦1⟧.`,b`The limits disagree, so the two-sided limit does not exist. § Kedua limit berbeda, jadi limit dua sisinya tidak ada.`]));

  add('10.1',
    quiz(b`For a secant through ⟦x=a⟧ and ⟦x=a+h⟧, what belongs in the numerator of its slope? § Untuk garis sekan yang melalui ⟦x=a⟧ dan ⟦x=a+h⟧, apa pembilang gradiennya?`,
      [b`⟦f(a+h)⟧ § ⟦f(a+h)⟧`,b`⟦f(a+h)-f(a)⟧ § ⟦f(a+h)-f(a)⟧`,b`⟦h⟧ § ⟦h⟧`],1,
      [b`That is one height. A slope uses the change in height. § Itu satu nilai tinggi. Gradien memakai selisih tinggi.`,b`That is the change in height. Divide it by the horizontal change ⟦h⟧. § Itu selisih tingginya. Bagi dengan perubahan mendatar ⟦h⟧.`,b`⟦h⟧ is the horizontal change and belongs in the denominator. § ⟦h⟧ adalah perubahan mendatar yang diletakkan di penyebut.`]),
    plan(b`Set up the secant quotient for ⟦f(x)=x^3⟧ at ⟦x=1⟧. Simplify while ⟦h\ne0⟧. § Susun rasio sekan untuk ⟦f(x)=x^3⟧ di ⟦x=1⟧. Sederhanakan saat ⟦h\ne0⟧.`,b`Subtract ⟦f(1)⟧ before dividing. § Kurangi dengan ⟦f(1)⟧ sebelum membagi.`,b`⟦((1+h)^3-1)/h=(3h+3h^2+h^3)/h=3+3h+h^2⟧. § ⟦((1+h)^3-1)/h=(3h+3h^2+h^3)/h=3+3h+h^2⟧.`),
    solve(b`Let ⟦f(x)=1/(1-x)⟧ for ⟦x<0⟧ and ⟦f(x)=b+ax+x^2⟧ for ⟦x\ge0⟧. Choose ⟦a,b⟧ so that the graph joins smoothly at zero. Justify your choices. § Untuk ⟦x<0⟧, ⟦f(x)=1/(1-x)⟧. Untuk ⟦x\ge0⟧, ⟦f(x)=b+ax+x^2⟧. Pilih ⟦a,b⟧ agar sambungannya mulus di nol. Beri alasan.`,
      [b`Match the height first. § Samakan tinggi dulu.`,b`For ⟦h<0⟧, simplify ⟦[1/(1-h)-1]/h⟧. § Untuk ⟦h<0⟧, sederhanakan ⟦[1/(1-h)-1]/h⟧.`],
      [b`The left limit of the height is ⟦1⟧, so continuity requires ⟦b=1⟧. § Tinggi dari kiri mendekati ⟦1⟧, jadi kontinuitas mensyaratkan ⟦b=1⟧.`,b`The left secant quotient becomes ⟦1/(1-h)\to1⟧. The right quotient is ⟦a+h\to a⟧. Match them to get ⟦a=1⟧. § Rasio sekan kiri menjadi ⟦1/(1-h)\to1⟧. Dari kanan, rasionya ⟦a+h\to a⟧. Samakan keduanya sehingga ⟦a=1⟧.`]));

  add('12.2',
    quiz(b`Direct substitution into a limit gives the form ⟦0/0⟧. What do you know so far? § Substitusi langsung memberi bentuk ⟦0/0⟧. Apa yang sudah bisa disimpulkan?`,
      [b`The limit is zero. § Limitnya nol.`,b`The limit is one. § Limitnya satu.`,b`More work is needed to find the limit. § Perlu satu langkah lagi untuk menentukan limitnya.`],2,
      [b`Both parts tend to zero. Their relative rates decide the quotient. § Kedua bagian mendekati nol. Laju keduanya menentukan hasil bagi.`,b`The two parts can shrink at different rates. Check how they are related. § Kedua bagian bisa mengecil dengan laju berbeda. Periksa hubungan keduanya.`,b`Try simplifying first. A factor or a conjugate can reveal the nearby values. § Coba sederhanakan dulu. Faktor atau bentuk sekawan bisa memperjelas nilai di sekitarnya.`]),
    plan(b`Write one line that simplifies ⟦(\sqrt{4+x}-2)/x⟧ near zero. § Tulis satu baris yang menyederhanakan ⟦(\sqrt{4+x}-2)/x⟧ di sekitar nol.`,
      b`Which sum multiplies with ⟦\sqrt{4+x}-2⟧ to give a difference of squares? § Jumlah apa yang jika dikalikan dengan ⟦\sqrt{4+x}-2⟧ memberi selisih kuadrat?`,
      b`Multiply top and bottom by ⟦\sqrt{4+x}+2⟧. For ⟦x\ne0⟧, the quotient becomes ⟦1/(\sqrt{4+x}+2)⟧. § Kalikan pembilang dan penyebut dengan ⟦\sqrt{4+x}+2⟧. Untuk ⟦x\ne0⟧, bentuknya menjadi ⟦1/(\sqrt{4+x}+2)⟧.`),
    solve(b`Find ⟦\lim_{x\to\infty}(x+\sin(3x))/x⟧. A friend says the limit fails because the quotient of derivatives oscillates. What would you say? § Cari ⟦\lim_{x\to\infty}(x+\sin(3x))/x⟧. Seorang teman bilang limitnya tidak ada karena rasio turunannya berosilasi. Bagaimana tanggapanmu?`,
      [b`Separate the term that is exactly one. § Pisahkan suku yang tepat bernilai satu.`,b`For ⟦x>0⟧, bound the remaining term in absolute value by ⟦1/x⟧. § Untuk ⟦x>0⟧, batasi nilai mutlak suku sisanya dengan ⟦1/x⟧.`],
      [b`The quotient is ⟦1+\sin(3x)/x⟧. Since ⟦|\sin(3x)/x|\le1/x\to0⟧, the limit is ⟦1⟧. § Rasionya ⟦1+\sin(3x)/x⟧. Karena ⟦|\sin(3x)/x|\le1/x\to0⟧, limitnya ⟦1⟧.`,b`L’Hôpital gives no conclusion when the derivative quotient has no limit. The original quotient can still have one. § Jika rasio turunan tidak punya limit, L’Hôpital tidak memberi kesimpulan. Rasio semula masih bisa punya limit.`]));

  add('12.4',
    quiz(b`Given ⟦\cos x=1-x^2/2+x^4/24+O(x^6)⟧, which term survives first in ⟦1-\cos x-x^2/2⟧? § Diketahui ⟦\cos x=1-x^2/2+x^4/24+O(x^6)⟧. Suku mana yang tersisa pertama pada ⟦1-\cos x-x^2/2⟧?`,
      [b`⟦-x^4/24⟧ § ⟦-x^4/24⟧`,b`⟦-x^2/2⟧ § ⟦-x^2/2⟧`,b`⟦x^4/24⟧ § ⟦x^4/24⟧`],0,
      [b`The constant and quadratic terms cancel. Subtracting cosine also changes the sign of its fourth-power term. § Suku konstan dan kuadrat habis. Tanda suku pangkat empat dari kosinus ikut terbalik.`,b`Expand the minus in front of cosine. Its quadratic term then cancels the last term. § Sebarkan tanda minus di depan kosinus. Suku kuadratnya lalu saling hapus dengan suku terakhir.`,b`The power is right. Check the minus sign in front of cosine. § Pangkatnya sudah tepat. Periksa tanda minus di depan kosinus.`]),
    plan(b`For ⟦(e^{2x}-1-2x)/x^2⟧ near zero, decide how far to expand and write the first surviving term of the numerator. § Untuk ⟦(e^{2x}-1-2x)/x^2⟧ dekat nol, tentukan sampai pangkat berapa perlu dijabarkan. Tulis suku pertama yang tersisa di pembilang.`,
      b`The denominator is ⟦x^2⟧. What will happen to terms of higher degree after division? § Penyebutnya ⟦x^2⟧. Apa yang terjadi pada suku berpangkat lebih tinggi setelah pembagian?`,
      b`Expand through degree two: ⟦e^{2x}=1+2x+2x^2+O(x^3)⟧. After cancellation, the leading term is ⟦2x^2⟧. § Jabarkan sampai pangkat dua: ⟦e^{2x}=1+2x+2x^2+O(x^3)⟧. Setelah pembatalan, suku terdepannya ⟦2x^2⟧.`),
    solve(b`Evaluate ⟦\lim_{x\to0}\dfrac{\cos(3x)-1+9x^2/2}{x^4}⟧. Explain why the remaining error disappears. § Hitung ⟦\lim_{x\to0}\dfrac{\cos(3x)-1+9x^2/2}{x^4}⟧. Jelaskan kenapa suku sisa menghilang.`,
      [b`The constant and quadratic terms cancel. Look for the next even power. § Konstanta dan suku kuadrat habis. Cari pangkat genap berikutnya.`,b`The fourth-power term in cosine is ⟦(3x)^4/4!⟧. § Suku pangkat empat kosinus adalah ⟦(3x)^4/4!⟧.`],
      [b`The numerator becomes ⟦81x^4/24+O(x^6)⟧. § Pembilangnya menjadi ⟦81x^4/24+O(x^6)⟧.`,b`After division, the error is ⟦O(x^2)⟧, which tends to zero. The limit is ⟦81/24=27/8⟧. § Setelah dibagi, sisanya ⟦O(x^2)⟧, yang menuju nol. Limitnya ⟦81/24=27/8⟧.`]));

  add('12.1',
    quiz(b`Along an implicit curve, what is the derivative of ⟦xy⟧ with respect to ⟦x⟧? § Pada kurva implisit, apa turunan ⟦xy⟧ terhadap ⟦x⟧?`,
      [b`⟦y⟧ § ⟦y⟧`,b`⟦xy'⟧ § ⟦xy'⟧`,b`⟦y+xy'⟧ § ⟦y+xy'⟧`],2,
      [b`That differentiates the first factor. The second factor also changes. § Itu menurunkan faktor pertama. Faktor kedua juga berubah.`,b`That differentiates the second factor. Add the term from the first. § Itu menurunkan faktor kedua. Tambahkan suku dari faktor pertama.`,b`The product rule gives one term for each changing factor. § Aturan hasil kali memberi satu suku dari tiap faktor yang berubah.`]),
    plan(b`For ⟦x^2+xy+y^2=4⟧, write the differentiated equation with the ⟦y'⟧ terms grouped. § Untuk ⟦x^2+xy+y^2=4⟧, tulis persamaan turunannya dengan suku ⟦y'⟧ dikelompokkan.`,b`⟦y⟧ depends on ⟦x⟧. Apply the chain rule to ⟦y^2⟧. § ⟦y⟧ bergantung pada ⟦x⟧. Pakai aturan rantai pada ⟦y^2⟧.`,b`⟦2x+y+(x+2y)y'=0⟧. Keep this equation before substituting coordinates. § ⟦2x+y+(x+2y)y'=0⟧. Pertahankan persamaan ini sebelum memasukkan koordinat.`),
    solve(b`On ⟦x^2+xy+y^2=4⟧, find ⟦y''⟧ at ⟦(0,2)⟧ and interpret its sign. § Pada ⟦x^2+xy+y^2=4⟧, cari ⟦y''⟧ di ⟦(0,2)⟧ dan jelaskan arti tandanya.`,
      [b`Differentiate the first-derivative equation before plugging in coordinates. § Turunkan persamaan yang memuat ⟦y'⟧ sebelum memasukkan koordinat.`,b`The derivative of ⟦(x+2y)y'⟧ is ⟦(1+2y')y'+(x+2y)y''⟧. § Turunan ⟦(x+2y)y'⟧ adalah ⟦(1+2y')y'+(x+2y)y''⟧.`],
      [b`The first derivative at the point is ⟦-1/2⟧. The second equation is ⟦2+2y'+2(y')^2+(x+2y)y''=0⟧. § Turunan pertama di titik itu ⟦-1/2⟧. Persamaan kedua adalah ⟦2+2y'+2(y')^2+(x+2y)y''=0⟧.`,b`It gives ⟦3/2+4y''=0⟧, so ⟦y''=-3/8⟧ and the branch is locally concave down. § Dari situ ⟦3/2+4y''=0⟧, jadi ⟦y''=-3/8⟧ dan cabangnya cekung ke bawah di sekitar titik.`]));

  add('11.4',
    quiz(b`For ⟦\int x^2e^x\,dx⟧, which choice will lower the polynomial degree? § Untuk ⟦\int x^2e^x\,dx⟧, pilihan mana yang akan menurunkan derajat polinomnya?`,
      [b`⟦u=x^2,\ dv=e^x\,dx⟧ § ⟦u=x^2,\ dv=e^x\,dx⟧`,b`⟦u=e^x,\ dv=x^2\,dx⟧ § ⟦u=e^x,\ dv=x^2\,dx⟧`,b`⟦u=1,\ dv=x^2e^x\,dx⟧ § ⟦u=1,\ dv=x^2e^x\,dx⟧`],0,
      [b`⟦du=2x\,dx⟧ and ⟦v=e^x⟧. The new integral has degree one. § ⟦du=2x\,dx⟧ dan ⟦v=e^x⟧. Integral yang baru berderajat satu.`,b`This choice integrates the polynomial, raising it to degree three. § Pilihan ini mengintegralkan polinom, sehingga derajatnya naik ke tiga.`,b`Finding ⟦v⟧ would already require the original integral. § Mencari ⟦v⟧ dengan pilihan ini sudah memerlukan integral semula.`]),
    plan(b`Write just the first integration-by-parts line for ⟦\int x^2\sin x\,dx⟧. § Tulis satu baris pertama integral parsial untuk ⟦\int x^2\sin x\,dx⟧.`,b`Keep the polynomial as ⟦u⟧ and check the sign of the antiderivative of sine. § Jadikan polinom sebagai ⟦u⟧ dan cek tanda antiturunan sinus.`,b`⟦u=x^2⟧ and ⟦v=-\cos x⟧ give ⟦-x^2\cos x+2\int x\cos x\,dx⟧. § ⟦u=x^2⟧ dan ⟦v=-\cos x⟧ memberi ⟦-x^2\cos x+2\int x\cos x\,dx⟧.`),
    solve(b`Evaluate ⟦I=\int_0^{\pi/2}e^x\cos x\,dx⟧. What can you do if the original integral comes back? § Hitung ⟦I=\int_0^{\pi/2}e^x\cos x\,dx⟧. Apa yang bisa dilakukan jika integral awal muncul lagi?`,
      [b`Use ⟦dv=e^x\,dx⟧, and name the sine integral ⟦J⟧. § Gunakan ⟦dv=e^x\,dx⟧ dan beri nama ⟦J⟧ pada integral sinus.`,b`After two rounds, solve a short equation for ⟦I⟧. § Setelah dua putaran, selesaikan persamaan sederhana untuk ⟦I⟧.`],
      [b`The cosine integral gives ⟦I=[e^x\cos x]_0^{\pi/2}+J=-1+J⟧. § Integral kosinus memberi ⟦I=[e^x\cos x]_0^{\pi/2}+J=-1+J⟧.`,b`The sine integral gives ⟦J=[e^x\sin x]_0^{\pi/2}-I=e^{\pi/2}-I⟧. So ⟦2I=e^{\pi/2}-1⟧, hence ⟦I=(e^{\pi/2}-1)/2⟧. § Integral sinus memberi ⟦J=[e^x\sin x]_0^{\pi/2}-I=e^{\pi/2}-I⟧. Jadi ⟦2I=e^{\pi/2}-1⟧, sehingga ⟦I=(e^{\pi/2}-1)/2⟧.`]));

  add('12.3',
    quiz(b`In ⟦y'=3(6-y)⟧, which value of ⟦y⟧ gives equilibrium? § Pada ⟦y'=3(6-y)⟧, nilai ⟦y⟧ mana yang menjadi solusi setimbang?`,
      [b`⟦0⟧ § ⟦0⟧`,b`⟦3⟧ § ⟦3⟧`,b`⟦6⟧ § ⟦6⟧`],2,
      [b`At zero the rate is ⟦18⟧, so the value changes. § Di nol lajunya ⟦18⟧, jadi nilainya masih berubah.`,b`Three is the multiplier. Find when the bracket becomes zero. § Tiga adalah pengali. Cari kapan isi kurung menjadi nol.`,b`At ⟦6⟧ the rate is zero, so the constant function fits the equation. § Di ⟦6⟧, lajunya nol, jadi fungsi konstan tersebut memenuhi persamaan.`]),
    plan(b`Rewrite ⟦y'=2x(6-y)⟧ as an equation for the gap ⟦z=6-y⟧. § Tulis ulang ⟦y'=2x(6-y)⟧ sebagai persamaan untuk selisih ⟦z=6-y⟧.`,b`Differentiating the gap gives ⟦z'=-y'⟧. § Menurunkan selisih memberi ⟦z'=-y'⟧.`,b`Replace ⟦6-y⟧ with ⟦z⟧ to get ⟦z'=-2xz⟧. § Ganti ⟦6-y⟧ dengan ⟦z⟧ sehingga ⟦z'=-2xz⟧.`),
    solve(b`Solve ⟦y'=2x(6-y)⟧, ⟦y(0)=2⟧, for ⟦x\ge0⟧. When has the initial gap to equilibrium halved? § Selesaikan ⟦y'=2x(6-y)⟧, ⟦y(0)=2⟧, untuk ⟦x\ge0⟧. Kapan selisih awal menuju keadaan setimbang menjadi setengahnya?`,
      [b`The initial gap ⟦z(0)⟧ is ⟦4⟧. § Selisih awal ⟦z(0)⟧ adalah ⟦4⟧.`,b`Separate to get ⟦\ln|z|=-x^2+C⟧ on the nonzero solution. § Pisahkan variabel sehingga ⟦\ln|z|=-x^2+C⟧ pada solusi tak nol.`],
      [b`The gap is ⟦z=4e^{-x^2}⟧, so ⟦y=6-4e^{-x^2}⟧. § Selisihnya ⟦z=4e^{-x^2}⟧, sehingga ⟦y=6-4e^{-x^2}⟧.`,b`Half the gap gives ⟦e^{-x^2}=1/2⟧. On ⟦x\ge0⟧ this happens at ⟦x=\sqrt{\ln2}⟧. § Setengah selisih memberi ⟦e^{-x^2}=1/2⟧. Pada ⟦x\ge0⟧, ini terjadi saat ⟦x=\sqrt{\ln2}⟧.`]));

  window.BridgePractice = {lessons};
})();
