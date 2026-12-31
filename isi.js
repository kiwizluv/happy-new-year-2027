/* ==================================================================
   ISI WEB: SEMUA TULISAN, FOTO, LAGU, DAN VIDEO DIGANTI DI SINI
   ------------------------------------------------------------------
   Cara ganti: ubah tulisan di antara tanda kutip "..." lalu simpan.
   Jangan hapus tanda kutip dan koma di ujung baris.
   Kalau butuh tanda kutip di dalam tulisan, pakai \" seperti ini.

   Tulisan bisa 2 bahasa:  { en: "Hello", th: "สวัสดี" }
   Atau 1 bahasa saja:     "Hello"

   Cara coba tanpa menunggu jam 12 (tambahkan di ujung alamat web):
     index.html?demo=20   hitung mundur 20 detik lalu kembang api
     index.html?buka      langsung seperti sudah lewat jam 12
   ================================================================== */
const ISI = {

  /* ---------- NAMA DAN WAKTU ---------- */
  namaDia:  "Nune",
  namaKamu: "William",
  tahun:    2027,
  jam12:    "2027-01-01T00:00:00+07:00",   // +07:00 = WIB dan juga waktu Thailand
  bahasa:   "en",                          // bahasa awal: "en" atau "th"

  /* ---------- LAGU (taruh file di assets/lagu/) ---------- */
  lagu: "assets/lagu/lagu.m4a",

  /* ---------- ANNIVERSARY BULAN KELIMA (muncul setelah ucapan tahun baru) ---------- */
  anniversary: {
    mulai: "2026-08-01T00:00:00+07:00",    // awal chapter baru, dipakai untuk menghitung hari
    judul:   { en: "Tonight we turn five months", th: "คืนนี้เราครบห้าเดือนแล้วนะ" },
    pembuka: { en: "Our new chapter began on 1 August, so month five arrives at the very same midnight as 2027. Light a candle for each month and bring them closer.",
               th: "บทใหม่ของเราเริ่มวันที่ 1 สิงหาคม เดือนที่ห้าเลยมาถึงพร้อมกับเที่ยงคืนของปี 2027 พอดี จุดเทียนเดือนละเล่ม แล้วพาสองตัวนี้มาหากันนะ" },
    // 5 lilin = 5 bulan
    lilin: [
      { bulan: { en: "August", th: "สิงหาคม" },
        cerita: { en: "We started again: slower, softer, more honest. Every good morning from you felt like a small flower opening.",
                  th: "เราเริ่มต้นกันใหม่ ช้าลง อ่อนโยนขึ้น และจริงใจมากขึ้น ทุกคำว่าอรุณสวัสดิ์จากเธอ เหมือนดอกไม้เล็กๆ ที่ค่อยๆ บาน" } },
      { bulan: { en: "September", th: "กันยายน" },
        cerita: { en: "Long calls, silly jokes, falling asleep on video call. The distance felt a little smaller.",
                  th: "โทรคุยกันนานๆ เล่นมุกตลก เผลอหลับไปตอนวิดีโอคอล ระยะทางเลยรู้สึกใกล้ขึ้นนิดนึง" } },
      { bulan: { en: "October", th: "ตุลาคม" },
        cerita: { en: "I wrote you a letter in Thai. The leaves kept falling, and I kept falling for you.",
                  th: "ฉันเขียนจดหมายภาษาไทยถึงเธอ ใบไม้ร่วงลงมาเรื่อยๆ ส่วนฉันก็ตกหลุมรักเธอเรื่อยๆ" } },
      { bulan: { en: "November", th: "พฤศจิกายน" },
        cerita: { en: "It got cold. You still gave us a chance, and we found a way to keep each other warm.",
                  th: "ช่วงที่หนาวที่สุด แต่เธอยังให้โอกาสเรา แล้วเราก็หาทางทำให้กันและกันอบอุ่นได้" } },
      { bulan: { en: "December", th: "ธันวาคม" },
        cerita: { en: "Our second Christmas, and tonight. Look how close they are now.",
                  th: "คริสต์มาสที่สองของเรา แล้วก็คืนนี้ ดูสิ สองตัวนี้ใกล้กันแค่ไหนแล้ว" } }
    ],
    ucapan: { en: "Happy five months, Nune", th: "สุขสันต์ครบรอบห้าเดือนนะ Nune" },
    pesan:  { en: "Five months of choosing each other from two sides of the sea. Here's to month six, and to the day this hug is real.",
              th: "ห้าเดือนที่เราเลือกกันและกัน จากคนละฝั่งทะเล ขอให้มีเดือนที่หก และมีวันที่กอดนี้เป็นกอดจริงๆ" }
  },

  /* ---------- SURAT TAHUN INI (muncul paling akhir) ----------
     Satu baris "..." = satu paragraf. */
  surat: [
    "My future wife,",
    "Happy New Year na khapp, teerak khong nuu, and happy 5 months anniversary duai naa. I'm excited and happy jung that we can pass all this and be together now. I love you so much na. Thank you for still being beside me, and we are still fighting together na.",
    "I hope this year we are better together na. I hope we mai dai argue too much. I hope we are happy together, and we can take care of each other, and I hope we ka can meet this year na.",
    "And about every good thing, I hope it comes to you duai na. I'm happy for all na.",
    "I love you so much. You are my special person, my kon narak suai mak. Remember to always smile na. This year we tong happy many many na. We tungjai together na.",
    "I love you so much.",
    "Your future husband"
  ],

  /* ---------- SURAT TAHUN LALU (surat asli dari web versi lama) ----------
     Kalau tidak mau ditampilkan, ganti jadi:  suratLama: [],  */
  suratLama: [
    "ที่รักของฉัน ❤️ (My Babyy),",
    "ฉันรู้ว่าฉันไม่ต้องการปีที่สมบูรณ์แบบหรอก สิ่งเดียวที่ฉันต้องการคือการมีเธออยู่ตรงนี้ เราสามารถเติบโตและเรียนรู้ไปด้วยกันในทุกๆ วัน ฉันรู้ว่าทุกคนต่างก็มีอดีต และมีการตัดสินใจมากมายที่เคยทำลงไปในวันวาน ฉันรู้ว่าเราอยู่กันคนละที่ ต่างวัฒนธรรม และต่างกันในหลายๆ เรื่อง แต่ฉันรู้ว่าความรู้สึกของเรานั้นเหมือนกัน ฉันสัมผัสได้",
    "จดหมายฉบับนี้ฉันเขียนขึ้นหลังจากที่ฉันได้รับรู้ทุกอย่างเกี่ยวกับตัวเธอแล้ว ฉันขอบคุณนะที่เธอซื่อสัตย์กับฉัน และฉันหวังว่าเธอจะไม่เข้าใจฉันผิด ฉันเข้าใจทุกอย่างแม้ว่าเราจะแตกต่างกัน แต่ฉันเข้าใจเธอเสมอ",
    "ถ้าเธอถามว่าฉันคิดยังไง คำตอบของฉันก็ยังเหมือนเดิม... ฉันไม่รู้ว่าอนาคตจะเป็นยังไง แต่ฉันจะพยายามเพื่อเธอเสมอ ฉันรักเธอในแบบของฉัน ขอบคุณนะที่เธอยังอยู่ตรงนี้ ขอบคุณที่พยายามนะ ฉันจะสนับสนุนเธอเสมอในทุกสิ่งที่เธอเชื่อมั่นว่ามันถูกต้อง",
    "ฉันขอให้เธอมีความสุขตลอดไปและมีชีวิตที่ดี ฉันคอยอธิษฐานให้เธอเสมอ ขอบคุณสำหรับทุกสิ่งทุกอย่างนะ ฉันไม่เคยเสียใจเลยที่ได้พบกับเธอ และฉันไม่เคยลังเลในความรู้สึกของตัวเองเลย ทั้งหมดนี้คือเรื่องจริง... ฉันรักเธอนะ",
    "สวัสดีปีใหม่นะ ที่รักของฉัน ✨ (My Babyyy)"
  ],

  /* ---------- PERJALANAN KALIAN (boleh tambah atau hapus baris) ---------- */
  perjalanan: [
    { kapan: { en: "October 2025", th: "ตุลาคม 2025" },
      cerita: { en: "We met. I didn't know where it would lead, but it already felt like the start of something.",
                th: "เราได้เจอกัน ตอนนั้นฉันยังไม่รู้ว่าจะไปถึงไหน แต่ก็รู้สึกว่าเป็นจุดเริ่มต้นของอะไรบางอย่าง" } },
    { kapan: { en: "January 2026", th: "มกราคม 2026" },
      cerita: { en: "Our first New Year, and the first version of this website.",
                th: "ปีใหม่แรกของเรา และเว็บไซต์นี้เวอร์ชันแรก" } },
    { kapan: { en: "August 2026", th: "สิงหาคม 2026" },
      cerita: { en: "We started our new chapter: slower, softer, more honest.",
                th: "เราเริ่มบทใหม่ด้วยกัน ช้าลง อ่อนโยนขึ้น และจริงใจมากขึ้น" } },
    { kapan: { en: "December 2026", th: "ธันวาคม 2026" },
      cerita: { en: "Our second Christmas. Still far apart, still us.",
                th: "คริสต์มาสที่สองของเรา ยังอยู่ไกลกัน แต่ก็ยังเป็นเรา" } }
  ],

  /* ---------- FOTO (taruh file di assets/foto/) ----------
     Boleh .jpg, .png, .webp. Boleh tambah atau hapus baris. */
  foto: [
    { file: "assets/foto/1.webp", tulisan: "One of those moments I never want to forget." },
    { file: "assets/foto/2.webp", tulisan: "It felt simple, but it meant a lot to me." },
    { file: "assets/foto/3.webp", tulisan: "Being with you made everything feel lighter." },
    { file: "assets/foto/4.webp", tulisan: "A quiet moment that stayed in my heart." },
    { file: "assets/foto/5.webp", tulisan: "I remember smiling without realizing it." },
    { file: "assets/foto/6.webp", tulisan: "Just us, being ourselves." },
    { file: "assets/foto/7.webp", tulisan: "Time felt slower in the best way." },
    { file: "assets/foto/8.webp", tulisan: "I wish I could relive this moment." },
    { file: "assets/foto/9.webp", tulisan: "This is how happiness looked that day." },
    { file: "assets/foto/10.webp", tulisan: "A memory I’ll always keep close." },
    { file: "assets/foto/11.webp", tulisan: "It wasn’t perfect, but it was real." },
    { file: "assets/foto/12.webp", tulisan: "Being with you felt like home." },
    { file: "assets/foto/13.webp", tulisan: "One of my favorite days with you." },
    { file: "assets/foto/14.webp", tulisan: "I didn’t need anything else that day." },
    { file: "assets/foto/15.webp", tulisan: "A small moment, a big feeling." },
    { file: "assets/foto/16.webp", tulisan: "I remember how calm everything felt." },
    { file: "assets/foto/17.webp", tulisan: "This one still makes me smile." },
    { file: "assets/foto/18.webp", tulisan: "Some moments don’t need words." },
    { file: "assets/foto/19.webp", tulisan: "Ending this year with you feels right." },
    { file: "assets/foto/20.webp", tulisan: "One more moment I’m thankful I get to keep." }
  ],

  /* ---------- FOTO BAJU KEMBAR ----------
     Foto video call kalian, bagian sendiri setelah galeri di atas. Nune di atas, William di bawah. */
  fotoKembar: [
    { file: "assets/foto-kembar/1.webp", tulisan: { en: "Big smile, peace sign, matching shirts.", th: "ยิ้มกว้าง ชูสองนิ้ว ใส่เสื้อคู่กัน" } },
    { file: "assets/foto-kembar/2.webp", tulisan: { en: "Half a heart from you, half a heart from me.", th: "หัวใจครึ่งหนึ่งจากเธอ อีกครึ่งจากฉัน" } },
    { file: "assets/foto-kembar/3.webp", tulisan: { en: "Same pose, two countries.", th: "ท่าเดียวกัน แต่อยู่คนละประเทศ" } },
    { file: "assets/foto-kembar/4.webp", tulisan: { en: "Sleepy face, still so cute.", th: "ทำหน้าง่วงก็ยังน่ารัก" } },
    { file: "assets/foto-kembar/5.webp", tulisan: { en: "Look at that little smile.", th: "ดูรอยยิ้มเล็กๆ นั่นสิ" } },
    { file: "assets/foto-kembar/6.webp", tulisan: { en: "You pout, I pretend to be cool.", th: "เธอทำปากจู๋ ส่วนฉันแกล้งทำเท่" } },
    { file: "assets/foto-kembar/7.webp", tulisan: { en: "My favourite person to take photos with.", th: "คนที่ฉันชอบถ่ายรูปด้วยที่สุด" } },
    { file: "assets/foto-kembar/8.webp", tulisan: { en: "Kiss for the camera.", th: "จุ๊บให้กล้องหนึ่งที" } },
    { file: "assets/foto-kembar/9.webp", tulisan: { en: "This one makes me smile too.", th: "รูปนี้ทำให้ฉันยิ้มตามเลย" } },
    { file: "assets/foto-kembar/10.webp", tulisan: { en: "Minnie on yours, Mickey on mine.", th: "ของเธอมินนี่ ของฉันมิกกี้" } },
    { file: "assets/foto-kembar/11.webp", tulisan: { en: "Hiding behind our phones.", th: "แอบอยู่หลังมือถือกันทั้งคู่" } },
    { file: "assets/foto-kembar/12.webp", tulisan: { en: "Busy checking the photos.", th: "มัวแต่เช็กรูปกันอยู่" } },
    { file: "assets/foto-kembar/13.webp", tulisan: { en: "The very serious one.", th: "รูปนี้จริงจังมาก" } },
    { file: "assets/foto-kembar/14.webp", tulisan: { en: "Not ready yet, still my favourite.", th: "ยังไม่ทันพร้อม แต่ฉันก็ชอบ" } }
  ],

  /* ---------- VIDEO ----------
     Taruh video di assets/video/ lalu tulis namanya di sini. Pakai format .mp4.
     Bisa lebih dari satu: tambah baris baru. */
  video: [
    { file: "assets/video/video.mp4", judul: { en: "A little something about you", th: "เรื่องเล็กๆ เกี่ยวกับเธอ" } }
  ],

  /* ---------- ALASAN KAMU SAYANG DIA (1 tap di langit = 1 alasan) ---------- */
  alasan: [
    "ฉันชอบเวลาที่ชื่อของเธอเด้งขึ้นมาบนหน้าจอโทรศัพท์ มันทำให้วันของฉันดีขึ้นทันทีเลยนะ",
    "ฉันชอบเสียงหัวเราะของเธอที่ได้ยินผ่านโทรศัพท์ มันคือเสียงดนตรีที่ฉันโปรดปรานที่สุด",
    "ฉันชอบวิธีที่เธอกล่าวทักทายตอนเช้าและบอกฝันดี มันทำให้ฉันรู้สึกว่ามีใครบางคนรอฉันอยู่เสมอ",
    "ฉันชอบเวลาเธอเล่าเรื่องราวในแต่ละวันให้ฟัง มันทำให้ฉันรู้สึกเหมือนได้เป็นส่วนหนึ่งในชีวิตของเธอที่นั่น",
    "ฉันชอบเวลาเธอส่งรูปถ่ายสุ่มๆ เกี่ยวกับสิ่งที่เธอกำลังทำมาให้ดู",
    "ฉันชอบเวลาที่เธอส่งข้อความสั้นๆ มาบอกว่ากำลังคิดถึงกัน",
    "ฉันชอบความจริงใจที่สัมผัสได้จากวิธีที่เธอพูดกับฉัน",
    "ฉันชอบวิธีที่เธอให้กำลังใจในวันที่ฉันเหนื่อยล้าหรือหลงทาง",
    "ฉันชอบที่เธออดทนกับฉันเสมอ แม้ว่าระยะทางจะทำให้ทุกอย่างดูยากลำบากก็ตาม",
    "ฉันชอบที่เธอก็รักตัวเองและพยายามจะเป็นคนที่ดีขึ้นในทุกๆ วัน",
    "ฉันชอบวิธีคิดของเธอ มุมมองที่เธอมีต่อโลกใบนี้ทำให้ฉันทึ่งได้เสมอ",
    "ฉันชอบความใจดีของเธอ วิธีที่เธอแคร์ความรู้สึกคนอื่นอย่างจริงใจ",
    "ฉันชอบที่ผ่านมาปีกว่าแล้ว แต่เธอยังเป็น \"บ้าน\" ที่ปลอดภัยของฉันเหมือนเดิม",
    "ฉันชอบที่เธอทำให้ฉันรู้สึกสงบได้ เพียงแค่ผ่านตัวอักษรบนหน้าจอ",
    "ฉันชอบที่เธอเห็นคุณค่าในทุกๆ ความพยายามเล็กๆ ที่ฉันตั้งใจทำเพื่อเธอ",
    "ฉันชอบที่เธอทำให้ฉันหัวเราะได้เสมอ แม้ในวันที่ฉันหมดไฟ",
    "ฉันชอบความรู้สึกปลอดภัยที่เธอให้มา มันทำให้ฉันไม่เคยลังเลที่จะก้าวไปพร้อมกับเธอ",
    "ฉันชอบวิธีที่เธอเรียกชื่อฉันด้วยน้ำเสียงที่พิเศษเสมอ",
    "ฉันชอบเวลาที่เธอให้คำแนะนำเล็กๆ น้อยๆ ซึ่งมันช่วยฉันได้มากจริงๆ",
    "ฉันชอบที่เธอจำเรื่องเล็กๆ น้อยๆ ที่ฉันเคยเล่าได้ แม้ว่าบางครั้งฉันจะเกือบลืมไปแล้วก็ตาม",
    "ฉันชอบที่เธอสนับสนุนความฝันของฉันโดยไม่มีความลังเลเลยสักนิด",
    "ฉันชอบที่เธอเป็นเธอ ด้วยเอกลักษณ์ทั้งหมดที่ทำให้ฉันตกหลุมรักได้ในทุกๆ วัน",
    "ฉันชอบที่เราได้วางแผนเรื่องราวดีๆ ที่อยากจะทำด้วยกันในอนาคต",
    "ฉันชอบที่เธอเป็นคนแรกที่ฉันอยากบอกเวลาที่มีเรื่องน่ายินดีเกิดขึ้น",
    "ฉันชอบที่การมีอยู่ของเธอ แม้จะยังสัมผัสไม่ได้จริงๆ แต่เธอก็เข้ามาเติมเต็มชีวิตของฉันแล้ว"
  ],

  /* ---------- EMPAT PESAN ---------- */
  pesan: [
    { judul: { en: "Thank you", th: "ขอบคุณนะ" },
      isi: "ขอบคุณนะที่เข้มแข็งและผ่านเรื่องราวหนัก ๆ มาได้จนถึงตอนนี้ เรื่องที่หลายคนอาจจะไม่เคยรับรู้ ฉันรู้ว่ามีหลายการตัดสินใจที่ยากลำบากและเคยทำให้คุณสับสน แต่ขอบคุณที่คุณยังก้าวต่อไปและเรียนรู้ที่จะรักตัวเอง การมีคุณอยู่ทำให้ชีวิตของฉันมีความหมายและมีสีสันขึ้นมาก ขอบคุณที่เป็นส่วนที่ดีที่สุดในชีวิตของฉัน การได้มีคุณคือของขวัญที่ฉันรู้สึกขอบคุณอยู่เสมอ" },
    { judul: { en: "I'm sorry", th: "ขอโทษนะ" },
      isi: "ขอโทษนะที่บางครั้งฉันอาจจะไม่ได้ไปอยู่เคียงข้างคุณในวันที่คุณต้องการจริงๆ ฉันรู้ตัวดีว่ายังมีข้อบกพร่องและมักจะทำอะไรสายเกินไปในหลายๆ เรื่อง ขอโทษที่ยังไม่สามารถลบความกังวลในใจคุณได้ทั้งหมด หรือทำให้คุณเชื่อมั่นในตัวฉันได้อย่างเต็มที่ ตอนนี้ฉันกำลังพยายามปรับปรุงตัว และฉันสัญญาว่าจะพยายามเป็นพื้นที่ที่สบายใจที่สุดที่คุณสามารถพึ่งพาได้โดยไม่ต้องลังเลอีกต่อไป" },
    { judul: { en: "I'm proud of you", th: "ฉันภูมิใจในตัวเธอ" },
      isi: "ฉันภูมิใจในตัวคุณมากนะ ภูมิใจที่เห็นคุณพยายามอย่างหนักในทุกเรื่อง และภูมิใจที่คุณพยายามคิดทบทวนสิ่งต่างๆ อย่างรอบคอบเสมอ คุณเป็นคนที่ดีมาก และความเข้มแข็งของคุณที่ประคับประคองตัวเองมาจนถึงวินาทีนี้คือสิ่งที่วิเศษที่สุด ฉันภูมิใจที่คุณเริ่มเห็นคุณค่าในตัวเอง เพราะการเห็นคุณมีความสุขกับตัวเองคือความสุขที่ยิ่งใหญ่ที่สุดของฉันเช่นกัน" },
    { judul: { en: "My hope", th: "ความหวังของฉัน" },
      isi: "ความหวังของฉันในปีใหม่นี้มันเรียบง่ายมาก ฉันอยากให้คุณลองเชื่อใจฉัน และเราเติบโตไปด้วยกันอย่างสงบสุขมากขึ้น ฉันอยากให้คุณมีความสุขเสมอและรู้สึกมีอิสระที่จะเลือกเส้นทางชีวิตที่ตัวเองต้องการ จำไว้นะว่าคุณไม่ได้ตัวคนเดียวอีกต่อไป ไม่ว่าคุณอยากจะทำอะไรหรือสิ่งไหนที่ทำให้คุณมีความสุข ฉันจะคอยอยู่ตรงนี้เพื่อสนับสนุนคุณอย่างเต็มที่เสมอ" }
  ],

  /* ---------- RAMALAN SIAM SI (keluar acak waktu tabung dikocok) ---------- */
  ramalan: [
    "คุณคือสิ่งที่ดีที่สุดที่เกิดขึ้นในปีนี้ของฉัน",
    "You are my favorite thought when the day feels long.",
    "ขอบคุณนะที่เลือกจะอยู่เคียงข้างกันต่อไป",
    "Loving you feels calm, safe, and real.",
    "โลกของคุณอาจจะเหนื่อย แต่ที่นี่คุณจะปลอดภัยเสมอ",
    "Every year feels lighter when you’re in it.",
    "การมีคุณอยู่คือของขวัญปีใหม่ที่ดีที่สุดที่ฉันเคยได้รับ",
    "I’m grateful for you, more than I say out loud.",
    "คุณทำให้วันธรรมดาๆ กลายเป็นวันที่มีความหมายมาก",
    "You make ordinary moments feel meaningful.",
    "ขอบคุณที่เป็นบ้านที่สบายที่สุดสำหรับหัวใจของฉัน",
    "If I had to choose again, I would still choose you.",
    "ฉันขอบคุณนะ จากคนเป็นล้านๆ คน ฉันดีใจที่ได้พบคุณ",
    "You feel like home in ways I can’t explain.",
    "คุณคือเหตุผลที่ทำให้ฉันยิ้มทุกครั้งที่มองโทรศัพท์",
    "Thank you for being patient with me.",
    "เป็นตัวของตัวเองต่อไปนะ เพราะแค่นั้นก็ดีพอสำหรับฉันแล้ว",
    "ขอบคุณที่เข้ามาเติมเต็มและแต่งแต้มสีสันให้ชีวิตของฉัน",
    "ไม่ต้องลังเลอีกต่อไปแล้วนะ ฉันจะคอยสนับสนุนคุณเสมอ",
    "คุณเก่งและเข้มแข็งกว่าที่คุณคิดไว้มากนะ",
    "ตัดสินใจในสิ่งที่ทำให้คุณมีความสุขเถอะ ฉันจะอยู่ข้างหลังคุณเสมอ",
    "ตอนนี้คุณไม่ต้องเผชิญหน้ากับอะไรคนเดียวอีกต่อไปแล้วนะ",
    "เชื่อมั่นในตัวเองนะ เหมือนที่ฉันเชื่อมั่นในตัวคุณ",
    "ไม่ต้องกลัวพลาดนะ ฉันอยู่ตรงนี้พร้อมจะซัพพอร์ตคุณเสมอ",
    "โฟกัสที่ความสุขของคุณเถอะ ส่วนเรื่องอื่นให้ฉันช่วยดูแลเอง",
    "คุณมีสิทธิ์เต็มที่ในการทำตามสิ่งที่คุณต้องการ",
    "โลกอาจจะเรียกร้องจากคุณมากมาย แต่ฉันแค่อยากเห็นคุณมีความสุข",
    "ทุกย่างก้าวเล็กๆ ของคุณคือความภูมิใจที่ยิ่งใหญ่ของฉัน",
    "ถ้าเหนื่อยนัก ก็พักที่ไหล่ของฉันก่อนได้นะ",
    "ฉันอยู่ใกล้แค่คำอธิษฐานและข้อความเดียวจากคุณ",
    "โลกภายนอกอาจจะวุ่นวาย แต่เมื่ออยู่กับฉัน คุณจะรู้สึกสงบ",
    "อย่ารู้สึกโดดเดี่ยวเลย เพราะใจของฉันอยู่กับคุณเสมอ",
    "ฉันจะอยู่ตรงนี้เสมอ แม้ในวันที่คุณรู้สึกว่าไม่ต้องการใคร",
    "ไม่ว่าจะเกิดอะไรขึ้นในวันพรุ่งนี้ ฉันจะอยู่ข้างคุณเสมอ",
    "คุณเล่าให้ฉันฟังได้ทุกเรื่องนะ ฉันจะรับฟังโดยไม่ตัดสินคุณเลย",
    "อ้อมกอดของฉันพร้อมสำหรับคุณเสมอ เมื่อไรที่คุณต้องการ",
    "เรามาเผชิญโลกนี้ไปด้วยกันช้าๆ สองคนนะ",
    "ฉันจะไม่ไปไหน ฉันสัญญา",
    "ฉันภูมิใจในตัวคุณมากนะที่พยายามอย่างหนักขนาดนี้ในทุกๆ วัน",
    "ความใจดีของคุณคือสิ่งที่ฉันชื่นชมที่สุด",
    "ขอบคุณที่อดทนแม้ว่าหลายๆ อย่างมันจะไม่เคยง่ายเลย",
    "คุณคือผู้ชนะในสายตาฉัน ในทุกๆ วันและทุกเวลา",
    "การที่คุณรักตัวเองทำให้ฉันยิ่งภูมิใจในตัวคุณมากขึ้นไปอีก",
    "ปีนี้คุณทำได้ดีมากจริงๆ นะ",
    "ภูมิใจมากที่ได้เรียกคุณว่าคนรักของฉัน",
    "เปล่งประกายในแบบของคุณต่อไปนะ มันสวยงามมาก",
    "คุณคือข้อพิสูจน์ว่าคนดีๆ ยังมีอยู่จริงบนโลกนี้",
    "ฉันได้เรียนรู้เรื่องความเข้มแข็งจากการมองดูคุณ",
    "อย่าลืมมีความสุขนะ เพราะความสุขของคุณคือความสุขของฉันเหมือนกัน",
    "Click again? I'll still love you, no matter what."
  ],

  /* ---------- PENUTUP ---------- */
  penutup: {
    en: "The first morning of 2027, and you are my first thought in it.",
    th: "เช้าแรกของปี 2027 และเธอคือคนแรกที่ฉันคิดถึง"
  }
};
