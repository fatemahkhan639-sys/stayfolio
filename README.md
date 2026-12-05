# Stayfolio

A booking site for characterful places to stay. Browse stays, pick your dates, and pay through Stripe. Built as a full-stack portfolio project.

**Live demo:** https://stayfolio-2rcz.onrender.com

> The demo runs on a free hosting plan. If nobody has visited for a while, the first load can take up to a minute while it wakes up.

> This is a demo. Payments run in **Stripe test mode**, so no real money is ever taken.

## Features

- Browse and filter stays by place, category and price
- Date and guest selection with live availability checks, so the same dates cannot be booked twice
- Price calculated on the server (nightly rate, cleaning fee, service fee and taxes)
- Card payment with Stripe Checkout; the reservation is saved only after Stripe confirms the payment
- Email and password accounts, with a trips page for each guest
- Admin dashboard with real numbers from the database (admin accounts only)
- Contact and host enquiry forms that send messages to my inbox through Formspree

## Built with

- React, TypeScript and Vite
- Tailwind CSS
- tRPC for a type-safe API
- Drizzle ORM with a MySQL-compatible database (TiDB Cloud)
- Stripe Checkout
- Vitest for tests

## Run it locally

You need Node.js and pnpm.

```bash
pnpm install
```

Create a `.env` file in the project folder (see `.env.example`):

```
DATABASE_URL=your_mysql_connection_string
JWT_SECRET=a_long_random_string
OWNER_OPEN_ID=any_value
STRIPE_SECRET_KEY=sk_test_your_key_here
APP_URL=http://localhost:3000
```

Create the database tables, then start the app:

```bash
pnpm db:push
pnpm dev
```

The site runs on http://localhost:3000.

### Test a payment

On a stay page, click **Reserve stay**. On the Stripe page, use the test card:

- Card number: `4242 4242 4242 4242`
- Expiry: any future date
- Security code: any 3 digits

### Make an admin account

Create an account on the site, then set its role in the database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

Log out and log in again, then open `/admin`.

## Scripts

| Command      | What it does                    |
| ------------ | ------------------------------- |
| `pnpm dev`   | Start the development server    |
| `pnpm build` | Build the client and the server |
| `pnpm start` | Run the production build        |
| `pnpm test`  | Run the tests                   |
| `pnpm check` | Type-check the project          |

## Contact

Built by Fatima Khan. Questions or want something similar built? Email fatemahkhan639@gmail.com.
