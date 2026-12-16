/* GCC Intelligence Suite — accelerator catalogue and cockpit preview. */
(function () {
  // [group, name, summary, what you bring, what you get, decision it enables]
  var ACCELERATORS = [
    ["Market & strategy", "GCC Market Intelligence", "Track GCC trends, investments and comparable centers across industries and geographies.", "Your industry, target geographies and areas of interest.", "A GCC landscape view, peer profiles, market trends and research briefs.", "Where the GCC market is heading, and where your strategic opportunity lies."],
    ["Market & strategy", "Business Case Studio", "Model investment, operating cost, savings, ROI and payback before you commit.", "Headcount plans, baseline costs, ramp-up timing, locations and investment assumptions.", "A scenario-based financial model, sensitivity analysis and a board-ready investment case.", "Whether a GCC investment meets your enterprise goals."],
    ["Market & strategy", "Location & Footprint Intelligence", "Compare countries and cities on talent, cost, infrastructure, ecosystem and risk.", "Capability requirements, target scale, candidate geographies, and your own criteria and weightings.", "A location shortlist, weighted scorecard and footprint scenarios.", "Which country, city and footprint configuration is right for you."],
    ["Market & strategy", "Talent & Compensation Intelligence", "Understand talent supply, salary levels, skill availability and workforce economics.", "Target skills, role levels, industries and locations.", "A talent availability assessment, pay benchmarks and a hiring feasibility view.", "Whether the market can support your capability ambitions."],
    ["Design & advisory", "Sourcing Strategy Studio", "Weigh captive, outsourced, BOT, EOR and hybrid delivery models side by side.", "Current scope, business priorities, and your cost, risk and control requirements.", "A comparative assessment of sourcing models with a clear recommendation.", "Which delivery and ownership model fits your needs."],
    ["Design & advisory", "Capability Portfolio Studio", "Decide which functions and mandates should move, stay or expand.", "Your process inventory, strategic value, dependencies and readiness.", "A capability map, suitability assessment and prioritised transition waves.", "Which capabilities the GCC should own, and in what order."],
    ["Design & advisory", "Operating Model Studio", "Design governance, service delivery, accountability and enterprise interfaces.", "Capability scope, current operating model and global stakeholders.", "A target operating model, decision rights, service catalogue and governance blueprint.", "How the GCC integrates with the global enterprise."],
    ["Design & advisory", "Organization & Workforce Studio", "Model structures, talent pyramids, roles and headcount requirements.", "Function plans, leadership structure, role families and scale targets.", "An organization blueprint, spans and layers, and a workforce plan.", "What organizational structure and capacity to build."],
    ["Operations", "GCC Benchmarking Intelligence", "See how your operating cost, compensation, performance and productivity compare with peers.", "Your GCC profile, metrics, functions and peer selection criteria.", "Comparable benchmark ranges, variance views and improvement priorities.", "Where you stand against peers, and where to improve first."],
    ["Operations", "GCC Maturity & Effectiveness", "Assess overall maturity and function-level effectiveness against structured frameworks.", "Leadership assessments, operational evidence and functional context.", "A maturity scorecard, capability gaps, recommendations and a roadmap.", "What needs to change for the GCC to evolve."],
    ["Operations", "GCC Policy Studio", "Discover, compare and tailor enterprise-ready GCC policies.", "Company policies, location, workforce and operating priorities.", "A policy library, gap analysis and configurable policy drafts ready for review.", "How to set consistent policies aligned to enterprise requirements."],
    ["Operations", "GCC Compliance Intelligence", "Identify applicable regulations, assess obligations and monitor gaps.", "Location, entity type, workforce and compliance records.", "A compliance register, gap assessment, remediation plan and review calendar.", "Which compliance actions to prioritise, alongside qualified legal review."],
    ["Execution & transformation", "Partner & Ecosystem Intelligence", "Find and evaluate service providers, institutions, startups and partners.", "Your capability need, location, selection criteria and preferred partner attributes.", "Partner discovery, a structured comparison and an evaluation scorecard.", "Which partners best match your strategic and execution requirements."],
    ["Execution & transformation", "Program Management & Value Realization", "Govern setup, transition and transformation programs with a firm focus on business outcomes.", "Workstreams, owners, milestones, dependencies, costs and the baseline business case.", "Integrated plans, RAID and decision logs, executive governance and benefits tracking.", "How to keep execution on track and tie delivery to measurable enterprise value."],
    ["Execution & transformation", "AI & Transformation Intelligence", "Pinpoint high-value AI opportunities and shape the transformation roadmap.", "Process inventory, capability context, technology landscape, AI readiness and baseline performance.", "Prioritised use cases, benefit hypotheses and a value realization roadmap.", "Which AI initiatives to back, and how to measure them against enterprise goals."]
  ];

  var COCKPIT = {
    "Overview": { title: "Leadership overview", desc: "One consolidated view of strategic and operating performance",
      m: [["Total workforce", "1,248", "+8% vs last quarter"], ["Operating cost", "$42.8M", "3.2% below budget"], ["Value delivered", "$28.4M", "91% of annual target"], ["GCC maturity", "3.4 / 5", "+0.4 year on year"], ["Attrition", "11.2%", "Target: below 12%"], ["Active programs", "18", "3 need intervention"]],
      p: [["Financial performance", 92], ["Talent & capabilities", 78], ["Operational effectiveness", 85], ["Program execution", 72], ["Compliance", 96], ["AI & transformation", 64]],
      i: [["Hiring ramp-up is behind plan", "Engineering hiring delays may affect Q1 expansion milestones."], ["AI opportunity identified", "Three functions warrant a detailed opportunity assessment."], ["Compliance obligations coming up", "Four obligations need review within 30 days."]] },
    "Strategy & financials": { desc: "Business case performance and investment economics",
      m: [["Annual operating cost", "$42.8M", "3.2% below budget"], ["Net value delivered", "$28.4M", "91% of annual target"], ["Annual value target", "$31.2M", "$2.8M remaining"], ["Business case health", "On track", "Reviewed quarterly"], ["Annual savings", "$16.3M", "94% of target"], ["Cost per FTE", "$34.3K", "Annual, sample"]],
      p: [["Cost control", 96], ["Business case benefits", 91], ["Budget adherence", 97], ["Investment readiness", 82]],
      i: [["Benefits realization gap", "Validate the remaining $2.8M of this year's value target."], ["Cost performance is ahead", "Operating cost is running below the annual budget."], ["Refresh the expansion case", "Assess the next capability wave with updated talent assumptions."]] },
    "People & operations": { desc: "Talent capacity, skills and service performance",
      m: [["Workforce", "1,248", "+8% vs last quarter"], ["Attrition", "11.2%", "Below target"], ["Open roles", "86", "Priority hiring"], ["Hiring plan attained", "78%", "Review ramp-up"], ["Service performance", "94%", "SLA attainment"], ["Skills coverage", "81%", "Priority gaps flagged"]],
      p: [["Hiring plan", 78], ["Retention", 89], ["Service delivery", 94], ["Skill readiness", 81]],
      i: [["Engineering recruitment gap", "Review critical-role hiring and adjust milestone forecasts."], ["Retention is stable", "Attrition is within the target range."], ["Capability development", "Prioritise the skill gaps identified in AI and cloud engineering."]] },
    "Program management": { desc: "Integrated governance of setup, transition and transformation",
      m: [["Active programs", "18", "15 on track"], ["Milestones on track", "82%", "Review delayed items"], ["Open risks", "12", "4 high priority"], ["Budget variance", "−3.2%", "Below planned cost"], ["Decisions pending", "7", "2 due this week"], ["Benefits achieved", "91%", "Of annual target"]],
      p: [["GCC expansion", 82], ["Service transition", 90], ["AI enablement", 64], ["Operating model change", 76]],
      i: [["Milestone at risk", "The engineering workstream depends on delayed specialist hiring."], ["Steering committee decisions", "Two approvals are pending before the next governance forum."], ["Benefits tracking", "Keep initiative outputs linked to the business case."]] },
    "Risk & compliance": { desc: "Enterprise obligations and remediation governance",
      m: [["Obligations tracked", "126", "Full register"], ["Reviewed", "96%", "Completion rate"], ["Due in 30 days", "4", "Action required"], ["Open compliance gaps", "5", "Owners assigned"], ["High-priority risks", "4", "Management review"], ["Remediation actions", "9", "6 on track"]],
      p: [["Obligation review", 96], ["Remediation completion", 67], ["Policy coverage", 91], ["Risk treatment", 82]],
      i: [["Upcoming obligations", "Four obligations fall due within 30 days. Confirm owners."], ["Remediation follow-up", "Review overdue actions at the next governance meeting."], ["Policy validation", "Check proposed policies against local requirements with qualified counsel."]] },
    "AI & transformation": { desc: "Readiness, transformation roadmap and value opportunities",
      m: [["AI maturity", "2.8 / 5", "Latest assessment"], ["Use cases identified", "24", "8 prioritised"], ["Active pilots", "6", "3 ready to scale"], ["Transformation readiness", "64%", "Capability gaps open"], ["Benefit opportunities", "$4.2M", "Modelled hypotheses"], ["Validated benefits", "$0.9M", "Confirmed value"]],
      p: [["AI readiness", 64], ["Use case prioritization", 80], ["Pilot completion", 58], ["Value validation", 71]],
      i: [["AI pilots ready for review", "Assess the pilot evidence and scale only validated use cases."], ["Capability gap", "Strengthen AI governance and workforce readiness."], ["Benefits validation", "Separate realised outcomes from modelled opportunities."]] }
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* Accelerators */
  var cards = document.getElementById("acc-cards");
  if (cards) {
    var search = document.getElementById("acc-search");
    var empty = document.getElementById("acc-empty");
    var filtersEl = document.getElementById("acc-filters");
    var modal = document.getElementById("acc-detail");
    var filter = "All";

    var groups = ["All"];
    ACCELERATORS.forEach(function (a) { if (groups.indexOf(a[0]) < 0) groups.push(a[0]); });
    filtersEl.innerHTML = groups.map(function (g) {
      var n = g === "All" ? ACCELERATORS.length : ACCELERATORS.filter(function (a) { return a[0] === g; }).length;
      return '<button type="button" class="filter" data-filter="' + esc(g) + '">' + esc(g === "All" ? "All solutions" : g) + " <b>" + n + "</b></button>";
    }).join("");

    function render() {
      var q = search.value.toLowerCase().trim();
      var html = "";
      ACCELERATORS.forEach(function (a, i) {
        if (filter !== "All" && a[0] !== filter) return;
        if (q && a.join(" ").toLowerCase().indexOf(q) < 0) return;
        html += '<button type="button" class="acc" data-idx="' + i + '" aria-haspopup="dialog"><div class="acc-top"><span class="n" aria-hidden="true">' + pad(i + 1) + '</span><span class="g">' + esc(a[0]) + "</span></div><h3>" + esc(a[1]) + "</h3><p>" + esc(a[2]) + '</p><span class="more">View details →</span></button>';
      });
      cards.innerHTML = html;
      empty.hidden = html !== "";
      filtersEl.querySelectorAll(".filter").forEach(function (b) {
        var on = b.dataset.filter === filter;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }

    filtersEl.addEventListener("click", function (e) {
      var b = e.target.closest(".filter");
      if (b) { filter = b.dataset.filter; render(); }
    });
    search.addEventListener("input", render);
    document.querySelectorAll("[data-filter-link]").forEach(function (a) {
      a.addEventListener("click", function () { filter = a.dataset.filterLink; search.value = ""; render(); });
    });

    cards.addEventListener("click", function (e) {
      var el = e.target.closest("[data-idx]");
      if (!el) return;
      var a = ACCELERATORS[el.dataset.idx];
      ["group", "title", "desc", "input", "output", "decision"].forEach(function (name, i) {
        document.getElementById("detail-" + name).textContent = a[i];
      });
      document.getElementById("detail-demo").href = "demo.html?interest=" + encodeURIComponent(a[1]);
      modal.showModal();
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-close]")) modal.close();
    });

    render();
  }

  /* Cockpit */
  var dash = document.getElementById("cockpit-body");
  if (dash) {
    var tabsEl = document.getElementById("cockpit-tabs");
    var names = Object.keys(COCKPIT);
    tabsEl.innerHTML = names.map(function (n) { return '<button type="button" class="cockpit-tab" role="tab" data-tab="' + esc(n) + '">' + esc(n) + "</button>"; }).join("");

    function renderDash(tab) {
      var d = COCKPIT[tab];
      dash.innerHTML =
        '<div class="cockpit-top"><div><h3>' + esc(d.title || tab) + "</h3><p>" + esc(d.desc) + '</p></div><span class="sample-tag">Sample data</span></div>' +
        '<div class="metric-grid">' + d.m.map(function (m) { return '<div class="metric"><span>' + esc(m[0]) + "</span><strong>" + esc(m[1]) + "</strong><small>" + esc(m[2]) + "</small></div>"; }).join("") + "</div>" +
        '<div class="cockpit-panels"><div class="panel"><h4>Performance indicators</h4>' +
        d.p.map(function (p) { return '<div class="bar"><div class="bar-label"><span>' + esc(p[0]) + "</span><b>" + p[1] + '%</b></div><div class="track"><i class="' + (p[1] < 70 ? "warn" : "") + '" data-w="' + p[1] + '" style="width:0"></i></div></div>'; }).join("") +
        '</div><div class="panel"><h4>Leadership insights</h4>' +
        d.i.map(function (x, n) { return '<div class="note ' + (n === 1 ? "good" : "") + '"><b>' + esc(x[0]) + "</b><p>" + esc(x[1]) + "</p></div>"; }).join("") + "</div></div>";
      requestAnimationFrame(function () { dash.querySelectorAll(".track i").forEach(function (b) { b.style.width = b.dataset.w + "%"; }); });
      tabsEl.querySelectorAll(".cockpit-tab").forEach(function (b) {
        var on = b.dataset.tab === tab;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
    }
    tabsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".cockpit-tab");
      if (b) renderDash(b.dataset.tab);
    });
    renderDash(names[0]);
  }
})();
