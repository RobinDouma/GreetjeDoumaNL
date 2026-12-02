# Greetje Douma website

A small, static Astro website inspired by the latest archived homepage of
[greetjedouma.nl](https://web.archive.org/web/20260811142306/https://www.greetjedouma.nl/).
It uses plain HTML and CSS, local images, and no JavaScript UI framework.

## Run the website

1. Install [Node.js 22.23.4 or newer](https://nodejs.org/) if it is not already on your computer.
2. Open a terminal in this folder and run `npm install` once.
3. Run `npm run dev` and open the local address printed in the terminal.
4. Press `Ctrl+C` in the terminal to stop the website.

## Make a change

- Edit the page text and styles in `src/pages/index.astro`.
- Put image files in `public/images/`. Use them in the page with a path such as
  `/images/greetje-header.png`.
- The website is one page. The menu links jump to sections on that page.
- If you add another page, add its address to `public/sitemap.xml`.

## Search engines and AI crawlers

- Page title, description, canonical URL, social preview, and structured data are
  in `src/pages/index.astro`.
- `public/robots.txt` allows crawlers and points to the sitemap.
- `public/sitemap.xml` lists the homepage.
- `public/llms.txt` gives AI crawlers a short, factual site summary. It is an
  emerging convention, not a ranking guarantee.
- If the website domain changes, update `site` in `astro.config.mjs` and the
  domain in `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.

## Make a production build

Run `npm run build`. Astro writes the finished static website to `dist/`.
To preview that build locally, run `npm run preview`.

## Deploy with statichost.eu

The `statichost.yml` file builds the site and publishes the generated `dist/`
folder. In the statichost.eu dashboard, add this GitHub repository and set its
working directory to `greetje-douma-nl` (the folder containing this README and
`statichost.yml`). Choose the branch you want to publish, then add your custom
domain in the dashboard and follow its DNS instructions.
