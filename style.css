:root {
  --bg: #080b12;
  --panel: #101621;
  --panel2: #131c29;
  --text: #f3f6fb;
  --muted: #9aa6b7;
  --line: rgba(190, 207, 229, .13);
  --accent: #72e0d1;
  --accent2: #7c9cff;
  --max: 1160px;
}

* {
  box-sizing: border-box
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 92px
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: Manrope, system-ui, sans-serif;
  line-height: 1.65;
  overflow-x: hidden
}

a {
  color: inherit;
  text-decoration: none
}

button {
  font: inherit
}

.container {
  width: min(var(--max), calc(100% - 48px));
  margin-inline: auto
}

.ambient {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(100px);
  opacity: .12
}

.ambient-one {
  width: 420px;
  height: 420px;
  background: #276e91;
  top: 120px;
  right: -180px
}

.ambient-two {
  width: 360px;
  height: 360px;
  background: #4c3a9b;
  top: 1050px;
  left: -200px
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(8, 11, 18, .86);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line)
}

.nav {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: .12em
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 1px solid rgba(114, 224, 209, .5);
  border-radius: 10px;
  color: var(--accent);
  font-size: 18px;
  letter-spacing: -.06em
}

.brand-mark span {
  color: var(--text)
}

.brand-muted {
  color: #738096;
  font-weight: 500
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
  font-size: 12px;
  color: var(--muted)
}

.nav-links a {
  transition: color .2s
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--accent)
}

.nav-contact {
  border: 1px solid var(--line);
  padding: 9px 15px;
  border-radius: 7px;
  color: var(--text) !important
}

.nav-contact span {
  color: var(--accent);
  margin-left: 8px
}

.menu-toggle {
  display: none;
  background: none;
  border: 0;
  color: var(--text);
  cursor: pointer
}

.section {
  padding-top: 116px;
  padding-bottom: 35px
}

.hero {
  min-height: calc(100vh - 76px);
  padding-top: 110px;
  padding-bottom: 95px;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  position: relative
}

.eyebrow,
.hero-kicker,
.fact-label,
.skill-tag,
.repo-footer,
.visual-index,
.timeline-date {
  font-family: "DM Mono", monospace;
  font-size: 10px;
  letter-spacing: .15em;
  color: var(--muted)
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px
}

.status-dot {
  width: 7px;
  height: 7px;
  display: inline-block;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px rgba(114, 224, 209, .8)
}

.hero-kicker {
  margin: 28px 0 8px;
  color: var(--accent)
}

h1 {
  font-size: clamp(64px, 9vw, 112px);
  line-height: .98;
  letter-spacing: -.075em;
  margin: 0;
  font-weight: 800
}

.gradient-text {
  background: linear-gradient(105deg, #8cf0d9 5%, #7c9cff 95%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent
}

.hero-role {
  font-size: clamp(15px, 2vw, 19px);
  font-weight: 600;
  margin: 25px 0 12px;
  letter-spacing: -.03em
}

.hero-role span {
  color: var(--accent);
  padding: 0 6px
}

.hero-description {
  max-width: 520px;
  color: var(--muted);
  font-size: 14px
}

.hero-actions {
  display: flex;
  gap: 12px;
  margin-top: 30px;
  flex-wrap: wrap
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  padding: 12px 18px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 800;
  transition: transform .25s, box-shadow .25s, border-color .25s
}

.button:hover {
  transform: translateY(-3px)
}

.button-primary {
  background: var(--accent);
  color: #071110;
  box-shadow: 0 8px 28px rgba(114, 224, 209, .12)
}

.button-primary:hover {
  box-shadow: 0 12px 35px rgba(114, 224, 209, .25)
}

.button-ghost {
  border: 1px solid var(--line);
  color: var(--text)
}

.button-ghost:hover {
  border-color: var(--accent)
}

.hero-socials {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 48px;
  font-family: "DM Mono", monospace;
  font-size: 10px;
  color: var(--muted)
}

.hero-socials a:hover {
  color: var(--accent)
}

.hero-socials a span {
  color: var(--accent)
}

.social-divider {
  height: 14px;
  width: 1px;
  background: var(--line)
}

.location-label {
  letter-spacing: .06em
}

.hero-visual {
  height: 440px;
  position: relative;
  display: grid;
  place-items: center
}

.visual-orbit {
  position: absolute;
  border: 1px solid rgba(124, 156, 255, .17);
  border-radius: 50%;
  transform: rotate(-24deg)
}

.orbit-a {
  width: 360px;
  height: 250px
}

.orbit-b {
  width: 470px;
  height: 330px;
  transform: rotate(35deg);
  border-color: rgba(114, 224, 209, .14)
}

.visual-core {
  width: 205px;
  height: 205px;
  border-radius: 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 35% 25%, #1d3a49, #101827 65%);
  border: 1px solid rgba(114, 224, 209, .38);
  box-shadow: 0 0 80px rgba(74, 171, 181, .12), inset 0 0 40px rgba(114, 224, 209, .08);
  z-index: 2
}

.core-bracket {
  font-size: 62px;
  color: var(--accent);
  font-weight: 800;
  letter-spacing: -.1em
}

.core-caption {
  font: 9px "DM Mono", monospace;
  letter-spacing: .12em;
  color: #9bb4c3
}

.float-card {
  position: absolute;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(18, 27, 40, .94);
  border: 1px solid var(--line);
  padding: 11px 14px;
  border-radius: 9px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, .25);
  animation: float 5s ease-in-out infinite
}

