/**
 * Every word the app shows, grouped by where it is shown. The other languages must
 * have the same list, so the build fails when one of them misses a text.
 */
export type Text = typeof en;

export const en = {
  /** For the voice that reads out orders, and for screen readers. */
  locale: 'en-US',
  shortName: 'EN',
  language: 'Language',

  appName: 'Order controller',
  roles: { CUSTOMER: 'Customer', VIP: 'VIP member', MANAGER: 'Manager' },
  pages: { menu: 'Menu', orders: 'My orders', kitchen: 'Kitchen', pickup: 'Pickup' },
  mainMenu: 'Main',
  signOut: 'Sign out',

  signIn: {
    slogan: 'Burgers by robots',
    promise: 'Hot food, cooked by bots.',
    story: 'Order from the menu, then watch it move from pending to complete.',
    eyebrow: 'Account access',
    title: 'Sign in',
    intro: 'Enter your username and password to continue.',
    username: 'Username',
    usernameHint: 'Enter your username',
    password: 'Password',
    passwordHint: 'Enter your password',
    error: 'Username or password is incorrect.',
    demo: 'Just looking? Use a demo account.',
  },

  menu: {
    title: (name: string) => `What are you having, ${name}?`,
    slogan: 'Cooked by bots',
    promise: '10 seconds on the grill.',
    categories: 'Categories',
    categoryNames: {
      All: 'All',
      Burgers: 'Burgers',
      Sides: 'Sides',
      Drinks: 'Drinks',
      Desserts: 'Desserts',
    },
    items: 'Menu items',
    add: 'Add',
    addItem: (food: string) => `Add ${food}`,
    added: (quantity: number) => `${quantity} added`,
    viewOrder: 'View your order',
  },

  cart: {
    title: 'Your order',
    count: (items: number) => (items === 1 ? '1 item' : `${items} items`),
    empty: 'Nothing here yet. Add something from the menu.',
    addOne: (food: string) => `Add one more ${food}`,
    removeOne: (food: string) => `Remove one ${food}`,
    total: 'Total',
    placeOrder: 'Place order',
    placeVipOrder: 'Place VIP order',
  },

  /** The panels and cards on the Kitchen and My orders pages. */
  board: {
    pending: 'PENDING',
    nonePending: 'No orders waiting.',
    cooking: 'COOKING',
    noneCooking: 'Nothing on the grill.',
    bots: 'BOTS',
    noBots: 'Add a bot to start cooking.',
    complete: 'COMPLETE',
    noneComplete: 'No finished orders yet.',
    order: (id: number) => `Order #${id}`,
    secondsLeft: (seconds: number) => `${seconds}s left`,
  },

  kitchen: {
    noBots: 'No bots yet',
    botsCooking: (cooking: number, bots: number) => `${cooking} of ${bots} bots cooking`,
    newNormalOrder: 'New Normal Order',
    newVipOrder: 'New VIP Order',
    addBot: '+ Bot',
    removeBot: '- Bot',
    bot: (id: number) => `Bot ${id}`,
    idle: 'IDLE',
    counter: 'Counter',
  },

  orders: {
    title: 'Follow your food',
    next: 'Next up',
    ahead: (orders: number) => `${orders} ahead`,
    news: {
      cooking: { title: 'Your food is on the grill', detail: 'Every order takes 10 seconds.' },
      noBots: {
        title: 'The kitchen is asleep',
        detail: 'Sign in as the manager and add a bot to wake it up.',
      },
      waiting: {
        title: 'You are in the queue',
        detail: 'The bots are busy with the orders before yours.',
      },
      ready: { title: 'Your order is ready', detail: 'Enjoy your meal!' },
      nothing: { title: 'Nothing ordered yet', detail: 'Pick something from the menu.' },
    },
  },

  pickup: {
    eyebrow: 'Pickup screen',
    title: 'Look for your number',
    preparing: 'Preparing',
    nonePreparing: 'No orders right now.',
    ready: 'Ready to collect',
    noneReady: 'Nothing to collect yet.',
    turnOnSound: 'Turn on sound',
    turnOffSound: 'Turn off sound',
    soundIsOn: 'Sound is on',
    orderIsReady: (id: number) => `Order ${id} is ready`,
  },
};
