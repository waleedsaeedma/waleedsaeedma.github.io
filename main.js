/* Builds the page from content.js. You normally don't need to edit this file. */

const ICONS = {
  pin: '<svg class="i-sm" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  download: '<svg class="i-sm" viewBox="0 0 24 24"><path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5z"/></svg>',
  mail: '<svg class="i" viewBox="0 0 24 24"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>',
  linkedin: '<svg class="i" viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  github: '<svg class="i" viewBox="0 0 24 24"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2c-3.34.73-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.77-1.34-1.77-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.6-2.67-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3"/></svg>'
};

const $ = (id) => document.getElementById(id);
const tags = (list) => `<div class="tags">${list.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;
const shortUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function timeline(items) {
  return items.map((x) => `
    <div class="item card">
      <div class="head">
        <div><h3>${x.title}</h3>${x.org ? `<div class="org">${x.org}</div>` : ""}</div>
        ${x.date ? `<span class="date">${x.date}</span>` : ""}
      </div>
      ${x.bullets && x.bullets.length ? `<ul>${x.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
    </div>`).join("");
}

function render() {
  const c = CV;
  document.title = `${c.name} | CV`;
  document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = c.name));
  document.querySelectorAll("[data-short-name]").forEach((el) => (el.textContent = c.shortName || c.name));

  /* Header */
  $("photo").src = c.photo;
  $("photo").alt = `Photo of ${c.name}`;
  $("title").textContent = c.title;
  $("summary").innerHTML = c.summary;
  $("meta").innerHTML = `<span>${ICONS.pin}${c.location}</span>`;
  $("actions").innerHTML = `
    ${c.cvFile ? `<a class="btn" href="${c.cvFile}" download>${ICONS.download} Download CV</a>` : ""}
    <a class="icon-link" href="${c.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a class="icon-link" href="${c.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
    <a class="icon-link" href="mailto:${c.email}" aria-label="Email">${ICONS.mail}</a>`;

  /* Sections */
  $("about-text").innerHTML = c.about;

  $("skills-list").innerHTML = c.skills.map((s) => `
    <div class="card"><h3>${s.group}</h3>${tags(s.items)}</div>`).join("");

  $("experience-list").innerHTML = timeline(c.experience);
  $("education-list").innerHTML = timeline(c.education);

  $("courses-list").innerHTML = c.courses.map((k) => `
    <div class="card course">
      <div class="logo"><img src="${k.logo}" alt="${k.provider} logo"></div>
      <div>
        <h3>${k.name}</h3>
        <div class="provider">${k.provider}${k.year ? ` · ${k.year}` : ""}</div>
        ${k.link ? `<a class="cert" href="${k.link}" target="_blank" rel="noopener">View certificate →</a>` : ""}
      </div>
    </div>`).join("");

  $("projects-list").innerHTML = c.projects.map((p, i) => `
    <a class="project" href="${p.url}" target="_blank" rel="noopener">
      ${p.image
        ? `<div class="thumb"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>`
        : `<div class="cover c${(i % 7) + 1}"><span class="kicker">${p.kicker}</span><span class="big">${p.cover || p.name}</span></div>`}
      <div class="body">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        ${tags(p.tags)}
        <span class="more">View on GitHub →</span>
      </div>
    </a>`).join("");

  $("languages-list").innerHTML = c.languages.map((l) => `
    <div class="card lang"><h3>${l.name}</h3><div class="level">${l.level}</div>
    <div class="bar"><span style="width:${l.percent}%"></span></div></div>`).join("");

  $("contact-list").innerHTML = [
    ["Email", ICONS.mail, `<a href="mailto:${c.email}">${c.email}</a>`],
    ["LinkedIn", ICONS.linkedin, `<a href="${c.linkedin}" target="_blank" rel="noopener">${shortUrl(c.linkedin)}</a>`],
    ["GitHub", ICONS.github, `<a href="${c.github}" target="_blank" rel="noopener">${shortUrl(c.github)}</a>`],
    ["Location", ICONS.pin.replace("i-sm", "i"), `<b>${c.location}</b>`]
  ].map(([label, icon, value]) => `
    <div class="card contact-item"><div class="ic">${icon}</div><div><small>${label}</small>${value}</div></div>`).join("");

  /* Hide any section whose list in content.js is empty */
  [["skills", c.skills], ["experience", c.experience], ["education", c.education],
   ["courses", c.courses], ["projects", c.projects], ["languages", c.languages]]
    .forEach(([id, list]) => {
      if (!list || !list.length) {
        $(id).hidden = true;
        document.querySelectorAll(`.nav a[href="#${id}"]`).forEach((a) => (a.parentElement.hidden = true));
      }
    });

  $("year").textContent = new Date().getFullYear();
}

render();
