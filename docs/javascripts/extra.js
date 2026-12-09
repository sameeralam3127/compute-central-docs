/* global document$ */ // instant-navigation observable provided by the theme bundle
(function () {
  "use strict";

  /* ---------------------------------------------------------------------------
     Client-side learning progress (pure helpers exported under Node for tests)
     ------------------------------------------------------------------------- */

  var PROGRESS_KEY = "cc-progress-v1";

  function normalizeLessonPath(url) {
    var clean = String(url || "").split("?")[0].split("#")[0].trim();
    clean = clean.replace(/^\/+/, "").replace(/index\.html$/, "");
    if (clean && clean.charAt(clean.length - 1) !== "/") clean += "/";
    return clean;
  }

  function trackFromPath(path) {
    var norm = normalizeLessonPath(path);
    var idx = norm.indexOf("/");
    return idx === -1 ? norm : norm.slice(0, idx);
  }

  function toggleCompletedPath(list, path) {
    var norm = normalizeLessonPath(path);
    if (!norm) return list.slice();
    var out = [];
    var found = false;
    list.forEach(function (item) {
      var n = normalizeLessonPath(item);
      if (!n) return;
      if (n === norm) found = true;
      else if (out.indexOf(n) === -1) out.push(n);
    });
    if (!found) out.push(norm);
    out.sort();
    return out;
  }

  function countByTrack(list) {
    var tracks = {};
    var seen = {};
    list.forEach(function (item) {
      var norm = normalizeLessonPath(item);
      if (!norm || seen[norm]) return;
      seen[norm] = true;
      var t = trackFromPath(norm);
      if (t) tracks[t] = (tracks[t] || 0) + 1;
    });
    return { total: Object.keys(seen).length, tracks: tracks };
  }

  if (typeof module === "object" && module.exports) {
    module.exports = {
      progress: {
        normalizeLessonPath: normalizeLessonPath,
        trackFromPath: trackFromPath,
        toggleCompletedPath: toggleCompletedPath,
        countByTrack: countByTrack
      }
    };
  }

  if (typeof window === "undefined" || typeof document === "undefined") return;

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Instant navigation keeps this script alive, so this first run is the only
  // moment its own URL is known. tools.js is fetched from the same folder.
  var SCRIPT_SRC = document.currentScript ? document.currentScript.src : "";

  // The release this script came from: scripts/version_assets.py adds ?v=<build>
  // to its URL at deploy time. Empty in local builds.
  var BUILD = "";
  try {
    BUILD = new URL(SCRIPT_SRC).searchParams.get("v") || "";
  } catch {
    BUILD = "";
  }

  // Incremented on every page render so timers from a previous render
  // (instant navigation keeps this script alive) stop themselves.
  var generation = 0;

  /* ---------------------------------------------------------------------------
     Count-up stats
     ------------------------------------------------------------------------- */

  function finalText(el) {
    return el.getAttribute("data-count") + (el.getAttribute("data-suffix") || "");
  }

  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;

    var duration = 1000;
    var start = null;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
  }

  function setupCounters() {
    var counters = document.querySelectorAll(".cc-stat-number[data-count]");
    if (!counters.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        el.textContent = finalText(el);
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (el) {
      el.textContent = "0";
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------------------------
     Hero terminal: types real commands from the guides
     ------------------------------------------------------------------------- */

  var SCENARIOS = [
    {
      label: "Docker",
      href: "docker/14-caddy-web-app-lab/",
      lines: [
        { cmd: "docker compose up -d" },
        { out: "✔ Container caddylab-db-1  Healthy" },
        { out: "✔ Container caddylab-api-1  Started" },
        { out: "✔ Container caddylab-caddy-1  Started" },
        { cmd: "curl -s localhost/api/todos | jq length" },
        { out: "3", ok: true }
      ]
    },
    {
      label: "Kubernetes",
      href: "kubernetes/getting-started/04-your-first-deployment/",
      lines: [
        { cmd: "kubectl set image deployment/hello-web nginx=nginx:1.27.1" },
        { out: "deployment.apps/hello-web image updated" },
        { cmd: "kubectl rollout status deployment/hello-web" },
        { out: "Waiting for deployment \"hello-web\" rollout to finish: 2 out of 3 new replicas have been updated..." },
        { out: "deployment \"hello-web\" successfully rolled out", ok: true }
      ]
    },
    {
      label: "Ansible",
      href: "ansible/case-studies/01-rolling-nginx-deployment/",
      lines: [
        { cmd: "ansible-playbook -i inventories/production playbooks/deploy_nginx.yml" },
        { out: "PLAY [Roll out nginx across web fleet] ***" },
        { out: "TASK [nginx : Deploy nginx configuration] ***" },
        { out: "changed: [web01]" },
        { out: "PLAY RECAP ***" },
        { out: "web01 : ok=5  changed=3  unreachable=0  failed=0", ok: true }
      ]
    },
    {
      label: "Terraform",
      href: "terraform/overview/",
      lines: [
        { cmd: "terraform plan -out=tfplan" },
        { out: "  + resource \"random_pet\" \"server\" {" },
        { out: "  + resource \"local_file\" \"inventory\" {" },
        { out: "Plan: 2 to add, 0 to change, 0 to destroy." },
        { cmd: "terraform apply tfplan" },
        { out: "Apply complete! Resources: 2 added, 0 changed, 0 destroyed.", ok: true }
      ]
    }
  ];

  var TYPE_MS = 30;
  var AFTER_CMD_MS = 380;
  var OUTPUT_MS = 260;
  var HOLD_MS = 2800;

  function scenarioDuration(scenario) {
    var total = HOLD_MS;
    scenario.lines.forEach(function (line) {
      total += line.cmd ? line.cmd.length * TYPE_MS + AFTER_CMD_MS : OUTPUT_MS;
    });
    return total;
  }

  function setupTerminal(gen) {
    var root = document.querySelector("[data-cc-terminal]");
    if (!root) return;

    var body = root.querySelector("[data-cc-terminal-body]");
    var tabsWrap = root.querySelector("[data-cc-terminal-tabs]");
    var link = root.querySelector("[data-cc-terminal-link]");
    if (!body || !tabsWrap) return;

    var timer = null;
    var inView = true;
    var tabs = [];
    var current = 0;

    function alive() {
      return gen === generation && document.body.contains(root);
    }

    // Single pending timer; pauses while the tab is hidden or the terminal is off screen.
    function later(fn, ms) {
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        if (!alive()) return;
        if (document.hidden || !inView) {
          later(fn, 500);
          return;
        }
        fn();
      }, ms);
    }

    function addLine(className) {
      var el = document.createElement("span");
      el.className = "cc-t-line " + className;
      body.appendChild(el);
      return el;
    }

    function addPrompt(el) {
      var prompt = document.createElement("span");
      prompt.className = "cc-t-prompt";
      prompt.textContent = "$ ";
      el.appendChild(prompt);
    }

    function makeCaret() {
      var caret = document.createElement("span");
      caret.className = "cc-caret";
      caret.setAttribute("aria-hidden", "true");
      return caret;
    }

    function selectTab(index, duration) {
      tabs.forEach(function (tab, i) {
        var selected = i === index;
        tab.setAttribute("aria-selected", selected ? "true" : "false");
        tab.classList.remove("is-running");
        if (selected && !reduceMotion) {
          void tab.offsetWidth; // restart the progress animation
          tab.style.setProperty("--cc-dur", duration + "ms");
          tab.classList.add("is-running");
        }
      });
      if (link) {
        link.setAttribute("href", SCENARIOS[index].href);
        link.textContent = "Open the " + SCENARIOS[index].label + " guide →";
      }
    }

    function renderStatic(scenario) {
      body.textContent = "";
      scenario.lines.forEach(function (line) {
        if (line.cmd) {
          var el = addLine("cc-t-cmd");
          addPrompt(el);
          el.appendChild(document.createTextNode(line.cmd));
        } else {
          addLine(line.ok ? "cc-t-out cc-t-ok" : "cc-t-out").textContent = line.out;
        }
      });
    }

    function play(index) {
      current = (index + SCENARIOS.length) % SCENARIOS.length;
      var scenario = SCENARIOS[current];
      selectTab(current, scenarioDuration(scenario));

      if (reduceMotion) {
        window.clearTimeout(timer);
        renderStatic(scenario);
        return;
      }

      body.textContent = "";
      var lineIndex = 0;

      function nextLine() {
        if (lineIndex >= scenario.lines.length) {
          var idle = addLine("cc-t-cmd");
          addPrompt(idle);
          idle.appendChild(makeCaret());
          later(function () {
            play(current + 1);
          }, HOLD_MS);
          return;
        }

        var line = scenario.lines[lineIndex++];

        if (line.cmd) {
          var el = addLine("cc-t-cmd");
          addPrompt(el);
          var text = document.createTextNode("");
          var caret = makeCaret();
          el.appendChild(text);
          el.appendChild(caret);
          var typed = 0;

          (function typeNext() {
            typed += 1;
            text.data = line.cmd.slice(0, typed);
            if (typed < line.cmd.length) {
              later(typeNext, TYPE_MS);
            } else {
              later(function () {
                caret.remove();
                nextLine();
              }, AFTER_CMD_MS);
            }
          })();
        } else {
          addLine(line.ok ? "cc-t-out cc-t-ok" : "cc-t-out").textContent = line.out;
          later(nextLine, OUTPUT_MS);
        }
      }

      nextLine();
    }

    tabsWrap.textContent = "";
    SCENARIOS.forEach(function (scenario, i) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "cc-terminal-tab";
      tab.setAttribute("role", "tab");
      tab.textContent = scenario.label;
      tab.addEventListener("click", function () {
        play(i);
      });
      tabsWrap.appendChild(tab);
      tabs.push(tab);
    });
    tabsWrap.hidden = false;

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }).observe(root);
    }

    play(0);
  }

  /* ---------------------------------------------------------------------------
     Track and catalog filter chips
     ------------------------------------------------------------------------- */

  function setupFilter() {
    var bars = document.querySelectorAll("[data-cc-filter]");
    if (!bars.length) return;

    bars.forEach(function (bar) {
      var scopeSel = bar.getAttribute("data-cc-scope");
      var scope = scopeSel ? document.querySelector(scopeSel) : document;
      if (!scope) return;
      var unit = bar.getAttribute("data-cc-unit") || "track";
      var cards = Array.prototype.slice.call(scope.querySelectorAll(".cc-card[data-cc-tags]"));
      var buttons = Array.prototype.slice.call(bar.querySelectorAll("button[data-cc-value]"));
      var count = bar.querySelector("[data-cc-count]");

      function apply(value) {
        var shown = 0;
        buttons.forEach(function (button) {
          button.setAttribute("aria-pressed", button.getAttribute("data-cc-value") === value ? "true" : "false");
        });
        cards.forEach(function (card) {
          var tags = card.getAttribute("data-cc-tags").split(/\s+/);
          var show = value === "all" || tags.indexOf(value) !== -1;
          card.classList.toggle("cc-filtered-out", !show);
          card.classList.remove("cc-pop");
          if (show) {
            if (!reduceMotion) {
              void card.offsetWidth; // restart the entrance animation
              card.style.setProperty("--cc-delay", shown * 40 + "ms");
              card.classList.add("cc-pop");
            }
            shown += 1;
          }
        });
        if (count) count.textContent = shown + " " + (shown === 1 ? unit : unit + "s");
      }

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          apply(button.getAttribute("data-cc-value"));
        });
      });

      bar.hidden = false;
    });
  }

  /* ---------------------------------------------------------------------------
     Pointer spotlight on cards and stats
     ------------------------------------------------------------------------- */

  function setupSpotlight() {
    document.querySelectorAll(".cc-card, .cc-stat").forEach(function (el) {
      el.addEventListener("pointermove", function (event) {
        var rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", event.clientX - rect.left + "px");
        el.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  /* ---------------------------------------------------------------------------
     Reveal sections as they scroll into view
     ------------------------------------------------------------------------- */

  function setupReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var sections = document.querySelectorAll("[data-cc-reveal]");
    if (!sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("cc-pending");
          entry.target.classList.add("cc-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05 }
    );

    sections.forEach(function (section) {
      section.querySelectorAll(".cc-card, .cc-news-item, li").forEach(function (item, i) {
        item.style.setProperty("--i", i);
      });
      // Only hide sections the reader hasn't reached yet, so nothing visible flickers.
      if (section.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      section.classList.add("cc-pending");
      observer.observe(section);
    });
  }

  /* ---------------------------------------------------------------------------
     Diagrams: load Mermaid only when a diagram is about to scroll into view.
     The theme would otherwise download ~1 MB of Mermaid on every page that
     contains a diagram, before the reader has seen any of them.
     ------------------------------------------------------------------------- */

  var MERMAID_SRC = "https://unpkg.com/mermaid@11.17.2/dist/mermaid.min.js";
  var mermaidPromise = null;
  var renderChain = Promise.resolve();
  var diagramId = 0;
  var themeWatcher = null;

  function loadMermaid() {
    if (!mermaidPromise) {
      mermaidPromise = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = MERMAID_SRC;
        script.async = true;
        script.onload = function () {
          resolve(window.mermaid);
        };
        script.onerror = function () {
          mermaidPromise = null;
          reject(new Error("Could not load Mermaid from " + MERMAID_SRC));
        };
        document.head.appendChild(script);
      });
    }
    return mermaidPromise;
  }

  function darkScheme() {
    return document.body.getAttribute("data-md-color-scheme") === "slate";
  }

  // Mermaid keeps global configuration, so renders run one at a time.
  function renderSvg(source) {
    var job = renderChain.then(function () {
      return loadMermaid().then(function (mermaid) {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          // Without this, a diagram that fails to parse leaves Mermaid's
          // "Syntax error in text" graphic attached to the end of the page.
          suppressErrorRendering: true,
          theme: darkScheme() ? "dark" : "default"
        });
        diagramId += 1;
        var id = "cc-diagram-" + diagramId;
        return mermaid.render(id, source).catch(function (error) {
          // Belt and braces: drop the scratch container Mermaid renders into.
          ["d" + id, id].forEach(function (stray) {
            var el = document.getElementById(stray);
            if (el) el.remove();
          });
          throw error;
        });
      });
    });
    renderChain = job.catch(function () {});
    return job.then(function (result) {
      return result.svg;
    });
  }

  function renderBlock(pre) {
    var source = pre.getAttribute("data-source");
    renderSvg(source).then(
      function (svg) {
        if (!pre.isConnected) return;
        var figure = document.createElement("div");
        figure.className = "cc-diagram";
        figure.setAttribute("data-source", source);
        figure.innerHTML = svg;
        pre.replaceWith(figure);
      },
      function (error) {
        // Leave the diagram source visible rather than an empty box.
        if (window.console) window.console.warn(error);
      }
    );
  }

  function watchTheme() {
    if (themeWatcher || !("MutationObserver" in window)) return;
    themeWatcher = new MutationObserver(function () {
      document.querySelectorAll(".cc-diagram[data-source]").forEach(function (figure) {
        renderSvg(figure.getAttribute("data-source")).then(function (svg) {
          if (figure.isConnected) figure.innerHTML = svg;
        });
      });
    });
    themeWatcher.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
  }

  // Opened only on pages that have a diagram, instead of a preconnect in
  // every page's <head> that most pages never use.
  function preconnectMermaid() {
    if (document.querySelector("link[data-cc-preconnect]")) return;
    // No crossorigin: the <script> that follows is a credentialed request,
    // and an anonymous preconnect would open a socket it can't reuse.
    var link = document.createElement("link");
    link.rel = "preconnect";
    link.href = new URL(MERMAID_SRC).origin;
    link.setAttribute("data-cc-preconnect", "");
    document.head.appendChild(link);
  }

  function setupDiagrams() {
    var blocks = Array.prototype.slice.call(document.querySelectorAll("pre.mermaid-lazy"));
    if (!blocks.length) return;

    if (!mermaidPromise) preconnectMermaid();
    blocks.forEach(function (pre) {
      var code = pre.querySelector("code");
      pre.setAttribute("data-source", (code || pre).textContent);
    });
    watchTheme();

    if (!("IntersectionObserver" in window)) {
      blocks.forEach(renderBlock);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          renderBlock(entry.target);
        });
      },
      { rootMargin: "800px 0px" }
    );
    blocks.forEach(function (pre) {
      observer.observe(pre);
    });
  }

  /* ---------------------------------------------------------------------------
     Quizzes: a "quiz" admonition that holds a task list becomes a question
     with clickable answers. In Markdown the checked item is the answer and
     everything after the list is the explanation, so without JavaScript the
     page still reads as a question followed by its answer.
     ------------------------------------------------------------------------- */

  function srText(text) {
    var span = document.createElement("span");
    span.className = "cc-sr-only";
    span.textContent = text;
    return span;
  }

  function setupQuiz(box) {
    var list = box.querySelector(":scope > ul.task-list");
    if (!list || box.hasAttribute("data-cc-quiz")) return;
    box.setAttribute("data-cc-quiz", "");

    var title = box.querySelector(":scope > .admonition-title");
    var group = document.createElement("div");
    group.className = "cc-quiz-options";
    group.setAttribute("role", "group");
    if (title) group.setAttribute("aria-label", title.textContent.trim());

    var options = Array.prototype.map.call(list.children, function (item) {
      var input = item.querySelector("input[type=checkbox]");
      var control = item.querySelector(".task-list-control");
      var button = document.createElement("button");
      button.type = "button";
      button.className = "cc-quiz-option";
      button.setAttribute("data-correct", input && input.checked ? "true" : "false");
      if (control) control.remove();
      while (item.firstChild) button.appendChild(item.firstChild);
      if (button.firstChild && button.firstChild.nodeType === 3) {
        button.firstChild.data = button.firstChild.data.replace(/^\s+/, "");
      }
      group.appendChild(button);
      return button;
    });

    var status = document.createElement("p");
    status.className = "cc-quiz-status";
    status.setAttribute("role", "status");

    var answer = document.createElement("div");
    answer.className = "cc-quiz-answer";
    while (list.nextSibling) answer.appendChild(list.nextSibling);
    answer.hidden = true;

    var retry = document.createElement("button");
    retry.type = "button";
    retry.className = "cc-quiz-retry";
    retry.textContent = "Try again";
    retry.hidden = true;

    function choose(chosen) {
      if (box.classList.contains("cc-quiz-done")) return;
      var right = chosen.getAttribute("data-correct") === "true";
      box.classList.add("cc-quiz-done");
      options.forEach(function (option) {
        option.setAttribute("aria-disabled", "true");
        if (option.getAttribute("data-correct") === "true") {
          option.classList.add("is-correct");
          option.appendChild(srText(" (correct answer)"));
        }
      });
      if (!right) {
        chosen.classList.add("is-wrong");
        chosen.appendChild(srText(" (your answer)"));
      }
      status.textContent = right ? "Correct." : "Not quite. The correct answer is highlighted.";
      answer.hidden = false;
      retry.hidden = false;
    }

    function reset() {
      box.classList.remove("cc-quiz-done");
      options.forEach(function (option) {
        option.removeAttribute("aria-disabled");
        option.classList.remove("is-correct", "is-wrong");
        option.querySelectorAll(".cc-sr-only").forEach(function (span) {
          span.remove();
        });
      });
      status.textContent = "";
      answer.hidden = true;
      retry.hidden = true;
      if (options[0]) options[0].focus();
    }

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        choose(option);
      });
    });
    retry.addEventListener("click", reset);

    list.replaceWith(group);
    group.after(status, answer, retry);
  }

  function setupQuizzes() {
    document.querySelectorAll(".md-typeset .admonition.quiz").forEach(setupQuiz);
  }

  /* ---------------------------------------------------------------------------
     Interactive tools (calculators, converters) live in tools.js, which is
     downloaded only by pages that contain a [data-cc-tool] placeholder. The
     placeholder's own text stays as the fallback if the script can't load.
     ------------------------------------------------------------------------- */

  var toolsPromise = null;

  function loadTools() {
    if (!toolsPromise) {
      toolsPromise = new Promise(function (resolve, reject) {
        if (!SCRIPT_SRC) {
          reject(new Error("Could not locate tools.js"));
          return;
        }
        var script = document.createElement("script");
        var url = new URL("tools.js", SCRIPT_SRC);
        url.search = new URL(SCRIPT_SRC).search; // same release as this script
        script.src = url.href;
        script.async = true;
        script.onload = function () {
          if (window.ccTools) resolve(window.ccTools);
          else reject(new Error("tools.js loaded but did not register"));
        };
        script.onerror = function () {
          toolsPromise = null;
          reject(new Error("Could not load " + script.src));
        };
        document.head.appendChild(script);
      });
    }
    return toolsPromise;
  }

  function setupTools() {
    var roots = Array.prototype.slice.call(document.querySelectorAll("[data-cc-tool]:not([data-cc-mounted])"));
    if (!roots.length) return;
    loadTools().then(
      function (tools) {
        roots.forEach(function (root) {
          if (root.isConnected) tools.mount(root);
        });
      },
      function (error) {
        if (window.console) window.console.warn(error);
      }
    );
  }

  /* ---------------------------------------------------------------------------
     A tab left open across a deploy keeps running the old script: instant
     navigation swaps in the new page but never re-runs scripts, so features
     the new page relies on would silently not load. Each page's container
     carries its build; when it differs from this script's, reload once.
     ------------------------------------------------------------------------- */

  function staleRelease() {
    var container = document.querySelector("[data-cc-build]");
    var pageBuild = container ? container.getAttribute("data-cc-build") : "";
    if (!BUILD || !pageBuild || pageBuild === BUILD) return false;
    try {
      // Reload at most once per release, even if a cache serves mixed files.
      if (window.sessionStorage.getItem("cc-reloaded-for") === pageBuild) return false;
      window.sessionStorage.setItem("cc-reloaded-for", pageBuild);
    } catch {
      return false; // without storage there's no loop guard, so don't risk it
    }
    window.location.reload();
    return true;
  }

  /* ---------------------------------------------------------------------------
     Client-side learning progress UI
     ------------------------------------------------------------------------- */

  function readProgress() {
    try {
      var raw = window.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeProgress(list) {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(list));
      return true;
    } catch {
      return false;
    }
  }

  function renderProgressCards(stats) {
    var cards = document.querySelectorAll(".cc-card[data-cc-track][data-cc-total]");
    cards.forEach(function (card) {
      var existing = card.querySelector(".cc-card-progress");
      if (existing) existing.remove();
      if (!stats.total) return;

      var track = card.getAttribute("data-cc-track");
      var total = parseInt(card.getAttribute("data-cc-total"), 10);
      if (!track || !total) return;
      var done = Math.min(stats.tracks[track] || 0, total);
      var pct = Math.round((done / total) * 100);

      var wrap = document.createElement("div");
      wrap.className = "cc-card-progress";

      var bar = document.createElement("div");
      bar.className = "cc-card-progress-bar";
      var fill = document.createElement("div");
      fill.className = "cc-card-progress-fill";
      fill.style.width = pct + "%";
      bar.appendChild(fill);

      var label = document.createElement("span");
      label.className = "cc-card-progress-label";
      label.textContent = done + " / " + total + " completed (" + pct + "%)";

      wrap.appendChild(bar);
      wrap.appendChild(label);
      var meta = card.querySelector(".cc-card-meta");
      if (meta) card.insertBefore(wrap, meta);
      else card.appendChild(wrap);
    });
  }

  function renderProgressDashboard(stats) {
    var dash = document.querySelector("[data-cc-progress-dashboard]");
    if (!dash) return;
    var alwaysShow = dash.hasAttribute("data-cc-always-show");
    if (!stats.total && !alwaysShow) {
      dash.hidden = true;
      return;
    }
    dash.hidden = false;

    var totalLessons = parseInt(dash.getAttribute("data-cc-total-lessons") || "360", 10);
    var summary = dash.querySelector("[data-cc-progress-summary]");
    var resetBtn = dash.querySelector("[data-cc-progress-reset]");
    if (summary) {
      var pct = totalLessons ? Math.round((stats.total / totalLessons) * 100) : 0;
      summary.textContent = stats.total
        ? stats.total + " of " + totalLessons + " guides completed (" + pct + "%). Saved locally in this browser."
        : "No guides marked complete yet. Open any guide and click \"Mark as completed\" at the bottom.";
    }
    if (resetBtn) {
      resetBtn.hidden = stats.total === 0;
      if (!resetBtn.hasAttribute("data-cc-bound")) {
        resetBtn.setAttribute("data-cc-bound", "");
        var armed = false;
        resetBtn.addEventListener("click", function () {
          if (!armed) {
            armed = true;
            resetBtn.textContent = "Click again to confirm reset";
            window.setTimeout(function () {
              armed = false;
              resetBtn.textContent = "Reset progress";
            }, 4000);
            return;
          }
          armed = false;
          resetBtn.textContent = "Reset progress";
          writeProgress([]);
          var fresh = countByTrack([]);
          renderProgressCards(fresh);
          renderProgressDashboard(fresh);
        });
      }
    }
  }

  function setupProgress() {
    var list = readProgress();
    var stats = countByTrack(list);
    renderProgressCards(stats);
    renderProgressDashboard(stats);

    var box = document.querySelector("[data-cc-lesson]");
    if (!box) return;

    var path = normalizeLessonPath(box.getAttribute("data-cc-lesson"));
    var btn = box.querySelector("[data-cc-lesson-toggle]");
    var title = box.querySelector("[data-cc-lesson-title]");
    var sub = box.querySelector("[data-cc-lesson-sub]");
    var pill = document.querySelector("[data-cc-done-pill]");
    if (!path || !btn) return;

    function sync(currentList) {
      var done = currentList.some(function (item) {
        return normalizeLessonPath(item) === path;
      });
      box.classList.toggle("is-done", done);
      btn.setAttribute("aria-pressed", done ? "true" : "false");
      btn.textContent = done ? "✓ Completed" : "Mark as completed";
      if (title) title.textContent = done ? "Guide completed" : "Finished this guide?";
      if (sub) sub.textContent = done ? "Saved locally in this browser. Click to undo." : "Track your progress locally in this browser — no account required.";
      if (pill) pill.hidden = !done;
    }

    sync(list);
    box.hidden = false;

    if (!btn.hasAttribute("data-cc-bound")) {
      btn.setAttribute("data-cc-bound", "");
      btn.addEventListener("click", function () {
        var next = toggleCompletedPath(readProgress(), path);
        writeProgress(next);
        sync(next);
      });
    }
  }

  /* ---------------------------------------------------------------------------
     Wiring
     ------------------------------------------------------------------------- */

  function setup() {
    if (staleRelease()) return;
    generation += 1;
    setupCounters();
    setupTerminal(generation);
    setupFilter();
    setupSpotlight();
    setupReveal();
    setupDiagrams();
    setupQuizzes();
    setupTools();
    setupProgress();
  }

  if (typeof document$ !== "undefined") {
    // Material/Zensical instant-navigation observable — fires on every
    // page render, including the first one.
    document$.subscribe(setup);
  } else {
    document.addEventListener("DOMContentLoaded", setup);
  }
})();
