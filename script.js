/* Small progressive enhancements. The page is fully readable without this file. */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Mobile menu
  const menuBtn = $("#menuBtn"), links = $("#navLinks");
  if (menuBtn && links) {
    menuBtn.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) { links.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
    });
  }

  // Email chooser: Gmail, Outlook, mail app or copy (a plain mailto link does nothing when no mail app is set up)
  const dlg = $("#emailDialog");
  if (dlg && typeof dlg.showModal === "function") {
    $$(".js-email").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); dlg.showModal(); }));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();                                   // click outside the box
      if (e.target.closest(".mailbox__opts a")) setTimeout(() => dlg.close(), 150);
    });
  }

  // Copy email
  $$(".copy, .copy-in").forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try { await navigator.clipboard.writeText(text); }
      catch (e) {
        const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t);
        t.select(); try { document.execCommand("copy"); } catch (_) {} t.remove();
      }
      btn.textContent = btn.dataset.done;
      setTimeout(() => (btn.textContent = label), 1800);
    });
  });

  // Header border on scroll
  const nav = $(".nav");
  const onScroll = () => nav && nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Highlight the current section in the menu
  if ("IntersectionObserver" in window) {
    const navLinks = $$(".nav__links a");
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => spy.observe(s));
  }
})();
