# Priyanka Parab, portfolio

A plain HTML, CSS and JavaScript site. There is nothing to install and no build step.

## Run it

```sh
cd public
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish it

Publish the `public` folder. On Cloudflare Pages, connect this repo, leave the build command empty and set the output directory to `public`.

After the first publish, change `/assets/img/share.jpg` in the `og:image` line of each page to the full address, such as `https://your-site.com/assets/img/share.jpg`. LinkedIn and Slack need it to show the preview picture.

## What is where

| Path | What it is |
| --- | --- |
| `public/index.html` | Home |
| `public/work/` | The three case studies |
| `public/team.html` | How I run my design team |
| `public/404.html` | Page not found |
| `public/css/site.css` | All styles. Colours and fonts are at the top |
| `public/js/site.js` | Logo tap, phone menu, folded sections, prototype replays |
| `public/assets/` | Pictures, replays, fonts and the resume |

The header is repeated in each page, so change a menu link in all of them.

To update the resume, replace `public/assets/files/priyanka-parab-resume.pdf` and keep the name.

## Search engines

The site asks search engines not to list it. To undo that, delete `public/_headers` and the `robots` line near the top of each page.

## Fonts

Hedvig Letters Serif, Figtree and Dela Gothic One, all under the SIL Open Font License.
