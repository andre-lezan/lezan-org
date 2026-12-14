// Google Analytics with Consent Mode: denied by default, no analytics
// cookies until the visitor accepts. Choice stored locally, changeable
// any time from the footer "Cookie settings" link.
(function () {
  var GA_ID = "G-6FDLX96JW4";
  var KEY = "lezan-consent";
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var T = {
    en: {
      text: "This site uses cookies.",
      accept: "Accept", reject: "Reject", settings: "Cookie settings",
      privacy: "Learn more", href: "/privacy"
    },
    es: {
      text: "Este sitio usa cookies.",
      accept: "Aceptar", reject: "Rechazar", settings: "Configuración de cookies",
      privacy: "Más información", href: "/es/privacy"
    },
    pt: {
      text: "Este site usa cookies.",
      accept: "Aceitar", reject: "Recusar", settings: "Configurações de cookies",
      privacy: "Saiba mais", href: "/pt/privacy"
    }
  }[lang] || null;
  if (!T) { lang = "en"; }
  var L = T || {
    text: "This site uses cookies.",
    accept: "Accept", reject: "Reject", settings: "Cookie settings",
    privacy: "Learn more", href: "/privacy"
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
    bar.style.cssText = "position:fixed;left:1rem;bottom:1rem;z-index:60;" +
      "width:min(300px,calc(100vw - 2rem));box-sizing:border-box;" +
      "background:#0a2140;color:#eef4f9;" +
      "border:1px solid rgba(141,196,235,.35);border-radius:12px;" +
      "padding:.8rem .9rem;font-family:inherit;font-size:13.5px;line-height:1.45;" +
      "box-shadow:0 8px 28px rgba(0,0,0,.4)";
    var p = document.createElement("p");
    p.style.cssText = "margin:0 0 .65rem";
    p.textContent = L.text + " ";
    var a = document.createElement("a");
    a.href = L.href;
    a.textContent = L.privacy;
    a.style.cssText = "color:#5cc0f0";
    p.appendChild(a);
    bar.appendChild(p);
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:.5rem";
    [["granted", L.accept], ["denied", L.reject]].forEach(function (pair) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = pair[1];
      b.style.cssText = "flex:1;padding:.45rem .75rem;border-radius:8px;" +
        "border:1px solid #5cc0f0;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;" +
        (pair[0] === "granted"
          ? "background:#5cc0f0;color:#061628"
          : "background:transparent;color:#eef4f9");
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
