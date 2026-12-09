/* Crema script.js
   Plain JavaScript, no libraries. Every page works without it; this adds
   whether we're open right now, today's row in the opening hours, the light
   and dark switch, parts of the page coming into view, the photos beside the
   menu on the home page, and the bar that follows you down the menu page.
   The same file runs the Arabic pages and the English ones (in en/): it reads
   the language from <html lang>. Anyone who has asked their device for less
   motion gets all of it without the movement. */

(function () {
  "use strict";

  const doc = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const arabic = doc.lang.startsWith("ar");

  /* ------------------------------------------ the words the script writes */

  const words = arabic
    ? {
        hour: (h) => (h === 0 || h === 24 ? "12 ص" : h === 12 ? "12 م" : h < 12 ? `${h} ص` : `${h - 12} م`),
        openUntil: (t) => `مفتوح الآن · حتى ${t}`,
        opensAt: (t) => `مغلق الآن · نفتح الساعة ${t}`,
        opensTomorrow: (t) => `مغلق الآن · نفتح غداً الساعة ${t}`,
        toDark: "التبديل إلى الوضع الداكن",
        toLight: "التبديل إلى الوضع الفاتح",
      }
    : {
        hour: (h) => (h === 0 || h === 24 ? "12am" : h === 12 ? "12pm" : h < 12 ? `${h}am` : `${h - 12}pm`),
        openUntil: (t) => `Open now · until ${t}`,
        opensAt: (t) => `Closed now · opens at ${t}`,
        opensTomorrow: (t) => `Closed now · opens tomorrow at ${t}`,
        toDark: "Switch to the dark theme",
        toLight: "Switch to the light theme",
      };

  /* ------------------------------------------ a line under the header */

  const top = $(".top");
  const onScroll = () => top.classList.toggle("scrolled", window.scrollY > 4);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------- light and dark
     Follows the device until someone picks a theme. Picking the device's own
     theme goes back to following the device. Shared with the dashboard. */

  const systemLight = matchMedia("(prefers-color-scheme: light)");
  const themeKey = "crema-theme";
  const isLight = () => {
    const chosen = doc.getAttribute("data-theme");
    return chosen ? chosen === "light" : systemLight.matches;
  };

  function showTheme() {
    const light = isLight();
    $$("[data-theme-toggle]").forEach((button) => {
      $(".i", button).textContent = light ? "dark_mode" : "light_mode";
      const label = light ? words.toDark : words.toLight;
      button.setAttribute("aria-label", label);
      button.title = label;
    });
    // the phone's address bar takes the page's colour
    const bg = getComputedStyle(document.body).backgroundColor;
    $$('meta[name="theme-color"]').forEach((meta) => {
      meta.dataset.system ??= meta.content;
      meta.content = doc.hasAttribute("data-theme") ? bg : meta.dataset.system;
    });
  }

  function toggleTheme(button) {
    const next = isLight() ? "dark" : "light";
    const change = () => {
      try {
        if ((next === "light") === systemLight.matches) {
          doc.removeAttribute("data-theme");
          localStorage.removeItem(themeKey);
        } else {
          doc.setAttribute("data-theme", next);
          localStorage.setItem(themeKey, next);
        }
      } catch (e) {
        doc.setAttribute("data-theme", next);
      }
      showTheme();
    };
    if (calm || !document.startViewTransition) change();
    else document.startViewTransition(change);
    button.classList.remove("turning");
    void button.offsetWidth;
    button.classList.add("turning");
  }

  $$("[data-theme-toggle]").forEach((button) => button.addEventListener("click", () => toggleTheme(button)));
  systemLight.addEventListener("change", showTheme);
  showTheme();

  /* ------------------- opening hours: open or closed now, and today's row */

  // opening and closing hours (24h clock) for each day, Sunday first.
  // Also written on visit.html and in the footer, in both languages.
  const openingHours = [
    [9, 19], // Sunday
    [7, 21], // Monday
    [7, 21],
    [7, 21],
    [7, 21],
    [7, 21], // Friday
    [8, 21], // Saturday
  ];

  function openStatus(now = new Date()) {
    const day = now.getDay();
    const time = now.getHours() + now.getMinutes() / 60;
    const [opens, closes] = openingHours[day];
    if (time >= opens && time < closes) return { open: true, text: words.openUntil(words.hour(closes)) };
    if (time < opens) return { open: false, text: words.opensAt(words.hour(opens)) };
    const tomorrow = openingHours[(day + 1) % 7];
    return { open: false, text: words.opensTomorrow(words.hour(tomorrow[0])) };
  }

  function updateOpenStatus() {
    const status = openStatus();
    $$("[data-open-status]").forEach((el) => {
      el.textContent = status.text;
      el.classList.toggle("is-open", status.open);
      el.classList.toggle("is-closed", !status.open);
    });
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60 * 1000); // stays right if the page is left open

  const today = String(new Date().getDay());
  $$(".hours-list [data-days]").forEach((row) => {
    row.classList.toggle("is-today", row.dataset.days.split(" ").includes(today));
  });

  /* ----------------- home: pointing at a part of the menu shows its photo */

  const photos = $$(".peek-photo");
  const rows = $$(".peek-row");
  rows.forEach((row) => {
    const show = () => {
      const n = Number(row.dataset.peek);
      photos.forEach((p, i) => p.classList.toggle("is-on", i === n));
      rows.forEach((r) => r.classList.toggle("is-on", r === row));
    };
    row.addEventListener("pointerenter", show);
    row.addEventListener("focus", show);
  });

  /* ------------- menu page: the bar follows you, its line under the part you're in */

  const cats = $(".cats-inner");
  if (cats) {
    const links = $$("a", cats);
    const ink = $(".cats-ink", cats);
    const courses = links.map((a) => document.getElementById(a.dataset.cat));
    let current = -1;

    function mark(n) {
      if (n === current || n < 0) return;
      current = n;
      links.forEach((a, i) => {
        a.classList.toggle("is-on", i === n);
        if (i === n) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
      // offsetLeft counts from the left edge in both directions, and so does the line
      const a = links[n];
      ink.style.setProperty("--x", a.offsetLeft + 14 + "px");
      ink.style.setProperty("--w", a.offsetWidth - 28 + "px");
    }

    // where a part really sits on the page, ignoring the rise-in that moves it for a moment
    const pageTop = (el) => {
      let y = 0;
      for (; el; el = el.offsetParent) y += el.offsetTop;
      return y;
    };

    // the part whose top has passed the bar is the one you're reading
    function spy() {
      const line = window.scrollY + top.offsetHeight + cats.offsetHeight + 24;
      let n = 0;
      courses.forEach((c, i) => {
        if (pageTop(c) <= line) n = i;
      });
      // the last part can't reach the top of the screen, so the bottom of the page counts as it
      if (window.scrollY + innerHeight >= doc.scrollHeight - 4) n = courses.length - 1;
      mark(n);
    }

    let ticking = false;
    addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          spy();
          ticking = false;
        });
      },
      { passive: true }
    );
    addEventListener("resize", () => {
      const n = current;
      current = -1;
      mark(n);
    });
    if (document.fonts) document.fonts.ready.then(() => {
      const n = current;
      current = -1;
      mark(Math.max(0, n));
    });
    spy();
  }

  /* ------------------------------------------------ coming into view */

  // groups come in one after another
  $$("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((child, n) => {
      child.classList.add("reveal");
      child.style.setProperty("--delay", Math.min(n, 6) * 90 + "ms");
    });
  });

  // on the menu, each dish and its dotted line follow the one before
  $$(".course").forEach((course) => {
    course.classList.add("reveal");
    $$(".menu-list li", course).forEach((li, n) => {
      li.style.setProperty("--n", n);
      const leader = $(".leader", li);
      if (leader) leader.style.setProperty("--n", n);
    });
  });

  const reveals = $$(".reveal");
  if (!calm && "IntersectionObserver" in window && reveals.length) {
    // whatever is already on screen stays put; the rest waits below
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.88) el.classList.add("in");
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    reveals.forEach((el) => !el.classList.contains("in") && observer.observe(el));
    doc.classList.add("motion");
  }

  /* ------------------------------------- keep the copyright year current */

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
