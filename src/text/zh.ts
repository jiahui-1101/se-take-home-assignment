import type { Text } from './en';

/** Chinese, in simplified characters, as used in Malaysia. */
export const zh: Text = {
  locale: 'zh-CN',
  shortName: '中文',
  language: '语言',

  appName: '点餐系统',
  roles: { CUSTOMER: '顾客', VIP: 'VIP 会员', MANAGER: '经理' },
  pages: { menu: '菜单', orders: '我的订单', kitchen: '厨房', pickup: '取餐' },
  mainMenu: '主菜单',
  signOut: '退出登录',

  signIn: {
    slogan: '机器人做的汉堡',
    promise: '热腾腾的美食，机器人现做。',
    story: '从菜单点餐，然后看着订单从等待到完成。',
    eyebrow: '账号登录',
    title: '登录',
    intro: '请输入用户名和密码。',
    username: '用户名',
    usernameHint: '输入用户名',
    password: '密码',
    passwordHint: '输入密码',
    error: '用户名或密码不正确。',
    demo: '只想看看？试试演示账号。',
  },

  menu: {
    title: (name) => `${name}，今天想吃什么？`,
    slogan: '机器人现做',
    promise: '10 秒就好。',
    categories: '分类',
    categoryNames: {
      All: '全部',
      Burgers: '汉堡',
      Sides: '小食',
      Drinks: '饮料',
      Desserts: '甜品',
    },
    items: '菜单列表',
    add: '添加',
    addItem: (food) => `添加${food}`,
    added: (quantity) => `已加 ${quantity} 份`,
    viewOrder: '查看您的订单',
  },

  cart: {
    title: '您的订单',
    count: (items) => `${items} 份`,
    empty: '还没有餐点，请从菜单添加。',
    addOne: (food) => `再加一份${food}`,
    removeOne: (food) => `减少一份${food}`,
    total: '合计',
    placeOrder: '下单',
    placeVipOrder: 'VIP 下单',
  },

  board: {
    pending: '等待中',
    nonePending: '没有等待的订单。',
    cooking: '烹饪中',
    noneCooking: '没有正在烹饪的订单。',
    bots: '机器人',
    noBots: '添加机器人，开始烹饪。',
    complete: '已完成',
    noneComplete: '还没有完成的订单。',
    order: (id) => `订单 #${id}`,
    secondsLeft: (seconds) => `剩 ${seconds} 秒`,
  },

  kitchen: {
    noBots: '还没有机器人',
    botsCooking: (cooking, bots) => `${bots} 个机器人，${cooking} 个在烹饪`,
    newNormalOrder: '+ 普通订单',
    newVipOrder: '+ VIP 订单',
    addBot: '+ 机器人',
    removeBot: '- 机器人',
    bot: (id) => `机器人 ${id}`,
    idle: '空闲',
    counter: '柜台',
  },

  orders: {
    title: '看看您的餐点到哪了',
    next: '下一个',
    ahead: (orders) => `前面还有 ${orders} 单`,
    news: {
      cooking: { title: '您的餐点正在烹饪', detail: '每份订单只需 10 秒。' },
      noBots: { title: '厨房还在睡觉', detail: '用经理账号登录，加个机器人叫醒它。' },
      waiting: { title: '您正在排队', detail: '机器人正在做您前面的订单。' },
      ready: { title: '您的订单好了', detail: '请慢用！' },
      nothing: { title: '还没有点餐', detail: '从菜单里选点好吃的吧。' },
    },
  },

  pickup: {
    eyebrow: '取餐屏幕',
    title: '请留意您的号码',
    preparing: '准备中',
    nonePreparing: '目前没有订单。',
    ready: '请取餐',
    noneReady: '还没有可以取的餐点。',
    turnOnSound: '打开声音',
    turnOffSound: '关闭声音',
    soundIsOn: '声音已打开',
    orderIsReady: (id) => `${id} 号订单好了，请取餐`,
  },
};
