# CodeSync

CodeSync is a personal dashboard for bringing public coding-profile progress into one place. Add a public username for a supported platform and review live stats, solved-problem totals, contest ratings, and rating history without sharing platform passwords.

## Supported platforms

| Platform | Live data |
| --- | --- |
| LeetCode | Solved counts, global ranking, contest rating and history |
| Codeforces | Rating, max rating, solved problems, contest history |
| CodeChef | Rating, ranks, and solved count when exposed by the public profile API |
| AtCoder | Rating, highest rating, and rated contest history |
| GeeksforGeeks | Coding score, solved problems, contest rating, global rank, and longest streak via a community API |
| GitHub | Public repositories, followers, following, and gists |

## Run locally

Prerequisites: Node.js 22.12 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL Vite prints (normally `http://localhost:5173`). Go to **My Profiles**, enter a public username (not an email or password), then select **Connect**.

The Vite development server includes API proxies for LeetCode, Codeforces, CodeChef, and AtCoder. This avoids browser cross-origin restrictions when using the app locally.

## Production build

```bash
npm run build
npm run preview
```

For a deployed version, configure a server-side proxy and set `VITE_API_PROXY_URL` to its base URL. The proxy must expose these routes:

```text
/leetcode/graphql
/codeforces/api/...
/codechef/api/...
/atcoder/users/.../history/json
/geeksforgeeks/<username>
```

The GeeksforGeeks integration uses the documented community `mygfg-api.vercel.app` service because GeeksforGeeks does not publish an official public profile-stats API. This dependency may be rate-limited or change independently of CodeSync.

This is needed because some coding platforms do not permit direct requests from a browser hosted on another origin.

## GitHub Pages deployment

The frontend is configured for `https://ikshita22.github.io/CodeSync/`, with Vite's base path set to `/CodeSync/`. Navigation uses React state rather than URL routes, so no SPA redirect page is needed.

In the repository's **Settings > Pages**, select **GitHub Actions** as the source. The **Deploy GitHub Pages** workflow builds with Node.js 22 and publishes `dist` whenever changes reach `main`. To redeploy manually, open **Actions > Deploy GitHub Pages > Run workflow** and select `main`. Wait for the deployment job to succeed before treating the site as published.

If an existing server-side proxy is available, add its public base URL as the repository Actions variable `VITE_API_PROXY_URL` under **Settings > Secrets and variables > Actions > Variables**, then rerun the workflow. Vite embeds this value in public JavaScript; never put credentials in it. The proxy must support the routes above and allow requests from `https://ikshita22.github.io`.

GitHub Pages only serves static files and cannot run the development proxy. Without a separately hosted proxy, LeetCode, Codeforces, and CodeChef live data remains subject to the platforms' cross-origin restrictions and may fail. GitHub public-profile data uses GitHub's API directly and does not need this proxy (API rate limits still apply). Demo mode and browser-local saved profiles remain available; HackerRank remains unsupported. No proxy host is provisioned by this workflow.

## Privacy

CodeSync only sends the public usernames you enter to the relevant platform APIs. It does not request, transmit, or store platform passwords. Successful live-profile snapshots are saved only in your browser's local storage so your dashboard persists between visits.

## Tech stack

React, TypeScript, Vite, Tailwind CSS, and Recharts.
