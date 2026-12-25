/* Real eBay feedback for seller "petsignal", read 2026-12-25. Added after hydration so the app's own markup stays untouched. */
(() => {
  const EBAY = "https://www.ebay.de/fdbk/feedback_profile/petsignal";
  const QUOTES = [
    ["Sehr schön Yukon freut sich \u{1F9AE}", "Faltbarer Reisenapf"],
    ["Alles super, immer wieder gerne.", "Leckerli-Ball"],
    ["Alles in Ordnung", "Leckerli-Ball"],
  ];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const section = () => {
    const s = el("section", "tf-reviews");
    s.id = "bewertungen";
    s.append(el("h2", "", "Das sagen Käufer."));
    const lead = el("p", "tf-reviews__lead");
    lead.append(el("b", "", "100 % positiv"), " bei 8 Bewertungen auf eBay. Dort verkaufen wir dieselben Artikel unter dem Namen petsignal.");
    s.append(lead);
    const ul = el("ul");
    for (const [q, p] of QUOTES) {
      const li = el("li");
      li.append(el("blockquote", "", "\u201E" + q + "\u201C"), el("p", "tf-reviews__what", p), el("p", "tf-reviews__src", "Bestätigter Kauf auf eBay"));
      ul.append(li);
    }
    s.append(ul);
    const note = el("p", "tf-reviews__note", "Stand 25.12.2026. Auf eBay kann nur bewerten, wer den Artikel gekauft hat. Fünf der acht Bewertungen hat eBay automatisch für pünktliche Lieferung vergeben. ");
    const a = el("a", "", "Alle Bewertungen auf eBay ansehen");
    a.href = EBAY; a.target = "_blank"; a.rel = "noopener";
    note.append(a);
    s.append(note);
    return s;
  };
  const trust = () => {
    const a = el("a", "tf-trust");
    a.href = "#bewertungen";
    a.append(el("b", "", "100 % positiv"), " · 8 Bewertungen auf eBay");
    return a;
  };
  const wanted = () => location.pathname === "/" || location.pathname.startsWith("/produkt/");
  const sync = () => {
    const have = document.querySelector(".tf-reviews");
    if (!wanted()) { have?.remove(); document.querySelector(".tf-trust")?.remove(); return; }
    const faq = document.querySelector("main .ps-faq, .ps-faq");
    if (faq && !have) faq.insertAdjacentElement("beforebegin", section());
    const buy = document.querySelector(".ps-info:has(> h1) > .ps-buy");
    if (buy && !buy.parentElement.querySelector(".tf-trust")) buy.insertAdjacentElement("afterend", trust());
  };
  const hydrated = () => { const m = document.querySelector("main"); return !!m && Object.keys(m).some((k) => k.startsWith("__react")); };
  let t = 0;
  const start = () => {
    if (!hydrated()) { setTimeout(start, 300); return; }
    sync();
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(sync, 150); }).observe(document.body, { childList: true, subtree: true });
  };
  setTimeout(start, 400);
})();
