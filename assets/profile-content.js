const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
};

const makeFocusCard = (number, title, description, stack) => {
  const card = createElement("article", "profile-extra__card");
  card.append(
    createElement("span", "profile-extra__index", number),
    createElement("h3", "", title),
    createElement("p", "", description),
    createElement("span", "profile-extra__stack", stack),
  );
  return card;
};

const makeProjectCard = ({ title, description, url, stack }) => {
  const card = createElement("a", "profile-extra__project");
  card.href = url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.append(
    createElement("span", "profile-extra__index", "PROJECT /"),
    createElement("h3", "", title),
    createElement("p", "", description),
    createElement("span", "profile-extra__stack", stack),
    createElement("span", "profile-extra__link", "OPEN REPOSITORY ->"),
  );
  return card;
};

const skillIconFiles = {
  "Claude Code": "claude.svg",
  Antigravity: "antigravity.svg",
  "Google Gemini API": "google-gemini.svg",
  "AI Agent Skills Development": "ai-agent.svg",
  TypeScript: "typescript.svg",
  React: "react.svg",
  "Next.js": "nextjs.svg",
  "Node.js": "nodejs.svg",
  PHP: "php.svg",
  Firebase: "firebase.svg",
  "GitHub Actions": "github-actions.svg",
  "Third-Party API Integration": "api-integration.svg",
  "Responsive Web Design": "responsive-design.svg",
  "UI/UX Design": "figma.svg",
  Playwright: "playwright.svg",
};

const makeSkillTag = (skill) => {
  const iconFile = skillIconFiles[skill];
  if (!iconFile) throw new Error(`Missing icon mapping for profile skill: ${skill}`);

  const tag = createElement("span", "profile-extra-skills__tag");
  const icon = createElement("img", "profile-extra-skills__icon");
  icon.src = `/assets/skill-icons/${iconFile}`;
  icon.alt = "";
  icon.setAttribute("aria-hidden", "true");
  icon.decoding = "async";
  tag.append(icon, document.createTextNode(skill));
  return tag;
};

const focusSection = createElement("section", "profile-extra");
focusSection.id = "focus";
focusSection.setAttribute("aria-labelledby", "focus-title");
const focusInner = createElement("div", "profile-extra__inner");
focusInner.append(
  createElement("p", "profile-extra__eyebrow", "PROFILE NOTES / 01"),
  createElement(
    "p",
    "profile-extra__intro",
    "My work spans web products and desktop tools, with a focus on practical interfaces, dependable APIs, and thoughtful data handling.",
  ),
);
const focusHeading = createElement("h2", "", "Building useful things, from interface to infrastructure.");
focusHeading.id = "focus-title";
focusInner.insertBefore(focusHeading, focusInner.children[1]);
const focusGrid = createElement("div", "profile-extra__grid profile-extra__grid--focus");
focusGrid.append(
  makeFocusCard("01 / WEB", "Product interfaces", "React, Angular, and modern CSS for clear, responsive user experiences.", "REACT / ANGULAR / CSS"),
  makeFocusCard("02 / API", "Services and APIs", "Building web APIs and background workflows with .NET, REST, and Hangfire.", ".NET / REST / HANGFIRE"),
  makeFocusCard("03 / DATA", "Data and realtime", "Working with relational databases and realtime synchronization in web apps.", "SQL SERVER / MYSQL / SUPABASE"),
);
focusInner.append(focusGrid);
focusSection.append(focusInner);

const addedSkills = createElement("div", "profile-extra-skills");
const addedSkillsHeading = createElement("h3", "", "");
const addedSkillsList = createElement("div", "profile-extra-skills__list");
addedSkills.append(addedSkillsHeading, addedSkillsList);

const loadAddedSkills = async () => {
  const response = await fetch("/assets/profile-skills.json");
  if (!response.ok) {
    throw new Error(`Could not load profile skills: ${response.status}`);
  }

  const data = await response.json();
  if (
    typeof data.category !== "string" ||
    !Array.isArray(data.skills) ||
    !data.skills.every((skill) => typeof skill === "string")
  ) {
    throw new TypeError("Profile skills JSON must include a category and a string array of skills.");
  }

  addedSkillsHeading.textContent = data.category;
  addedSkillsList.replaceChildren(...data.skills.map(makeSkillTag));
};

loadAddedSkills().catch((error) => {
  console.error("Failed to load profile skills.", error);
});

const workSection = createElement("section", "profile-extra profile-extra--work");
workSection.id = "selected-work";
workSection.setAttribute("aria-labelledby", "selected-work-title");
const workInner = createElement("div", "profile-extra__inner");
workInner.append(
  createElement("p", "profile-extra__eyebrow", "SELECTED WORK / 03"),
  createElement(
    "p",
    "profile-extra__intro",
    "A closer look at products and tools from my repositories, from realtime collaboration to local-first desktop software.",
  ),
);
const workHeading = createElement("h2", "", "A few projects, with the details that matter.");
workHeading.id = "selected-work-title";
workInner.insertBefore(workHeading, workInner.children[1]);
const workGrid = createElement("div", "profile-extra__grid profile-extra__grid--work");
[
  {
    title: "Shared Link Manager",
    description: "Private rooms, realtime link sharing, and atomic link locks. Built as a static Next.js app backed by Supabase Auth and PostgreSQL.",
    url: "https://github.com/tchiphuong/tchiphuong.github.io/tree/gh-pages/meet-manager",
    stack: "NEXT.JS / SUPABASE / POSTGRESQL",
  },
  {
    title: "AI MP3 Tag Editor",
    description: "A Windows desktop app for organizing local MP3 metadata and artwork, with optional Gemini suggestions, lyrics tools, and safe backups.",
    url: "https://github.com/tchiphuong/ai-mp3-tag-editor",
    stack: "ELECTRON / REACT / TYPESCRIPT",
  },
  {
    title: "Southern Vietnamese Persona Skill",
    description: "A configurable persona skill for AI coding assistants, with adjustable style intensity and multi-agent support.",
    url: "https://github.com/tchiphuong/southern-vietnamese-persona-skill",
    stack: "JAVASCRIPT / AI TOOLS",
  },
].forEach((project) => workGrid.append(makeProjectCard(project)));
workInner.append(workGrid);
workSection.append(workInner);

const ensureProfileContent = () => {
  const main = document.querySelector("#root main");
  const skills = document.querySelector("#skills");
  const projects = document.querySelector("#projects");
  if (!main || !skills || !projects) return;

  const skillsGroups = skills.querySelector(".space-y-8");
  if (skillsGroups && addedSkills.parentElement !== skillsGroups) {
    skillsGroups.append(addedSkills);
  }

  if (focusSection.parentElement !== main || focusSection.nextElementSibling !== skills) {
    skills.before(focusSection);
  }
  if (workSection.parentElement !== main || workSection.nextElementSibling !== projects) {
    projects.before(workSection);
  }

  const nav = document.querySelector("#root header nav");
  if (nav && !nav.querySelector('a[href="#focus"]')) {
    const focusLink = createElement("a", "", "Focus");
    focusLink.href = "#focus";
    nav.append(focusLink);
  }
  if (nav && !nav.querySelector('a[href="#selected-work"]')) {
    const workLink = createElement("a", "", "Highlights");
    workLink.href = "#selected-work";
    nav.append(workLink);
  }
};

const root = document.querySelector("#root");
if (root) {
  const observer = new MutationObserver(ensureProfileContent);
  observer.observe(root, { childList: true, subtree: true });
  ensureProfileContent();
}
