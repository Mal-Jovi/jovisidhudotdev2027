# Jovi Sidhu | Portfolio

[**jovisidhu.dev**](https://jovisidhu.dev) is my personal portfolio. I use it to share what I've built for web, desktop, and mobile, why I built it, and what I've been working on lately.

This site used an existing repo with an outdated license, this new repo acts as the state of the website going forward for 2027 with the new license in place. Rest in Peace to my spectacular commit and PR history.

## Explore the site

- [About me](https://jovisidhu.dev/aboutMe) covers my background and shows my GitHub commits and pull requests for this month and last month.
- [Noryo](https://jovisidhu.dev/projects/noryo) is a desktop app for managing day-to-day clinic information. The project page walks through the problem, the architecture, and the patient list interface.
- [Dashes](https://jovisidhu.dev/projects/dashes) is an inventory app for Mac and iPhone. The gallery lets you compare the two interfaces side by side and switch between light and dark modes or regular and compact layouts.

The site uses React 19, React Router 7, plain CSS, and Adobe Fonts. Vite builds the frontend, and Netlify hosts the site and runs the GitHub activity endpoint.

## Run locally

Install [Bun](https://bun.sh/) and run these commands from the repository root.

```sh
bun install
bun run dev
```

Open the local URL printed by Vite. This is enough to work on the pages and styles. Vite alone doesn't run the Netlify Function, so the GitHub activity section will show its unavailable message.

### Include live GitHub activity

Install Node.js 22.13 or newer for the Netlify CLI, which is included in the project's development dependencies. Create a local `.env` file in the repository root and fill in both values.

```dotenv
GITHUB_USERNAME=your-github-username
GITHUB_TOKEN=your-github-token
```

Keep the token server-side. The repository ignores `.env` and `.netlify/`. Leave both out of commits.

Stop the standalone Vite server, then run the frontend and function together.

```sh
bun run netlify dev
```

Open the URL printed by Netlify Dev. To check the function directly, visit `/api/github-stats` on that same origin. A successful response includes `month`, `commits`, and `pullRequests` for the current month, plus a `previous` object with the same fields.

## How the stats work

[The Netlify Function](netlify/functions/github-stats.js) uses Luxon to calculate calendar months in Vancouver time. It searches GitHub's REST API for commits by author date and its GraphQL API for pull requests by creation date. The totals reflect GitHub search results and can differ from the contribution graph.

[The React hook](src/hooks/useGitHubStats.js) fetches both months in one request and cancels the request when the component unmounts. [GitHubStats](src/components/GitHubStats.jsx) handles loading, unavailable, and successful responses.

## Build and deploy

| Command | Purpose |
| --- | --- |
| `bun run lint` | Run ESLint. |
| `bun run build` | Build the production frontend in `dist/`. |
| `bun run preview` | Preview the built frontend locally after a build. |

For Netlify, use `bun run build` as the build command and `dist` as the publish directory. Set both GitHub environment variables for Functions in Netlify. The function configures five minutes of CDN caching and a limit of 10 requests per minute per IP and domain.

[public/_redirects](public/_redirects) routes direct visits to paths like `/projects/dashes` through `index.html` so React Router can render the page on refresh.

## License

You may study the code and reuse or modify it in private, non-commercial
personal projects. The [Personal Non-Commercial License](LICENSE) does not
permit commercial use or redistribution of any part of the work, including
individual components, styles, and original assets.

Earlier versions released under MIT retain their original terms.
