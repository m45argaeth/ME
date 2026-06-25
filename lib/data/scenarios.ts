
import { Locale } from '../i18n';

export interface ScenarioDetail {
  id: string;
  text: Record<Locale, string>;
  correctAnswer: Record<Locale, string>;
  wrongAnswer: Record<Locale, string>;
  category: 'attention' | 'encoding' | 'recall';
}

export interface Scenario {
  id: string;
  name: Record<Locale, string>;
  event: Record<Locale, string>;
  details: ScenarioDetail[];
}

export const scenarios: Scenario[] = [
  {
    id: 'park',
    name: { en: 'Park Playground', id: 'Taman Bermain' },
    event: {
      en: `It's a sunny afternoon at the bustling city park. Children laugh and chase each other near the vibrant red slide. A young boy in a bright yellow t-shirt is trying to fly a blue kite. Nearby, a woman with a green hat sits on a bench, reading a book, while a white poodle naps at her feet. Three pigeons peck at crumbs near a overflowing trash bin. The air smells of freshly cut grass and faint popcorn.`,
      id: 'Ini adalah sore yang cerah di taman kota yang ramai. Anak-anak tertawa dan saling kejar-kejaran di dekat perosotan merah cerah. Seorang anak laki-laki berbaju kaos kuning cerah sedang mencoba menerbangkan layangan biru. Di dekatnya, seorang wanita dengan topi hijau duduk di bangku, membaca buku, sementara seekor pudel putih tidur di kakinya. Tiga burung merpati mematuk remah-remah di dekat tong sampah yang meluap. Udara berbau rumput yang baru dipotong dan sedikit popcorn.'
    },
    details: [
      {
        id: 'park-detail-1',
        text: { en: `What color was the boy's t-shirt?`, id: 'Warna kaos anak laki-laki itu apa?' },
        correctAnswer: { en: 'Yellow', id: 'Kuning' },
        wrongAnswer: { en: 'Red', id: 'Merah' },
        category: 'attention',
      },
      {
        id: 'park-detail-2',
        text: { en: 'How many pigeons were pecking at crumbs?', id: 'Berapa banyak burung merpati yang mematuk remah-remah?' },
        correctAnswer: { en: 'Three', id: 'Tiga' },
        wrongAnswer: { en: 'Two', id: 'Dua' },
        category: 'encoding',
      },
      {
        id: 'park-detail-3',
        text: { en: `What kind of animal was sleeping at the woman's feet?`, id: 'Hewan apa yang tidur di kaki wanita itu?' },
        correctAnswer: { en: 'Poodle', id: 'Pudel' },
        wrongAnswer: { en: 'Cat', id: 'Kucing' },
        category: 'recall',
      },
      {
        id: 'park-detail-4',
        text: { en: 'What color was the kite?', id: 'Warna layangan itu apa?' },
        correctAnswer: { en: 'Blue', id: 'Biru' },
        wrongAnswer: { en: 'Green', id: 'Hijau' },
        category: 'attention',
      }
    ]
  },
  {
    id: 'school',
    name: { en: 'School Classroom', id: 'Kelas Sekolah' },
    event: {
      en: `The elementary school classroom is vibrant with learning. On the main whiteboard, a diagram shows the water cycle, drawn with blue and green markers. Seven colorful drawings of houses hang on the corkboard. The teacher, Mr. Budi, wearing a striped blue shirt, is explaining fractions to three students gathered around his desk. A forgotten red apple sits on the corner of his desk, next to a stack of yellow textbooks. The clock on the wall shows it's 10:15 AM.`,
      id: 'Ruang kelas sekolah dasar hidup dengan pembelajaran. Di papan tulis utama, ada diagram siklus air, digambar dengan spidol biru dan hijau. Tujuh gambar rumah berwarna-warni tergantung di papan gabus. Guru, Bapak Budi, mengenakan kemeja bergaris biru, sedang menjelaskan pecahan kepada tiga siswa yang berkumpul di sekitar mejanya. Sebuah apel merah yang terlupakan terletak di sudut mejanya, di samping tumpukan buku pelajaran kuning. Jam di dinding menunjukkan pukul 10:15 pagi.'
    },
    details: [
      {
        id: 'school-detail-1',
        text: { en: 'How many drawings were on the corkboard?', id: 'Berapa banyak gambar di papan gabus?' },
        correctAnswer: { en: 'Seven', id: 'Tujuh' },
        wrongAnswer: { en: 'Five', id: 'Lima' },
        category: 'encoding',
      },
      {
        id: 'school-detail-2',
        text: { en: `What color was the apple on the teacher's desk?`, id: 'Warna apel di meja guru itu apa?' },
        correctAnswer: { en: 'Red', id: 'Merah' },
        wrongAnswer: { en: 'Green', id: 'Hijau' },
        category: 'attention',
      },
      {
        id: 'school-detail-3',
        text: { en: 'What time was shown on the wall clock?', id: 'Pukul berapa yang ditunjukkan di jam dinding?' },
        correctAnswer: { en: '10:15 AM', id: '10:15 pagi' },
        wrongAnswer: { en: '9:00 AM', id: '9:00 pagi' },
        category: 'recall',
      },
      {
        id: 'school-detail-4',
        text: { en: 'What was the teacher explaining?', id: 'Apa yang sedang dijelaskan oleh guru?' },
        correctAnswer: { en: 'Fractions', id: 'Pecahan' },
        wrongAnswer: { en: 'Algebra', id: 'Aljabar' },
        category: 'encoding',
      }
    ]
  },
  {
    id: 'airport',
    name: { en: 'Airport Terminal', id: 'Terminal Bandara' },
    event: {
      en: 'The airport terminal hums with the soft roar of distant jets and the chatter of travelers. A large digital departure board flashes destinations in white text on a black background. Near Gate B12, a family with two small children, both wearing matching blue backpacks, rushes towards their flight. One child holds a bright red toy airplane. A security guard in a dark blue uniform checks passports at the entrance, while a vendor sells glossy magazines from a small kiosk. The scent of coffee and stale pretzels fills the air.',
      id: 'Terminal bandara berdengung dengan deru lembut jet yang jauh dan obrolan para pelancong. Papan keberangkatan digital besar memancarkan tujuan dalam teks putih dengan latar belakang hitam. Dekat Gerbang B12, sebuah keluarga dengan dua anak kecil, keduanya mengenakan ransel biru yang serasi, bergegas menuju penerbangan mereka. Salah satu anak memegang pesawat mainan merah cerah. Seorang penjaga keamanan berseragam biru tua memeriksa paspor di pintu masuk, sementara seorang penjual menjual majalah mengkilap dari kios kecil. Aroma kopi dan pretzel basi memenuhi udara.'
    },
    details: [
      {
        id: 'airport-detail-1',
        text: { en: `What color were the children's backpacks?`, id: 'Warna ransel anak-anak itu apa?' },
        correctAnswer: { en: 'Blue', id: 'Biru' },
        wrongAnswer: { en: 'Red', id: 'Merah' },
        category: 'attention',
      },
      {
        id: 'airport-detail-2',
        text: { en: 'What was the security guard wearing?', id: 'Apa yang dikenakan penjaga keamanan?' },
        correctAnswer: { en: 'Dark blue uniform', id: 'Seragam biru tua' },
        wrongAnswer: { en: 'Green vest', id: 'Rompi hijau' },
        category: 'encoding',
      },
      {
        id: 'airport-detail-3',
        text: { en: 'What kind of toy did one child hold?', id: 'Mainan apa yang dipegang salah satu anak?' },
        correctAnswer: { en: 'Toy airplane', id: 'Pesawat mainan' },
        wrongAnswer: { en: 'Doll', id: 'Boneka' },
        category: 'recall',
      },
      {
        id: 'airport-detail-4',
        text: { en: 'What colors were used for the departure board text and background?', id: 'Warna apa yang digunakan untuk teks dan latar belakang papan keberangkatan?' },
        correctAnswer: { en: 'White text on black background', id: 'Teks putih di latar belakang hitam' },
        wrongAnswer: { en: 'Yellow text on blue background', id: 'Teks kuning di latar belakang biru' },
        category: 'attention',
      }
    ]
  },
  {
    id: 'restaurant',
    name: { en: 'Cozy Restaurant', id: 'Restoran Nyaman' },
    event: {
      en: 'Inside a dimly lit, cozy Italian restaurant, the soft murmur of conversations blends with classical music. A waiter, dressed in a crisp white shirt and black tie, expertly carries a tray of three steaming plates of pasta. At a table near the window, a couple is sharing a bottle of red wine and a pizza with green olives. On the wall, a framed painting of a Tuscan vineyard adds to the ambiance. A single flickering candle illuminates their table. The aroma of garlic and herbs is prominent.',
      id: 'Di dalam restoran Italia yang remang-remang dan nyaman, gumaman lembut percakapan berpadu dengan musik klasik. Seorang pelayan, mengenakan kemeja putih bersih dan dasi hitam, dengan ahli membawa nampan berisi tiga piring pasta yang mengepul. Di sebuah meja dekat jendela, sepasang kekasih sedang berbagi sebotol anggur merah dan pizza dengan zaitun hijau. Di dinding, sebuah lukisan berbingkai pemandangan kebun anggur Tuscan menambah suasana. Sebatang lilin yang berkedip-kedip menerangi meja mereka. Aroma bawang putih dan rempah-rempah sangat kuat.'
    },
    details: [
      {
        id: 'restaurant-detail-1',
        text: { en: 'What was the waiter wearing?', id: 'Apa yang dikenakan pelayan itu?' },
        correctAnswer: { en: 'White shirt and black tie', id: 'Kemeja putih dan dasi hitam' },
        wrongAnswer: { en: 'Black uniform', id: 'Seragam hitam' },
        category: 'attention',
      },
      {
        id: 'restaurant-detail-2',
        text: { en: 'How many plates of pasta was the waiter carrying?', id: 'Berapa banyak piring pasta yang dibawa pelayan?' },
        correctAnswer: { en: 'Three', id: 'Tiga' },
        wrongAnswer: { en: 'Two', id: 'Dua' },
        category: 'encoding',
      },
      {
        id: 'restaurant-detail-3',
        text: { en: 'What kind of olives were on the pizza?', id: 'Zaitun jenis apa yang ada di pizza?' },
        correctAnswer: { en: 'Green olives', id: 'Zaitun hijau' },
        wrongAnswer: { en: 'Black olives', id: 'Zaitun hitam' },
        category: 'recall',
      },
      {
        id: 'restaurant-detail-4',
        text: { en: 'What kind of music was playing?', id: 'Musik jenis apa yang diputar?' },
        correctAnswer: { en: 'Classical music', id: 'Musik klasik' },
        wrongAnswer: { en: 'Jazz music', id: 'Musik jazz' },
        category: 'attention',
      }
    ]
  },
  {
    id: 'office',
    name: { en: 'Busy Office', id: 'Kantor Sibuk' },
    event: {
      en: 'The open-plan office buzzes with activity. Three colleagues are gathered around a large monitor, discussing a presentation with colorful bar charts. On a nearby desk, a blue coffee mug sits next to a stack of important-looking documents and a black laptop. A woman with short brown hair, wearing a grey blazer, is typing furiously on her keyboard. In the corner, a tall green plant adds a touch of nature. The printer whirs occasionally, spitting out white sheets of paper. The clock on the wall reads 3:30 PM.',
      id: 'Kantor berkonsep terbuka ramai dengan aktivitas. Tiga rekan kerja berkumpul di sekitar monitor besar, mendiskusikan presentasi dengan grafik batang berwarna-warni. Di meja terdekat, sebuah cangkir kopi biru terletak di samping tumpukan dokumen penting dan laptop hitam. Seorang wanita berambut cokelat pendek, mengenakan blazer abu-abu, mengetik dengan cepat di keyboard-nya. Di sudut, tanaman hijau tinggi menambah sentuhan alam. Printer berdesir sesekali, mengeluarkan lembaran kertas putih. Jam di dinding menunjukkan pukul 3:30 sore.'
    },
    details: [
      {
        id: 'office-detail-1',
        text: { en: 'What color was the coffee mug?', id: 'Warna cangkir kopi itu apa?' },
        correctAnswer: { en: 'Blue', id: 'Biru' },
        wrongAnswer: { en: 'Red', id: 'Merah' },
        category: 'attention',
      },
      {
        id: 'office-detail-2',
        text: { en: 'How many colleagues were discussing the presentation?', id: 'Berapa banyak rekan kerja yang mendiskusikan presentasi?' },
        correctAnswer: { en: 'Three', id: 'Tiga' },
        wrongAnswer: { en: 'Four', id: 'Empat' },
        category: 'encoding',
      },
      {
        id: 'office-detail-3',
        text: { en: 'What was the woman with short brown hair wearing?', id: 'Apa yang dikenakan wanita berambut cokelat pendek itu?' },
        correctAnswer: { en: 'Grey blazer', id: 'Blazer abu-abu' },
        wrongAnswer: { en: 'Blue blouse', id: 'Blus biru' },
        category: 'recall',
      },
      {
        id: 'office-detail-4',
        text: { en: 'What time did the clock on the wall read?', id: 'Pukul berapa yang ditunjukkan jam di dinding?' },
        correctAnswer: { en: '3:30 PM', id: '3:30 sore' },
        wrongAnswer: { en: '2:00 PM', id: '2:00 sore' },
        category: 'attention',
      }
    ]
  },
  {
    id: 'beach',
    name: { en: 'Sunny Beach', id: 'Pantai Cerah' },
    event: {
      en: 'A warm breeze blows across the sunny beach. The turquoise ocean gently laps against the golden sand. A young girl in a pink swimsuit is building a sandcastle with a small red bucket and yellow shovel. Two seagulls circle overhead, their calls faint in the distance. Further down, a couple relaxes under a large striped umbrella, sipping from green coconuts. A blue beach ball lies half-buried in the sand nearby. The distant sound of a vendor selling ice cream can be heard.',
      id: 'Angin hangat bertiup melintasi pantai yang cerah. Laut pirus dengan lembut memukul pasir keemasan. Seorang gadis kecil berbaju renang merah muda sedang membangun istana pasir dengan ember merah kecil dan sekop kuning. Dua burung camar melayang di atas, panggilan mereka samar di kejauhan. Lebih jauh ke bawah, sepasang kekasih bersantai di bawah payung bergaris besar, menyeruput kelapa hijau. Sebuah bola pantai biru terpendam sebagian di pasir di dekatnya. Suara samar seorang penjual es krim dapat terdengar.'
    },
    details: [
      {
        id: 'beach-detail-1',
        text: { en: `What color was the girl's swimsuit?`, id: 'Warna baju renang gadis itu apa?' },
        correctAnswer: { en: 'Pink', id: 'Merah muda' },
        wrongAnswer: { en: 'Blue', id: 'Biru' },
        category: 'attention',
      },
      {
        id: 'beach-detail-2',
        text: { en: 'How many seagulls were circling overhead?', id: 'Berapa banyak burung camar yang melayang di atas?' },
        correctAnswer: { en: 'Two', id: 'Dua' },
        wrongAnswer: { en: 'Three', id: 'Tiga' },
        category: 'encoding',
      },
      {
        id: 'beach-detail-3',
        text: { en: 'What were the couple sipping from?', id: 'Dari apa pasangan itu menyeruput?' },
        correctAnswer: { en: 'Green coconuts', id: 'Kelapa hijau' },
        wrongAnswer: { en: 'Soft drinks', id: 'Minuman ringan' },
        category: 'recall',
      },
      {
        id: 'beach-detail-4',
        text: { en: 'What color was the sandcastle bucket?', id: 'Warna ember istana pasir itu apa?' },
        correctAnswer: { en: 'Red', id: 'Merah' },
        wrongAnswer: { en: 'Yellow', id: 'Kuning' },
        category: 'attention',
      }
    ]
  }
];
