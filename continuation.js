(() => {
  'use strict';

  const chapters = [
    {id:10, title:'Limits and new derivatives', titleId:'Limit dan turunan fungsi lain',
      summary:['From secant slopes to derivatives of trigonometric, exponential and logarithmic functions.',
        'Dari gradien garis sekan ke turunan fungsi trigonometri, eksponen, dan logaritma.']},
    {id:11, title:'Integration beyond powers', titleId:'Integral fungsi selain pangkat',
      summary:['Reverse the new derivative rules, then use them for area, motion and harder integrals.',
        'Balik aturan turunan yang baru untuk menghitung luas, memahami gerak, dan menyelesaikan integral lanjutan.']},
    {id:12, title:'Advanced calculus', titleId:'Kalkulus lanjutan',
      summary:['Differentiate implicit curves, evaluate limits and model or approximate functions.',
        'Turunkan kurva implisit, hitung limit, lalu gunakan kalkulus untuk memodelkan atau menghampiri fungsi.']}
  ];
  function question(prompt,hint,working,answer,expected='',target=['Your answer','Jawabanmu']){
    const answerPair=Array.isArray(answer)?answer:[answer,answer];
    const hints=Array.isArray(hint[0])?hint:[hint];
    return {prompt:prompt[0],promptId:prompt[1],hintsEn:hints.map(pair=>pair[0]),hints:hints.map(pair=>pair[1]),
      workingEn:working[0],workingId:working[1],answer:answerPair[0],answerId:answerPair[1],expected,target:target[0],targetId:target[1]};
  }
  function lesson(id,title,idea,link,formula,concept,prompt,steps,practice,feedback){
    window.LESSONS[id]={id,title:title[0],titleId:title[1],idea,link,formula,
      concept:concept.map(p=>p[0]),ind:concept.map(p=>p[1]),
      example:{prompt:prompt[0],promptId:prompt[1],stepsEn:steps.map(p=>p[0]),steps:steps.map(p=>p[1])},
      practice:practice.map((q,i)=>({...q,level:['core','challenge','advanced'][i]})),feedback};
  }

  lesson('10.1',['Limits and gradients','Limit dan gradien'],
    ['A limit describes the value you approach. A tangent slope can be read as the limit of nearby secant slopes.',
      'Limit menyatakan nilai yang didekati. Gradien garis singgung diperoleh dengan melihat gradien garis sekan saat dua titiknya makin dekat.'],
    ['In 7.1 you moved a second point along a curve. Now choose points from both sides and describe what their slopes approach.',
      'Di 7.1 kamu menggeser titik kedua di sepanjang kurva. Sekarang coba dekati titik tetap dari kiri dan kanan, lalu amati gradiennya.'],
    "m_h=\\frac{f(a+h)-f(a)}{h},\\quad f'(a)=\\lim_{h\\to0}m_h",
    [
      ['Start with two distinct points, at ⟦a⟧ and ⟦a+h⟧. Divide the change in height by ⟦h⟧.',
        'Mulai dari dua titik berbeda, di ⟦a⟧ dan ⟦a+h⟧. Bagi perubahan tinggi dengan ⟦h⟧.'],
      ['Try small positive and negative steps. If the slopes approach the same finite number on both sides, that number is the derivative.',
        'Coba langkah kecil yang positif dan negatif. Jika gradien dari kedua sisi mendekati bilangan berhingga yang sama, itulah turunannya.'],
      ['For an exact calculation, simplify while ⟦h\\ne0⟧. Then let ⟦h⟧ approach zero. The algebraic first-principles exercises here extend the visual introduction.',
        'Untuk hasil eksak, sederhanakan saat ⟦h\\ne0⟧. Setelah itu biarkan ⟦h⟧ mendekati nol. Latihan aljabar dari definisi ini memperluas pengantar visual.']
    ],
    ['Find the gradient of ⟦f(x)=x^2⟧ at ⟦x=2⟧ from nearby slopes.','Tentukan gradien ⟦f(x)=x^2⟧ di ⟦x=2⟧ dari gradien sekan.'],
    [
      ['The change in height is ⟦(2+h)^2-4=4h+h^2⟧.','Perubahan tingginya ⟦(2+h)^2-4=4h+h^2⟧.'],
      ['For ⟦h\\ne0⟧, the secant slope is ⟦(4h+h^2)/h=4+h⟧.','Untuk ⟦h\\ne0⟧, gradien sekannya ⟦(4h+h^2)/h=4+h⟧.'],
      ['From both sides, ⟦4+h\\to4⟧, so the tangent slope is ⟦4⟧.','Dari kedua sisi, ⟦4+h\\to4⟧. Jadi gradien garis singgungnya ⟦4⟧.']
    ],
    [
      question(['At ⟦x=1⟧ the nearby secant slopes of a curve are ⟦2+h⟧. What number do they approach?', 'Di ⟦x=1⟧, gradien sekan suatu kurva adalah ⟦2+h⟧. Nilai apa yang didekati?'],
        ['Try ⟦h=0.01⟧ and ⟦h=-0.01⟧.','Coba ⟦h=0.01⟧ dan ⟦h=-0.01⟧.'],['The slopes are ⟦2.01⟧ and ⟦1.99⟧ and approach ⟦2⟧ as the steps shrink.','Gradiennya ⟦2.01⟧ dan ⟦1.99⟧. Keduanya mendekati ⟦2⟧ saat langkah makin kecil.'],'⟦2⟧','2'),
      question(['Find the gradient of ⟦x^2+3x⟧ at ⟦x=1⟧ from first principles.','Cari gradien ⟦x^2+3x⟧ di ⟦x=1⟧ dari definisi turunan.'],
        ['Expand ⟦f(1+h)-f(1)⟧ before dividing.','Jabarkan ⟦f(1+h)-f(1)⟧ sebelum membagi.'],['The numerator is ⟦5h+h^2⟧. After dividing by ⟦h⟧, take the limit of ⟦5+h⟧.','Pembilangnya ⟦5h+h^2⟧. Setelah dibagi ⟦h⟧, ambil limit dari ⟦5+h⟧.'],'⟦5⟧','5'),
      question(['At ⟦x=0⟧, compare the left and right secant slopes of ⟦f(x)=|x|⟧. Does the derivative exist?', 'Di ⟦x=0⟧, bandingkan gradien sekan dari kiri dan kanan pada ⟦f(x)=|x|⟧. Apakah turunannya ada?'],
        ['The quotient is ⟦|h|/h⟧. Try one step from each side.','Rasio yang diperoleh adalah ⟦|h|/h⟧. Coba satu langkah dari tiap sisi.'],['The left slopes are ⟦-1⟧ and the right slopes are ⟦1⟧. A single tangent slope cannot be assigned at the corner.','Gradien dari kiri selalu ⟦-1⟧ dan dari kanan selalu ⟦1⟧. Di sudut itu tidak ada satu gradien garis singgung.'],['The derivative at zero does not exist.','Turunan di nol tidak ada.'])
    ],
    'Sederhanakan selisih tinggi dahulu. Saat membagi dengan ⟦h⟧, kedua titik masih berbeda.');

  lesson('10.2',['Trigonometric derivatives','Turunan trigonometri'],
    ['Read slopes on a wave. The graph of ⟦\\sin x⟧ has derivative ⟦\\cos x⟧ when the input is in radians.',
      'Baca gradien pada gelombang. Turunan ⟦\\sin x⟧ adalah ⟦\\cos x⟧ jika sudut diukur dalam radian.'],
    ['Keep the chain rule from 7.2. Only the derivative of the outer function changes.',
      'Pakai lagi aturan rantai dari 7.2. Yang berubah hanya turunan fungsi luarnya.'],
    "\\begin{gathered}(\\sin x)'=\\cos x,\\quad (\\cos x)'=-\\sin x\\\\ (\\tan x)'=\\sec^2x,\\quad \\sec x=1/\\cos x\\end{gathered}",
    [
      ['At ⟦x=0⟧ sine rises with slope ⟦1⟧. At ⟦x=\\pi/2⟧ its slope is zero. These match two values on the cosine graph.',
        'Di ⟦x=0⟧, sinus naik dengan gradien ⟦1⟧. Di ⟦x=\\pi/2⟧, gradiennya nol. Keduanya cocok dengan nilai pada grafik kosinus.'],
      ['Differentiating cosine introduces a minus sign. At ⟦x=\\pi/2⟧, cosine is falling with slope ⟦-1⟧.',
        'Turunan kosinus punya tanda minus. Di ⟦x=\\pi/2⟧, kosinus sedang turun dengan gradien ⟦-1⟧.'],
      ['For a composite such as ⟦\\sin(3x)⟧, keep the angle inside the cosine and multiply by the angle’s derivative. The tangent formula applies where ⟦\\cos x\\ne0⟧.',
        'Pada komposisi seperti ⟦\\sin(3x)⟧, pertahankan sudut di dalam kosinus, lalu kalikan dengan turunan sudut itu. Rumus turunan tangen berlaku saat ⟦\\cos x\\ne0⟧.']
    ],
    ['Find the gradient of ⟦y=2\\sin(3x)⟧ at ⟦x=\\pi/9⟧.','Cari gradien ⟦y=2\\sin(3x)⟧ di ⟦x=\\pi/9⟧.'],
    [
      ['Differentiate the outer sine, keeping ⟦3x⟧ as its angle.','Turunkan sinus dan pertahankan ⟦3x⟧ sebagai sudutnya.'],
      ['Multiply by ⟦3⟧ and keep the original ⟦2⟧. This gives ⟦y\\prime=6\\cos(3x)⟧.','Kalikan dengan ⟦3⟧ dan pertahankan faktor ⟦2⟧. Hasilnya ⟦y\\prime=6\\cos(3x)⟧.'],
      ['At the given point, ⟦3x=\\pi/3⟧. The gradient is ⟦6(1/2)=3⟧.','Di titik yang diminta, ⟦3x=\\pi/3⟧. Gradiennya ⟦6(1/2)=3⟧.']
    ],
    [
      question(['Find the gradient of ⟦y=3\\cos x⟧ at ⟦x=\\pi/2⟧.','Cari gradien ⟦y=3\\cos x⟧ di ⟦x=\\pi/2⟧.'],
        ['Check whether the graph is rising or falling there.','Cek apakah grafik naik atau turun di titik itu.'],['The derivative is ⟦-3\\sin x⟧. Substitute ⟦\\sin(\\pi/2)=1⟧.','Turunannya ⟦-3\\sin x⟧. Substitusikan ⟦\\sin(\\pi/2)=1⟧.'],'⟦-3⟧','-3'),
      question(['Differentiate ⟦\\cos(x^2)⟧.','Turunkan ⟦\\cos(x^2)⟧.'],
        ['Which function is inside the cosine?','Fungsi apa yang ada di dalam kosinus?'],['Differentiate cosine at the same angle, then multiply by ⟦2x⟧ from the inner square.','Turunkan kosinus dengan sudut yang sama, lalu kalikan dengan ⟦2x⟧ dari fungsi pangkat dua di dalam.'],'⟦-2x\\sin(x^2)⟧'),
      question(['For ⟦y=2\\sin(2x)⟧, find and classify the stationary point in ⟦0<x<\\pi/2⟧.','Untuk ⟦y=2\\sin(2x)⟧, tentukan dan klasifikasikan titik stasioner pada ⟦0<x<\\pi/2⟧.'],
        ['A stationary point has ⟦y\\prime=0⟧. Start by finding the corresponding angle ⟦2x⟧.','Di titik stasioner, ⟦y\\prime=0⟧. Mulai dengan mencari sudut ⟦2x⟧.'],['Solve ⟦4\\cos(2x)=0⟧, giving ⟦2x=\\pi/2⟧. The second derivative ⟦-8\\sin(2x)⟧ equals ⟦-8⟧ there.','Selesaikan ⟦4\\cos(2x)=0⟧ sehingga ⟦2x=\\pi/2⟧. Turunan keduanya ⟦-8\\sin(2x)⟧, bernilai ⟦-8⟧ di titik itu.'],
        ['Local maximum at ⟦(\\pi/4,2)⟧.','Maksimum lokal di ⟦(\\pi/4,2)⟧.'])
    ],
    'Setelah menurunkan fungsi trigonometrinya, cek tanda dan kalikan dengan turunan sudut.');

  lesson('10.3',['Exponential and logarithmic derivatives','Turunan eksponen dan logaritma'],
    ['For ⟦e^x⟧ the slope equals the height. Its inverse, ⟦\\ln x⟧, has slope ⟦1/x⟧ for ⟦x>0⟧.',
      'Pada ⟦e^x⟧, gradien sama dengan tinggi grafik. Fungsi inversnya, ⟦\\ln x⟧, memiliki gradien ⟦1/x⟧ untuk ⟦x>0⟧.'],
    ['In a power such as ⟦x^3⟧ the variable is in the base. In an exponential such as ⟦e^x⟧ it is in the exponent.',
      'Pada bentuk pangkat seperti ⟦x^3⟧, variabel menjadi bilangan pokok. Pada fungsi eksponen seperti ⟦e^x⟧, variabel berada di pangkat.'],
    "(e^{u})'=e^{u}u',\\qquad (\\ln u)'=\\frac{u'}{u}\\quad(u>0)",
    [
      ['For ⟦e^u⟧ keep the exponential and multiply by ⟦u\\prime⟧. When ⟦u=-2x⟧ that factor explains the falling graph.',
        'Saat menurunkan ⟦e^u⟧, pertahankan bentuk eksponennya lalu kalikan dengan ⟦u\\prime⟧. Saat ⟦u=-2x⟧, faktor itu menjelaskan kenapa grafik turun.'],
      ['For ⟦\\ln u⟧ use ⟦u\\prime/u⟧. Check where ⟦u>0⟧ before describing the graph or its derivative.',
        'Untuk ⟦\\ln u⟧, gunakan ⟦u\\prime/u⟧. Cek kapan ⟦u>0⟧ sebelum menjelaskan grafik atau turunannya.'],
      ['For positive bases other than ⟦e⟧, write ⟦a^x=e^{x\\ln a}⟧ to derive ⟦(a^x)\\prime=a^x\\ln a⟧.',
        'Untuk basis positif selain ⟦e⟧, tulis ⟦a^x=e^{x\\ln a}⟧ sehingga ⟦(a^x)\\prime=a^x\\ln a⟧.']
    ],
    ['At ⟦x=0⟧, find the gradient of ⟦y=e^{-2x}+\\ln(1+x)⟧.','Di ⟦x=0⟧, cari gradien ⟦y=e^{-2x}+\\ln(1+x)⟧.'],
    [
      ['The logarithm requires ⟦x>-1⟧, which includes ⟦0⟧.','Logaritma mensyaratkan ⟦x>-1⟧, sehingga ⟦0⟧ termasuk domainnya.'],
      ['Differentiate the two terms to get ⟦-2e^{-2x}+1/(1+x)⟧.','Turunkan kedua suku. Hasilnya ⟦-2e^{-2x}+1/(1+x)⟧.'],
      ['At ⟦x=0⟧ the terms give ⟦-2+1=-1⟧.','Di ⟦x=0⟧, hasilnya ⟦-2+1=-1⟧.']
    ],
    [
      question(['Find the gradient of ⟦e^{3x}⟧ at ⟦x=0⟧.','Cari gradien ⟦e^{3x}⟧ di ⟦x=0⟧.'],
        ['Keep the exponential and differentiate the exponent.','Pertahankan eksponennya dan turunkan pangkatnya.'],['The derivative is ⟦3e^{3x}⟧ and ⟦e^0=1⟧.','Turunannya ⟦3e^{3x}⟧ dan ⟦e^0=1⟧.'],'⟦3⟧','3'),
      question(['State the domain and find the derivative of ⟦\\ln(7-2x)⟧.','Tentukan domain dan turunan ⟦\\ln(7-2x)⟧.'],
        ['The expression inside a real logarithm must be positive.','Isi logaritma real harus positif.'],['Solve ⟦7-2x>0⟧, then divide the derivative of ⟦7-2x⟧ by ⟦7-2x⟧.','Selesaikan ⟦7-2x>0⟧. Lalu bagi turunan ⟦7-2x⟧ dengan ⟦7-2x⟧.'],'⟦x<7/2,\\qquad y\\prime=-2/(7-2x)⟧'),
      question(['Use ⟦3^x=e^{x\\ln3}⟧ to find the exact gradient of ⟦3^x⟧ at ⟦x=1⟧.','Gunakan ⟦3^x=e^{x\\ln3}⟧ untuk mencari gradien eksak ⟦3^x⟧ di ⟦x=1⟧.'],
        ['Treat ⟦\\ln3⟧ as a constant.','Perlakukan ⟦\\ln3⟧ sebagai konstanta.'],['The chain rule gives ⟦(\\ln3)e^{x\\ln3}=3^x\\ln3⟧. Substitute ⟦x=1⟧.','Aturan rantai memberi ⟦(\\ln3)e^{x\\ln3}=3^x\\ln3⟧. Substitusikan ⟦x=1⟧.'],'⟦3\\ln3⟧')
    ],
    'Untuk ⟦\\ln u⟧, pembilangnya turunan ⟦u⟧ dan penyebutnya fungsi ⟦u⟧.');

  lesson('10.4',['Products and quotients','Aturan hasil kali dan hasil bagi'],
    ['Use the outermost operation to choose a rule. A product has two changing factors. A quotient tracks both the numerator and the denominator.',
      'Lihat operasi yang paling luar. Pada hasil kali, kedua faktor bisa berubah. Pada hasil bagi, perubahan pembilang dan penyebut sama-sama berpengaruh.'],
    ['You can still use the chain rule inside one of the factors, for example when differentiating ⟦x e^{-x^2}⟧.',
      'Aturan rantai masih bisa dipakai di dalam salah satu faktor, misalnya saat menurunkan ⟦x e^{-x^2}⟧.'],
    "(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}\\quad(v\\ne0)",
    [
      ['For a product, differentiate one factor at a time and add the two contributions.',
        'Untuk hasil kali, turunkan satu faktor pada tiap suku, lalu jumlahkan kedua kontribusinya.'],
      ['For a quotient, keep the order ⟦u\\prime v-uv\\prime⟧. The denominator is ⟦v^2⟧. Retain the original restriction ⟦v\\ne0⟧.',
        'Untuk hasil bagi, pertahankan urutan ⟦u\\prime v-uv\\prime⟧. Penyebutnya ⟦v^2⟧. Syarat awal ⟦v\\ne0⟧ tetap berlaku.'],
      ['If you need a line or a stationary point, simplify the derivative before substituting a value or setting it to zero.',
        'Jika harus mencari garis singgung atau titik stasioner, sederhanakan turunan sebelum substitusi atau menyamakannya dengan nol.']
    ],
    ['Find and classify the stationary point of ⟦f(x)=xe^{-x}⟧.','Tentukan dan klasifikasikan titik stasioner ⟦f(x)=xe^{-x}⟧.'],
    [
      ['The two factors are ⟦x⟧ and ⟦e^{-x}⟧. Their derivatives are ⟦1⟧ and ⟦-e^{-x}⟧.','Kedua faktornya ⟦x⟧ dan ⟦e^{-x}⟧. Turunannya ⟦1⟧ dan ⟦-e^{-x}⟧.'],
      ['Add both contributions and factor: ⟦f\\prime(x)=e^{-x}(1-x)⟧.','Jumlahkan kedua kontribusi, lalu faktorkan menjadi ⟦f\\prime(x)=e^{-x}(1-x)⟧.'],
      ['The exponential is positive. The derivative changes from positive to negative at ⟦x=1⟧, giving a maximum at ⟦(1,1/e)⟧.','Faktor eksponen selalu positif. Turunan berubah dari positif ke negatif di ⟦x=1⟧, sehingga ada maksimum di ⟦(1,1/e)⟧.']
    ],
    [
      question(['Differentiate ⟦x\\sin x⟧.','Turunkan ⟦x\\sin x⟧.'],['Differentiate just one factor in each term.','Turunkan satu faktor saja pada tiap suku.'],
        ['The slope contributions are ⟦1\\cdot\\sin x⟧ and ⟦x\\cdot\\cos x⟧. Add them.','Kontribusi gradiennya ⟦1\\cdot\\sin x⟧ dan ⟦x\\cdot\\cos x⟧. Jumlahkan keduanya.'],'⟦\\sin x+x\\cos x⟧'),
      question(['Find the gradient at ⟦x=1⟧ of ⟦y=\\ln x/x⟧.','Cari gradien di ⟦x=1⟧ pada ⟦y=\\ln x/x⟧.'],
        ['Take ⟦u=\\ln x⟧ and ⟦v=x⟧.','Ambil ⟦u=\\ln x⟧ dan ⟦v=x⟧.'],['The derivative simplifies to ⟦(1-\\ln x)/x^2⟧. At ⟦x=1⟧ the logarithm is zero.','Turunannya menjadi ⟦(1-\\ln x)/x^2⟧. Saat ⟦x=1⟧, nilai logaritmanya nol.'],'⟦1⟧','1'),
      question(['Find and classify the stationary point of ⟦xe^{-2x}⟧ for ⟦x>0⟧. Give the coordinates.','Cari dan klasifikasikan titik stasioner ⟦xe^{-2x}⟧ untuk ⟦x>0⟧. Tulis koordinatnya.'],
        ['Keep the factor ⟦e^{-2x}⟧ outside when simplifying the derivative.','Keluarkan faktor ⟦e^{-2x}⟧ saat menyederhanakan turunan.'],['The derivative is ⟦e^{-2x}(1-2x)⟧. Its sign goes from positive to negative at ⟦x=1/2⟧. Substitute that value into the original function.','Turunannya ⟦e^{-2x}(1-2x)⟧. Tandanya berubah dari positif ke negatif di ⟦x=1/2⟧. Substitusikan ke fungsi awal.'],['Maximum at ⟦(1/2,1/(2e))⟧.','Maksimum di ⟦(1/2,1/(2e))⟧.'])
    ],
    'Tentukan dulu operasi paling luar. Pada hasil kali, pertahankan satu faktor asli pada setiap suku.');


  lesson('11.1',['New antiderivatives','Antiturunan fungsi baru'],
    ['Recover the function whose derivative matches the integrand. The missing power-rule case ⟦1/x⟧ leads to a logarithm.',
      'Cari fungsi yang turunannya sama dengan integran. Kasus ⟦1/x⟧ yang dikecualikan dari aturan pangkat menghasilkan logaritma.'],
    ['In 9.3 you divided by the inner slope for a linear input. The same check works here.',
      'Di 9.3, kamu membagi dengan gradien fungsi dalam yang linear. Cara cek itu tetap berlaku di sini.'],
    "\\begin{gathered}\\int e^x\\,dx=e^x+C,\\quad \\int \\frac{dx}{x}=\\ln|x|+C\\\\ \\int\\cos x\\,dx=\\sin x+C,\\quad \\int\\sin x\\,dx=-\\cos x+C\\end{gathered}",
    [
      ['Match the basic pattern first. The antiderivative of sine uses negative cosine because differentiating cosine gives negative sine.',
        'Kenali bentuk dasarnya. Antiturunan sinus memakai negatif kosinus karena turunan kosinus adalah negatif sinus.'],
      ['If the input is ⟦ax+b⟧ and ⟦a\\ne0⟧, divide the antiderivative by ⟦a⟧. Differentiating to check brings that factor back.',
        'Jika bagian dalamnya ⟦ax+b⟧ dan ⟦a\\ne0⟧, bagi antiturunan dengan ⟦a⟧. Saat dicek dengan turunan, faktor itu muncul kembali.'],
      ['The derivative of ⟦\\ln|x|⟧ is ⟦1/x⟧ on either side of zero. Use the formula on an interval that stays on one side of zero.',
        'Turunan ⟦\\ln|x|⟧ adalah ⟦1/x⟧ di kedua sisi nol. Gunakan rumus ini pada interval yang berada di satu sisi nol.'],
      ['Reversing the tangent derivative gives ⟦\\int\\sec^2x\\,dx=\\tan x+C⟧. For ⟦\\cos^2 x⟧, first use the identity ⟦\\cos^2 x=(1+\\cos 2x)/2⟧.',
        'Jika turunan tangen dibalik, hasilnya ⟦\\int\\sec^2x\\,dx=\\tan x+C⟧. Untuk ⟦\\cos^2 x⟧, tulis dulu sebagai ⟦(1+\\cos 2x)/2⟧.']
    ],
    ['Find ⟦\\int \\big(3e^{2x}+2/(3x-1)\\big)\\,dx⟧ on an interval not crossing ⟦x=1/3⟧.',
      'Tentukan ⟦\\int \\big(3e^{2x}+2/(3x-1)\\big)\\,dx⟧ pada interval yang tidak melintasi ⟦x=1/3⟧.'],
    [
      ['The exponential stays the same and its inside slope is ⟦2⟧. The first antiderivative is ⟦(3/2)e^{2x}⟧.',
        'Bentuk eksponennya tetap dan gradien bagian dalamnya ⟦2⟧. Antiturunan suku pertama ⟦(3/2)e^{2x}⟧.'],
      ['The reciprocal produces ⟦\\ln|3x-1|⟧. Its derivative contains an extra factor ⟦3⟧, so use ⟦(2/3)\\ln|3x-1|⟧.',
        'Bentuk pecahan menghasilkan ⟦\\ln|3x-1|⟧. Turunannya mengandung faktor tambahan ⟦3⟧, jadi pakai ⟦(2/3)\\ln|3x-1|⟧.'],
      ['Add the terms and one constant ⟦C⟧. Differentiate to recover the original coefficients ⟦3⟧ and ⟦2⟧.',
        'Jumlahkan kedua suku dan tambahkan satu konstanta ⟦C⟧. Cek dengan turunan agar koefisien ⟦3⟧ dan ⟦2⟧ muncul kembali.']
    ],
    [
      question(['Find ⟦\\int 4\\cos(2x)\\,dx⟧.','Tentukan ⟦\\int 4\\cos(2x)\\,dx⟧.'],['Differentiate ⟦\\sin(2x)⟧ to see the extra factor.','Turunkan ⟦\\sin(2x)⟧ untuk melihat faktor tambahannya.'],
        ['The derivative of ⟦\\sin(2x)⟧ is ⟦2\\cos(2x)⟧. Multiply by ⟦2⟧ to obtain the desired coefficient.','Turunan ⟦\\sin(2x)⟧ adalah ⟦2\\cos(2x)⟧. Kalikan dengan ⟦2⟧ agar koefisiennya sesuai.'],'⟦2\\sin(2x)+C⟧'),
      question(['Evaluate ⟦\\int_0^{\\pi/6}3\\cos(3x)\\,dx⟧ exactly.','Hitung nilai eksak ⟦\\int_0^{\\pi/6}3\\cos(3x)\\,dx⟧.'],
        ['The antiderivative is a sine. Convert both endpoints to angles.','Antiturunannya berupa sinus. Ubah kedua batas menjadi sudut.'],['Use ⟦[\\sin(3x)]_0^{\\pi/6}=\\sin(\\pi/2)-\\sin0⟧.','Gunakan ⟦[\\sin(3x)]_0^{\\pi/6}=\\sin(\\pi/2)-\\sin0⟧.'],'⟦1⟧','1'),
      question(['Find ⟦\\int_0^{1/2}4/(2x+1)\\,dx⟧ exactly.','Cari nilai eksak ⟦\\int_0^{1/2}4/(2x+1)\\,dx⟧.'],
        ['An antiderivative is a multiple of ⟦\\ln(2x+1)⟧.','Antiturunannya berupa kelipatan ⟦\\ln(2x+1)⟧.'],['Evaluate ⟦[2\\ln(2x+1)]_0^{1/2}⟧. The arguments at the endpoints are ⟦2⟧ and ⟦1⟧.','Hitung ⟦[2\\ln(2x+1)]_0^{1/2}⟧. Isi logaritma pada kedua batas adalah ⟦2⟧ dan ⟦1⟧.'],'⟦2\\ln2⟧')
    ],
    'Setelah memilih antiturunan, turunkan lagi. Cek tanda dan koefisiennya satu per satu.');

  lesson('11.2',['Substitution and reverse chain rule','Substitusi dan kebalikan aturan rantai'],
    ['Find an inner expression that simplifies the integral. Its derivative must already be present up to a constant factor.',
      'Pilih fungsi dalam yang membuat integral lebih sederhana. Turunannya harus muncul di integran, boleh berbeda dengan faktor konstanta.'],
    ['With a linear input the inner slope was constant. Here the inner slope can be a function, such as ⟦2x⟧.',
      'Untuk bagian dalam yang linear, gradiennya konstan. Sekarang gradien bagian dalam bisa berupa fungsi, misalnya ⟦2x⟧.'],
    "u=g(x),\\quad du=g'(x)\\,dx,\\qquad \\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)} f(u)\\,du",
    [
      ['Circle the inner expression and differentiate it. Compare its derivative with the factor outside.',
        'Lingkari bagian dalam dan turunkan. Bandingkan turunannya dengan faktor yang ada di luar.'],
      ['Replace the bracket by ⟦u⟧ and the matching factor times ⟦dx⟧ by ⟦du⟧. Keep track of any leftover constant.',
        'Ganti bagian dalam dengan ⟦u⟧. Ganti faktor yang cocok beserta ⟦dx⟧ dengan ⟦du⟧. Perhatikan jika ada konstanta yang tersisa.'],
      ['For a definite integral, either change both bounds to ⟦u⟧ or return to ⟦x⟧ before applying the original bounds.',
        'Untuk integral tentu, ubah kedua batas ke ⟦u⟧ atau kembalikan antiturunannya ke ⟦x⟧ sebelum memakai batas awal.']
    ],
    ['Evaluate ⟦\\int_0^1 4x e^{x^2}\\,dx⟧.','Hitung ⟦\\int_0^1 4x e^{x^2}\\,dx⟧.'],
    [
      ['Set ⟦u=x^2⟧, so ⟦du=2x\\,dx⟧. The original ⟦4x\\,dx⟧ becomes ⟦2\\,du⟧.','Tetapkan ⟦u=x^2⟧ sehingga ⟦du=2x\\,dx⟧. Bentuk awal ⟦4x\\,dx⟧ menjadi ⟦2\\,du⟧.'],
      ['Map both bounds through ⟦u=x^2⟧. In this example they happen to stay ⟦0⟧ and ⟦1⟧.','Masukkan kedua batas ke ⟦u=x^2⟧. Kebetulan hasilnya masih ⟦0⟧ dan ⟦1⟧.'],
      ['Evaluate ⟦2[e^u]_0^1=2(e-1)⟧.','Hitung ⟦2[e^u]_0^1=2(e-1)⟧.']
    ],
    [
      question(['Find ⟦\\int 2x\\cos(x^2)\\,dx⟧.','Tentukan ⟦\\int 2x\\cos(x^2)\\,dx⟧.'],
        ['Try ⟦u=x^2⟧.','Coba ⟦u=x^2⟧.'],['Then ⟦du=2x\\,dx⟧, so integrate ⟦\\cos u⟧, then put ⟦u=x^2⟧ back.','Karena ⟦du=2x\\,dx⟧, integralkan ⟦\\cos u⟧ lalu kembalikan ⟦u=x^2⟧.'],'⟦\\sin(x^2)+C⟧'),
      question(['Evaluate ⟦\\int_0^1 6x(x^2+1)^2\\,dx⟧.','Hitung ⟦\\int_0^1 6x(x^2+1)^2\\,dx⟧.'],
        ['With ⟦u=x^2+1⟧, map each endpoint before evaluating.','Dengan ⟦u=x^2+1⟧, ubah setiap batas sebelum menghitung.'],['The limits become ⟦1⟧ and ⟦2⟧ and the new integrand is ⟦3u^2⟧. Evaluate ⟦[u^3]_1^2⟧.','Batasnya menjadi ⟦1⟧ dan ⟦2⟧, dengan integran ⟦3u^2⟧. Hitung ⟦[u^3]_1^2⟧.'],'⟦7⟧','7'),
      question(['Find ⟦\\int \\frac{x}{x^2+4}\\,dx⟧ and verify it by differentiating.','Cari ⟦\\int \\frac{x}{x^2+4}\\,dx⟧ lalu periksa dengan turunan.'],
        ['Look for the derivative of the denominator.','Cari turunan penyebut.'],['The numerator is half the derivative of ⟦x^2+4⟧. This gives half its logarithm. The argument stays positive for every real ⟦x⟧.','Pembilang adalah setengah turunan dari ⟦x^2+4⟧. Jadi hasilnya setengah dari logaritma bentuk itu. Isi logaritmanya positif untuk setiap ⟦x⟧ real.'],'⟦\\tfrac12\\ln(x^2+4)+C⟧')
    ],
    'Bandingkan turunan bagian dalam dengan faktor luar. Konstanta boleh disesuaikan, tetapi faktor yang bergantung pada ⟦x⟧ harus ikut masuk ke substitusi.');

  lesson('11.3',['Displacement, distance and area','Perpindahan, jarak, dan luas'],
    ['On a velocity graph, the area above the axis adds to displacement and the area below subtracts. Both contribute to distance travelled.',
      'Pada grafik kecepatan, bagian di atas sumbu menambah perpindahan dan bagian di bawah menguranginya. Keduanya menambah jarak tempuh.'],
    ['The two colours from 9.6 now represent motion in opposite directions.',
      'Dua warna dari 9.6 sekarang mewakili gerak dalam dua arah yang berlawanan.'],
    "\\Delta s=\\int_a^b v(t)\\,dt,\\qquad d_{\\mathrm{total}}=\\int_a^b |v(t)|\\,dt",
    [
      ['Mark each time where the sign of ⟦v(t)⟧ changes. These are changes of direction.',
        'Tandai setiap waktu saat tanda ⟦v(t)⟧ berubah. Di situlah arah gerak berubah.'],
      ['For displacement, keep each signed contribution. A negative answer means the final position is on the negative side of the start.',
        'Untuk perpindahan, pertahankan tanda setiap bagian. Hasil negatif berarti posisi akhir ada di sisi negatif terhadap posisi awal.'],
      ['For distance or geometric area, split at sign changes and add the magnitudes of all pieces.',
        'Untuk jarak tempuh atau luas geometris, pecah interval saat tanda berubah, lalu jumlahkan besar tiap bagian.']
    ],
    ['A particle has velocity ⟦v(t)=\\cos t⟧ for ⟦0\\le t\\le\\pi⟧. Find displacement and distance.',
      'Kecepatan sebuah partikel adalah ⟦v(t)=\\cos t⟧ untuk ⟦0\\le t\\le\\pi⟧. Tentukan perpindahan dan jarak tempuh.'],
    [
      ['Velocity is positive before ⟦\\pi/2⟧ and negative afterwards.','Kecepatan positif sebelum ⟦\\pi/2⟧ dan negatif sesudahnya.'],
      ['Using ⟦\\sin t⟧, the two signed contributions are ⟦1⟧ and ⟦-1⟧.','Dengan antiturunan ⟦\\sin t⟧, kontribusi bertandanya ⟦1⟧ dan ⟦-1⟧.'],
      ['The displacement is ⟦0⟧ and the distance is ⟦2⟧. The particle returns to its starting position.','Perpindahannya ⟦0⟧ dan jarak tempuhnya ⟦2⟧. Partikel kembali ke posisi awal.']
    ],
    [
      question(['Find the displacement for ⟦v(t)=2\\sin t⟧ on ⟦[0,2\\pi]⟧.','Cari perpindahan untuk ⟦v(t)=2\\sin t⟧ pada ⟦[0,2\\pi]⟧.'],
        ['Displacement retains the sign below the axis.','Untuk perpindahan, pertahankan tanda bagian di bawah sumbu.'],['Evaluate ⟦[-2\\cos t]_0^{2\\pi}=-2-(-2)⟧.','Hitung ⟦[-2\\cos t]_0^{2\\pi}=-2-(-2)⟧.'],'⟦0⟧','0'),
      question(['For the same velocity ⟦v(t)=2\\sin t⟧ on ⟦[0,2\\pi]⟧, find the total distance.','Untuk ⟦v(t)=2\\sin t⟧ pada ⟦[0,2\\pi]⟧, hitung jarak tempuh total.'],
        ['The velocity changes sign at ⟦t=\\pi⟧.','Kecepatan berubah tanda di ⟦t=\\pi⟧.'],['On ⟦[0,\\pi]⟧ the integral is ⟦4⟧ and on ⟦[\\pi,2\\pi]⟧ it is ⟦-4⟧. Add their magnitudes.','Pada ⟦[0,\\pi]⟧ integralnya ⟦4⟧ dan pada ⟦[\\pi,2\\pi]⟧ integralnya ⟦-4⟧. Jumlahkan besarnya.'],'⟦8⟧','8'),
      question(['Find the exact area between ⟦y=e^{-x}⟧ and ⟦y=e^{-2x}⟧ on ⟦0\\le x\\le1⟧.','Tentukan luas eksak antara ⟦y=e^{-x}⟧ dan ⟦y=e^{-2x}⟧ pada ⟦0\\le x\\le1⟧.'],
        ['Compare the exponents for a positive interior value of ⟦x⟧.','Bandingkan pangkatnya untuk nilai ⟦x⟧ positif di dalam interval.'],
        ['The larger exponential on this interval is ⟦e^{-x}⟧. Integrate the difference to get ⟦[-e^{-x}+\\tfrac12e^{-2x}]_0^1⟧.','Pada interval ini, ⟦e^{-x}⟧ lebih besar. Integralkan selisihnya sehingga diperoleh ⟦[-e^{-x}+\\tfrac12e^{-2x}]_0^1⟧.'],'⟦\\tfrac12-e^{-1}+\\tfrac12e^{-2}⟧')
    ],
    'Untuk jarak, ambil besar tiap bagian sebelum dijumlahkan. Integral total mungkin sudah mengalami pembatalan.');

  lesson('11.4',['Integration by parts and partial fractions','Integral parsial dan pecahan parsial'],
    ['Choose a rewrite that makes the next integral simpler. Integration by parts transfers a derivative. Partial fractions split a rational expression.',
      'Pilih cara menulis ulang yang membuat integral berikutnya lebih sederhana. Integral parsial memindahkan turunan. Pecahan parsial memecah fungsi rasional.'],
    ['The product rule from 10.4 gives the first technique. The logarithmic integral from 11.1 helps with the second.',
      'Teknik pertama berasal dari aturan hasil kali di 10.4. Integral logaritmik di 11.1 membantu teknik kedua.'],
    "\\int u\\,dv=uv-\\int v\\,du",
    [
      ['For a product such as ⟦xe^x⟧, choose the factor that simplifies when differentiated as ⟦u⟧. The other factor must be easy to integrate as ⟦dv⟧.',
        'Untuk hasil kali seperti ⟦xe^x⟧, pilih faktor yang menjadi lebih sederhana saat diturunkan sebagai ⟦u⟧. Faktor lain harus mudah diintegralkan sebagai ⟦dv⟧.'],
      ['For a rational function with distinct linear factors in the denominator, split into fractions with one factor each. Find the coefficients before integrating.',
        'Untuk fungsi rasional dengan faktor linear berbeda di penyebut, pecah menjadi pecahan dengan satu faktor per penyebut. Cari koefisiennya sebelum mengintegralkan.'],
      ['Check the result by differentiating. In particular, keep track of the minus sign in the parts formula and the absolute values in log terms.',
        'Cek hasilnya dengan turunan. Perhatikan tanda minus pada rumus integral parsial dan nilai mutlak pada suku logaritma.']
    ],
    ['Find ⟦\\int xe^{2x}\\,dx⟧ by parts.','Gunakan integral parsial untuk mencari ⟦\\int xe^{2x}\\,dx⟧.'],
    [
      ['Choose ⟦u=x⟧ and ⟦dv=e^{2x}\\,dx⟧. Then ⟦du=dx⟧ and ⟦v=\\tfrac12e^{2x}⟧.','Pilih ⟦u=x⟧ dan ⟦dv=e^{2x}\\,dx⟧. Jadi ⟦du=dx⟧ dan ⟦v=\\tfrac12e^{2x}⟧.'],
      ['The remaining integral is ⟦\\tfrac12\\int e^{2x}\\,dx⟧. It has no factor of ⟦x⟧.','Integral sisanya ⟦\\tfrac12\\int e^{2x}\\,dx⟧. Faktor ⟦x⟧ sudah hilang.'],
      ['Subtract it from ⟦uv⟧ to obtain ⟦\\tfrac12xe^{2x}-\\tfrac14e^{2x}+C⟧.','Kurangkan dari ⟦uv⟧ sehingga hasilnya ⟦\\tfrac12xe^{2x}-\\tfrac14e^{2x}+C⟧.']
    ],
    [
      question(['Find ⟦\\int x\\cos x\\,dx⟧ by parts.','Gunakan integral parsial untuk mencari ⟦\\int x\\cos x\\,dx⟧.'],
        ['Choose ⟦u=x⟧ so ⟦du=dx⟧.','Pilih ⟦u=x⟧ sehingga ⟦du=dx⟧.'],['With ⟦v=\\sin x⟧, the result is ⟦x\\sin x-\\int\\sin x\\,dx⟧. The two minus signs give positive cosine.','Dengan ⟦v=\\sin x⟧, diperoleh ⟦x\\sin x-\\int\\sin x\\,dx⟧. Kedua tanda minus menghasilkan kosinus positif.'],'⟦x\\sin x+\\cos x+C⟧'),
      question(['Split and integrate ⟦\\frac1{x(x+2)}⟧.','Uraikan menjadi pecahan parsial lalu integralkan ⟦\\frac1{x(x+2)}⟧.'],
        ['Write ⟦A/x+B/(x+2)⟧ and clear the denominators.','Tulis ⟦A/x+B/(x+2)⟧ lalu kalikan untuk menghilangkan penyebut.'],['From ⟦1=A(x+2)+Bx⟧, use ⟦x=0⟧ and ⟦x=-2⟧ to get ⟦A=1/2⟧ and ⟦B=-1/2⟧. Integrate the two reciprocals.','Dari ⟦1=A(x+2)+Bx⟧, pakai ⟦x=0⟧ dan ⟦x=-2⟧ untuk mendapat ⟦A=1/2⟧ dan ⟦B=-1/2⟧. Integralkan kedua pecahan.'],'⟦\\tfrac12\\ln|x|-\\tfrac12\\ln|x+2|+C⟧'),
      question(['Find ⟦\\int \\ln x\\,dx⟧ for ⟦x>0⟧.','Cari ⟦\\int \\ln x\\,dx⟧ untuk ⟦x>0⟧.'],
        ['Write the integrand as ⟦(\\ln x)\\cdot1⟧.','Tulis integran sebagai ⟦(\\ln x)\\cdot1⟧.'],['Taking ⟦u=\\ln x⟧ and ⟦dv=dx⟧ gives ⟦du=dx/x⟧ and ⟦v=x⟧. The remaining integrand is ⟦1⟧.','Dengan ⟦u=\\ln x⟧ dan ⟦dv=dx⟧, didapat ⟦du=dx/x⟧ dan ⟦v=x⟧. Integran yang tersisa adalah ⟦1⟧.'],'⟦x\\ln x-x+C⟧')
    ],
    'Cek bahwa pilihan ⟦u⟧ dan ⟦dv⟧ betul-betul menyederhanakan integral yang tersisa.');


  lesson('12.1',['Implicit and parametric curves','Kurva implisit dan parametrik'],
    ['A curve can link ⟦x⟧ and ⟦y⟧ without giving a single expression for ⟦y⟧. You can still find its slope locally.',
      'Sebuah kurva bisa menghubungkan ⟦x⟧ dan ⟦y⟧ tanpa menuliskan ⟦y⟧ sebagai satu fungsi. Gradiennya tetap bisa dicari di suatu titik.'],
    ['Use the chain rule when ⟦y⟧ changes with ⟦x⟧, just as you did when one quantity depended on another in 8.5.',
      'Pakai aturan rantai karena ⟦y⟧ berubah terhadap ⟦x⟧, seperti hubungan dua besaran di 8.5.'],
    "\\frac{d}{dx}(y^2)=2y\\frac{dy}{dx},\\qquad \\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\quad(dx/dt\\ne0)",
    [
      ['For an implicit equation, take the derivative of both sides. Each derivative of a term involving ⟦y⟧ must account for the change in ⟦y⟧.',
        'Untuk persamaan implisit, turunkan kedua ruas. Setiap suku yang memuat ⟦y⟧ harus memperhitungkan perubahan ⟦y⟧.'],
      ['Collect the terms with ⟦dy/dx⟧ before substituting the point. Use the point again to write the tangent line.',
        'Kumpulkan suku yang memuat ⟦dy/dx⟧ sebelum menyubstitusikan titik. Gunakan titik itu lagi untuk menulis persamaan garis singgung.'],
      ['For a parametric curve, compute both derivatives with respect to ⟦t⟧. Divide the vertical rate by the horizontal rate where the latter is nonzero.',
        'Untuk kurva parametrik, cari kedua turunan terhadap ⟦t⟧. Bagi laju vertikal dengan laju horizontal jika laju horizontalnya tidak nol.']
    ],
    ['Find the tangent to ⟦x^2+y^2=25⟧ at ⟦(3,4)⟧.','Cari garis singgung ⟦x^2+y^2=25⟧ di ⟦(3,4)⟧.'],
    [
      ['Differentiate both sides to get ⟦2x+2y\\,dy/dx=0⟧.','Turunkan kedua ruas sehingga ⟦2x+2y\\,dy/dx=0⟧.'],
      ['Rearrange to obtain ⟦dy/dx=-x/y⟧ where ⟦y\\ne0⟧. The slope at ⟦(3,4)⟧ is ⟦-3/4⟧.','Susun ulang menjadi ⟦dy/dx=-x/y⟧ jika ⟦y\\ne0⟧. Gradien di ⟦(3,4)⟧ adalah ⟦-3/4⟧.'],
      ['Use point–slope form: ⟦y-4=-\\tfrac34(x-3)⟧.','Gunakan bentuk titik–gradien ⟦y-4=-\\tfrac34(x-3)⟧.']
    ],
    [
      question(['Find the gradient of ⟦x^2+y^2=10⟧ at ⟦(1,3)⟧.','Cari gradien ⟦x^2+y^2=10⟧ di ⟦(1,3)⟧.'],
        ['The derivative of ⟦y^2⟧ contains ⟦dy/dx⟧.','Turunan ⟦y^2⟧ memuat ⟦dy/dx⟧.'],['Use ⟦2x+2y\\,dy/dx=0⟧, then substitute the point.','Gunakan ⟦2x+2y\\,dy/dx=0⟧, lalu substitusikan titiknya.'],'⟦-1/3⟧','-1/3'),
      question(['For ⟦x=t^2+1,\\ y=t^3⟧, find the slope at ⟦t=2⟧.','Untuk ⟦x=t^2+1,\\ y=t^3⟧, cari gradien saat ⟦t=2⟧.'],
        ['Find both rates with respect to ⟦t⟧.','Cari kedua laju terhadap ⟦t⟧.'],['Divide ⟦dy/dt=3t^2⟧ by ⟦dx/dt=2t⟧. At ⟦t=2⟧ their ratio is ⟦12/4⟧.','Bagi ⟦dy/dt=3t^2⟧ dengan ⟦dx/dt=2t⟧. Saat ⟦t=2⟧, rasionya ⟦12/4⟧.'],'⟦3⟧','3'),
      question(['Find the tangent to ⟦x^2+xy+y^2=7⟧ at ⟦(1,2)⟧.','Cari garis singgung ⟦x^2+xy+y^2=7⟧ di ⟦(1,2)⟧.'],
        ['Use the product rule on ⟦xy⟧.','Pakai aturan hasil kali pada ⟦xy⟧.'],['Collect terms to get ⟦(x+2y)y\\prime=-(2x+y)⟧, giving slope ⟦-4/5⟧ at the given point.','Kumpulkan suku hingga ⟦(x+2y)y\\prime=-(2x+y)⟧. Gradien pada titik yang diminta ⟦-4/5⟧.'],'⟦y-2=-\\tfrac45(x-1)⟧')
    ],
    'Pada suku seperti ⟦y^2⟧, tulis faktor ⟦dy/dx⟧. Pada ⟦xy⟧, gunakan dua suku dari aturan hasil kali.');

  lesson('12.2',['Indeterminate limits','Limit bentuk tak tentu'],
    ['When direct substitution gives ⟦0/0⟧, the answer depends on how fast both expressions approach zero.',
      'Saat substitusi langsung menghasilkan ⟦0/0⟧, hasil limit bergantung pada seberapa cepat kedua ekspresi mendekati nol.'],
    ['In 10.1 you simplified a quotient before taking its limit. Now choose between algebra and a rule for indeterminate quotients.',
      'Di 10.1 kamu menyederhanakan pecahan sebelum mengambil limit. Sekarang pilih antara penyederhanaan aljabar dan aturan untuk bentuk tak tentu.'],
    "\\lim_{x\\to a}\\frac{f(x)}{g(x)}\\overset{\\mathrm{L’H}}{=}\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}",
    [
      ['Try direct substitution or inspect the end behaviour. A finite numerator over a nonzero finite denominator already gives a result.',
        'Coba substitusi langsung atau amati perilaku di batas. Pembilang dan penyebut berhingga dengan penyebut tak nol sudah memberi hasil.'],
      ['Try factoring or rationalising first. For ⟦0/0⟧ or ⟦\\infty/\\infty⟧, L’Hôpital’s rule uses separate derivatives when the functions are differentiable nearby, ⟦g\\prime\\ne0⟧ there, and the derivative quotient has a limit.',
        'Coba faktorisasi atau perasionalkan dahulu. Pada ⟦0/0⟧ atau ⟦\\infty/\\infty⟧, aturan L’Hôpital memakai turunan terpisah jika kedua fungsi terdiferensial di sekitar titik pendekatan, ⟦g\\prime\\ne0⟧ di sana, dan rasio turunannya punya limit.'],
      ['Check the form again before repeating the rule. If you are deriving a trigonometric derivative from first principles, use a geometric argument for the sine limit first.',
        'Cek lagi bentuknya sebelum mengulang aturan. Jika sedang menurunkan rumus turunan trigonometri dari definisi, buktikan limit sinus secara geometris terlebih dahulu.']
    ],
    ['Evaluate ⟦\\lim_{x\\to0}(e^{2x}-1)/x⟧.','Hitung ⟦\\lim_{x\\to0}(e^{2x}-1)/x⟧.'],
    [
      ['Substitution gives ⟦0/0⟧. Both functions are differentiable and the derivative of the denominator is ⟦1⟧.','Substitusi memberi ⟦0/0⟧. Kedua fungsi terdiferensial dan turunan penyebutnya ⟦1⟧.'],
      ['Differentiate the numerator and denominator separately. The new ratio is ⟦2e^{2x}/1⟧.','Turunkan pembilang dan penyebut secara terpisah. Rasionya menjadi ⟦2e^{2x}/1⟧.'],
      ['This ratio tends to ⟦2⟧. By L’Hôpital’s rule, that is the original limit.','Rasio ini mendekati ⟦2⟧. Dengan aturan L’Hôpital, itulah limit yang dicari.']
    ],
    [
      question(['Evaluate ⟦\\lim_{x\\to2}(x^2-4)/(x-2)⟧ by factoring.','Hitung ⟦\\lim_{x\\to2}(x^2-4)/(x-2)⟧ dengan faktorisasi.'],
        ['Use the difference of two squares.','Gunakan selisih dua kuadrat.'],['For ⟦x\\ne2⟧ the ratio equals ⟦x+2⟧. Let ⟦x⟧ approach ⟦2⟧.','Untuk ⟦x\\ne2⟧, rasionya sama dengan ⟦x+2⟧. Biarkan ⟦x⟧ mendekati ⟦2⟧.'],'⟦4⟧','4'),
      question(['Evaluate ⟦\\lim_{x\\to0}\\frac{1-\\cos(2x)}{x^2}⟧.','Hitung ⟦\\lim_{x\\to0}\\frac{1-\\cos(2x)}{x^2}⟧.'],
        ['After one use of L’Hôpital, check the form again.','Setelah memakai L’Hôpital sekali, cek kembali bentuk limitnya.'],['The first derivative quotient ⟦2\\sin(2x)/(2x)⟧ still gives ⟦0/0⟧. The next quotient is ⟦4\\cos(2x)/2⟧.','Rasio turunan pertama ⟦2\\sin(2x)/(2x)⟧ masih menghasilkan ⟦0/0⟧. Rasio berikutnya ⟦4\\cos(2x)/2⟧.'],'⟦2⟧','2'),
      question(['Evaluate ⟦\\lim_{x\\to\\infty}x^2/e^x⟧ and say which function grows faster.','Hitung ⟦\\lim_{x\\to\\infty}x^2/e^x⟧ dan sebutkan fungsi yang tumbuh lebih cepat.'],
        ['Both parts grow without bound. Check what happens after each derivative.','Kedua bagian tumbuh tanpa batas. Cek bentuknya setelah setiap penurunan.'],['The first ratio is ⟦2x/e^x⟧, still an indeterminate form. Differentiate again to get ⟦2/e^x\\to0⟧.','Rasio pertama ⟦2x/e^x⟧ masih berbentuk tak tentu. Turunkan lagi sehingga ⟦2/e^x\\to0⟧.'],['⟦0⟧. The exponential grows faster.','⟦0⟧. Fungsi eksponen tumbuh lebih cepat.'],'0',['Limit','Nilai limit'])
    ],
    'Pastikan bentuknya tak tentu sebelum memakai L’Hôpital. Turunkan pembilang dan penyebut secara terpisah.');

  lesson('12.3',['Separable differential equations','Persamaan diferensial terpisah'],
    ['A differential equation gives a rule for how a quantity changes. An initial value selects one solution curve.',
      'Persamaan diferensial memberi aturan perubahan suatu besaran. Nilai awal memilih satu kurva solusi.'],
    ['Combine rates from 8.4 with antiderivatives and the constant of integration from 9.2.',
      'Gabungkan laju perubahan dari 8.4 dengan antiturunan dan konstanta integrasi dari 9.2.'],
    "y'=ky\\quad\\Longrightarrow\\quad y(t)=y(0)e^{kt}",
    [
      ['For proportional growth or decay, write the rate as ⟦y\\prime=ky⟧. A negative ⟦k⟧ makes a positive amount decrease.',
        'Untuk pertumbuhan atau peluruhan sebanding, tulis laju sebagai ⟦y\\prime=ky⟧. Jika ⟦k⟧ negatif, besaran yang positif akan turun.'],
      ['For nonzero solutions, separate the variables and integrate ⟦dy/y=k\\,dt⟧. Treat ⟦y=0⟧ separately if division by ⟦y⟧ was used.',
        'Untuk solusi tak nol, pisahkan variabel lalu integralkan ⟦dy/y=k\\,dt⟧. Cek solusi ⟦y=0⟧ secara terpisah karena sebelumnya kita membagi dengan ⟦y⟧.'],
      ['Use the initial value to find the constant. Then check the differential equation and the initial condition.',
        'Pakai nilai awal untuk mencari konstanta. Lalu cek persamaan diferensial dan kondisi awalnya.']
    ],
    ['Solve ⟦y\\prime=-3y⟧ given ⟦y(0)=8⟧.','Selesaikan ⟦y\\prime=-3y⟧ dengan ⟦y(0)=8⟧.'],
    [
      ['Separate and integrate to get ⟦\\ln|y|=-3t+C⟧. The initial value is positive.','Pisahkan variabel dan integralkan sehingga ⟦\\ln|y|=-3t+C⟧. Nilai awalnya positif.'],
      ['Exponentiate and use the initial value to obtain ⟦y=8e^{-3t}⟧.','Ubah kembali ke bentuk eksponen dan gunakan nilai awal sehingga ⟦y=8e^{-3t}⟧.'],
      ['At zero it gives ⟦8⟧. Differentiating multiplies the expression by ⟦-3⟧, as required.','Saat ⟦t=0⟧ hasilnya ⟦8⟧. Saat diturunkan, muncul faktor ⟦-3⟧ sesuai persamaan.']
    ],
    [
      question(['Solve ⟦y\\prime=2y⟧ given ⟦y(0)=3⟧.','Selesaikan ⟦y\\prime=2y⟧ dengan ⟦y(0)=3⟧.'],
        ['Use the initial value to fix the multiplier of ⟦e^{2t}⟧.','Pakai nilai awal untuk menentukan pengali ⟦e^{2t}⟧.'],['Separating variables gives ⟦\\ln|y|=2t+C⟧. The positive solution through ⟦3⟧ is ⟦3e^{2t}⟧.','Pemisahan variabel menghasilkan ⟦\\ln|y|=2t+C⟧. Solusi positif dengan nilai awal ⟦3⟧ adalah ⟦3e^{2t}⟧.'],'⟦y=3e^{2t}⟧'),
      question(['A sample satisfies ⟦N\\prime=-kN⟧ with ⟦k>0⟧. It halves in 4 hours. Find ⟦k⟧ exactly.','Suatu sampel memenuhi ⟦N\\prime=-kN⟧ dengan ⟦k>0⟧. Jumlahnya menjadi setengah dalam 4 jam. Cari nilai eksak ⟦k⟧.'],
        ['Find the ratio ⟦N(4)/N(0)⟧.','Cari rasio ⟦N(4)/N(0)⟧.'],['The ratio equals ⟦e^{-4k}=1/2⟧. Take natural logarithms and solve for ⟦k⟧.','Rasionya ⟦e^{-4k}=1/2⟧. Ambil logaritma natural lalu selesaikan untuk ⟦k⟧.'],'⟦k=(\\ln2)/4\\;\\mathrm{h}^{-1}⟧'),
      question(['Solve ⟦y\\prime=xy⟧ with ⟦y(0)=2⟧.','Selesaikan ⟦y\\prime=xy⟧ dengan ⟦y(0)=2⟧.'],
        ['The factor on the right is now a function of ⟦x⟧. Integrate it.','Faktor di ruas kanan sekarang fungsi dari ⟦x⟧. Integralkan faktor itu.'],['Integrate ⟦dy/y=x\\,dx⟧ to get ⟦\\ln|y|=x^2/2+C⟧. The initial value fixes the multiplier after exponentiating.','Integralkan ⟦dy/y=x\\,dx⟧ sehingga ⟦\\ln|y|=x^2/2+C⟧. Setelah kembali ke bentuk eksponen, nilai awal menentukan pengalinya.'],'⟦y=2e^{x^2/2}⟧')
    ],
    'Cek kondisi awal setelah memperoleh rumus dan turunkan hasilnya untuk melihat apakah laju yang diminta muncul kembali.');

  lesson('12.4',['Maclaurin polynomials','Polinom Maclaurin'],
    ['Build a polynomial whose value and first few derivatives agree with a function at zero. It can approximate the function near zero.',
      'Buat polinom yang nilai dan beberapa turunannya di nol sama dengan fungsi asal. Polinom ini bisa menghampiri fungsi di sekitar nol.'],
    ['Series and differentiation now work together. The coefficient of each power comes from a derivative at zero.',
      'Barisan dan deret bertemu lagi dengan turunan. Koefisien setiap pangkat diperoleh dari turunan di nol.'],
    "P_n(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k",
    [
      ['The constant is ⟦f(0)⟧ and the coefficient of ⟦x⟧ is ⟦f\\prime(0)⟧. These match the height and slope at zero.',
        'Suku konstanta adalah ⟦f(0)⟧ dan koefisien ⟦x⟧ adalah ⟦f\\prime(0)⟧. Keduanya menyamakan tinggi dan gradien di nol.'],
      ['Differentiating ⟦x^2⟧ twice gives ⟦2!⟧. That is why the quadratic coefficient is ⟦f\\prime\\prime(0)/2!⟧. Higher terms follow the same pattern.',
        'Pangkat ⟦x^2⟧ jika diturunkan dua kali menghasilkan ⟦2!⟧. Itu sebabnya koefisien kuadrat adalah ⟦f\\prime\\prime(0)/2!⟧. Suku lebih tinggi mengikuti pola yang sama.'],
      ['A truncated polynomial is an approximation. The interval where it is accurate depends on the function and how many terms you keep.',
        'Polinom yang dipotong setelah beberapa suku adalah hampiran. Daerah yang akurat bergantung pada fungsi dan berapa suku yang dipakai.']
    ],
    ['Find the Maclaurin polynomial of degree 3 for ⟦e^x⟧.','Cari polinom Maclaurin derajat 3 untuk ⟦e^x⟧.'],
    [
      ['The function and its first three derivatives are all ⟦e^x⟧. Each has value ⟦1⟧ at zero.','Fungsi dan tiga turunan pertamanya semuanya ⟦e^x⟧. Masing-masing bernilai ⟦1⟧ di nol.'],
      ['Divide the derivatives by their factorials. The coefficients are ⟦1,1,1/2,1/6⟧.','Bagi setiap nilai turunan dengan faktorial ordonya. Koefisiennya ⟦1,1,1/2,1/6⟧.'],
      ['The polynomial is ⟦P_3(x)=1+x+x^2/2+x^3/6⟧.','Polinomnya ⟦P_3(x)=1+x+x^2/2+x^3/6⟧.']
    ],
    [
      question(['Find the coefficient of ⟦x^2⟧ in the Maclaurin series of ⟦\\cos x⟧.','Cari koefisien ⟦x^2⟧ pada deret Maclaurin ⟦\\cos x⟧.'],
        ['Evaluate the second derivative at zero.','Hitung turunan kedua di nol.'],['The second derivative is ⟦-\\cos x⟧ and has value ⟦-1⟧ at zero. Divide by ⟦2!⟧.','Turunan kedua adalah ⟦-\\cos x⟧, bernilai ⟦-1⟧ di nol. Bagi dengan ⟦2!⟧.'],'⟦-1/2⟧','-1/2'),
      question(['Write the terms up through degree 3 in the Maclaurin series of ⟦\\sin(2x)⟧.','Tulis suku hingga derajat 3 dari deret Maclaurin ⟦\\sin(2x)⟧.'],
        ['Use ⟦\\sin u=u-u^3/6+\\cdots⟧, then set ⟦u=2x⟧.','Gunakan ⟦\\sin u=u-u^3/6+\\cdots⟧, lalu ganti ⟦u=2x⟧.'],['The cubic term is ⟦-(2x)^3/6=-4x^3/3⟧. There is no constant or quadratic term.','Suku kubiknya ⟦-(2x)^3/6=-4x^3/3⟧. Tidak ada suku konstan atau kuadrat.'],'⟦2x-\\tfrac43x^3⟧'),
      question(['Use Maclaurin to evaluate ⟦\\lim_{x\\to0}(e^x-1-x)/x^2⟧.','Gunakan Maclaurin untuk menghitung ⟦\\lim_{x\\to0}(e^x-1-x)/x^2⟧.'],
        ['Keep terms through degree 2 and track which powers remain after division.','Ambil suku sampai derajat 2 dan lacak pangkat mana yang tersisa setelah pembagian.'],['The first two terms cancel in the numerator. Dividing the remaining series by ⟦x^2⟧ leaves ⟦1/2+x/6+\\cdots⟧.','Dua suku pertama di pembilang saling hapus. Bagi sisa deret dengan ⟦x^2⟧ sehingga tersisa ⟦1/2+x/6+\\cdots⟧.'],'⟦1/2⟧','1/2')
    ],
    'Koefisien ⟦x^k⟧ memakai nilai turunan ke-⟦k⟧ yang dibagi ⟦k!⟧, lalu dievaluasi di nol.');


  for(const [id,extra] of Object.entries(window.MoreContinuationPractice(question))){
    const original=window.LESSONS[id].practice;
    original.push(...extra.map((q,i)=>({...q,level:original[i].level})));
  }
  const short=(q)=>({prompt:q.prompt,promptId:q.promptId,parts:[{...q,prompt:'',promptId:''}]});
  const multi=(prompt,...parts)=>({prompt:prompt[0],promptId:prompt[1],parts});
  Object.assign(window.CHECKPOINTS,{
    10:[
      short(question(['Evaluate ⟦\\lim_{h\\to0}((3+h)^2-9)/h⟧.','Hitung ⟦\\lim_{h\\to0}((3+h)^2-9)/h⟧.'],
        ['Expand and cancel the factor of ⟦h⟧.','Jabarkan lalu sederhanakan faktor ⟦h⟧.'],['For ⟦h\\ne0⟧ the quotient is ⟦6+h⟧.','Untuk ⟦h\\ne0⟧, rasionya ⟦6+h⟧.'],'⟦6⟧','6')),
      short(question(['Find the gradient of ⟦\\sin(4x)⟧ at ⟦x=0⟧.','Cari gradien ⟦\\sin(4x)⟧ di ⟦x=0⟧.'],
        ['Include the inner slope.','Jangan lupa gradien bagian dalam.'],['Use ⟦4\\cos(4x)⟧ at zero.','Evaluasi ⟦4\\cos(4x)⟧ di nol.'],'⟦4⟧','4')),
      multi(['Consider the curve ⟦f(x)=(x+1)e^{-x}⟧.','Perhatikan kurva ⟦f(x)=(x+1)e^{-x}⟧.'],
        question(['Show that ⟦f\\prime(x)=-xe^{-x}⟧.','Tunjukkan bahwa ⟦f\\prime(x)=-xe^{-x}⟧.'],['Use the product rule.','Gunakan aturan hasil kali.'],['Combine ⟦e^{-x}-(x+1)e^{-x}⟧.','Gabungkan ⟦e^{-x}-(x+1)e^{-x}⟧.'],'⟦f\\prime(x)=-xe^{-x}⟧'),
        question(['Hence find and classify its stationary point.','Gunakan hasil itu untuk mencari dan mengklasifikasikan titik stasioner.'],['Can the exponential factor be zero?','Apakah faktor eksponen bisa nol?'],['The sign changes from positive to negative at zero. Evaluate the original function there.','Tanda turunan berubah dari positif ke negatif di nol. Hitung nilai fungsi awal di titik itu.'],['Maximum at ⟦(0,1)⟧.','Maksimum di ⟦(0,1)⟧.']),
        question(['Find the tangent equation at ⟦x=-1⟧.','Tentukan persamaan garis singgung di ⟦x=-1⟧.'],['Use the original curve for the height.','Gunakan fungsi awal untuk mencari tinggi titiknya.'],['The point is ⟦(-1,0)⟧ and the gradient is ⟦e⟧.','Titiknya ⟦(-1,0)⟧ dan gradiennya ⟦e⟧.'],'⟦y=e(x+1)⟧'))
    ],
    11:[
      short(question(['Find ⟦\\int 2\\sin(4x)\\,dx⟧.','Tentukan ⟦\\int 2\\sin(4x)\\,dx⟧.'],
        ['Which cosine derivative gives a positive sine?','Turunan kosinus yang mana menghasilkan sinus positif?'],['The derivative of ⟦-\\cos(4x)⟧ is ⟦4\\sin(4x)⟧, so multiply the antiderivative by ⟦1/2⟧.','Turunan ⟦-\\cos(4x)⟧ adalah ⟦4\\sin(4x)⟧, jadi kalikan antiturunannya dengan ⟦1/2⟧.'],'⟦-\\tfrac12\\cos(4x)+C⟧')),
      short(question(['Evaluate ⟦\\int_0^1 4x(x^2+2)\\,dx⟧ using substitution.','Hitung ⟦\\int_0^1 4x(x^2+2)\\,dx⟧ dengan substitusi.'],
        ['Try ⟦u=x^2+2⟧.','Coba ⟦u=x^2+2⟧.'],['The new integral is ⟦\\int_2^3 2u\\,du=9-4⟧.','Integral baru adalah ⟦\\int_2^3 2u\\,du=9-4⟧.'],'⟦5⟧','5')),
      multi(['A particle moves with velocity ⟦v(t)=3\\cos t⟧ on ⟦0\\le t\\le\\pi⟧.','Sebuah partikel bergerak dengan kecepatan ⟦v(t)=3\\cos t⟧ pada ⟦0\\le t\\le\\pi⟧.'],
        question(['When does it first change direction?','Kapan partikel pertama kali berbalik arah?'],['Find a zero with a sign change.','Cari titik nol dengan perubahan tanda.'],['Cosine passes from positive to negative at ⟦t=\\pi/2⟧.','Kosinus berubah dari positif ke negatif di ⟦t=\\pi/2⟧.'],'⟦\\pi/2⟧','pi/2'),
        question(['Find the displacement over the whole interval.','Cari perpindahan selama interval tersebut.'],['Keep the signs of the two contributions.','Pertahankan tanda kedua kontribusi.'],['Evaluate ⟦[3\\sin t]_0^\\pi=0⟧.','Hitung ⟦[3\\sin t]_0^\\pi=0⟧.'],'⟦0⟧','0'),
        question(['Find the total distance over the same interval.','Cari jarak tempuh total pada interval yang sama.'],['Split where the velocity changes sign.','Pecah saat kecepatan berubah tanda.'],['The two contributions are ⟦3⟧ and ⟦-3⟧. Add their magnitudes.','Kedua kontribusinya ⟦3⟧ dan ⟦-3⟧. Jumlahkan besar keduanya.'],'⟦6⟧','6'))
    ],
    12:[
      short(question(['Find the slope on ⟦x^2+y^2=13⟧ at ⟦(2,3)⟧.','Cari gradien ⟦x^2+y^2=13⟧ di ⟦(2,3)⟧.'],
        ['Differentiate the equation on both sides.','Turunkan kedua ruas persamaan.'],['Use ⟦y\\prime=-x/y⟧ at the given point.','Gunakan ⟦y\\prime=-x/y⟧ pada titik tersebut.'],'⟦-2/3⟧','-2/3')),
      short(question(['Evaluate ⟦\\lim_{x\\to0}\\ln(1+3x)/x⟧.','Hitung ⟦\\lim_{x\\to0}\\ln(1+3x)/x⟧.'],
        ['Check the form before using L’Hôpital.','Cek bentuk limit sebelum memakai L’Hôpital.'],['The form is ⟦0/0⟧ and the derivative quotient is ⟦3/(1+3x)⟧.','Bentuknya ⟦0/0⟧ dan rasio turunannya ⟦3/(1+3x)⟧.'],'⟦3⟧','3')),
      multi(['Let ⟦f(x)=e^{-2x}⟧.','Misalkan ⟦f(x)=e^{-2x}⟧.'],
        question(['Find ⟦f(0)⟧, ⟦f\\prime(0)⟧ and ⟦f\\prime\\prime(0)⟧.','Tentukan ⟦f(0)⟧, ⟦f\\prime(0)⟧, dan ⟦f\\prime\\prime(0)⟧.'],['Each derivative adds a factor of ⟦-2⟧.','Setiap turunan menambah faktor ⟦-2⟧.'],['Evaluate ⟦e^0=1⟧, then use the two factors in succession.','Gunakan ⟦e^0=1⟧, lalu kalikan dengan faktor itu berturut-turut.'],'⟦1,\\ -2,\\ 4⟧'),
        question(['Hence find the Maclaurin polynomial of degree 2.','Gunakan hasil tadi untuk mencari polinom Maclaurin derajat 2.'],['Divide the second derivative at zero by ⟦2!⟧.','Bagi turunan kedua di nol dengan ⟦2!⟧.'],['The coefficients are ⟦1⟧, ⟦-2⟧ and ⟦4/2⟧.','Koefisiennya ⟦1⟧, ⟦-2⟧, dan ⟦4/2⟧.'],'⟦1-2x+2x^2⟧'),
        question(['Use the expansion to find ⟦\\lim_{x\\to0}(e^{-2x}-1+2x)/x^2⟧.','Gunakan perluasan itu untuk mencari ⟦\\lim_{x\\to0}(e^{-2x}-1+2x)/x^2⟧.'],['Identify which terms cancel before dividing.','Tentukan suku mana yang saling hapus sebelum membagi.'],['The constant and linear terms cancel. Divide by ⟦x^2⟧. Only the quadratic coefficient contributes to the limit.','Suku konstan dan linear saling hapus. Bagi dengan ⟦x^2⟧. Hanya koefisien suku kuadrat yang berkontribusi pada limit.'],'⟦2⟧','2'))
    ]
  });

  const references=[
    ['Cambridge 9709 · 2026–2027 · 1.7–1.8, 2.4–2.5, 3.4–3.8','https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf'],
    ['Cambridge 9709 · 2028–2030','https://www.cambridgeinternational.org/Images/744634-2028-2030-syllabus.pdf'],
    ['IB Mathematics: Analysis and Approaches · Topic 5','https://ibo.org/globalassets/new-structure/university-admission/pdfs/dp-mathematics-analysis-and-approaches-guide-en.pdf'],
    ['IB Mathematics AA · First assessment 2029','https://www.ibo.org/university-admission/latest-curriculum-updates/dp-mathematics-analysis-and-approaches-updates/'],
    ['Oxford IB Mathematics AA SL · Chapters 9, 10 and 13','https://drive.google.com/file/d/1Zp3aRhkS5RcuwCgVXzZQ3RXPDs0TQhyC/view'],
    ['IB Academy · Mathematics AA HL Study Guide','https://drive.google.com/file/d/1Va5PY2pfimJicNGARdg38hIziCjtyMV8/view'],
    ['Hodder · Mathematics AA HL Exam Practice Workbook','https://drive.google.com/file/d/1VrqKZ6RBVU3OUpHgjbFhVYTmtu2UIW0_/view']
  ];
  window.Continuation={chapters,references};
})();

