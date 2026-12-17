(function () {
  // Display names and badge colours for known repos; anything else falls back to the repo name.
  var PROJECTS = {
    "llvm/llvm-project": { name: "MLIR/LLVM", badge: "project-blue" },
    "triton-lang/triton": { name: "Triton", badge: "project-purple" },
    "apache/tvm": { name: "Apache TVM", badge: "project-teal" },
    "openxla/stablehlo": { name: "StableHLO", badge: "project-yellow" }
  };
  var VISIBLE = 10;
  var U = OSS_USER;

  function info(repo) {
    return PROJECTS[repo] || { name: repo, badge: "project-gray" };
  }

  // Group PRs by repo; known projects in the order listed above, others after by merged count.
  var ORDER = Object.keys(PROJECTS);
  function rank(repo) { var i = ORDER.indexOf(repo); return i < 0 ? ORDER.length : i; }
  var byRepo = {};
  OSS_PRS.forEach(function (p) { (byRepo[p.repo] = byRepo[p.repo] || []).push(p); });
  var rows = Object.keys(byRepo).map(function (repo) {
    var prs = byRepo[repo];
    return {
      repo: repo, prs: prs, total: prs.length,
      merged: prs.filter(function (p) { return p.state === "merged"; }).length,
      open: prs.filter(function (p) { return p.state === "open"; }).length
    };
  }).sort(function (a, b) { return (rank(a.repo) - rank(b.repo)) || (b.merged - a.merged) || (b.total - a.total); });

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function codeTitles(s) {
    return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function countLink(n, label, href) {
    if (!n) return "&ndash;";
    return '<a href="' + href + '"><strong>' + n + "</strong> " + (n === 1 ? label.replace(/s$/, "") : label) + "</a>";
  }
  function prStats(r) {
    var base = "https://github.com/" + r.repo;
    var prs = countLink(r.total, "PRs", base + "/pulls?q=is:pr+author:" + U);
    var extra = [];
    if (r.merged) extra.push("<strong>" + r.merged + "</strong> merged");
    if (r.open) extra.push("<strong>" + r.open + "</strong> open");
    if (extra.length) prs += " (" + extra.join(", ") + ")";
    return prs;
  }
  function projectBadge(r) {
    var p = info(r.repo);
    return '<a href="https://github.com/' + r.repo + '" style="text-decoration:none;"><span class="project-badge ' +
      p.badge + '">' + p.name + "</span></a>";
  }

  function summaryTable(rs) {
    var tot = { total: 0, merged: 0 };
    var html = '<table class="post-table">\n<thead><tr><th>Project</th><th>Pull requests</th></tr></thead>\n<tbody>\n';
    rs.forEach(function (r) {
      tot.total += r.total; tot.merged += r.merged;
      html += "<tr><td>" + projectBadge(r) + "</td><td>" + prStats(r) + "</td></tr>\n";
    });
    html += "<tr><td><strong>Total</strong></td><td><strong>" + tot.total + "</strong> PRs (<strong>" + tot.merged +
      "</strong> merged)</td></tr>\n";
    return html + "</tbody>\n</table>\n";
  }

  function listItem(p) {
    return '  <li><strong><a href="' + p.url + '" style="text-decoration:none;">' + codeTitles(p.title) +
      '</a></strong> &middot; <span class="oss-date">' + p.date + "</span></li>\n";
  }

  function prCard(r, visible) {
    var shown = visible && r.prs.length > visible ? visible : r.prs.length;
    var html = '<article class="post-block" style="margin-bottom: 1rem;">\n<div class="post-inner">\n' +
      '<div class="post-title">Pull Requests</div>\n' +
      '<div class="oss-stats">' + prStats(r) + "</div>\n" +
      '<ul class="oss-list">\n';
    for (var i = 0; i < shown; i++) html += listItem(r.prs[i]);
    html += "</ul>\n";
    if (shown < r.prs.length) {
      html += '<details class="collapsible">\n<summary>Show ' + (r.prs.length - shown) + ' more</summary>\n<ul class="oss-list">\n';
      for (var j = shown; j < r.prs.length; j++) html += listItem(r.prs[j]);
      html += "</ul>\n</details>\n";
    }
    return html + "</div>\n</article>\n";
  }

  var summaryEl = document.getElementById("oss-summary-container");
  if (summaryEl) summaryEl.innerHTML = summaryTable(rows);

  var projectsEl = document.getElementById("oss-contributions-container");
  if (projectsEl) {
    projectsEl.innerHTML = rows.map(function (r) {
      return '<h2 id="' + r.repo.replace(/[^a-z0-9]+/gi, "-") + '">' + info(r.repo).name + "</h2>\n" + prCard(r, VISIBLE);
    }).join("");
  }

  // Home page: compact summary plus the most recent upstream compiler PRs.
  var indexEl = document.getElementById("index-oss-container");
  if (indexEl) {
    var recent = OSS_PRS.slice(0, 6);
    indexEl.innerHTML = summaryTable(rows) +
      '<article class="post-block" style="margin-top: 1rem;">\n<div class="post-inner">\n' +
      '<div class="post-title">Recent pull requests</div>\n<ul class="oss-list">\n' +
      recent.map(function (p) {
        return listItem(p).replace("<strong>", '<span class="project-badge ' + info(p.repo).badge + '" style="margin-right:0.4rem;">' + info(p.repo).name + "</span><strong>");
      }).join("") +
      '</ul>\n<p style="margin-bottom:0;"><a href="opensource.html">See all ' + OSS_PRS.length + " pull requests &rarr;</a></p>\n</div>\n</article>\n";
  }
})();
