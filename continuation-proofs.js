(() => {
  'use strict';

  const proof=(title,idea,steps,diagram)=>({title,idea,steps,diagram});
  const proofs={
    '10.1':[
      proof(['Why the derivative of a square is 2x','Kenapa turunan x² adalah 2x'],
        ['Start with a line through two points. Bring the second point closer and watch what happens to the gradient.',
         'Mulai dari garis yang melewati dua titik pada kurva. Dekatkan titik kedua, lalu lihat gradiennya mendekati nilai berapa.'],
        [
          ['The points are at ⟦x⟧ and ⟦x+h⟧. To find the gradient, divide the change in height by the horizontal step ⟦h⟧.',
           'Kedua titik ada di ⟦x⟧ dan ⟦x+h⟧. Gradiennya adalah perubahan tinggi dibagi langkah mendatar ⟦h⟧.',
           'm_h=\\frac{(x+h)^2-x^2}{h}\\quad(h\\ne0)'],
          ['Expand the square. The ⟦x^2⟧ terms cancel. Every term left has a factor of ⟦h⟧, so we can divide it out.',
           'Buka kuadratnya. Suku ⟦x^2⟧ saling menghapus. Semua suku yang tersisa punya faktor ⟦h⟧, jadi faktor itu bisa dicoret.',
           'm_h=\\frac{2xh+h^2}{h}=2x+h'],
          ['Now let the step shrink from either side. The term ⟦h⟧ tends to zero, leaving the tangent gradient ⟦2x⟧.',
           'Sekarang kecilkan langkahnya dari kiri atau kanan. Suku ⟦h⟧ mendekati nol, sehingga gradien garis singgungnya ⟦2x⟧.',
           'f\\prime(x)=\\lim_{h\\to0}(2x+h)=2x']
        ]),
      proof(['Why a corner has no derivative','Kenapa turunan tidak ada di titik sudut'],
        ['A derivative needs the nearby gradients to approach one value. Test both sides of the corner in ⟦y=|x|⟧.',
         'Turunan ada jika gradien dari kedua sisi mendekati nilai yang sama. Coba cek kedua sisi titik sudut pada ⟦y=|x|⟧.'],
        [
          ['At the corner, the height is zero. A step of ⟦h⟧ takes us to height ⟦|h|⟧.',
           'Tinggi kurva di titik sudut adalah nol. Setelah melangkah sejauh ⟦h⟧, tingginya menjadi ⟦|h|⟧.',
           'm_h=\\frac{|h|}{h}'],
          ['To the right, ⟦h>0⟧ and the quotient is ⟦1⟧. To the left, ⟦h<0⟧ and the quotient is ⟦-1⟧.',
           'Dari kanan, ⟦h>0⟧ dan rasionya ⟦1⟧. Dari kiri, ⟦h<0⟧ dan rasionya ⟦-1⟧.',
           '\\lim_{h\\to0^-}m_h=-1,\\qquad \\lim_{h\\to0^+}m_h=1'],
          ['These gradients approach different values, so ⟦|x|⟧ has no derivative at zero.',
           'Karena limit gradien dari kiri dan kanan berbeda, ⟦|x|⟧ tidak punya turunan di nol.']
        ])
    ],
    '10.2':[
      proof(['Two limits from the unit circle','Dua limit dari lingkaran satuan'],
        ['Compare the areas in the diagram. Their order will help us find what ⟦\\sin h/h⟧ approaches as the angle shrinks.',
         'Bandingkan luas tiga daerah pada gambar. Dari urutannya, kita bisa tahu nilai yang didekati ⟦\\sin h/h⟧ saat sudutnya mengecil.'],
        [
          ['Take ⟦0<h<\\pi/2⟧. The two triangles share a base of length ⟦1⟧. Their heights are ⟦\\sin h⟧ and ⟦\\tan h⟧. In between them is a sector of area ⟦h/2⟧, with ⟦h⟧ measured in radians.',
           'Ambil ⟦0<h<\\pi/2⟧. Kedua segitiga punya alas yang sama, panjangnya ⟦1⟧. Tingginya masing-masing ⟦\\sin h⟧ dan ⟦\\tan h⟧. Di antaranya ada juring seluas ⟦h/2⟧, dengan ⟦h⟧ dalam radian.',
           '\\frac12\\sin h<\\frac12 h<\\frac12\\tan h'],
          ['Rearrange the inequality. The middle ratio is squeezed between ⟦\\cos h⟧ and ⟦1⟧. Both go to ⟦1⟧ as ⟦h\\to0^+⟧.',
           'Susun ulang pertidaksamaannya. Rasio di tengah terjepit antara ⟦\\cos h⟧ dan ⟦1⟧. Keduanya mendekati ⟦1⟧ saat ⟦h\\to0^+⟧.',
           '\\cos h<\\frac{\\sin h}{h}<1'],
          ['With a negative angle, both the sine and the denominator change sign. The ratio stays the same, so the left limit is also ⟦1⟧.',
           'Jika sudutnya negatif, sinus dan penyebutnya sama-sama berganti tanda. Rasionya tetap sama, jadi limit dari kiri juga ⟦1⟧.',
           '\\lim_{h\\to0}\\frac{\\sin h}{h}=1'],
          ['For the cosine limit, multiply the top and bottom by ⟦1+\\cos h⟧. One factor becomes the sine ratio we just found. The other tends to ⟦0/2⟧.',
           'Untuk limit kosinus, kalikan pembilang dan penyebut dengan ⟦1+\\cos h⟧. Salah satu faktornya menjadi rasio sinus tadi. Faktor lainnya mendekati ⟦0/2⟧.',
           '\\frac{\\cos h-1}{h}=-\\frac{\\sin h}{h}\\,\\frac{\\sin h}{1+\\cos h}\\longrightarrow0']
        ],'unit-circle'),
      proof(['From the limits to the trig derivatives','Dari limit ke turunan trigonometri'],
        ['The two limits above tell us what happens to the two terms in the sine difference quotient.',
         'Dua limit tadi menentukan nasib dua suku yang muncul saat kita menghitung turunan sinus.'],
        [
          ['Use the angle-addition identity to expand ⟦\\sin(x+h)⟧. Group the terms with ⟦\\sin x⟧ and ⟦\\cos x⟧ separately.',
           'Jabarkan ⟦\\sin(x+h)⟧ dengan identitas jumlah sudut. Kumpulkan suku yang memuat ⟦\\sin x⟧ dan ⟦\\cos x⟧ secara terpisah.',
           '\\frac{\\sin(x+h)-\\sin x}{h}=\\sin x\\,\\frac{\\cos h-1}{h}+\\cos x\\,\\frac{\\sin h}{h}'],
          ['As ⟦h\\to0⟧, the first ratio goes to zero and the second goes to one. That leaves ⟦\\cos x⟧.',
           'Saat ⟦h\\to0⟧, rasio pertama menuju nol dan rasio kedua menuju satu. Yang tersisa adalah ⟦\\cos x⟧.',
           '(\\sin x)\\prime=\\sin x\\cdot0+\\cos x\\cdot1=\\cos x'],
          ['Cosine is sine with the input shifted by ⟦\\pi/2⟧. The shift leaves the rate of change of the input equal to ⟦1⟧.',
           'Kosinus adalah sinus dengan sudut yang digeser sebesar ⟦\\pi/2⟧. Turunan sudut barunya tetap ⟦1⟧.',
           '(\\cos x)\\prime=(\\sin(x+\\pi/2))\\prime=\\cos(x+\\pi/2)=-\\sin x'],
          ['For tangent, apply the quotient rule to sine over cosine. The numerator becomes ⟦1⟧. This works wherever ⟦\\cos x\\ne0⟧.',
           'Untuk tangen, pakai aturan hasil bagi pada sinus dibagi kosinus. Pembilang hasil turunannya menjadi ⟦1⟧. Rumus berlaku saat ⟦\\cos x\\ne0⟧.',
           '(\\tan x)\\prime=\\frac{\\cos^2 x+\\sin^2 x}{\\cos^2 x}=\\sec^2 x']
        ])
    ],
    '10.3':[
      proof(['Why the derivative of ln x is 1/x','Kenapa turunan ln x adalah 1/x'],
        ['Imagine moving the endpoint of the area under ⟦y=1/t⟧. The extra area is a thin strip with a height close to the graph at that endpoint.',
         'Bayangkan batas luas di bawah kurva ⟦y=1/t⟧ digeser sedikit. Luas tambahannya berupa irisan tipis yang tingginya hampir sama dengan tinggi kurva di batas itu.'],
        [
          ['Call the signed area from ⟦1⟧ to ⟦x⟧ the function ⟦L(x)⟧. This starts with a graph and an area.',
           'Sebut luas bertanda dari ⟦1⟧ sampai ⟦x⟧ sebagai fungsi ⟦L(x)⟧. Di sini kita mulai dari grafik dan luasnya.',
           'L(x)=\\int_1^x\\frac{dt}{t}\\quad(x>0)'],
          ['Move the endpoint by ⟦h⟧. Divide the change in area by ⟦h⟧ to get the average height of the strip. As the strip shrinks, this average approaches ⟦1/x⟧.',
           'Geser batasnya sebesar ⟦h⟧. Bagi perubahan luas dengan ⟦h⟧ untuk mendapat tinggi rata-rata irisan. Saat irisan menipis, rata-ratanya mendekati ⟦1/x⟧.',
           'L\\prime(x)=\\lim_{h\\to0}\\frac1h\\int_x^{x+h}\\frac{dt}{t}=\\frac1x'],
          ['Why is this a logarithm? Split the area from ⟦1⟧ to ⟦ab⟧ at ⟦a⟧. In the second piece use ⟦t=au⟧. Its width gains a factor of ⟦a⟧, and its height gains a factor of ⟦1/a⟧. Those factors cancel.',
           'Kenapa ini logaritma? Pecah luas dari ⟦1⟧ sampai ⟦ab⟧ di ⟦a⟧. Pada bagian kedua gunakan ⟦t=au⟧. Lebarnya dikali ⟦a⟧ dan tingginya dikali ⟦1/a⟧, sehingga kedua faktor saling menghapus.',
           'L(ab)=L(a)+\\int_1^b\\frac{du}{u}=L(a)+L(b)\\quad(a,b>0)'],
          ['This is the logarithm addition law. The function is continuous and increasing, and each doubling adds the same positive amount ⟦L(2)⟧. So there is one number ⟦e⟧ for which ⟦L(e)=1⟧. With that base, ⟦L(x)=\\ln x⟧.',
           'Ini sifat penjumlahan logaritma. Fungsinya kontinu dan naik. Setiap kali input digandakan, nilainya bertambah sebesar ⟦L(2)>0⟧. Jadi ada satu bilangan ⟦e⟧ dengan ⟦L(e)=1⟧. Dengan basis ini, ⟦L(x)=\\ln x⟧.']
        ]),
      proof(['Why the derivative of eˣ is eˣ','Kenapa turunan eˣ adalah eˣ'],
        ['Logarithms and exponentials swap input and output. Think of what happens to rise over run when those two changes swap.',
         'Logaritma dan eksponen saling menukar input dan output. Bayangkan apa yang terjadi pada gradien ketika perubahan mendatar dan tegaknya ditukar.'],
        [
          ['On the exponential graph, start at ⟦y=e^x⟧. Move across by ⟦h⟧ and call the change in height ⟦k=e^{x+h}-e^x⟧.',
           'Pada grafik eksponen, mulai dari ⟦y=e^x⟧. Geser mendatar sebesar ⟦h⟧ dan sebut perubahan tingginya ⟦k=e^{x+h}-e^x⟧.',
           '\\ln(y+k)-\\ln y=h'],
          ['The exponential secant has gradient ⟦k/h⟧. The corresponding logarithm secant has gradient ⟦h/k⟧. When ⟦h⟧ shrinks, ⟦k⟧ also shrinks. The logarithm secant approaches ⟦1/y⟧ from the proof above.',
           'Gradien sekan eksponen adalah ⟦k/h⟧. Pada grafik logaritma, gradien sekan yang bersesuaian adalah ⟦h/k⟧. Saat ⟦h⟧ mengecil, ⟦k⟧ ikut mengecil. Dari bukti tadi, gradien sekan logaritma mendekati ⟦1/y⟧.',
           '\\frac{h}{k}=\\frac{\\ln(y+k)-\\ln y}{k}\\longrightarrow\\frac1y'],
          ['Take the reciprocal. The exponential gradient is ⟦y⟧, the height of the original point.',
           'Ambil kebalikannya. Gradien eksponennya adalah ⟦y⟧, yaitu tinggi titik awal.',
           '(e^x)\\prime=\\lim_{h\\to0}\\frac{k}{h}=y=e^x'],
          ['For a different positive base ⟦a⟧, write ⟦a^x=e^{x\\ln a}⟧. The chain rule contributes the constant factor ⟦\\ln a⟧.',
           'Untuk basis positif lain ⟦a⟧, tulis ⟦a^x=e^{x\\ln a}⟧. Aturan rantai menambah faktor konstan ⟦\\ln a⟧.',
           '(a^x)\\prime=a^x\\ln a']
        ])
    ],
    '10.4':[
      proof(['Why the product rule has two terms','Kenapa aturan hasil kali punya dua suku'],
        ['Picture a rectangle. To change both side lengths, change one side first and then the other. The total change in area has two contributions.',
         'Bayangkan persegi panjang. Untuk mengubah kedua sisinya, ubah satu sisi dulu, lalu sisi yang lain. Perubahan luasnya berasal dari dua bagian.'],
        [
          ['Write ⟦u,v⟧ for the original values and ⟦u_h,v_h⟧ for their values at ⟦x+h⟧. Use ⟦u_hv⟧ as the middle product, after changing only ⟦u⟧.',
           'Tulis ⟦u,v⟧ untuk nilai awal dan ⟦u_h,v_h⟧ untuk nilai di ⟦x+h⟧. Pakai ⟦u_hv⟧ sebagai hasil kali di tengah, setelah hanya ⟦u⟧ yang berubah.',
           'u_hv_h-uv=(u_hv_h-u_hv)+(u_hv-uv)'],
          ['Factor each contribution and divide by the step ⟦h⟧. Each fraction now measures the change in just one factor.',
           'Faktorkan masing-masing bagian, lalu bagi dengan langkah ⟦h⟧. Setiap pecahan sekarang mengukur perubahan satu faktor saja.',
           '\\frac{u_hv_h-uv}{h}=u_h\\frac{v_h-v}{h}+v\\frac{u_h-u}{h}'],
          ['Let ⟦h\\to0⟧. The fractions tend to the two derivatives. Since ⟦u⟧ is differentiable, it is continuous and ⟦u_h\\to u⟧.',
           'Ambil ⟦h\\to0⟧. Kedua pecahan mendekati turunannya masing-masing. Karena ⟦u⟧ terdiferensial, ia juga kontinu sehingga ⟦u_h\\to u⟧.',
           '(uv)\\prime=uv\\prime+u\\prime v']
        ]),
      proof(['Where the minus sign in the quotient rule comes from','Dari mana tanda minus pada aturan hasil bagi?'],
        ['Write a quotient as a product with a reciprocal. First find out how the reciprocal changes.',
         'Tulis hasil bagi sebagai ⟦u\\cdot(1/v)⟧. Kita cari dulu bagaimana ⟦1/v⟧ berubah.'],
        [
          ['Let ⟦v_h=v(x+h)⟧ and suppose ⟦v=v(x)\\ne0⟧. For small steps, continuity keeps ⟦v_h⟧ away from zero. Subtract the two reciprocals with a common denominator.',
           'Tulis ⟦v_h=v(x+h)⟧ dan misalkan ⟦v=v(x)\\ne0⟧. Untuk langkah kecil, ⟦v_h⟧ tetap jauh dari nol karena ⟦v⟧ kontinu. Kurangkan kedua pecahan dengan menyamakan penyebut.',
           '\\frac1{v_h}-\\frac1v=\\frac{v-v_h}{v_hv}=-\\frac{v_h-v}{v_hv}'],
          ['Divide by ⟦h⟧. In the limit, the change quotient of ⟦v⟧ gives ⟦v\\prime⟧ and the two denominator factors both tend to ⟦v⟧.',
           'Bagi dengan ⟦h⟧. Saat ⟦h\\to0⟧, rasio perubahan ⟦v⟧ mendekati ⟦v\\prime⟧, dan kedua faktor penyebut mendekati ⟦v⟧.',
           '\\left(\\frac1v\\right)\\prime=-\\frac{v\\prime}{v^2}'],
          ['Apply the product rule to ⟦u\\cdot(1/v)⟧, then combine the two terms. The minus sign and the squared denominator both came from the reciprocal.',
           'Gunakan aturan hasil kali pada ⟦u\\cdot(1/v)⟧, lalu gabungkan kedua suku. Tanda minus dan penyebut kuadrat sama-sama berasal dari turunan fungsi kebalikan.',
           '\\left(\\frac uv\\right)\\prime=\\frac{u\\prime}{v}-\\frac{uv\\prime}{v^2}=\\frac{u\\prime v-uv\\prime}{v^2}']
        ])
    ],

    '11.1':[
      proof(['Why we divide by the inner slope','Kenapa kita membagi dengan gradien fungsi dalam'],
        ['An antiderivative should give the integrand back when differentiated. Use that check to find the missing factor.',
         'Saat diturunkan, antiturunan harus menghasilkan integran semula. Kita pakai cek ini untuk mencari faktor yang tepat.'],
        [
          ['Suppose ⟦F\\prime=f⟧. Try ⟦F(ax+b)⟧ as an antiderivative of ⟦f(ax+b)⟧. Differentiation brings down the inner slope ⟦a⟧.',
           'Misalkan ⟦F\\prime=f⟧. Coba ⟦F(ax+b)⟧ sebagai antiturunan ⟦f(ax+b)⟧. Saat diturunkan, muncul faktor ⟦a⟧ dari fungsi dalam.',
           '\\frac{d}{dx}F(ax+b)=a\\,f(ax+b)'],
          ['Divide our candidate by ⟦a⟧. The extra factor then cancels when we differentiate. This works for ⟦a\\ne0⟧.',
           'Bagi calon antiturunannya dengan ⟦a⟧. Saat diturunkan, faktor tambahan itu saling menghapus. Langkah ini berlaku untuk ⟦a\\ne0⟧.',
           '\\int f(ax+b)\\,dx=\\frac{F(ax+b)}a+C'],
          ['For ⟦\\sin(3x)⟧, begin with ⟦-\\cos(3x)⟧. The derivative would be three times too big, so divide by ⟦3⟧.',
           'Untuk ⟦\\sin(3x)⟧, mulai dari ⟦-\\cos(3x)⟧. Turunannya akan mengandung faktor tambahan ⟦3⟧, jadi bagi antiturunannya dengan ⟦3⟧.',
           '\\frac{d}{dx}\\left[-\\frac13\\cos(3x)\\right]=\\sin(3x)']
        ]),
      proof(['Why the answer is ln |x|','Kenapa hasilnya ln |x|'],
        ['The integrand ⟦1/x⟧ is defined on either side of zero. We can use a single formula to describe its antiderivative on each side.',
         'Integran ⟦1/x⟧ terdefinisi di kedua sisi nol. Satu rumus bisa dipakai untuk menulis antiturunannya di masing-masing sisi.'],
        [
          ['On the positive side, ⟦|x|=x⟧. The logarithm derivative is already ⟦1/x⟧.',
           'Di sisi positif, ⟦|x|=x⟧. Turunan logaritmanya langsung memberi ⟦1/x⟧.',
           '\\frac{d}{dx}\\ln|x|=\\frac{d}{dx}\\ln x=\\frac1x\\quad(x>0)'],
          ['On the negative side, ⟦|x|=-x⟧, which is positive. The inner derivative gives a minus sign, and the denominator is ⟦-x⟧. Both signs cancel.',
           'Di sisi negatif, ⟦|x|=-x⟧ sehingga isi logaritmanya positif. Turunan bagian dalam memberi tanda minus, dan penyebutnya ⟦-x⟧. Kedua tanda minus saling menghapus.',
           '\\frac{d}{dx}\\ln(-x)=\\frac{-1}{-x}=\\frac1x\\quad(x<0)'],
          ['We get ⟦\\ln|x|+C⟧ on either interval. The constant can be chosen separately on each side of zero.',
           'Hasilnya ⟦\\ln|x|+C⟧ pada masing-masing interval. Konstanta di kiri dan kanan nol boleh berbeda.']
        ])
    ],
    '11.2':[
      proof(['Why substitution changes the bounds','Kenapa batas integral ikut berubah'],
        ['Substitution gives the inside expression a new name. The chain rule explains the factor outside, and the new name tells us how to rewrite the bounds.',
         'Substitusi memberi nama baru pada fungsi dalam. Aturan rantai menjelaskan faktor di luar, dan perubahan variabel menentukan batas barunya.'],
        [
          ['Let ⟦u=g(x)⟧ and suppose ⟦F\\prime(u)=f(u)⟧. Differentiate ⟦F(g(x))⟧. The outside factor ⟦g\\prime(x)⟧ appears because ⟦g(x)⟧ also changes.',
           'Ambil ⟦u=g(x)⟧ dan misalkan ⟦F\\prime(u)=f(u)⟧. Turunkan ⟦F(g(x))⟧. Faktor ⟦g\\prime(x)⟧ muncul karena bagian dalam ⟦g(x)⟧ ikut berubah.',
           '\\frac{d}{dx}F(g(x))=f(g(x))g\\prime(x)'],
          ['Integrate the derivative. At ⟦x=a⟧ the input to ⟦F⟧ is ⟦g(a)⟧, and at ⟦x=b⟧ it is ⟦g(b)⟧. The same difference comes from integrating ⟦f⟧ between those new bounds.',
           'Integralkan hasil turunan tadi. Pada ⟦x=a⟧, input untuk ⟦F⟧ adalah ⟦g(a)⟧. Pada ⟦x=b⟧, inputnya ⟦g(b)⟧. Selisih yang sama diperoleh dengan mengintegralkan ⟦f⟧ di antara kedua batas baru.',
           '\\int_a^b f(g(x))g\\prime(x)\\,dx=F(g(b))-F(g(a))=\\int_{g(a)}^{g(b)} f(u)\\,du'],
          ['For instance, if ⟦u=1-x^2⟧ and ⟦x⟧ runs from ⟦0⟧ to ⟦1⟧, the new bounds run from ⟦1⟧ to ⟦0⟧. Keep that order unless you also change the sign.',
           'Misalnya, jika ⟦u=1-x^2⟧ dan ⟦x⟧ bergerak dari ⟦0⟧ ke ⟦1⟧, batas baru berjalan dari ⟦1⟧ ke ⟦0⟧. Pertahankan urutan itu. Kalau dibalik, ubah juga tandanya.']
        ])
    ],
    '11.3':[
      proof(['Why distance uses absolute values','Kenapa jarak tempuh memakai nilai mutlak'],
        ['Walk three metres forward and two metres back. You travelled five metres, and you finish one metre from the starting point in the forward direction.',
         'Bayangkan berjalan tiga meter maju, lalu dua meter mundur. Jarak tempuhnya lima meter dan posisi akhirnya satu meter di depan titik awal.'],
        [
          ['Velocity is the derivative of position. Integrating it recovers the change in position, which keeps the sign of the motion.',
           'Kecepatan adalah turunan posisi. Mengintegralkannya memberi perubahan posisi dengan tanda arah geraknya.',
           '\\int_a^b v(t)\\,dt=s(b)-s(a)'],
          ['Between changes of direction, the sign of velocity stays fixed. The distance covered in that piece is the magnitude of the change in position.',
           'Di antara dua pergantian arah, tanda kecepatannya tetap. Jarak pada bagian itu adalah besar perubahan posisinya.'],
          ['Split the motion into those pieces and add the distances. Each area counts positively, which is what integrating the speed ⟦|v(t)|⟧ does.',
           'Pecah geraknya saat arah berubah, lalu jumlahkan jarak setiap bagian. Semua luas ikut menambah jarak, sesuai dengan integral kelajuan ⟦|v(t)|⟧.',
           '\\int_a^b |v(t)|\\,dt']
        ]),
      proof(['Why area between curves uses top minus bottom','Kenapa luas antara kurva memakai atas dikurangi bawah'],
        ['Think of the region as many narrow vertical strips. Each strip has a height you can read from both curves at the same x.',
         'Bayangkan daerahnya terdiri dari banyak irisan tegak yang tipis. Tinggi tiap irisan dibaca dari kedua kurva pada nilai x yang sama.'],
        [
          ['At that x, start at the lower curve ⟦g(x)⟧ and measure up to the higher curve ⟦f(x)⟧. The vertical distance is ⟦f(x)-g(x)⟧.',
           'Pada nilai x itu, mulai dari kurva bawah ⟦g(x)⟧ lalu ukur sampai kurva atas ⟦f(x)⟧. Jarak tegaknya adalah ⟦f(x)-g(x)⟧.'],
          ['Multiply each height by its strip width and add. As the strips get thinner, the sum approaches the integral of their heights.',
           'Kalikan tiap tinggi dengan lebar irisannya, lalu jumlahkan. Saat irisan makin tipis, jumlahnya mendekati integral tinggi irisan.',
           '\\int_a^b [f(x)-g(x)]\\,dx\\quad(f\\ge g)'],
          ['If the curves swap places, split at the crossing and use the higher curve first on each piece. Absolute value does that in one expression.',
           'Jika kurva atas dan bawah bertukar, pecah di titik potong. Pada tiap bagian, kurangi kurva yang lebih tinggi dengan yang lebih rendah. Nilai mutlak merangkum cara itu.',
           '\\int_a^b |f(x)-g(x)|\\,dx']
        ])
    ],
    '11.4':[
      proof(['Where integration by parts comes from','Dari mana rumus integral parsial?'],
        ['The product rule makes two terms. If we know one of their integrals, we can use the product to find the other.',
         'Aturan hasil kali menghasilkan dua suku. Jika salah satu integralnya mudah dihitung, hasil kali awal membantu kita mencari integral suku yang lain.'],
        [
          ['Start with the product rule. To integrate ⟦uv\\prime⟧, keep that term on one side and subtract ⟦u\\prime v⟧ on the other.',
           'Mulai dari aturan hasil kali. Karena yang ingin diintegralkan adalah ⟦uv\\prime⟧, pisahkan suku itu dengan mengurangkan ⟦u\\prime v⟧.',
           '(uv)\\prime=u\\prime v+uv\\prime\\quad\\Longrightarrow\\quad uv\\prime=(uv)\\prime-u\\prime v'],
          ['Integrate both sides. Integrating ⟦(uv)\\prime⟧ gives the change in ⟦uv⟧ between the bounds. Use ⟦dv=v\\prime(x)\\,dx⟧ and ⟦du=u\\prime(x)\\,dx⟧ to shorten the notation.',
           'Integralkan kedua ruas. Integral dari ⟦(uv)\\prime⟧ memberi perubahan nilai ⟦uv⟧ antara kedua batas. Singkat notasinya dengan ⟦dv=v\\prime(x)\\,dx⟧ dan ⟦du=u\\prime(x)\\,dx⟧.',
           '\\int_a^b u\\,dv=[uv]_a^b-\\int_a^b v\\,du'],
          ['Without bounds, keep ⟦uv⟧ and include the integration constant. When choosing ⟦u⟧, look for a derivative that simplifies the remaining integral.',
           'Untuk integral tak tentu, tulis ⟦uv⟧ dan tambahkan konstanta integrasi. Saat memilih ⟦u⟧, cari yang turunannya membuat integral sisa lebih mudah.',
           '\\int u\\,dv=uv-\\int v\\,du+C']
        ]),
      proof(['Why partial fractions work','Kenapa pecahan parsial bisa dipakai'],
        ['Combining simple fractions can produce a complicated denominator. Partial fractions run that algebra in reverse.',
         'Saat pecahan sederhana digabung, penyebutnya bisa menjadi lebih rumit. Pecahan parsial membalik proses aljabar itu.'],
        [
          ['Try combining ⟦1/(x+1)⟧ and ⟦-1/(x+2)⟧. Once the denominators match, the two x terms cancel. What is left in the numerator is exactly ⟦1⟧.',
           'Coba gabungkan ⟦1/(x+1)⟧ dan ⟦-1/(x+2)⟧. Setelah penyebut disamakan, kedua suku x saling menghapus. Pembilang yang tersisa tepat ⟦1⟧.',
           '\\frac1{x+1}-\\frac1{x+2}=\\frac{(x+2)-(x+1)}{(x+1)(x+2)}=\\frac1{(x+1)(x+2)}'],
          ['Both fractions on the left now integrate using the logarithm rule. Work on an interval that avoids ⟦-1⟧ and ⟦-2⟧.',
           'Kedua pecahan di kiri sekarang bisa diintegralkan dengan aturan logaritma. Gunakan interval yang tidak memuat ⟦-1⟧ dan ⟦-2⟧.',
           '\\int\\frac{dx}{(x+1)(x+2)}=\\ln|x+1|-\\ln|x+2|+C'],
          ['The same subtraction works for distinct ⟦a,b⟧. After combining the fractions, the numerator is ⟦a-b⟧, so divide by that constant. For a linear numerator, find both coefficients by comparing numerators.',
           'Cara yang sama berlaku untuk ⟦a,b⟧ yang berbeda. Setelah kedua pecahan digabung, pembilangnya ⟦a-b⟧, jadi bagi dengan konstanta itu. Untuk pembilang linear, cari kedua koefisien dengan menyamakan pembilang.',
           '\\frac1{(x-a)(x-b)}=\\frac1{a-b}\\left(\\frac1{x-a}-\\frac1{x-b}\\right)']
        ])
    ]
  };

  for(const [id,items] of Object.entries(proofs))window.LESSONS[id].proofs=items;


  function drawSineLimit(canvas){
    const draw=()=>{
      const {width,height}=canvas.getBoundingClientRect();
      if(!width||!height)return;
      const ratio=window.devicePixelRatio||1;
      canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
      const ctx=canvas.getContext('2d');
      ctx.scale(ratio,ratio);
      const h=.68, r=Math.min(width-105,(height-62)/Math.tan(h)), x=(width-r)/2, y=height-31;
      const point=(a,b)=>[x+r*a,y-r*b];
      const O=point(0,0), A=point(1,0), P=point(Math.cos(h),Math.sin(h)), Q=point(1,Math.tan(h));
      function polygon(points,fill,stroke){
        ctx.beginPath();
        points.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));
        ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke();
      }
      polygon([O,A,Q],'#f8e9d0','#9e6d38');
      ctx.beginPath();ctx.moveTo(...O);ctx.arc(x,y,r,-h,0);ctx.closePath();
      ctx.fillStyle='#e9e1ef';ctx.fill();ctx.strokeStyle='#7c628c';ctx.stroke();
      polygon([O,A,P],'#c1e5eb','#177288');
      ctx.beginPath();ctx.arc(x,y,25,-h,0);ctx.strokeStyle='#2b5369';ctx.stroke();
      ctx.fillStyle='#24475b';ctx.font='600 14px system-ui';
      ctx.fillText('h',x+32,y-9);
      for(const [label,[a,b],dx,dy] of [['O',O,-13,16],['A',A,4,18],['P',P,-10,-9],['T',Q,8,-4]]){
        ctx.fillText(label,a+dx,b+dy);
      }
    };
    const observer=new ResizeObserver(draw);
    observer.observe(canvas);
    return observer;
  }
  window.ContinuationProofs={drawSineLimit};
})();

