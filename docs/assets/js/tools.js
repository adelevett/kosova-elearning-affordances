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

  // Accessibility report tool (Appendix B checklist + report, as in Figure 4 of the paper)
  var CLASSES = ["Hidden", "False", "Unsuccessful", "Phantom"];
  var RESPONSIBLE = { "Author": "Author", "Developer": "Web developer", "Author / Developer": "Joint work (author and web developer)" };
  function responsible(r) { return RESPONSIBLE[r] || r; }

  // Report body shared by the on-page preview and the downloaded file.
  var STEPS = null; // checklist-tool-recommendations-en.json, loaded alongside the dataset

  function stepsHtml(g) {
    var s = STEPS && STEPS.groups[String(g.group_no)];
    if (!s) return "";
    var links = s.criteria.map(function (c) {
      var u = STEPS.understanding_urls[c];
      return u ? '<a href="' + esc(u) + '">' + esc(c) + "</a>" : esc(c);
    }).join(", ");
    var notes = (s.editor_notes || []).map(function (n) { return '<p class="rep-note">' + esc(n) + "</p>"; }).join("");
    return "<p><strong>Recommendations (proxy affordances):</strong></p>" +
      '<ol class="rep-steps">' + s.steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
      notes +
      '<p class="rep-muted">Further reading, W3C Understanding WCAG 2.2: ' + links + "</p>";
  }

  function reportHtml(items, name, url, when) {
    var byResp = {};
    items.forEach(function (g) { var r = responsible(g.responsibility); byResp[r] = (byResp[r] || 0) + 1; });
    var respText = Object.keys(byResp).map(function (r) { return esc(r) + ": " + byResp[r]; }).join("; ") || "none";
    var link = /^https?:\/\//i.test(url) ? '<a href="' + esc(url) + '">' + esc(url) + "</a>" : esc(url || "Not given");
    var html = '<h2 class="rep-title">Accessibility check report</h2>' +
      '<div class="rep-box"><p><strong>Resource name:</strong> ' + esc(name || "Not given") + "</p>" +
      "<p><strong>Resource link:</strong> " + link + "</p></div>" +
      '<div class="rep-box"><p><strong>Generation date:</strong> ' + esc(when) + "</p>" +
      "<p><strong>Total violations found:</strong> " + items.length + "</p>" +
      "<p><strong>Breakdown by responsibility:</strong> " + respText + "</p></div>";
    if (!items.length) html += "<p>No accessibility violations were selected.</p>";
    CLASSES.forEach(function (cls) {
      var list = items.filter(function (g) { return g.defective_class === cls; });
      if (!list.length) return;
      html += '<h3 class="rep-class">' + cls.toUpperCase() + " AFFORDANCES (" + list.length + " violation" + (list.length === 1 ? "" : "s") + ")</h3>";
      list.forEach(function (g) {
        html += '<div class="rep-item"><p class="rep-issue">' + g.group_no + ". " + esc(g.checklist_item) + "</p>" +
          "<p><strong>WCAG 2.2 guideline:</strong> " + esc(g.guideline) + "</p>" +
          "<p><strong>WCAG 2.2 testable criteria:</strong> " + esc(g.criteria.join("; ")) + "</p>" +
          (STEPS && STEPS.groups[String(g.group_no)] ? stepsHtml(g) :
            "<p><strong>Recommendation (proxy affordance):</strong> " + esc(g.proxy_affordance) + "</p>") +
          '<p class="rep-muted">Proxy affordance class: ' + esc(g.proxy_class) + "</p>" +
          "<p><strong>Responsible:</strong> " + esc(responsible(g.responsibility)) + "</p></div>";
      });
    });
    if (STEPS && items.length) {
      html += '<p class="rep-muted">The numbered recommendations are translated from the report of the author\'s accessibility checklist tool ' +
        "(Kosova Ye.A., <em>Chek-list otsenki dostupnosti</em>, Google Forms, 2026). Editor's notes are additions by this English web edition.</p>";
    }
    html += '<p class="rep-muted">Recommendations are based on the WCAG 2.2 standard and on Kosova, Y. A. (2026), ' +
      "<em>Analysis of Digital Accessibility in E-Learning Using the Concepts of Psychological Field and Affordances</em>, " +
      "Open Education 30(4), 52–69, DOI 10.21686/1818-4243-2026-5-52-69 (CC BY 4.0).</p>";
    return html;
  }

  var REPORT_CSS = "body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.5}" +
    ".rep-title{margin-top:0}.rep-box{background:#f1f5f9;border-radius:8px;padding:.25rem 1rem;margin-bottom:1rem}" +
    ".rep-class{border-bottom:2px solid #334155;padding-bottom:.25rem;margin-top:1.5rem}" +
    ".rep-item{border:1px solid #cbd5e1;border-radius:8px;padding:.25rem 1rem;margin-bottom:.75rem;background:#f8fafc}" +
    ".rep-issue{font-weight:700}.rep-muted{color:#475569;font-size:.9em}.rep-steps{margin:.25rem 0 .75rem;padding-left:1.5rem}.rep-note{border-left:4px solid #b45309;background:#fffbeb;padding:.4rem .75rem;font-size:.9em}a{color:#1d4ed8;overflow-wrap:anywhere}";

  function initChecklist(data) {
    var box = $("checklist");
    var selected = {};
    var current = null;
    box.innerHTML = CLASSES.map(function (cls) {
      var items = data.groups.filter(function (g) { return g.defective_class === cls; });
      return '<fieldset class="tool-checks"><legend>' + cls + " affordances (" + items.length + " items)</legend>" +
        items.map(function (g) {
          return '<label class="tool-check"><input type="checkbox" value="' + g.group_no + '">' +
            "<span><strong>" + g.group_no + ".</strong> " + esc(g.checklist_item) +
            '<span class="tool-check-meta">WCAG 2.2: ' + esc(g.criteria.join(", ")) + "</span></span></label>";
        }).join("") + "</fieldset>";
    }).join("");

    function chosen() { return data.groups.filter(function (g) { return selected[g.group_no]; }); }
    function stats() {
      var items = chosen();
      $("st-total").textContent = items.length;
      CLASSES.forEach(function (c) {
        $("st-" + c).textContent = items.filter(function (g) { return g.defective_class === c; }).length;
      });
    }
    box.addEventListener("change", function (e) {
      if (e.target.type === "checkbox") { selected[Number(e.target.value)] = e.target.checked; stats(); }
    });
    $("chk-reset").addEventListener("click", function () {
      selected = {}; current = null;
      box.querySelectorAll("input[type=checkbox]").forEach(function (cb) { cb.checked = false; });
      $("chk-name").value = ""; $("chk-url").value = "";
      $("report-area").hidden = true; $("report").innerHTML = "";
      stats();
    });
    $("chk-report").addEventListener("click", function () {
      current = { name: val("chk-name"), url: val("chk-url"), when: new Date().toLocaleString(), items: chosen() };
      $("report").innerHTML = reportHtml(current.items, current.name, current.url, current.when);
      $("report-area").hidden = false;
      $("report").focus();
      $("report-area").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("chk-download").addEventListener("click", function () {
      if (!current) return;
      var doc = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        "<title>Accessibility check report" + (current.name ? ": " + esc(current.name) : "") + "</title>" +
        "<style>" + REPORT_CSS + "</style></head><body>" +
        reportHtml(current.items, current.name, current.url, current.when) + "</body></html>";
      var blob = new Blob([doc], { type: "text/html;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "accessibility-report.html";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
    $("chk-print").addEventListener("click", function () {
      document.body.classList.add("print-report");
      window.print();
    });
    window.addEventListener("afterprint", function () { document.body.classList.remove("print-report"); });
    stats();
  }

  if (!datasetUrl) return;
  var stepsUrl = script.getAttribute("data-steps");
  var stepsReady = stepsUrl
    ? fetch(stepsUrl).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    : Promise.resolve(null);
  fetch(datasetUrl)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) { return stepsReady.then(function (s) { STEPS = s; return data; }); })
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
