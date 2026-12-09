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

  /* Header */
  $("photo").src = c.photo;
  $("photo").alt = `Photo of ${c.name}`;
  $("details").innerHTML = [
    ["Name", `<h1>${c.name}</h1>`],
    ["Title", c.title],
    ["Email", `<a href="mailto:${c.email}">${c.email.replace("@", "<wbr>@")}</a>`],
    ["Address", c.location],
    ["Nationality", c.nationality],
    ["Born", c.born]
  ].filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")
    /* only in the PDF / printed version: clickable links (the contact icons are hidden there) */
    + [["Website", c.website], ["LinkedIn", c.linkedin], ["GitHub", c.github]]
      .filter(([, url]) => url)
      .map(([k, url]) => `<dt class="print-only">${k}</dt><dd class="print-only"><a href="${url}">${url.replace(/^https?:\/\/(www\.)?/, "")}</a></dd>`)
      .join("");
  $("actions").innerHTML = c.cvFile
    ? `<a class="btn" href="${c.cvFile}?v=${Date.now()}" target="_blank" rel="noopener">${ICONS.download} Download CV</a>` : "";
  $("actions").hidden = !c.cvFile;

  /* Sections */
  $("about-text").innerHTML = c.about;

  $("skills-list").innerHTML = tags(c.skills);

  $("experience-list").innerHTML = timeline(c.experience);
  $("education-list").innerHTML = timeline(c.education);

  $("courses-list").innerHTML = c.courses.map((k) => `
    <div class="card course">
      <div class="logo"><img src="${k.logo}" alt="${k.provider} logo"></div>
      <div>
        <h3>${k.name}</h3>
        <div class="provider">${k.provider}${k.year ? ` · ${k.year}` : ""}</div>
      </div>
    </div>`).join("");

  $("projects-list").innerHTML = c.projects.map((p) => `
    <a class="project${p.inPdf === false ? " no-print" : ""}" href="${p.url}" target="_blank" rel="noopener">
      ${p.image
        ? `<div class="thumb"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>`
        : `<div class="cover"><span class="kicker">${p.kicker}</span><span class="big">${p.cover || p.name}</span></div>`}
      <div class="body">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        ${tags(p.tags)}
        <span class="more">View on GitHub →</span>
      </div>
    </a>`).join("");

  $("languages-list").innerHTML = c.languages.map((l) => `
    <div class="card lang"><b>${l.name}</b><span class="level">${l.level}</span></div>`).join("");

  /* Contact: icons only, each opens its link */
  $("contact-list").innerHTML = [
    ["LinkedIn", ICONS.linkedin, c.linkedin, true],
    ["GitHub", ICONS.github, c.github, true],
    ["Email", ICONS.mail, `mailto:${c.email}`, false]
  ].map(([label, icon, href, newTab]) => `
    <a class="contact-icon" href="${href}" ${newTab ? 'target="_blank" rel="noopener"' : ""} aria-label="${label}" title="${label}">${icon}</a>`).join("");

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

/* Phone menu: the button on the right opens the list of sections */
(function () {
  const btn = document.querySelector(".menu-btn");
  const menu = $("menu");
  const setOpen = (open) => {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
  };
  btn.addEventListener("click", (e) => { e.stopPropagation(); setOpen(!menu.classList.contains("open")); });
  menu.addEventListener("click", () => setOpen(false));
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) setOpen(false); });
})();

/* Menu highlight: a silver glass pill slides to the section you are reading.
   Home (the profile card) is highlighted when the page opens. */
(function () {
  const menu = $("menu");
  const links = [...menu.querySelectorAll("a")];
  const current = document.querySelector(".nav-current");
  const glow = document.createElement("li");
  glow.className = "nav-glow";
  glow.setAttribute("aria-hidden", "true");
  menu.prepend(glow);

  let active = null;
  const place = () => {
    if (!active || !active.offsetWidth) return;
    glow.style.width = active.offsetWidth + "px";
    glow.style.transform = `translateX(${active.offsetLeft}px)`;
    glow.classList.add("ready");
  };
  const setActive = (a) => {
    if (!a || a === active) return;
    links.forEach((l) => l.classList.toggle("active", l === a));
    active = a;
    if (current) current.innerHTML = a.innerHTML;   // phone: name (and icon) of the current section
    place();
  };

  const visible = () => links.filter((a) => !a.parentElement.hidden && document.querySelector(a.getAttribute("href")));
  const spy = () => {
    const list = visible();
    if (!list.length) return;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) return setActive(list[list.length - 1]);
    let pick = list[0];
    for (const a of list) {
      const sec = document.querySelector(a.getAttribute("href"));
      if (sec.getBoundingClientRect().top <= 110) pick = a;
    }
    setActive(pick);
  };

  // A click picks its item at once and holds it until the smooth scroll stops.
  let locked = false, idle;
  links.forEach((a) => a.addEventListener("click", () => { locked = true; setActive(a); clearTimeout(idle); idle = setTimeout(() => (locked = false), 900); }));
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (locked) { clearTimeout(idle); idle = setTimeout(() => (locked = false), 150); return; }
    if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; spy(); }); }
  }, { passive: true });
  window.addEventListener("resize", place);
  if (document.fonts) document.fonts.ready.then(place);

  setActive(links[0]);
  spy();
})();
