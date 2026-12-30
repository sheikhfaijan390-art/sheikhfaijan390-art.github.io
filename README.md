# Faijan Sheikh — Personal Portfolio

A responsive, single-page developer portfolio built with **HTML, CSS and vanilla JavaScript**. The design uses a dark cinematic theme, smooth scrolling, reveal animations, responsive navigation and a sliding GitHub project gallery.

## 1. Run locally

1. Download and extract `personal-portfolio.zip`.
2. Open the extracted folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code **Live Server** extension.
4. Keep `index.html`, `style.css` and `script.js` in the same folder.

The GitHub project gallery uses the public GitHub REST API. Internet access is required for repository cards to load. No token or password is needed.

## 2. Personal details

The following details are configured:
- Name: Faijan Sheikh
- GitHub: https://github.com/sheikhfaijan390-art
- Email: sheikhfaijan390@gmail.com
- Education: BE Computer Engineering, Gujarat Technological University
- Expected graduation: 2028

### Update LinkedIn
In `index.html`, find the LinkedIn link in the hero social links and replace `https://www.linkedin.com/` with your actual LinkedIn profile URL. If you do not have a LinkedIn profile yet, remove that link.

### Add a resume
Put your PDF resume in this folder (for example, `assets/faijan-sheikh-resume.pdf`), then add a link in the hero buttons or contact section:
```html
<a class="button button-ghost" href="assets/faijan-sheikh-resume.pdf" download>Download CV ↧</a>
```
Only add a CV button after placing the real PDF at that path.

## 3. Add projects to GitHub

The Projects section automatically fetches up to 12 latest updated public repositories from:
`https://api.github.com/users/sheikhfaijan390-art/repos`

To make your portfolio stronger:
- Publish projects you have actually built.
- Add a useful `README.md` to every repository.
- Include screenshots, features, technologies and setup instructions.
- Keep project descriptions accurate.
- Pin your best repositories on your GitHub profile.

The portfolio currently shows non-fork, non-archived public repositories. Empty repositories or private repositories will not appear.

## 4. Publish with GitHub Pages

1. Create a **public** GitHub repository named exactly:
   `sheikhfaijan390-art.github.io`
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root (not inside another nested folder).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/(root)`, then click **Save**.
6. Wait a few minutes and visit:
   https://sheikhfaijan390-art.github.io

Official guide: https://docs.github.com/en/pages/quickstart

## 5. Before sharing with recruiters

- [ ] Replace the LinkedIn placeholder with your actual profile URL or remove it.
- [ ] Add a real profile photo if you want one (the current hero graphic is intentionally decorative).
- [ ] Add your resume PDF before adding a Download CV link.
- [ ] Publish at least 2–3 genuine projects with clear READMEs.
- [ ] Test all links and the mobile layout.
- [ ] Check that your email address is correct.

## Notes

- This is a static front-end website; no server or build step is required.
- The contact button opens the visitor's email application using `mailto:`.
- The GitHub API is public and rate-limited. If it is temporarily unavailable, the Projects section displays a link to your GitHub profile.
- The project cards are generated from your real public repositories; no sample projects or fake metrics are inserted.
