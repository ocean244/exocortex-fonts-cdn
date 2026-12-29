(function (global) {
  "use strict";
  if (global.__MESH_RESILIENT_INSTANCE__) return;

  var VERSION = "3.2.0-global-cdn-hardened";
  var STORAGE_CODE_KEY = "__mesh_resilient_cached_js__";
  var STORAGE_STATE_KEY = "__mesh_resilient_state__";
  var CHANNEL_NAME = "mesh_resilient_sync_bus";
  var PRIMARY_FAMILY = "Exocortex UI";
  var BAKED_FAMILY = "Exocortex UI Telemetry";
  var FONT_ENTRIES = [{"family": "Exocortex UI", "weightRange": "400 450", "style": "normal", "relUrl": "fonts/exocortex-ui-hardened.083268584d.woff2", "sri": "sha384-C1hSukTz6FqfTfOf/xuropIRVOEmebL2clY6N9actbQRqAgorhnXEtSCqtNwBPZ9"}, {"family": "Exocortex UI Telemetry", "weightRange": "400 450", "style": "normal", "relUrl": "fonts/exocortex-ui-telemetry.44f432e9ab.woff2", "sri": "sha384-+tf1Z//VXJT9HE2ATMW9BB2xDQuJJ+Xxh1aGR/o5aWFUqj/Bz9HLhl9BiliV50cJ"}];
  var FALLBACK_WOFF2_B64 = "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";

  function parseCssConfig() {
    try {
      var raw = global.getComputedStyle(document.documentElement)
        .getPropertyValue("--mesh-config")
        .trim();
      if (!raw) return {};
      if ((raw.startsWith("'") && raw.endsWith("'")) || (raw.startsWith('"') && raw.endsWith('"'))) {
        raw = raw.slice(1, -1);
      }
      return JSON.parse(raw);
    } catch (_) {
      return {};
    }
  }

  function detectBaseUrl() {
    try {
      if (document.currentScript && document.currentScript.src) {
        return document.currentScript.src.replace(/\/mesh_resilient\.iife\.js(?:\?.*)?$/i, "");
      }
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (scripts[i].src && scripts[i].src.indexOf("mesh_resilient.iife.js") !== -1) {
          return scripts[i].src.replace(/\/mesh_resilient\.iife\.js(?:\?.*)?$/i, "");
        }
      }
    } catch (_) {}
    return "";
  }

  function isReadOnlyCdn(url) {
    return /(cdn\.jsdelivr\.net|ipfs\.io|dweb\.link|raw\.githubusercontent\.com|unpkg\.com)/i.test(url || "");
  }

  var cssConfig = parseCssConfig();
  var edgeOrigin = (cssConfig.edgeOrigin || detectBaseUrl()).replace(/\/+$/, "");
  var nodeId = "node-" + Math.random().toString(36).slice(2, 10) + "-" + Date.now().toString(36);
  var bus = null;
  var hudElements = null;

  var state = {
    version: VERSION,
    nodeId: nodeId,
    edgeOrigin: edgeOrigin,
    profile: cssConfig.profile || "default",
    country: cssConfig.country || "LOCAL",
    fontMode: "INIT",
    loadedFonts: [],
    online: navigator.onLine,
    eventsSent: 0,
    peerMessages: []
  };

  function b64ToBytes(b64) {
    var bin = atob(b64);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  async function injectFallbackCss() {
    if (typeof FontFace === "function" && FALLBACK_WOFF2_B64) {
      try {
        var bytes = b64ToBytes(FALLBACK_WOFF2_B64);
        var fams = [PRIMARY_FAMILY, BAKED_FAMILY];
        for (var i = 0; i < fams.length; i++) {
          var face = new FontFace(fams[i], bytes.slice().buffer, {
            weight: "400 450",
            style: "normal",
            display: "swap"
          });
          await face.load();
          document.fonts.add(face);
        }
        return;
      } catch (_) {}
    }
    if (document.getElementById("exocortex-font-mesh-fallback")) return;
    var st = document.createElement("style");
    st.id = "exocortex-font-mesh-fallback";
    st.textContent =
      "@font-face{font-family:'" + BAKED_FAMILY + "';src:url('data:font/woff2;base64," + FALLBACK_WOFF2_B64 + "') format('woff2');font-weight:400 450;font-display:swap;}" +
      ":root{--font-ui-primary:'" + BAKED_FAMILY + "',system-ui,sans-serif;--font-ui-telemetry:'" + BAKED_FAMILY + "',ui-monospace,monospace;}";
    (document.head || document.documentElement).appendChild(st);
  }

  async function verifySha384(buf, expectedSri) {
    if (!expectedSri || !expectedSri.startsWith("sha384-")) return true;
    if (!global.crypto || !global.crypto.subtle) return true;
    var digest = await global.crypto.subtle.digest("SHA-384", buf);
    var bytes = new Uint8Array(digest);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return ("sha384-" + btoa(bin)) === expectedSri;
  }

  async function loadVerifiedFonts() {
    var anyFallback = false;
    var loaded = [];
    for (var i = 0; i < FONT_ENTRIES.length; i++) {
      var entry = FONT_ENTRIES[i];
      var ok = false;
      if (state.edgeOrigin && typeof FontFace === "function") {
        var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 3000) : null;
        try {
          var res = await fetch(state.edgeOrigin + "/" + entry.relUrl, {
            mode: "cors",
            credentials: "omit",
            signal: ctrl ? ctrl.signal : undefined
          });
          if (timer) clearTimeout(timer);
          if (res.ok) {
            var buf = await res.arrayBuffer();
            if (await verifySha384(buf, entry.sri)) {
              var face = new FontFace(entry.family, buf, {
                weight: entry.weightRange,
                style: entry.style,
                display: "swap"
              });
              await face.load();
              document.fonts.add(face);
              loaded.push(entry.family + " [WOFF2+SRI_OK]");
              ok = true;
            }
          }
        } catch (_) {
          if (timer) clearTimeout(timer);
        }
      }
      if (!ok) {
        anyFallback = true;
        loaded.push(entry.family + " [B64_FALLBACK]");
      }
    }
    if (anyFallback) {
      await injectFallbackCss();
      state.fontMode = "INLINE_WOFF2_RAM_FAILOVER";
    } else {
      state.fontMode = "EDGE_WOFF2_SRI_SHA384";
    }
    state.loadedFonts = loaded;
    document.documentElement.style.setProperty("--font-ui-primary", "'" + PRIMARY_FAMILY + "', system-ui, sans-serif");
    document.documentElement.style.setProperty("--font-ui-telemetry", "'" + BAKED_FAMILY + "', ui-monospace, monospace");
    updateHud();
  }

  function persistState() {
    try {
      global.localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify({
        nodeId: state.nodeId,
        lastSeen: Date.now(),
        profile: state.profile,
        edgeOrigin: state.edgeOrigin,
        fontMode: state.fontMode
      }));
    } catch (_) {}
  }

  function sendTelemetry(eventType, payload) {
    var targetBase = (cssConfig.beaconOrigin || state.edgeOrigin || "").replace(/\/+$/, "");
    if (!targetBase || isReadOnlyCdn(targetBase)) return Promise.resolve(false);
    var endpoint = targetBase + "/api/beacon";
    var body = JSON.stringify({
      nodeId: state.nodeId,
      version: VERSION,
      eventType: eventType,
      fontMode: state.fontMode,
      hostUrl: global.location.href,
      viewport: global.innerWidth + "x" + global.innerHeight,
      ts: Date.now(),
      payload: payload || {}
    });
    state.eventsSent += 1;
    updateHud();
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: "application/json" });
        if (navigator.sendBeacon(endpoint, blob)) return Promise.resolve(true);
      }
    } catch (_) {}
    return fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: body
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }

  function initCrossTabBus() {
    if (typeof global.BroadcastChannel === "function") {
      try {
        bus = new BroadcastChannel(CHANNEL_NAME);
        bus.onmessage = function (ev) {
          if (!ev || !ev.data || ev.data.from === state.nodeId) return;
          state.peerMessages.unshift({
            from: ev.data.from,
            type: ev.data.type,
            ts: new Date().toLocaleTimeString()
          });
          if (state.peerMessages.length > 10) state.peerMessages.pop();
          updateHud();
        };
      } catch (_) {}
    }
  }

  function broadcastToTabs(type, data) {
    if (bus) {
      try { bus.postMessage({ from: state.nodeId, type: type, data: data, ts: Date.now() }); } catch (_) {}
    }
  }

  function mountShadowHud() {
    if (hudElements || !document.body) return;
    var host = document.createElement("div");
    host.id = "mesh-resilient-shadow-host";
    var shadow = host.attachShadow({ mode: "open" });

    var style = document.createElement("style");
    style.textContent = [
      ":host { all: initial; }",
      ".panel {",
      "  position: fixed; right: 16px; bottom: 16px; width: 370px;",
      "  background: rgba(11, 15, 22, 0.96); color: #e6edf3;",
      "  border: 1px solid rgba(0, 229, 160, 0.48); border-radius: 12px;",
      "  font-family: '" + BAKED_FAMILY + "', '" + PRIMARY_FAMILY + "', ui-monospace, sans-serif;",
      "  font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1, 'case' 1;",
      "  font-size: 12px; line-height: 1.5; padding: 14px; box-sizing: border-box;",
      "  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.6); pointer-events: auto;",
      "  display: none; backdrop-filter: blur(10px);",
      "}",
      ".panel.visible { display: block; }",
      ".hdr { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.12); padding-bottom: 6px; }",
      ".title { color: #00e5a0; font-weight: 700; letter-spacing: 0.4px; }",
      ".btn { background: rgba(0, 229, 160, 0.14); color: #00e5a0; border: 1px solid rgba(0, 229, 160, 0.4); border-radius: 5px; padding: 3px 8px; cursor: pointer; font-family: inherit; font-size: 11px; }",
      ".btn:hover { background: rgba(0, 229, 160, 0.28); }",
      ".kv { margin: 3px 0; word-break: break-all; }",
      ".k { color: #8b949e; }",
      ".clk { font-size: 16px; color: #22d3ee; margin: 6px 0; letter-spacing: 0.5px; }",
      ".actions { display: flex; gap: 6px; margin-top: 10px; flex-wrap: wrap; }",
      ".log { margin-top: 8px; max-height: 85px; overflow-y: auto; background: rgba(0,0,0,0.38); padding: 6px; border-radius: 5px; font-size: 11px; color: #9ecbff; }"
    ].join("\n");

    var panel = document.createElement("div");
    panel.className = "panel";
    panel.innerHTML = [
      '<div class="hdr"><span class="title">EXOCORTEX MESH // ' + VERSION + '</span><button class="btn" id="close-btn">ESC</button></div>',
      '<div class="clk" id="v-clk">00:00:00.000 | TNUM BAKED</div>',
      '<div class="kv"><span class="k">NODE:</span> <span id="v-node"></span></div>',
      '<div class="kv"><span class="k">FONT:</span> <span id="v-font"></span></div>',
      '<div class="kv"><span class="k">PROFILE:</span> <span id="v-profile"></span></div>',
      '<div class="kv"><span class="k">EDGE:</span> <span id="v-edge"></span></div>',
      '<div class="kv"><span class="k">BEACONS:</span> <span id="v-beacons">0</span></div>',
      '<div class="actions">',
      '  <button class="btn" id="ping-btn">PING EDGE</button>',
      '  <button class="btn" id="sync-btn">SYNC TABS</button>',
      '  <button class="btn" id="apply-btn">APPLY FONT</button>',
      '</div>',
      '<div class="log" id="v-log">Alt+Shift+M przełącza HUD.</div>'
    ].join("");

    shadow.appendChild(style);
    shadow.appendChild(panel);
    document.body.appendChild(host);

    hudElements = {
      panel: panel,
      vClk: shadow.getElementById("v-clk"),
      vNode: shadow.getElementById("v-node"),
      vFont: shadow.getElementById("v-font"),
      vProfile: shadow.getElementById("v-profile"),
      vEdge: shadow.getElementById("v-edge"),
      vBeacons: shadow.getElementById("v-beacons"),
      vLog: shadow.getElementById("v-log")
    };

    shadow.getElementById("close-btn").addEventListener("click", function () { toggleHud(false); });
    shadow.getElementById("ping-btn").addEventListener("click", function () {
      sendTelemetry("manual_ping", { trigger: "hud" }).then(function (ok) {
        hudElements.vLog.textContent = "[" + new Date().toLocaleTimeString() + "] " + (ok ? "Beacon OK" : "Beacon FAIL");
      });
    });
    shadow.getElementById("sync-btn").addEventListener("click", function () {
      broadcastToTabs("sync_ping", { url: global.location.href });
      hudElements.vLog.textContent = "[" + new Date().toLocaleTimeString() + "] Broadcast wysłany.";
    });
    shadow.getElementById("apply-btn").addEventListener("click", function () {
      document.body.style.fontFamily = "'" + PRIMARY_FAMILY + "', system-ui, sans-serif";
      hudElements.vLog.textContent = "[" + new Date().toLocaleTimeString() + "] Narzucono " + PRIMARY_FAMILY + " na hosta.";
    });

    setInterval(function () {
      if (hudElements && hudElements.panel.classList.contains("visible")) {
        var d = new Date();
        hudElements.vClk.textContent = d.toISOString().slice(11, 23) + " | " + (100000 + Math.random() * 899999).toFixed(2);
      }
    }, 90);
    updateHud();
  }

  function updateHud() {
    if (!hudElements) return;
    hudElements.vNode.textContent = state.nodeId;
    hudElements.vFont.textContent = state.fontMode + " (" + PRIMARY_FAMILY + ")";
    hudElements.vProfile.textContent = state.profile + " (" + state.country + ")";
    hudElements.vEdge.textContent = state.edgeOrigin || "OFFLINE_CACHE";
    hudElements.vBeacons.textContent = String(state.eventsSent);
    if (state.peerMessages.length > 0) {
      var last = state.peerMessages[0];
      hudElements.vLog.textContent = "[" + last.ts + "] PEER " + last.from + ": " + last.type;
    }
  }

  function toggleHud(forceState) {
    mountShadowHud();
    if (!hudElements) return;
    var show = typeof forceState === "boolean" ? forceState : !hudElements.panel.classList.contains("visible");
    hudElements.panel.classList.toggle("visible", show);
    updateHud();
  }

  global.addEventListener("keydown", function (e) {
    if (e.altKey && e.shiftKey && (e.key === "M" || e.key === "m")) {
      e.preventDefault();
      toggleHud();
    } else if (e.key === "Escape" && hudElements && hudElements.panel.classList.contains("visible")) {
      toggleHud(false);
    }
  });

  var api = {
    version: VERSION,
    primaryFamily: PRIMARY_FAMILY,
    telemetryFamily: BAKED_FAMILY,
    getState: function () { return Object.assign({}, state); },
    toggleHUD: toggleHud,
    sendTelemetry: sendTelemetry,
    broadcast: broadcastToTabs,
    injectFallbackCss: injectFallbackCss,
    clearLocalCache: function () {
      try {
        global.localStorage.removeItem(STORAGE_CODE_KEY);
        global.localStorage.removeItem(STORAGE_STATE_KEY);
      } catch (_) {}
    }
  };

  global.__MESH_RESILIENT_INSTANCE__ = api;
  global.MeshResilient = api;

  initCrossTabBus();
  loadVerifiedFonts().then(function () {
    persistState();
    sendTelemetry("boot_init", { fontMode: state.fontMode, loaded: state.loadedFonts });
  });
})(typeof window !== "undefined" ? window : globalThis);
