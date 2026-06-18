export const bikes = [
  {
    id:1, brand:'Yamaha', name:'YZF-R1', cat:'sport',
    price:1649000, cc:998, hp:200, kg:201, year:2024,
    topSpeed:299, accel:3.1, tank:17, pop:98, stock:2,
    img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format&sat=-30',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875135-c6ce72296cef?w=860&h=500&fit=crop&auto=format'
    ],
    badges:[{type:'new',label:'Новинка'},{type:'hot',label:'ТОП'}],
    desc:'Yamaha YZF-R1 — легендарный литровый суперспорт с перекрёстно-плоским коленвалом и технологиями из MotoGP. Электронный пакет IMU, система трекшен-контроля и слайд-контроля делают её управляемой на грани возможностей.'
  },
  {
    id:2, brand:'Kawasaki', name:'Ninja ZX-10R', cat:'sport',
    price:1389000, cc:998, hp:203, kg:207, year:2024,
    topSpeed:299, accel:3.0, tank:17, pop:91, stock:4,
    img:'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875135-c6ce72296cef?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=860&h=500&fit=crop&auto=format&hue=200'
    ],
    badges:[{type:'popular',label:'Популярный'}],
    desc:'Kawasaki Ninja ZX-10R — абсолютный чемпион Superbike в серийной версии. Более 200 л.с., шасси от гоночной ZX-10RR и продвинутая электроника KCMF для максимальной уверенности на треке.'
  },
  {
    id:3, brand:'BMW', name:'S1000RR', cat:'sport',
    price:1890000, cc:999, hp:210, kg:197, year:2024,
    topSpeed:299, accel:2.9, tank:16.5, pop:95, stock:1,
    img:'https://images.unsplash.com/photo-1609630875135-c6ce72296cef?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1609630875135-c6ce72296cef?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1609630875135-c6ce72296cef?w=860&h=500&fit=crop&auto=format&con=1.2'
    ],
    badges:[{type:'new',label:'2024'},{type:'hot',label:'Хит'}],
    desc:'BMW S1000RR — немецкий инжиниринг на службе скорости. Асимметричный дизайн, «крылышки» для аэродинамической прижимной силы и 210 л.с. в спортивном режиме. Лучший суперспорт на вторичном рынке.'
  },
  {
    id:4, brand:'Ducati', name:'Monster 937', cat:'naked',
    price:1190000, cc:937, hp:111, kg:188, year:2023,
    topSpeed:250, accel:4.2, tank:14.5, pop:87, stock:5,
    img:'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=860&h=500&fit=crop&auto=format'
    ],
    badges:[],
    desc:'Ducati Monster 937 — культовый naked-байк в новом поколении. Лёгкий монокок, V-twin Testastretta 11° и минималистичный дизайн. Идеален для города и скоростных шоссе.'
  },
  {
    id:5, brand:'KTM', name:'Duke 890', cat:'naked',
    price:849000, cc:889, hp:121, kg:166, year:2024,
    topSpeed:240, accel:3.9, tank:14, pop:82, stock:6,
    img:'https://images.unsplash.com/photo-1558618047-3d68a7b8a4b7?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1558618047-3d68a7b8a4b7?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618047-3d68a7b8a4b7?w=860&h=500&fit=crop&auto=format&sat=-30'
    ],
    badges:[{type:'new',label:'Новинка'}],
    desc:'KTM Duke 890 — «зверь средней категории» с хулиганским характером. Параллельный твин 890 см³, рамка из высокопрочной стали, WP Apex подвеска. Острее и злее, чем кажется.'
  },
  {
    id:6, brand:'Triumph', name:'Street Triple R', cat:'naked',
    price:979000, cc:765, hp:118, kg:168, year:2023,
    topSpeed:235, accel:4.0, tank:17.4, pop:79, stock:3,
    img:'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1571188654248-7a89213915f7?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618047-3d68a7b8a4b7?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format&sat=-20'
    ],
    badges:[],
    desc:'Triumph Street Triple R — три цилиндра чистого удовольствия. Рядный трёхцилиндровый двигатель 765 см³ с характерным звуком, подвеска Showa и Brembo тормоза. Эталон класса naked.'
  },
  {
    id:7, brand:'Harley-Davidson', name:'Sportster S', cat:'cruiser',
    price:1649000, cc:1252, hp:121, kg:228, year:2024,
    topSpeed:210, accel:4.5, tank:11.8, pop:85, stock:2,
    img:'https://images.unsplash.com/photo-1558618170-8d1432441875?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1558618170-8d1432441875?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618170-8d1432441875?w=860&h=500&fit=crop&auto=format&sat=-30',
      'https://images.unsplash.com/photo-1558617879-f6bab6b9c2b5?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618170-8d1432441875?w=860&h=500&fit=crop&auto=format&con=1.1'
    ],
    badges:[{type:'hot',label:'Легенда'}],
    desc:'Harley-Davidson Sportster S — революция в линейке Sportster. Новый двигатель Revolution Max 1250T, перевёрнутая вилка Showa и современная электроника. Harley для нового поколения.'
  },
  {
    id:8, brand:'Indian', name:'Scout Bobber', cat:'cruiser',
    price:1390000, cc:1133, hp:100, kg:254, year:2024,
    topSpeed:200, accel:5.0, tank:12.5, pop:72, stock:4,
    img:'https://images.unsplash.com/photo-1558617879-f6bab6b9c2b5?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1558617879-f6bab6b9c2b5?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618170-8d1432441875?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558617879-f6bab6b9c2b5?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1558618170-8d1432441875?w=860&h=500&fit=crop&auto=format&sat=-30'
    ],
    badges:[],
    desc:'Indian Scout Bobber — американский характер в минималистичном бобберном стиле. Двигатель Thunder Stroke 111 V-twin, заниженная посадка и кастомная эстетика прямо с завода.'
  },
  {
    id:9, brand:'BMW', name:'R 1250 GS Adventure', cat:'adventure',
    price:2190000, cc:1254, hp:136, kg:268, year:2024,
    topSpeed:220, accel:4.2, tank:30, pop:94, stock:3,
    img:'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format&con=1.1'
    ],
    badges:[{type:'new',label:'2024'},{type:'popular',label:'Выбор года'}],
    desc:'BMW R 1250 GS Adventure — король эндуро-туреров. Boxer-двигатель ShiftCam 136 л.с., 30-литровый бак, Dynamic ESA и огромный клиренс. Объехать мир — можно, объехать конкурентов — тоже.'
  },
  {
    id:10, brand:'Ducati', name:'Multistrada V4', cat:'adventure',
    price:2490000, cc:1158, hp:170, kg:243, year:2024,
    topSpeed:250, accel:3.8, tank:22, pop:88, stock:1,
    img:'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format'
    ],
    badges:[{type:'hot',label:'V4'},{type:'new',label:'Новинка'}],
    desc:'Ducati Multistrada V4 — первый адвенчер с V4-двигателем 170 л.с. Радарная система слепых зон, адаптивный круиз-контроль и полная электроника Ducati Skyhook Suspension. Мечта путешественника.'
  },
  {
    id:11, brand:'KTM', name:'690 Enduro R', cat:'enduro',
    price:849000, cc:693, hp:74, kg:148, year:2024,
    topSpeed:185, accel:5.5, tank:13.5, pop:76, stock:5,
    img:'https://images.unsplash.com/photo-1598968636680-9f5dac48e56c?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1598968636680-9f5dac48e56c?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1598968636680-9f5dac48e56c?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1558618047-3d68a7b8a4b7?w=860&h=500&fit=crop&auto=format'
    ],
    badges:[{type:'new',label:'2024'}],
    desc:'KTM 690 Enduro R — лучший одноцилиндровый эндуро для серьёзного бездорожья. Легендарный мотор LC4, длинноходная подвеска WP XPLOR и минимальная масса для максимального веселья на грунте.'
  },
  {
    id:12, brand:'Husqvarna', name:'FE 501', cat:'enduro',
    price:699000, cc:510, hp:63, kg:113, year:2024,
    topSpeed:170, accel:6.0, tank:9.5, pop:68, stock:0,
    img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1598968636680-9f5dac48e56c?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=860&h=500&fit=crop&auto=format&sat=-30',
      'https://images.unsplash.com/photo-1574770118700-4bc7c57a9c5e?w=860&h=500&fit=crop&auto=format'
    ],
    badges:[],
    desc:'Husqvarna FE 501 — профессиональный эндуро с шведскими корнями. Двигатель 510 см³, подвеска WP XACT и облегчённая конструкция 113 кг. Для тех, кто едет туда, где дороги заканчиваются.'
  },
  {
    id:13, brand:'Yamaha', name:'XMAX 300', cat:'scooter',
    price:459000, cc:292, hp:28, kg:179, year:2023,
    topSpeed:145, accel:8.5, tank:13, pop:71, stock:7,
    img:'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=860&h=500&fit=crop&auto=format&con=1.1'
    ],
    badges:[{type:'sale',label:'Выгода 30к'}],
    desc:'Yamaha XMAX 300 — премиальный макси-скутер для ежедневных поездок. Двигатель Blue Core 292 см³, система Smart Key, большой вместительный бардачок и комфортная посадка для двоих.'
  },
  {
    id:14, brand:'BMW', name:'C 400 X', cat:'scooter',
    price:649000, cc:350, hp:34, kg:199, year:2024,
    topSpeed:155, accel:7.8, tank:12.8, pop:64, stock:5,
    img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&auto=format',
    gallery:[
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=860&h=500&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=860&h=500&fit=crop&auto=format&sat=-20',
      'https://images.unsplash.com/photo-1580274437636-1c8c27e5a54c?w=860&h=500&fit=crop&auto=format&sat=-30'
    ],
    badges:[{type:'new',label:'2024'}],
    desc:'BMW C 400 X — городской скутер немецкого качества. Двигатель 350 см³, телескопическая вилка, ABS и режимы езды. TFT-дисплей, Apple CarPlay и подключение смартфона в стандарте.'
  }
];