.float-card b,
.float-card small {
  display: block
}

.float-card b {
  font-size: 11px
}

.float-card small {
  font-size: 9px;
  color: var(--muted)
}

.float-icon {
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  background: rgba(114, 224, 209, .12);
  color: var(--accent);
  border-radius: 7px;
  font-size: 13px
}

.float-java {
  top: 65px;
  right: 4px
}

.float-code {
  bottom: 80px;
  left: 0;
  animation-delay: -2s
}

.visual-index {
  position: absolute;
  bottom: 10px;
  right: 12px
}

.visual-index span {
  color: var(--accent)
}

.scroll-cue {
  position: absolute;
  bottom: 24px;
  left: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  font: 9px "DM Mono", monospace;
  letter-spacing: .15em;
  color: #778497
}

.scroll-line {
  height: 1px;
  width: 42px;
  background: var(--accent) 
}

.section-heading {
  margin-bottom: 42px
}

.section-heading h2,
.contact-inner h2 {
  font-size: clamp(36px, 5vw, 58px);
  line-height: 1.12;
  letter-spacing: -.065em;
  margin: 14px 0 0
}

.muted-heading {
  color: #758195
}

.section-subtitle {
  max-width: 540px;
  color: var(--muted);
  font-size: 13px;
  margin: 14px 0 0
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr .8fr;
  gap: 100px;
  align-items: start
}

.about-intro .lead {
  font-size: clamp(20px, 2.5vw, 27px);
  line-height: 1.5;
  letter-spacing: -.04em;
  margin: 0 0 18px
}

.text-accent {
  color: var(--accent)
}

.about-intro>p:not(.lead) {
  max-width: 580px;
  color: var(--muted);
  font-size: 13px
}

.text-link {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  color: var(--accent);
  font-size: 11px;
  font-weight: 800;
  margin-top: 18px
}

.text-link span {
  transition: transform .2s
}

.text-link:hover span {
  transform: translate(3px, -3px)
}

.about-facts {
  border-top: 1px solid var(--line)
}

.fact-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
  align-items: center
}

.fact-label {
  font-size: 9px
}

.fact-row strong {
  font-size: 11px;
  text-align: right
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px
}

.skill-card {
  min-height: 190px;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: linear-gradient(145deg, rgba(19, 28, 41, .86), rgba(12, 17, 26, .8));
  transition: transform .3s, border-color .3s, background .3s
}

.skill-card:hover {
  transform: translateY(-6px);
  border-color: rgba(114, 224, 209, .45);
  background: #121e2b
}

.skill-top {
  display: flex;
  justify-content: space-between;
  align-items: center
}

.skill-symbol {
  font-size: 22px;
  color: var(--accent)
}

.skill-number {
  font: 10px "DM Mono", monospace;
  color: #566275
}

.skill-card h3 {
  font-size: 17px;
  margin: 17px 0 4px
}

.skill-card p {
  font-size: 11px;
  color: var(--muted);
  margin: 0 0 14px
}

.skill-tag {
  font-size: 8px;
  color: var(--accent)
}

.skill-card-note {
  background: linear-gradient(135deg, rgba(114, 224, 209, .12), rgba(124, 156, 255, .08));
  border-color: rgba(114, 224, 209, .2)
}

