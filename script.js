const GITHUB_USERNAME = "sheikhfaijan390-art";
const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`;

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const projectTrack = document.querySelector("#projectTrack");
const repoStatus = document.querySelector("#repoStatus");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a[href^='#']")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

document.querySelector("#prevProjects").addEventListener("click", () => {
  projectTrack.scrollBy({ left: -projectTrack.clientWidth * 0.82, behavior: "smooth" });
});
document.querySelector("#nextProjects").addEventListener("click", () => {
  projectTrack.scrollBy({ left: projectTrack.clientWidth * 0.82, behavior: "smooth" });
});

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}
function formatDate(dateString) {
  if (!dateString) return "DATE NOT AVAILABLE";
  return new Date(dateString).toLocaleDateString("en", { month: "short", year: "numeric" }).toUpperCase();
}
function makeRepoCard(repo, index) {
  const language = repo.language || "CODE";
  const description = repo.description || "A public repository. Open the project on GitHub to explore the source code and details.";
  const stars = repo.stargazers_count ?? 0;
  const forks = repo.forks_count ?? 0;
  const artClass = ["art-one", "art-two", "art-three"][index % 3];
  return `
    <article class="project-card">
      <div class="project-card-top"><span class="project-index">GH / ${String(index + 1).padStart(2, "0")}</span><span class="project-language">${escapeHTML(language)}</span></div>
      <div class="project-art ${artClass}" aria-hidden="true"><span>${escapeHTML(language.slice(0, 2).toUpperCase())}</span></div>
      <h3>${escapeHTML(repo.name)}</h3>
      <p>${escapeHTML(description)}</p>
      <div class="project-meta"><span>★ ${stars}</span><span>⑂ ${forks} FORKS</span><span>UPDATED ${formatDate(repo.updated_at)}</span></div>
      <div class="project-links"><a href="${escapeHTML(repo.html_url)}" target="_blank" rel="noreferrer">View source ↗</a>${repo.homepage ? `<a href="${escapeHTML(repo.homepage)}" target="_blank" rel="noreferrer">Live demo ↗</a>` : ""}</div>
    </article>`;
}
function showRepoMessage(title, message, linkText = "Open GitHub ↗") {
  projectTrack.innerHTML = `<article class="project-card project-empty"><div class="project-card-top"><span class="project-index">GITHUB / NOTE</span><span class="project-language">PUBLIC PROFILE</span></div><div class="project-art art-one"><span>↗</span></div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(message)}</p><div class="project-links"><a href="https://github.com/${GITHUB_USERNAME}?tab=repositories" target="_blank" rel="noreferrer">${linkText}</a></div></article>`;
}
async function loadRepositories() {
  try {
    const response = await fetch(GITHUB_API, { headers: { "Accept": "application/vnd.github+json" } });
    if (!response.ok) throw new Error(response.status === 403 ? "GitHub API rate limit reached. Please try again later." : `GitHub returned ${response.status}.`);
    const repos = await response.json();
    const publicRepos = repos
      .filter(repo => !repo.fork && !repo.archived)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 12);
    if (!publicRepos.length) {
      showRepoMessage("Your projects will appear here", "No public, non-fork repositories were found yet. Publish a project to GitHub and it will show up here automatically.");
      repoStatus.textContent = "No public repositories found yet";
      return;
    }
    projectTrack.innerHTML = publicRepos.map(makeRepoCard).join("");
    repoStatus.textContent = `${publicRepos.length} PUBLIC REPOSITORIES · LIVE FROM GITHUB`;
  } catch (error) {
    showRepoMessage("Couldn't load repositories", `${error.message} You can still browse your profile directly on GitHub.`);
    repoStatus.textContent = "GitHub data unavailable";
  }
}
loadRepositories();
