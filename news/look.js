/* Read inside the app, a newsletter page takes the app's own light or dark (Chris, 2026-12-29). The app opens it with ?mode=dark|light and
   &c=page-ink-second-line colours (withAppLook in index.html). Opened anywhere else there is no ?mode, and the page follows the phone as before.
   Loaded in the head, before anything is drawn, so there is no white flash. */
(function(){
  var q = new URLSearchParams(location.search), mode = q.get("mode"), root = document.documentElement;
  if (mode !== "dark" && mode !== "light") return;
  root.setAttribute("data-mode", mode); root.style.colorScheme = mode;                         // page.css has both sets
  var c = (q.get("c") || "").split("-");
  if (c.length === 4 && c.every(function(x){ return /^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(x); }))
    ["--bg", "--ink", "--dim", "--line"].forEach(function(k, i){ root.style.setProperty(k, "#" + c[i]); });
  // An issue carries its dark colours in a rule that asks the phone. Here the app has answered already.
  function answer(){
    Array.prototype.forEach.call(document.styleSheets, function(s){
      var rules; try { rules = s.cssRules; } catch (e) { return; }                               // the font sheet is another site's
      Array.prototype.forEach.call(rules || [], function(r){ if (r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText) && !/data-mode/.test(r.cssText)) r.media.mediaText = mode === "dark" ? "all" : "not all"; });
    });
  }
  answer();
  document.addEventListener("DOMContentLoaded", function(){
    answer();
    // From the list to an issue and back: keep the answer.
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function(a){
      if (a.origin === location.origin && a.pathname.indexOf("/news/") === 0 && a.target !== "_blank"){ var u = new URL(a.href); u.searchParams.set("mode", mode); if (q.get("c")) u.searchParams.set("c", q.get("c")); a.href = u.toString(); }
    });
  });
})();