.note-mark {
  font-size: 25px;
  color: var(--accent)
}

.section-heading-row {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 24px
}

.desktop-link {
  margin: 0 0 8px
}

.repo-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px
}

.repo-status {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 10px "DM Mono", monospace;
  color: var(--muted)
}

.slider-controls {
  display: flex;
  gap: 8px
}

.slider-btn {
  width: 37px;
  height: 37px;
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--text);
  border-radius: 50%;
  cursor: pointer;
  transition: all .2s
}

.slider-btn:hover {
  background: var(--accent);
  color: #071110;
  border-color: var(--accent)
}

.project-track {
  display: grid;
  grid-auto-columns: minmax(270px, calc((100% - 24px)/3));
  grid-auto-flow: column;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 2px 2px 18px;
  overscroll-behavior-inline: contain
}

.project-track::-webkit-scrollbar {
  display: none
}

.project-card {
  scroll-snap-align: start;
  min-height: 340px;
  padding: 17px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: linear-gradient(150deg, #131d2b, #0e141e);
  transition: transform .25s, border-color .25s;
  display: flex;
  flex-direction: column
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: rgba(114, 224, 209, .45)
}

.project-card-top {
  display: flex;
  justify-content: space-between;
  font: 9px "DM Mono", monospace;
  color: #718096
}

.project-language {
  color: var(--accent);
  text-transform: uppercase
}

.project-art {
  height: 132px;
  margin: 15px 0 16px;
  border-radius: 7px;
  display: grid;
  place-items: center;
  overflow: hidden;
  position: relative
}

.project-art:before,
.project-art:after {
  content: "";
  position: absolute;
  border: 1px solid rgba(255, 255, 255, .14);
  border-radius: 50%;
  width: 190px;
  height: 190px
}

.project-art:after {
  width: 125px;
  height: 125px
}

.project-art span {
  z-index: 1;
  font: 700 38px "DM Mono", monospace;
  color: rgba(255, 255, 255, .88)
}

.art-one {
  background: radial-gradient(circle at 30% 25%, #266b71, #172a3c 65%)
}

.art-two {
  background: radial-gradient(circle at 70% 30%, #66539a, #1a2940 68%)
}

.art-three {
  background: radial-gradient(circle at 40% 40%, #926340, #30263a 68%)
}

.project-card h3 {
  font-size: 16px;
  margin: 0 0 7px;
  overflow-wrap: anywhere
}

.project-card p {
  font-size: 11px;
  color: var(--muted);
  margin: 0 0 16px;
  line-height: 1.7
}

.project-meta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  color: #8190a5;
  font: 9px "DM Mono", monospace;
  margin-top: auto
}

.project-links {
  display: flex;
  gap: 15px;
  margin-top: 17px;
  padding-top: 13px;
  border-top: 1px solid var(--line)
}

.project-links a {
  font-size: 10px;
  color: var(--accent);
  font-weight: 700
}

.project-links a:hover {
  text-decoration: underline
}

.repo-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 10px;
  font-size: 8px
}

.mobile-link {
  display: none;
  margin: 0
}

.timeline {
  position: relative;
  padding: 8px 0 0 28px;
  max-width: 780px
}

.timeline-line {
  position: absolute;
  left: 5px;
  top: 10px;
  bottom: 10px;
  width: 1px;
  background: linear-gradient(var(--accent), rgba(114, 224, 209, .05))
}

.timeline-item {
  position: relative;
  padding: 0 0 20px 24px
}

.timeline-dot {
  position: absolute;
  left: -28px;
  top: 3px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 16px rgba(114, 224, 209, .5)
}

.timeline-date {
  color: var(--accent)
}

.timeline-content h3 {
  font-size: 19px;
  margin: 8px 0 2px
}

.timeline-place {
  font-size: 12px;
  color: var(--text) !important
}

.timeline-content p {
  font-size: 12px;
  color: var(--muted);
  margin: 8px 0;
  max-width: 600px
}

.contact-section {
  margin-top: 120px;
  padding: 95px 0 80px;
  background: linear-gradient(110deg, rgba(20, 49, 58, .45), rgba(18, 22, 40, .65));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  position: relative;
  overflow: hidden
}

.contact-section:after {
  content: "";
  position: absolute;
  width: 480px;
  height: 480px;
  border: 1px solid rgba(114, 224, 209, .12);
  border-radius: 50%;
  right: -100px;
  top: -180px;
  box-shadow: 0 0 0 45px rgba(114, 224, 209, .025), 0 0 0 90px rgba(114, 224, 209, .02);
  pointer-events: none
}

.contact-inner {
  position: relative;
  z-index: 1
}

.contact-inner h2 {
  font-size: clamp(48px, 7vw, 78px)
}

.contact-copy {
  color: var(--muted);
  font-size: 13px;
  max-width: 480px;
  margin: 20px 0 25px
}

.contact-button {
  min-width: 150px
}

.contact-links {
  display: flex;
  gap: 26px;
  margin-top: 55px;
  padding-top: 18px;
  border-top: 1px solid var(--line);
  font: 11px "DM Mono", monospace;
  color: #a8b5c6
}

.contact-links a:hover {
  color: var(--accent)
}

.footer {
  min-height: 90px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  color: #758195;
  font-size: 9px
}

.back-top {
  font: 9px "DM Mono", monospace;
  color: var(--accent)
}

.reveal {
  opacity: 0;
  transform: translateY(22px);
  transition: opacity .7s ease, transform .7s ease
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0)
}

.reveal-delay {
  transition-delay: .13s
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0)
  }

  50% {
    transform: translateY(-10px)
  }
}

