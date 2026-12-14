// Google Analytics with Consent Mode: denied by default, no analytics
// cookies until the visitor accepts. Choice stored locally, changeable
// any time from the footer "Cookie settings" link.
(function () {
  var GA_ID = "G-6FDLX96JW4";
  var KEY = "lezan-consent";
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var T = {
    en: {
      text: "I use Google Analytics to see how many people visit and which pages they read. It only sets cookies if you accept.",
      accept: "Accept", reject: "Reject", settings: "Cookie settings",
      privacy: "Privacy policy", href: "/privacy"
    },
    es: {
      text: "Uso Google Analytics para ver cuántas personas visitan el sitio y qué páginas leen. Solo instala cookies si aceptas.",
      accept: "Aceptar", reject: "Rechazar", settings: "Configuración de cookies",
      privacy: "Política de privacidad", href: "/es/privacy"
    },
    pt: {
      text: "Uso o Google Analytics para ver quantas pessoas visitam o site e quais páginas leem. Ele só usa cookies se você aceitar.",
      accept: "Aceitar", reject: "Recusar", settings: "Configurações de cookies",
      privacy: "Política de privacidade", href: "/pt/privacy"
    }
  }[lang] || null;
  if (!T) { lang = "en"; }
  var L = T || {
    text: "I use Google Analytics to see how many people visit and which pages they read. It only sets cookies if you accept.",
    accept: "Accept", reject: "Reject", settings: "Cookie settings",
    privacy: "Privacy policy", href: "/privacy"
  };

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    wait_for_update: 500
  });

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "granted") {
    gtag("consent", "update", { analytics_storage: "granted" });
  }

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });

  function decide(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    gtag("consent", "update", {
      analytics_storage: value === "granted" ? "granted" : "denied"
    });
    var bar = document.getElementById("consent-bar");
    if (bar) bar.remove();
  }

  function showBanner() {
    if (document.getElementById("consent-bar")) return;
    var bar = document.createElement("div");
    bar.id = "consent-bar";
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", L.settings);
    bar.style.cssText = "position:fixed;left:1rem;right:1rem;bottom:1rem;z-index:60;" +
      "max-width:42rem;margin:0 auto;background:#0a2140;color:#eef4f9;" +
      "border:1px solid rgba(141,196,235,.35);border-radius:14px;" +
      "padding:1rem 1.25rem;font-family:inherit;font-size:.95rem;line-height:1.5;" +
      "box-shadow:0 12px 40px rgba(0,0,0,.45)";
    var p = document.createElement("p");
    p.style.cssText = "margin:0 0 .85rem";
    p.textContent = L.text + " ";
    var a = document.createElement("a");
    a.href = L.href;
    a.textContent = L.privacy;
    a.style.cssText = "color:#5cc0f0";
    p.appendChild(a);
    bar.appendChild(p);
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:.75rem;flex-wrap:wrap";
    [["granted", L.accept], ["denied", L.reject]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = pair[1];
      b.style.cssText = "flex:1 1 8rem;padding:.65rem 1rem;border-radius:999px;" +
        "border:1px solid #5cc0f0;background:transparent;color:#eef4f9;" +
        "font:inherit;font-weight:600;cursor:pointer";
      b.addEventListener("click", function () { decide(pair[0]); });
      row.appendChild(b);
    });
    bar.appendChild(row);
    document.body.appendChild(bar);
  }

  function addFooterLink() {
    var row = document.querySelector(".footer-row");
    if (!row || document.getElementById("cookie-settings")) return;
    var b = document.createElement("button");
    b.id = "cookie-settings";
    b.type = "button";
    b.textContent = L.settings;
    b.style.cssText = "background:none;border:0;padding:0;font:inherit;" +
      "color:#5cc0f0;cursor:pointer";
    b.addEventListener("click", showBanner);
    row.appendChild(b);
  }

  if (choice !== "granted" && choice !== "denied") showBanner();
  addFooterLink();
})();
