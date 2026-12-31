/* ============================================================
 Ad slot configuration. This is the only file you touch.
 When an ad network gives you a code, paste it in the slot below
 and set enabled to true. Every page picks it up at once.
 Same pattern as the sheet site, so one place switches ads on.
 ============================================================ */
window.SITE_ADS = {
  enabled: false,

  /* The network's own tag, loaded once per page.
     Paste the zone code for THIS site here. A zone is issued per
     site by the network, so do not reuse another site's zone. */
  network: "",

  slots: {
    home: "",             /* top of the home page */
    "home-bottom": "",    /* bottom of the home page */
    top: "",              /* article, under the title */
    bottom: "",           /* article, under the text */
    apps: ""              /* store page */
  }
};

/* ---------- nothing below this line needs changing ---------- */
(function () {
  var cfg = window.SITE_ADS;
  if (!cfg || !cfg.enabled) return;

  function mount(box, html) {
    if (!html) return;
    var tpl = document.createElement("template");
    tpl.innerHTML = html;
    var nodes = tpl.content.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.tagName === "SCRIPT") {
        var s = document.createElement("script");
        for (var j = 0; j < n.attributes.length; j++) {
          s.setAttribute(n.attributes[j].name, n.attributes[j].value);
        }
        s.text = n.text;
        box.appendChild(s);
      } else {
        box.appendChild(n.cloneNode(true));
      }
    }
  }

  function run() {
    if (cfg.network) mount(document.body, cfg.network);
    var boxes = document.querySelectorAll(".ad-slot[data-slot]");
    for (var i = 0; i < boxes.length; i++) {
      var key = boxes[i].getAttribute("data-slot");
      mount(boxes[i], cfg.slots[key]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
