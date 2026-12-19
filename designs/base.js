// Shared by every sample design. Each page sets data-design, data-date and data-opening (ms) on <html>.
(() => {
  const html = document.documentElement;
  html.classList.add("js", "shut");
  const { design, date, opening } = html.dataset;
  const at = new Date(date);

  addEventListener("DOMContentLoaded", () => {
    const gate = document.querySelector(".gate");
    const main = document.querySelector("main");
    main.inert = true;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    gate.addEventListener("click", () => {
      if (html.classList.contains("opening")) return;
      html.classList.add("opening");
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      setTimeout(() => {
        html.classList.remove("shut", "opening");
        main.inert = false;
        const seen = new IntersectionObserver((all) => all.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("seen");
          seen.unobserve(e.target);
        }));
        document.querySelectorAll(".rise").forEach((el) => seen.observe(el));
      }, still ? 0 : Number(opening));
    });

    const count = document.querySelector(".count");
    const tick = () => {
      const s = Math.max(0, Math.floor((at - Date.now()) / 1000));
      const parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
      count.innerHTML = Object.entries(parts).map(([k, v]) => `<div><b>${v}</b>${k}</div>`).join("");
    };
    tick();
    setInterval(tick, 1000);

    const text = encodeURIComponent(`Hello! I like the "${design}" invitation design and would like one. Please share details!`);
    main.insertAdjacentHTML("beforeend", `<section class="order">
      <p>This is a sample. The names, date and place are made up, and yours will go in their place.</p>
      <a class="go" href="https://wa.me/918086870169?text=${text}" target="_blank" rel="noopener">Order this design</a>
      <a class="all" href="../index.html">See all designs</a></section>`);
  });
})();
