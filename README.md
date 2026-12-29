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

Next.js generates the static site in `out/`. Check that `out/index.html` exists after the build.

### Automatic Netlify deployment

Connect the existing `siktobiswas` project to [sawhardoSikto/My-Portfolio-NextJs](https://github.com/sawhardoSikto/My-Portfolio-NextJs) using [Link repository](https://docs.netlify.com/build/git-workflows/repo-permissions-linking/). Set the production branch to `main` and leave the base directory empty. The root `netlify.toml` runs `npm run build` and publishes `out`.

After linking, push source changes to `main` and check the [deploy log](https://app.netlify.com/projects/siktobiswas/deploys). Netlify builds the site from the repository, so leave `out/` and `.next/` out of Git.

### Manual Netlify deployment

1. Run the build above after each change. On macOS, run `open -R out` to select the folder in Finder.
2. Open the existing project's [Deploys page](https://app.netlify.com/projects/siktobiswas/deploys) and drag the `out` folder into the deploy drop zone. Netlify publishes its contents directly. Uploading the project root, `public` or `.next` can cause a homepage 404.
3. Check the deployed file browser for `index.html`, `_next/` and `certificates/` at the top level.
