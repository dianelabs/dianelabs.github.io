# Diane Labs — Official Website

**Build technology. Create possibilities.**

An independent technology initiative focused on open-source software, research, engineering, data intelligence and digital innovation.

![Diane Labs](assets/img/brand-banner.png)

## Repository

- **Name:** `dianelabs.github.io`
- **Organization:** `DianeLabs` (assumed; confirm the actual organization login)
- **Expected website:** https://dianelabs.github.io/
- **About:** Official website of Diane Labs — an independent technology initiative dedicated to open-source software, research, engineering, and digital innovation.
- **Topics:** github-pages, open-source, responsive-design, multilingual, engineering, artificial-intelligence, research

## Features

- Six languages: 简体中文 (default), 繁體中文, English, Deutsch, Français, 日本語.
- Responsive, mobile-first navigation; keyboard-accessible controls and native project dialogs.
- Light/dark themes, saved language and theme preferences using localStorage.
- Project category filtering and detailed roadmap cards.
- Home, About, Projects, Research, Solutions, News, Contact, and a 404 page.
- Back-to-top button; reduced-motion preference respected.
- Original SVG brand mark and locally stored brand banner.
- No framework, CDN, external fonts, package manager, build step, tracking, or backend.

## Directory structure

```
dianelabs.github.io/
├── index.html
├── 404.html
├── .nojekyll
├── README.md
└── assets/
    ├── css/style.css
    ├── js/i18n.js
    ├── js/app.js
    └── img/
        ├── logo.svg
        └── brand-banner.png
```

## Run locally

Unzip the project and open `index.html` in a browser, or start an optional local HTTP server:

```bash
cd dianelabs.github.io
python -m http.server 8000
```

Visit http://localhost:8000/.

## Deploy to GitHub Pages

1. Create the GitHub organization with the login `DianeLabs`, or use its existing login.
2. Create a public repository called `dianelabs.github.io` (exactly matching the organization login plus `.github.io`, ignoring letter case).
3. Upload the **contents** of the extracted directory to the repository root. Keep `.nojekyll`.
4. In repository Settings → Pages, select **Deploy from a branch**, then select `main` and `/ (root)`; save.
5. After deployment succeeds, open the website URL shown in Pages settings.

If your organization login differs, change the repository name, organization URL references in the HTML, and expected website in this README.

## Maintenance

- **Translations:** Every row in `assets/js/i18n.js` follows the language order listed at the top. The character § renders as a line break in headlines.
- **Project catalog:** Edit the `projects` array in that file, then add the corresponding translated name/description rows. The present entries are proposed roadmap items, NOT verified live repositories.
- **Released projects:** When publishing, update the status logic and add verified URLs. Current links lead to the proposed organization rather than guessing individual repository URLs.
- **Brand:** `assets/img/logo.svg` preserves the original geometry and colors. The banner is the provided Diane Labs image.
- **Contact:** Replace the GitHub-only contact link with a verified organization URL or real contact address if desired. No contact form or fabricated address has been included.
- **Design:** CSS variables in `style.css` define both themes. Midnight blue #142B43 and jade teal #76C9C5 anchor the brand.
- **News:** Update the preparation notice to a dated, verified release announcement after launch.
- **License:** No open-source license has been assumed for the website or brand artwork. Choose a code license and artwork permissions before public reuse.

## 中文说明 / 中文說明

Diane Labs 的静态官方网站，使用纯 HTML、CSS 和 JavaScript。默认简体中文，支持繁體中文、英语、德语、法语及日语。解压后可直接打开网站，或将目录内容放到 GitHub Pages 的根目录部署。所有图片均采用相对路径且保存于本地。

注意：项目展示为规划路线图，不表示这些项目已经发布。组织链接与域名基于建议的 GitHub 登录名称，部署时请确认实际账号。
