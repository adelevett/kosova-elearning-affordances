// Interactive tools for the WCAG 2.2 affordance dataset (Kosova, 2026).
// Loads the dataset JSON named in this script tag's data-dataset attribute.
(function () {
  "use strict";
  var script = document.currentScript;
  var datasetUrl = script && script.getAttribute("data-dataset");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? el.value.trim() : ""; }
  function onChange(ids, fn) {
    ids.forEach(function (id) {
      var el = $(id);
      if (el) { el.addEventListener("input", fn); el.addEventListener("change", fn); }
    });
  }
  function label(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function tag(text, cls) { return text ? '<span class="tool-tag ' + (cls || "") + '">' + esc(text) + "</span>" : ""; }
  function field(name, text) {
    return text ? '<div class="tool-field"><div class="tool-field-name">' + esc(name) + "</div><div>" + esc(text) + "</div></div>" : "";
  }

  // Dataset explorer
  function initDataset(data) {
    var list = $("ds-list"), count = $("ds-count");
    function render() {
      var q = val("ds-q").toLowerCase(), type = val("ds-type"), lvl = val("ds-level"),
          act = val("ds-act"), def = val("ds-def"), prx = val("ds-proxy");
      var rows = data.affordances.filter(function (r) {
        if (type && r.row_type !== type) return false;
        if (lvl && r.level !== lvl) return false;
        if (act && r.actual_class !== act) return false;
        if (def && r.defective_class !== def) return false;
        if (prx && r.proxy_class !== prx) return false;
        if (q) {
          var hay = [r.wcag_item, r.actual_affordance, r.defective_affordance, r.proxy_affordance,
                     r.actual_class, r.defective_class, r.proxy_class].join(" ").toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
      count.textContent = label(rows.length, "row", "rows");
      list.innerHTML = rows.map(function (r) {
        return '<article class="tool-card tool-row-' + esc(r.row_type) + '">' +
          '<h2 class="tool-card-title">' + esc(r.wcag_item) + "</h2>" +
          '<div class="tool-tags">' + tag(r.row_type !== "Criterion" ? r.row_type : "") + tag(r.level && "Level " + r.level) +
            tag(r.actual_class) + tag(r.defective_class, "tool-tag-" + r.defective_class) + tag(r.proxy_class) + "</div>" +
          field("Actual affordance", r.actual_affordance) +
          field("Defective affordance", r.defective_affordance) +
          field("Proxy affordance", r.proxy_affordance) +
          "</article>";
      }).join("") || "<p>No rows match these filters.</p>";
    }
    onChange(["ds-q", "ds-type", "ds-level", "ds-act", "ds-def", "ds-proxy"], render);
    render();
  }

  // Psychological field groups
  function initGroups(data) {
    var list = $("grp-list"), count = $("grp-count");
    function render() {
      var q = val("grp-q").toLowerCase(), act = val("grp-act"), def = val("grp-def"), prx = val("grp-proxy");
      var groups = data.groups.filter(function (g) {
        if (act && g.actual_class !== act) return false;
        if (def && g.defective_class !== def) return false;
        if (prx && g.proxy_class !== prx) return false;
        if (q) {
          var hay = [g.guideline, g.criteria.join(" "), g.actual_affordance, g.defective_affordance,
                     g.proxy_affordance, g.field_defect, g.field_fixed].join(" ").toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
      count.textContent = label(groups.length, "group", "groups");
      list.innerHTML = groups.map(function (g) {
        return '<article class="tool-card" id="group-' + g.group_no + '">' +
          '<h2 class="tool-card-title">Group ' + g.group_no + ": " + esc(g.guideline) + "</h2>" +
          '<div class="tool-tags">' + tag(g.actual_class) + tag(g.defective_class, "tool-tag-" + g.defective_class) + tag(g.proxy_class) + "</div>" +
          '<p class="tool-criteria">' + g.criteria.map(esc).join(" · ") + "</p>" +
          field("Actual affordance", g.actual_affordance) +
          field("Defective affordance", g.defective_affordance) +
          field("Proxy affordance", g.proxy_affordance) +
          '<details class="tool-details"><summary>Psychological field</summary>' +
            field("With the defect", g.field_defect) + field("After remediation", g.field_fixed) +
          "</details></article>";
      }).join("") || "<p>No groups match these filters.</p>";
    }
    onChange(["grp-q", "grp-act", "grp-def", "grp-proxy"], render);
    render();
  }

  // Checklist (Appendix B)
  function initChecklist(data) {
    var box = $("checklist");
    var classes = ["Hidden", "False", "Unsuccessful", "Phantom"];
    var selected = {};
    box.innerHTML = classes.map(function (cls) {
      var items = data.groups.filter(function (g) { return g.defective_class === cls; });
      return '<fieldset class="tool-checks"><legend>' + cls + " affordances (" + items.length + ")</legend>" +
        items.map(function (g) {
          return '<label class="tool-check"><input type="checkbox" value="' + g.group_no + '">' +
            "<span><strong>" + g.group_no + ".</strong> " + esc(g.checklist_item) +
            '<span class="tool-check-meta">WCAG 2.2: ' + esc(g.criteria.join(", ")) +
            " · Responsibility: " + esc(g.responsibility) + "</span></span></label>";
        }).join("") + "</fieldset>";
    }).join("");

    function stats() {
      var items = data.groups.filter(function (g) { return selected[g.group_no]; });
      $("st-total").textContent = items.length;
      classes.forEach(function (c) {
        $("st-" + c).textContent = items.filter(function (g) { return g.defective_class === c; }).length;
      });
      return items;
    }
    box.addEventListener("change", function (e) {
      if (e.target.type === "checkbox") { selected[Number(e.target.value)] = e.target.checked; stats(); }
    });
    $("chk-reset").addEventListener("click", function () {
      selected = {};
      box.querySelectorAll("input[type=checkbox]").forEach(function (cb) { cb.checked = false; });
      $("chk-name").value = ""; $("chk-url").value = "";
      stats();
    });
    $("chk-export").addEventListener("click", function () {
      var items = stats();
      var name = val("chk-name") || "Untitled e-learning resource";
      var url = val("chk-url") || "Not specified";
      var now = new Date().toISOString().slice(0, 16).replace("T", " ");
      var html = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        "<title>Accessibility Assessment Report: " + esc(name) + "</title>" +
        "<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.55}" +
        ".meta{background:#f1f5f9;padding:1rem;border-radius:8px;margin-bottom:1.25rem}" +
        ".card{border:1px solid #cbd5e1;border-left:5px solid #1d4ed8;border-radius:6px;padding:.9rem 1rem;margin-bottom:.85rem}" +
        "h1{margin-top:0;color:#1e3a8a}.muted{color:#475569;font-size:.9rem}</style></head><body>" +
        "<h1>E-Learning Accessibility Assessment Report (WCAG 2.2)</h1>" +
        '<div class="meta"><strong>Resource:</strong> ' + esc(name) + "<br><strong>URL:</strong> " + esc(url) +
        "<br><strong>Generated:</strong> " + esc(now) + " UTC<br><strong>Total violations flagged:</strong> " + items.length + " of 38</div>" +
        (items.length === 0 ? "<p>No accessibility violations were selected.</p>" : items.map(function (g) {
          return '<div class="card"><strong>#' + g.group_no + ": " + esc(g.defective_class) + " affordance (" + esc(g.guideline) + ")</strong>" +
            "<p>" + esc(g.checklist_item) + "</p>" +
            '<p class="muted"><strong>WCAG 2.2 criteria:</strong> ' + esc(g.criteria.join("; ")) +
            "<br><strong>Recommended remediation (proxy affordance, " + esc(g.proxy_class) + "):</strong> " + esc(g.proxy_affordance) +
            "<br><strong>Responsibility:</strong> " + esc(g.responsibility) + "</p></div>";
        }).join("")) +
        '<p class="muted">Based on Yekaterina A. Kosova (2026), DOI: 10.21686/1818-4243-2026-5-52-69 (CC BY 4.0).</p></body></html>';
      var blob = new Blob([html], { type: "text/html;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "accessibility-report.html";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
  }

  if (!datasetUrl) return;
  fetch(datasetUrl)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      if ($("ds-list")) initDataset(data);
      if ($("grp-list")) initGroups(data);
      if ($("checklist")) initChecklist(data);
    })
    .catch(function () {
      var el = $("ds-count") || $("grp-count") || $("checklist");
      if (el) el.textContent = "The dataset could not be loaded. Please reload the page.";
    });
})();
