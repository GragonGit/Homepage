# Homepage
The source code of my personal homepage: a portfolio with my projects, experience, skills and contact details.

**Live:** https://gragongit.github.io/Homepage/

Built with [Nuxt](https://nuxt.com) and [Nuxt Content](https://content.nuxt.com), generated as a static site and hosted on GitHub Pages.

## Development
Requires Node.js 26, the version CI uses.

```sh
npm install
npm run dev       # dev server on http://localhost:3000
npm run lint      # ESLint, fails on warnings
npm run generate  # static build into .output/public
```

The contact details come from environment variables. Put them in a `.env` file in the project root:

```sh
NUXT_PUBLIC_CONTACT_EMAIL=you@example.com
NUXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/your-profile
```

## Adding a Project
1. Add a Markdown file to `content/projects/`. The file name becomes the URL, e.g. `My-Game.md` becomes `/projects/my-game`.
2. Fill in the frontmatter. `content.config.ts` lists all fields, and the existing projects serve as examples. The body holds the overview and highlights.
3. Put the images in `public/images/projects/<project>/` and reference them as `/images/projects/<project>/...`.
4. Set `featured: true` to show the project on the homepage. `order` sets its position there and in the previous/next navigation.

Icons are [Iconify](https://icon-sets.iconify.design) names such as `devicon:godot`, from the icon sets installed in `package.json`. Restart the dev server after using a new icon.

## Deployment
Every push to `main` deploys the site to GitHub Pages. The contact details come from the repository secrets `NUXT_PUBLIC_CONTACT_EMAIL` and `NUXT_PUBLIC_LINKEDIN_URL`.

Pull requests to `main` need an entry in `CHANGELOG.md` and a new version in `VERSION`.

## License
The code is MIT licensed. The content, such as texts, personal information and images, is all rights reserved. See [LICENSE.md](LICENSE.md) for details.
