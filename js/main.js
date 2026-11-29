const CAREER_START_YEAR = 2016;
const PARTICIPATIONS_PAGE_SIZE = 9;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasLink = (link) => link && link !== "#";

function getInitials(name) {
  const words = name.replace(/^Portal RI\s+/i, "").split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function trackPointer(selector) {
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
}

/* Reveal on scroll */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

function setupReveal() {
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    // Stagger siblings that reveal together
    const siblings = [...el.parentElement.children].filter((child) => child.hasAttribute("data-reveal"));
    el.style.setProperty("--delay", `${siblings.indexOf(el) * 90}ms`);
    revealObserver.observe(el);
  });
}

/* Nav */

function setupNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const links = menu.querySelectorAll(".nav__link");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  // Highlight the link of the section currently in view
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  document.querySelectorAll("main section[id], footer[id]").forEach((section) => sectionObserver.observe(section));
}

/* Hero */

function setupStats() {
  const values = {
    years: new Date().getFullYear() - CAREER_START_YEAR,
    participations: participationItems.length,
    projects: projectItems.length,
  };

  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = values[el.dataset.count];
    el.textContent = target;
    if (prefersReducedMotion) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const start = performance.now();
      const duration = 1400;
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    observer.observe(el);
  });
}

function setupVideos() {
  const videos = document.querySelectorAll(".showcase video");

  if (prefersReducedMotion) {
    videos.forEach((video) => {
      video.removeAttribute("autoplay");
      video.pause();
      video.controls = true;
    });
    return;
  }

  // Pause videos while off screen to save battery and CPU
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
  });
  videos.forEach((video) => observer.observe(video));
}

/* Stack marquee */

function renderStack() {
  const list = document.getElementById("stack-list");
  const items = stackItems.map((tech) => `<span class="marquee__item">${tech}</span>`).join("");

  // Duplicated so the loop is seamless
  list.innerHTML = items + items;
  list.querySelectorAll(".marquee__item").forEach((el, index) => {
    if (index >= stackItems.length) el.setAttribute("aria-hidden", "true");
  });
}

/* Projects */

function renderProjects() {
  const list = document.getElementById("projects-list");

  list.innerHTML = projectItems
    .map((item, index) => {
      const number = String(index + 1).padStart(2, "0");
      const title = hasLink(item.link)
        ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer">${item.name}</a>`
        : item.name;

      return `
        <div class="swiper-slide">
          <article class="project-card">
            <div class="project-card__media">
              <span class="project-card__index">${number}</span>
              <img src="${item.background}" alt="" loading="lazy" />
            </div>

            <div class="project-card__body">
              <p class="project-card__meta">
                ${item.company ? `<span>${item.company}</span> · ` : ""}${item.period || ""}
              </p>

              <h3 class="project-card__title">
                ${title}
                ${
                  hasLink(item.link)
                    ? `<span class="project-card__arrow" aria-hidden="true"><svg class="icon" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>`
                    : ""
                }
              </h3>

              <p class="project-card__description">${item.description}</p>

              ${
                item.techs && item.techs.length > 0
                  ? `<div class="tags">${item.techs.map((tech) => `<span class="tag">${tech}</span>`).join("")}</div>`
                  : ""
              }
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  new Swiper(".projects__carousel", {
    slidesPerView: "auto",
    spaceBetween: 20,
    rewind: true,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: {
      prevSlideMessage: "Projeto anterior",
      nextSlideMessage: "Próximo projeto",
    },
    navigation: {
      prevEl: "#projects-prev",
      nextEl: "#projects-next",
    },
    pagination: {
      el: "#projects-progress",
      type: "progressbar",
    },
    autoplay: prefersReducedMotion
      ? false
      : {
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
  });

}

/* Participations */

function setupParticipations() {
  const filtersEl = document.getElementById("participations-filters");
  const list = document.getElementById("participations-list");
  const moreButton = document.getElementById("participations-more");

  let activeSector = "all";
  let showAll = false;

  const filters = [
    { id: "all", label: "Todos", count: participationItems.length },
    ...sectorItems.map((sector) => ({
      ...sector,
      count: participationItems.filter((item) => item.sector === sector.id).length,
    })),
  ];

  filtersEl.innerHTML = filters
    .map(
      (filter) => `
        <button type="button" class="filter" data-sector="${filter.id}" aria-pressed="${filter.id === activeSector}">
          ${filter.label}
          <span class="filter__count">${filter.count}</span>
        </button>
      `,
    )
    .join("");

  function render() {
    const filtered = participationItems.filter((item) => activeSector === "all" || item.sector === activeSector);
    const visible = showAll ? filtered : filtered.slice(0, PARTICIPATIONS_PAGE_SIZE);

    list.innerHTML = visible
      .map((item, index) => {
        const tag = hasLink(item.link) ? "a" : "article";
        const linkAttrs = hasLink(item.link) ? `href="${item.link}" target="_blank" rel="noopener noreferrer"` : "";

        return `
          <${tag} class="participation-card" ${linkAttrs} style="--delay: ${(index % PARTICIPATIONS_PAGE_SIZE) * 40}ms">
            <span class="participation-card__logo" aria-hidden="true">${getInitials(item.name)}</span>
            <div class="participation-card__body">
              <span class="participation-card__period">${item.period}</span>
              <h3 class="participation-card__name">${item.name}</h3>
              <p class="participation-card__description">${item.description}</p>
            </div>
          </${tag}>
        `;
      })
      .join("");

    const hidden = filtered.length - visible.length;
    moreButton.hidden = hidden <= 0;
    moreButton.textContent = `Mostrar todos (+${hidden})`;
  }

  filtersEl.addEventListener("click", (event) => {
    const button = event.target.closest(".filter");
    if (!button) return;

    activeSector = button.dataset.sector;
    showAll = false;
    filtersEl.querySelectorAll(".filter").forEach((el) => {
      el.setAttribute("aria-pressed", String(el === button));
    });
    render();
  });

  moreButton.addEventListener("click", () => {
    showAll = true;
    render();
  });

  render();
}

document.getElementById("year").textContent = new Date().getFullYear();

setupNav();
setupStats();
setupVideos();
renderStack();
renderProjects();
setupParticipations();
setupReveal();
trackPointer(".project-card, .participation-card");
