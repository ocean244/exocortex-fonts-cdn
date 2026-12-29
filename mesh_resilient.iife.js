(function (global) {
  "use strict";
  if (global.__MESH_RESILIENT_INSTANCE__) return;

  var VERSION = "3.1.0-woff2-verified";
  var STORAGE_CODE_KEY = "__mesh_resilient_cached_js__";
  var STORAGE_STATE_KEY = "__mesh_resilient_state__";
  var CHANNEL_NAME = "mesh_resilient_sync_bus";
  var PRIMARY_FAMILY = "Exocortex UI";
  var BAKED_FAMILY = "Exocortex UI Telemetry";
  var FONT_ENTRIES = [{"family": "Exocortex UI", "weightRange": "400 450", "style": "normal", "relUrl": "fonts/exocortex-ui-hardened.e20efc79c1.woff2", "sri": "sha384-EXFMo4d1TNEeO7ilHT5HXWNwWnrlX7UasP1lJRg0cqaTcMpBUDxqcTyhYrtFcGpp"}, {"family": "Exocortex UI Telemetry", "weightRange": "400 450", "style": "normal", "relUrl": "fonts/exocortex-ui-telemetry.7e2fb6a802.woff2", "sri": "sha384-Zfn4mX4LfeSoe9TxM9jrLEE5VOfoKTULcUE64KlsNpEcwj87KCOEtPPrHLKwVzTc"}];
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

  function detectOriginUrl() {
    try {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        if (scripts[i].src && scripts[i].src.indexOf("mesh_resilient.iife.js") !== -1) {
          return new URL(scripts[i].src).origin;
        }
      }
    } catch (_) {}
    return "";
  }

  var cssConfig = parseCssConfig();
  var edgeOrigin = cssConfig.edgeOrigin || detectOriginUrl();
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
    if (!state.edgeOrigin) return Promise.resolve(false);
    var endpoint = state.edgeOrigin + "/api/beacon";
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
