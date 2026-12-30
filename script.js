(() => {
  "use strict";

  const GITHUB_USERNAME = "sheikhfaijan390-art";
  const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30&type=owner`;

  const menuToggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector("#navLinks");
  const projectTrack = document.querySelector("#projectTrack");
  const repoStatus = document.querySelector("#repoStatus");

  // Mobile navigation
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  // Footer year
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal animations, with a fallback for browsers without IntersectionObserver
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Highlight the navigation item for the section currently in view
  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...document.querySelectorAll(".nav-links a[href^='#']")];
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(anchor => {
            anchor.classList.toggle("active", anchor.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Project gallery controls
  document.querySelector("#prevProjects")?.addEventListener("click", () => {
    projectTrack?.scrollBy({ left: -(projectTrack.clientWidth * 0.82), behavior: "smooth" });
  });
  document.querySelector("#nextProjects")?.addEventListener("click", () => {
    projectTrack?.scrollBy({ left: projectTrack.clientWidth * 0.82, behavior: "smooth" });
  });

  // Escape repository content before inserting it into the page.
  function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function formatDate(dateString) {
    if (!dateString) return "DATE NOT AVAILABLE";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "DATE NOT AVAILABLE";
    return date.toLocaleDateString("en", { month: "short", year: "numeric" }).toUpperCase();
  }

  function makeRepoCard(repo, index) {
    const language = repo.language || "CODE";
    const description = repo.description ||
      "A public repository. Open the project on GitHub to explore its source code and details.";
    const artClass = ["art-one", "art-two", "art-three"][index % 3];
    const repoURL = escapeHTML(repo.html_url);
    const homepageURL = typeof repo.homepage === "string" && /^https?:\/\//i.test(repo.homepage)
      ? escapeHTML(repo.homepage) : "";

    return `
      <article class="project-card">
        <div class="project-card-top">
          <span class="project-index">GH / ${String(index + 1).padStart(2, "0")}</span>
          <span class="project-language">${escapeHTML(language)}</span>
        </div>
        <div class="project-art ${artClass}" aria-hidden="true">
          <span>${escapeHTML(language.slice(0, 2).toUpperCase())}</span>
        </div>
        <h3>${escapeHTML(repo.name)}</h3>
        <p>${escapeHTML(description)}</p>
        <div class="project-meta">
          <span>★ ${Number(repo.stargazers_count) || 0} STARS</span>
          <span>⑂ ${Number(repo.forks_count) || 0} FORKS</span>
          <span>UPDATED ${formatDate(repo.updated_at)}</span>
        </div>
        <div class="project-links">
          <a href="${repoURL}" target="_blank" rel="noopener noreferrer">View source ↗</a>
          ${homepageURL ? `<a href="${homepageURL}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ""}
        </div>
      </article>`;
  }

  function showRepoMessage(title, message) {
    if (!projectTrack) return;
    projectTrack.innerHTML = `
      <article class="project-card project-message">
        <div class="project-card-top"><span>GITHUB / NOTE</span><span class="project-language">PUBLIC PROFILE</span></div>
        <div class="project-art art-two" aria-hidden="true"><span>↗</span></div>
        <h3>${escapeHTML(title)}</h3>
        <p>${escapeHTML(message)}</p>
        <div class="project-links">
          <a href="https://github.com/${GITHUB_USERNAME}?tab=repositories"
             target="_blank" rel="noopener noreferrer">Browse GitHub repositories ↗</a>
        </div>
      </article>`;
  }

  async function loadRepositories() {
    if (!projectTrack || !repoStatus) return;

    try {
      const response = await fetch(GITHUB_API, {
        headers: { "Accept": "application/vnd.github+json" }
      });
      if (!response.ok) {
        if (response.status === 403) throw new Error("GitHub API rate limit reached. Please try again later.");
        throw new Error(`GitHub returned status ${response.status}.`);
      }

      const repos = await response.json();
      const publicRepos = repos
        .filter(repo => !repo.fork && !repo.archived)
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 12);

      if (!publicRepos.length) {
        showRepoMessage(
          "Your projects will appear here",
          "No public, non-fork repositories were found yet. Publish a project to GitHub and it will appear here automatically."
        );
        repoStatus.textContent = "No public repositories found yet";
        return;
      }

      projectTrack.innerHTML = publicRepos.map(makeRepoCard).join("");
      repoStatus.textContent = `${publicRepos.length} PUBLIC REPOSITORIES · LIVE FROM GITHUB`;
    } catch (error) {
      showRepoMessage(
        "Couldn't load repositories",
        `${error.message} You can still browse your profile directly on GitHub.`
      );
      repoStatus.textContent = "GitHub data unavailable";
    }
  }

  loadRepositories();
})();
