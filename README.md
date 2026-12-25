# Order controller

Normal and VIP orders come in, cooking bots take them one at a time, and each
order is complete after 10 seconds. Built with React and TypeScript. Everything
is kept in memory.

- **Live app:** https://feedme-order-controller.vercel.app
- **Original brief:** [ASSIGNMENT.md](ASSIGNMENT.md) (frontend option)

| Sign in | Menu | Kitchen |
| --- | --- | --- |
| ![Sign-in page](docs/sign-in.jpg) | ![Menu page with a cart](docs/menu.jpg) | ![Kitchen board](docs/kitchen.jpg) |

It fits phones, tablets and laptops, from 320px wide:

![Sign-in, menu, cart bar and kitchen on a phone](docs/phones.jpg)

## Try it

Tap a demo account on the sign-in page, or type its details. The password is
`demo123` for all three.

| Username | Who | What they can do |
| --- | --- | --- |
| `manager` | Mei, manager | Use the kitchen board: **New Normal Order**, **New VIP Order**, **+ Bot**, **- Bot** |
| `customer` | Ben, customer | Order from the menu and follow the order |
| `vip` | Aisyah, VIP member | The same, but their orders go ahead of normal ones |

For the whole flow, sign in as the manager and add a bot, sign out, then order as
Ben or Aisyah. Orders and bots stay when you switch accounts, and reset when you
reload the page.

## Run it

Needs Node.js 22.22.2+ or 24.15+.

```sh
npm install
npm run dev    # start locally
npm test       # unit and page tests
npm run build  # type check and production build
```

## How it works

| File | What it does |
| --- | --- |
| `src/orderController.ts` | Every order and bot rule, as a pure reducer |
| `src/App.tsx` | Holds the state (kitchen, account, page, cart) and passes it to the pages |
| `src/components/BotTimer.tsx` | The 10-second timer, one for each bot |
| `src/pages/` | One file for each page |
| `src/menu.ts`, `src/cart.ts` | Food and prices, and adding or removing items |
| `src/accounts.ts`, `src/navigation.ts` | Demo accounts, and the pages each role can open |
| `src/styles.css` | All the styling. The first lines list the screen widths it adapts to |

1. A button sends an action, such as `ADD_ORDER`, to the reducer.
2. The reducer applies it, then gives pending orders to any idle bots. This
   happens after every action, so a bot never sits idle while an order waits.
3. When a bot gets an order, its `BotTimer` sends `COMPLETE_ORDER` after 10
   seconds. Removing the bot cancels the timer.

**Queue position:** pending orders are sorted by priority (VIP first), then by
order number. Order numbers only go up, so the same rule places new orders and
puts an order from a removed bot back in its original position.

## Choices the brief leaves open

- A new VIP order does not interrupt a normal order that is already cooking.
- An order returned by a removed bot cooks for the full 10 seconds next time.
- If an older bot is idle when the newest one is removed, it takes the returned
  order straight away.
- An order being cooked is shown on its bot, not under PENDING.

## Good to know

- Sign-in is for the demo only. There is no server, so the accounts can be read in
  the page's code.
- Browsers slow down timers in background tabs, so an order can finish late if the
  tab stays hidden.
- "Bun & Bot" is a made-up name, so that a public sign-in page does not pass for a
  real restaurant's.
- The `scripts` folder and the GitHub workflow belong to the backend option and
  are unchanged.
- Photos are from [Unsplash](https://unsplash.com/license).
