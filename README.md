# خالد الصاوي | المنصة الفنية والأدبية

The official artistic and literary platform for Egyptian actor, director, playwright, and poet **Khaled El Sawy** (Arabic & English).

## Run Locally

```bash
npm install
npm run dev
```

## Type-Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Forms Delivery (Talent Submission & Interview Requests)

Both the **Talent Submission (`تقديم الموهبة`)** and **Official Interview Request (`طلب مقابلة`)** forms submit directly via HTTPS to FormSubmit (`https://formsubmit.co/ajax/alygamal.hai@gmail.com`), including file attachments (CV/headshot up to 5 MB) for talent submissions.

- **One-time activation**: After the very first form submission on the live site, FormSubmit sends a confirmation email to `alygamal.hai@gmail.com`. Click **Activate Form** once and all future submissions will arrive directly in your inbox as formatted tables.
- **Optional Google Sheets / Excel database**: To also record every submission automatically in a Google Sheet (exportable to `.xlsx`), follow the setup steps in [docs/google-sheets-webhook.gs](docs/google-sheets-webhook.gs) and set `VITE_SUBMISSIONS_WEBHOOK_URL`.

## Deployment

Includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds and deploys `dist/` to GitHub Pages on every push to `main`. Relative asset paths (`base: './'`) ensure the site works seamlessly on both a GitHub Pages subpath and a future custom domain.
