# Sawhardo Biswas Sikto

[Personal portfolio](https://siktobiswas.netlify.app/) built with the Next.js App Router, TypeScript and CSS Modules. The site includes selected projects, experience, research, education and contact details. It ships as a static export with a locally hosted font and portrait.

## Local development

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit the portfolio in `src/app/page.tsx` and the projects, certificates and publications in `src/app/portfolio.ts`. The skill categories and cards live in `src/components/Skills.tsx`. The CV download uses `public/Sawhardo-Biswas-Sikto-CV.pdf`.

## Adding a certificate

1. Put the original PDF and a PNG preview in `public/certificates/` with matching filenames, such as `course.pdf` and `course.png`. These files will be publicly accessible when deployed.
2. Add an entry to `certificates` in `src/app/portfolio.ts` with a title, issuer, date, description and `file: "course"` (the filename without its extension).
3. Check the preview and PDF download at [Certificates](http://localhost:3000/#certificates).

## Contact and sharing

The contact form posts to FormSubmit for delivery to `siktobiswas@gmail.com`. The mailbox owner must confirm the activation email for the site before delivery starts. Set `SITE_URL` to the public origin before building for another host. After changing the domain, check for another activation email.

The social preview uses `src/app/opengraph-image.jpg`. For deployments at another domain, set `SITE_URL` to the full public site URL before building.

## Production

```sh
npm run lint
npm run build
```

Publish the contents of `out/` on a static host.
