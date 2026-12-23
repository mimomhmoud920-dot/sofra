/* بيانات المنيو — عدّل الأسعار والأصناف من هنا، مفيش حاجة تانية محتاجة تتغير */

window.SOFRA_MENU = {
  restaurant: {
    name: 'مطعم سفرة',
    tagline: 'مشويات ومأكولات مصرية',
    address: '٩ شارع ٩، المعادي، القاهرة',
    hours: 'يوميًا ١١ ص — ٢ ص',
    whatsapp: '',                  /* رقم الواتساب اللي الطلبات تروح عليه، بالكود الدولي وبدون +. فاضي = معاينة بس */
    phone: '',                     /* الرقم اللي بيظهر في زرار الاتصال. فاضي = مفيش اتصال */
    deliveryFee: 20,
    currency: 'ج.م',
    demo: true,                    /* true = المنيو تجريبي، والرسالة بتقول كده */
    demoNote: 'دي نسخة تجريبية: مفيش رسالة بتتبعت. الرسالة اللي فوق هي اللي هتوصل للمطعم على واتساب لما المنيو يبقى شغال.'
  },

  categories: [
    { id: 'grill',      name: 'المشويات',       sub: 'على الفحم، ومعاها أرز وسلطة' },
    { id: 'sandwiches', name: 'الساندوتشات',    sub: 'عيش طازة وسخن' },
    { id: 'rice',       name: 'الرز والطواجن',  sub: 'من الفرن على طول' },
    { id: 'sweets',     name: 'الحلويات',       sub: 'تتعمل في الطلب' },
    { id: 'drinks',     name: 'المشروبات',      sub: 'باردة وطازة' }
  ],

  offers: [
    {
      id: 'of1',
      name: 'عرض العيلة',
      desc: 'فرختين مشوية + ٤ أرز + سلطة كبيرة',
      price: 450,
      oldPrice: 550,
      img: 'f-mixedgrill.webp'
    },
    {
      id: 'of2',
      name: 'عرض الغدا',
      desc: 'شاورما فراخ + حواوشي + ليمون بالنعناع',
      price: 150,
      oldPrice: 190,
      img: 'f-shawarma.webp'
    }
  ],

  items: [
    { id: 'i1',  cat: 'grill',      name: 'فرخة مشوية نص',        desc: 'متتبلة ومشوية على الفحم، ومعاها أرز وسلطة وطحينة', price: 180, img: 'f-chicken.webp' },
    { id: 'i2',  cat: 'grill',      name: 'مشويات مشكلة',          desc: 'كفتة وكباب وشيش طاووق على الفحم، تكفي اتنين',        price: 320, img: 'f-mixedgrill.webp' },
    { id: 'i3',  cat: 'grill',      name: 'كفتة مشوية',            desc: '٤ أصابع كفتة بلدي مع طحينة وعيش',                    price: 140, img: 'f-kofta.webp' },

    { id: 'i4',  cat: 'sandwiches', name: 'شاورما فراخ',           desc: 'شاورما في عيش صاج مع بطاطس وتومية',                  price: 75,  img: 'f-shawarma.webp' },
    { id: 'i5',  cat: 'sandwiches', name: 'حواوشي',                desc: 'عيش بلدي محشي لحمة مفرومة متبلة، سخن من الفرن',      price: 85,  img: 'f-hawawshi.webp' },

    { id: 'i6',  cat: 'rice',       name: 'كشري',                  desc: 'أرز وعدس ومكرونة وحمص، مع صلصة وتقلية',              price: 70,  img: 'f-koshary.webp' },
    { id: 'i7',  cat: 'rice',       name: 'طاجن بطاطس باللحمة',    desc: 'بطاطس ولحمة في صلصة طماطم متبلة، من الفرن',          price: 160, img: 'f-tagen.webp' },

    { id: 'i8',  cat: 'sweets',     name: 'أم علي',                desc: 'باللبن والمكسرات، تتقدم سخنة',                       price: 70,  img: 'f-ommali.webp' },
    { id: 'i9',  cat: 'sweets',     name: 'بسبوسة',                desc: 'بسبوسة بالسمن البلدي والقشطة',                       price: 45,  img: 'f-basbousa.webp' },

    { id: 'i10', cat: 'drinks',     name: 'ليمون بالنعناع',        desc: 'طازة، بيتعمل في الطلب',                              price: 30,  img: 'f-lemonmint.webp' },
    { id: 'i11', cat: 'drinks',     name: 'تمر هندي',              desc: 'تمر هندي بارد على تلج',                              price: 25,  img: 'f-tamarhindi.webp' }
  ]
};