@media(max-width:850px) {
  .hero {
    grid-template-columns: 1fr .8fr
  }

  .hero-visual {
    transform: scale(.85);
    margin-inline: -35px
  }

  .about-grid {
    gap: 45px
  }

  .project-track {
    grid-auto-columns: minmax(260px, calc((100% - 12px)/2))
  }
}

@media(max-width:680px) {
  .container {
    width: min(100% - 36px, var(--max))
  }

  .nav {
    height: 66px
  }

  .menu-toggle {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px
  }

  .menu-toggle span {
    display: block;
    width: 22px;
    height: 1px;
    background: var(--text);
    transition: transform .2s
  }

  .menu-toggle[aria-expanded=true] span:first-child {
    transform: translateY(3.5px) rotate(45deg)
  }

  .menu-toggle[aria-expanded=true] span:last-child {
    transform: translateY(-3.5px) rotate(-45deg)
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 66px;
    left: 0;
    right: 0;
    padding: 18px 24px 24px;
    background: rgba(8, 11, 18, .98);
    border-bottom: 1px solid var(--line);
    flex-direction: column;
    align-items: stretch;
    gap: 0
  }

  .nav-links.open {
    display: flex
  }

  .nav-links a {
    padding: 12px 0
  }

  .nav-contact {
    margin-top: 8px;
    text-align: center
  }

  .hero {
    display: block;
    min-height: auto;
    padding-top: 85px;
    padding-bottom: 105px
  }

  .hero-visual {
    height: 300px;
    margin: 15px 0 0;
    transform: scale(.8)
  }

  .visual-index {
    right: 25px
  }

  .float-java {
    right: 0
  }

  .float-code {
    left: 0
  }

  .scroll-cue {
    bottom: 35px
  }

  .section {
    padding-top: 82px
  }

  .section-heading {
    margin-bottom: 30px
  }

  .about-grid {
    grid-template-columns: 1fr;
    gap: 30px
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr)
  }

  .skill-card {
    min-height: 180px;
    padding: 17px
  }

  .section-heading-row {
    align-items: start;
    display: block
  }

  .desktop-link {
    display: none
  }

  .project-track {
    grid-auto-columns: minmax(260px, 82%)
  }

  .mobile-link {
    display: inline-flex
  }

  .repo-footer {
    align-items: center
  }

  .contact-section {
    margin-top: 80px;
    padding: 75px 0 55px
  }

  .contact-links {
    flex-direction: column;
    gap: 12px;
    margin-top: 40px
  }

  .footer {
    padding-block: 20px;
    flex-wrap: wrap
  }

  .footer>span {
    order: 3;
    width: 100%
  }
}

@media(max-width:390px) {
  .skills-grid {
    grid-template-columns: 1fr
  }

  .hero-socials {
    gap: 10px;
    font-size: 9px
  }

  .hero-visual {
    transform: scale(.7);
    margin-inline: -40px;
    height: 260px
  }
}

@media(prefers-reduced-motion:reduce) {

  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important
  }

  .reveal {
    opacity: 1;
    transform: none
  }
}
