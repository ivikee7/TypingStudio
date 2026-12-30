/* TypingStudio — Serverless Real-Time P2P 1v1 Live Racing (WebRTC via PeerJS, lazy-loaded) */
window.KP = window.KP || {};

KP.Multiplayer = (function () {
  const PEERJS_CDN = "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js";
  let peer = null;
  let conn = null;
  let role = null; // host | guest
  let roomCode = "";
  let handlers = {};

  function loadPeerJS() {
    if (window.Peer) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = PEERJS_CDN;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Could not load P2P engine (check internet connection)."));
      document.head.appendChild(s);
    });
  }

  function makeCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    for (let i = 0; i < 5; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function peerIdFor(code) {
    return `typingstudio-live-${String(code).toUpperCase().trim()}`;
  }

  function bindConn(c) {
    conn = c;
    c.on("open", () => {
      handlers.onConnected && handlers.onConnected({ role, roomCode });
    });
    c.on("data", (msg) => {
      if (msg && handlers.onMessage) handlers.onMessage(msg);
    });
    c.on("close", () => {
      conn = null;
      handlers.onDisconnected && handlers.onDisconnected();
    });
    c.on("error", (err) => {
      handlers.onError && handlers.onError(err?.message || "Connection error");
    });
  }

  async function hostRoom(cbs = {}) {
    disconnect();
    handlers = cbs;
    role = "host";
    roomCode = makeCode();
    await loadPeerJS();

    return new Promise((resolve, reject) => {
      peer = new window.Peer(peerIdFor(roomCode));
      peer.on("open", () => {
        handlers.onWaiting && handlers.onWaiting({ roomCode });
        resolve({ roomCode, url: `${location.origin}${location.pathname}#room=${roomCode}` });
      });
      peer.on("connection", (incoming) => {
        if (conn) {
          incoming.close();
          return;
        }
        bindConn(incoming);
      });
      peer.on("error", (err) => {
        handlers.onError && handlers.onError(err?.message || "Room creation failed");
        reject(err);
      });
    });
  }

  async function joinRoom(code, cbs = {}) {
    disconnect();
    handlers = cbs;
    role = "guest";
    roomCode = String(code || "").toUpperCase().trim();
    if (!roomCode) throw new Error("Enter a valid 5-character room code.");
    await loadPeerJS();

    return new Promise((resolve, reject) => {
      peer = new window.Peer();
      peer.on("open", () => {
        const c = peer.connect(peerIdFor(roomCode), { reliable: true });
        bindConn(c);
        c.on("open", () => resolve({ roomCode }));
      });
      peer.on("error", (err) => {
        handlers.onError && handlers.onError(err?.message || "Could not join room. Check the code.");
        reject(err);
      });
    });
  }

  function send(msg) {
    if (conn && conn.open) {
      try { conn.send(msg); } catch {}
    }
  }

  function disconnect() {
    if (conn) {
      try { conn.close(); } catch {}
      conn = null;
    }
    if (peer) {
      try { peer.destroy(); } catch {}
      peer = null;
    }
    role = null;
    roomCode = "";
  }

  function getStatus() {
    return { connected: !!(conn && conn.open), role, roomCode };
  }

  return {
    hostRoom,
    joinRoom,
    send,
    disconnect,
    getStatus
  };
})();
