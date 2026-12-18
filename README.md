# NoctraTech

NoctraTech is a company website that presents its services, showcases selected work, and gives visitors a way to get in touch.

[Visit NoctraTech](https://noctratech.me/)

## What’s in this repository

- Next.js App Router pages for the homepage, About, Services, and Work.
- Shared UI components in `src/components` and static assets in `public`.
- A server-side mail route at `src/app/api/send-mail` for contact enquiries.

**Stack:** Next.js 15, React, TypeScript, and Tailwind CSS.

## Run locally

Use Node.js 20.x (the version specified in `package.json`) and npm.

```bash
git clone https://github.com/singhanurag0317-bit/noctratech-web.git
cd noctratech-web
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If you need the mail route, use [`.env.local.example`](.env.local.example) as the starting point for your local configuration. Keep credentials out of version control.

## Project contribution

I built the NoctraTech website. This repository is my fork of [technoctra/noctratech-web](https://github.com/technoctra/noctratech-web).
