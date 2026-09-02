# Astro Starter Kit: Minimal

```sh
npm create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## ✉️ Contact form

Both enquiry forms (homepage/area hero in `src/components/Hero.astro` and `/contact`) submit
natively — no JavaScript, no API route, no env vars — to **FormSubmit**
(`https://formsubmit.co/<email>`), which emails every submission to `CONTACT_EMAIL`
(`src/data/business.ts`, currently `wastewizeuk@gmail.com`) with the customer set as Reply-To.
Hidden `_subject` / `_template` / `_captcha` / `_honey` fields configure FormSubmit
(see [formsubmit.co/documentation](https://formsubmit.co/documentation)). After sending it
redirects to `/thank-you?form=<hero|contact>&from=<page>`, where `public/wastewize-tracking.js`
fires the GA4 `generate_lead` event and then strips the params. `/thank-you` is `noindex` and
excluded from the sitemap.

The first-ever submission to a new address triggers a one-time **activation email** to that
inbox — click "Activate" once and every enquiry after that is delivered.
