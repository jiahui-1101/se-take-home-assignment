import type { Text } from './en';

/** Malay, as it is spoken in Malaysia. */
export const ms: Text = {
  locale: 'ms-MY',
  shortName: 'BM',
  language: 'Bahasa',

  appName: 'Sistem pesanan',
  roles: { CUSTOMER: 'Pelanggan', VIP: 'Ahli VIP', MANAGER: 'Pengurus' },
  pages: { menu: 'Menu', orders: 'Pesanan saya', kitchen: 'Dapur', pickup: 'Kaunter' },
  mainMenu: 'Menu utama',
  signOut: 'Log keluar',

  signIn: {
    slogan: 'Burger buatan robot',
    promise: 'Makanan panas, dimasak oleh bot.',
    story: 'Pesan daripada menu, kemudian ikuti pesanan anda sehingga siap.',
    eyebrow: 'Akses akaun',
    title: 'Log masuk',
    intro: 'Masukkan nama pengguna dan kata laluan.',
    username: 'Nama pengguna',
    usernameHint: 'Isi nama pengguna',
    password: 'Kata laluan',
    passwordHint: 'Isi kata laluan',
    error: 'Nama pengguna atau kata laluan salah.',
    demo: 'Sekadar melihat? Guna akaun demo.',
  },

  menu: {
    title: (name) => `Nak makan apa, ${name}?`,
    slogan: 'Dimasak oleh bot',
    promise: 'Siap dalam 10 saat.',
    categories: 'Kategori',
    categoryNames: {
      All: 'Semua',
      Burgers: 'Burger',
      Sides: 'Snek',
      Drinks: 'Minuman',
      Desserts: 'Pencuci mulut',
    },
    items: 'Senarai menu',
    add: 'Tambah',
    addItem: (food) => `Tambah ${food}`,
    added: (quantity) => `${quantity} dipilih`,
    viewOrder: 'Lihat pesanan anda',
  },

  cart: {
    title: 'Pesanan anda',
    count: (items) => `${items} item`,
    empty: 'Masih kosong. Pilih sesuatu daripada menu.',
    addOne: (food) => `Tambah satu lagi ${food}`,
    removeOne: (food) => `Kurangkan satu ${food}`,
    total: 'Jumlah',
    placeOrder: 'Buat pesanan',
    placeVipOrder: 'Buat pesanan VIP',
  },

  board: {
    pending: 'MENUNGGU',
    nonePending: 'Tiada pesanan menunggu.',
    cooking: 'DIMASAK',
    noneCooking: 'Tiada pesanan sedang dimasak.',
    bots: 'BOT',
    noBots: 'Tambah bot untuk mula memasak.',
    complete: 'SIAP',
    noneComplete: 'Belum ada pesanan yang siap.',
    order: (id) => `Pesanan #${id}`,
    secondsLeft: (seconds) => `${seconds}s lagi`,
  },

  kitchen: {
    noBots: 'Belum ada bot',
    botsCooking: (cooking, bots) => `${cooking} daripada ${bots} bot sedang memasak`,
    newNormalOrder: '+ Pesanan Biasa',
    newVipOrder: '+ Pesanan VIP',
    addBot: '+ Bot',
    removeBot: '- Bot',
    bot: (id) => `Bot ${id}`,
    idle: 'REHAT',
    counter: 'Kaunter',
  },

  orders: {
    title: 'Jejak pesanan anda',
    next: 'Seterusnya',
    ahead: (orders) => `${orders} di hadapan`,
    news: {
      cooking: {
        title: 'Makanan anda sedang dimasak',
        detail: 'Setiap pesanan mengambil masa 10 saat.',
      },
      noBots: {
        title: 'Dapur sedang tidur',
        detail: 'Log masuk sebagai pengurus dan tambah bot untuk mengejutkannya.',
      },
      waiting: {
        title: 'Anda dalam giliran',
        detail: 'Bot sedang menyiapkan pesanan sebelum anda.',
      },
      ready: { title: 'Pesanan anda sudah siap', detail: 'Selamat menjamu selera!' },
      nothing: { title: 'Belum ada pesanan', detail: 'Pilih sesuatu daripada menu.' },
    },
  },

  pickup: {
    eyebrow: 'Kaunter pengambilan',
    title: 'Cari nombor anda',
    preparing: 'Sedang disediakan',
    nonePreparing: 'Tiada pesanan sekarang.',
    ready: 'Sedia untuk diambil',
    noneReady: 'Belum ada yang siap.',
    turnOnSound: 'Hidupkan bunyi',
    turnOffSound: 'Matikan bunyi',
    soundIsOn: 'Bunyi dihidupkan',
    orderIsReady: (id) => `Pesanan ${id} sudah siap`,
  },
};
