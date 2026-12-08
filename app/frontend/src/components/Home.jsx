import React, { memo, useCallback, useEffect, useState } from "react";
import { MessageSquare, Image, AudioLines, Mic, Box, ArrowUpRight, Search } from "lucide-react";
import { getBackendStatus, getLlmStatus, listGeneratedOutputs } from "../services/api";

const cleanModelName = (name) => String(name || "").split(/[\\/]/).pop().replace(/\.(safetensors|gguf|ckpt|bin)$/i, "");

const MOD_KEY = /Mac|iPhone|iPad/.test(typeof navigator === "undefined" ? "" : navigator.platform) ? "\u2318 K" : "Ctrl K";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 5) return "Still up";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatGb(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n.toFixed(1) : "0";
}

function Meter({ label, used, total }) {
  const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0;
  const tone = pct >= 90 ? "hot" : pct >= 75 ? "warm" : "";
  return (
    <div className="home-meter">
      <div className="home-meter-row">
        <span>{label}</span>
        <span>{formatGb(used)} of {formatGb(total)} GB</span>
      </div>
      <div className="home-meter-bar" role="progressbar" aria-label={`${label} in use`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <i className={tone} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function chatLabel(conv) {
  const title = conv.title || "";
  if (title && !title.endsWith("...")) return title;
  const first = (conv.messages || []).find((m) => m.role === "user");
  const content = Array.isArray(first?.content) ? first.content.find((part) => part.type === "text")?.text : first?.content;
  const text = typeof content === "string" ? content.trim().split("\n")[0] : "";
  return text || title.slice(0, -3) || "Untitled chat";
}

function Home({ active, setActiveTab, onNewChat, conversations, setActiveConversationId, specs, telemetry, onOpenPalette }) {
  const [loaded, setLoaded] = useState({ image: null, text: null });
  const [outputs, setOutputs] = useState([]);

  const refreshLoaded = useCallback(async () => {
    const [image, text] = await Promise.all([getBackendStatus().catch(() => null), getLlmStatus().catch(() => null)]);
    setLoaded({
      image: image?.ready ? cleanModelName(image.settings?.model) || "Image model" : null,
      text: text?.ready ? cleanModelName(text.settings?.model) || "Chat model" : null,
    });
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    refreshLoaded();
    listGeneratedOutputs().then((items) => {
      setOutputs([...items].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || ""))).slice(0, 8));
    });
    const timer = setInterval(refreshLoaded, 4000);
    return () => clearInterval(timer);
  }, [active, refreshLoaded]);

  const device = specs?.gpu_name && !specs.gpu_name.startsWith("Loading") ? specs.gpu_name : specs?.cpu_name || "this computer";
  const ramUsed = Number(telemetry?.ram_used_gb) || 0;
  const ramTotal = Number(telemetry?.ram_total_gb || specs?.ram_total_gb) || 0;
  const vramTotal = Number(telemetry?.vram_total_gb) || 0;
  const vramUsed = Number(telemetry?.vram_used_gb) || 0;

  const recentChats = [...(conversations || [])]
    .sort((a, b) => (Number(b.updatedAt || b.createdAt) || 0) - (Number(a.updatedAt || a.createdAt) || 0))
    .slice(0, 4);

  const openChat = (id) => {
    setActiveConversationId(id);
    setActiveTab("chat");
  };

  const tiles = [
    {
      id: "chat", cls: "tile-chat", Icon: MessageSquare, title: "Talk it through",
      body: "Chat with a language model that runs on this machine. Attach files, search the web, keep the history.",
      status: loaded.text, idle: "Pick a model to start", action: "Open chat", go: onNewChat,
    },
    {
      id: "images", cls: "tile-images", Icon: Image, title: "Make an image",
      body: "Describe a scene and Stable Diffusion draws it on your own GPU.",
      status: loaded.image, idle: "No image model loaded", action: "Open Images", go: () => setActiveTab("generator"),
    },
    {
      id: "voice", cls: "tile-voice", Icon: AudioLines, title: "Read it aloud",
      body: "Turn any text into natural speech.", status: null, idle: "Kokoro voices, offline", action: "Open Voice", go: () => setActiveTab("tts"),
    },
    {
      id: "listen", cls: "tile-listen", Icon: Mic, title: "Write down speech",
      body: "Drop in a recording and get the transcript.", status: null, idle: "Whisper, offline", action: "Open Transcribe", go: () => setActiveTab("speech"),
    },
  ];

  const loadedList = [
    loaded.text && { kind: "Chat", name: loaded.text },
    loaded.image && { kind: "Image", name: loaded.image },
  ].filter(Boolean);

  return (
    <div className="home" data-active={active ? "true" : "false"}>
      <div className="home-inner">
        <header className="home-hero">
          <div>
            <h1 className="home-title">{greeting()}. What are we making?</h1>
            <p className="home-sub">Everything here runs on {device}. Your prompts, files and results stay on this computer.</p>
          </div>
          <button type="button" className="home-search" onClick={onOpenPalette}>
            <Search size={16} aria-hidden="true" />
            <span>Search or jump to</span>
            <kbd>{MOD_KEY}</kbd>
          </button>
        </header>

        <section className="home-tiles" aria-label="Tools">
          {tiles.map(({ id, cls, Icon, title, body, status, idle, action, go }) => (
            <button key={id} type="button" className={`home-tile ${cls}`} onClick={go}>
              <span className="home-tile-icon"><Icon size={24} aria-hidden="true" /></span>
              <span className="home-tile-title">{title}</span>
              <span className="home-tile-body">{body}</span>
              <span className="home-tile-foot">
                <span className={`home-tile-status ${status ? "on" : ""}`}>
                  <i aria-hidden="true" />
                  {status || idle}
                </span>
                <span className="home-tile-go" aria-label={action}><ArrowUpRight size={18} aria-hidden="true" /></span>
              </span>
            </button>
          ))}
        </section>

        <div className="home-columns">
          <section className="home-card home-gallery" aria-labelledby="home-recent-images">
            <div className="home-card-head">
              <h2 id="home-recent-images">Recent images</h2>
              {outputs.length > 0 && <button type="button" className="home-link" onClick={() => setActiveTab("generator")}>Open gallery</button>}
            </div>
            {outputs.length === 0 ? (
              <div className="home-empty">
                <p>Images you make will collect here.</p>
                <button type="button" className="m3-btn m3-btn-filled" onClick={() => setActiveTab("generator")}>Make your first image</button>
              </div>
            ) : (
              <div className="home-thumbs">
                {outputs.map((item) => (
                  <button
                    key={item.image}
                    type="button"
                    className="home-thumb"
                    onClick={() => setActiveTab("generator")}
                    title={item.prompt || item.image}
                  >
                    <img src={`/api/output-file?filename=${encodeURIComponent(item.image)}`} alt={item.prompt || "Generated image"} loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </section>

          <aside className="home-side">
            <section className="home-card" aria-labelledby="home-machine">
              <div className="home-card-head"><h2 id="home-machine">This computer</h2></div>
              <p className="home-device">{device}</p>
              <Meter label="Memory" used={ramUsed} total={ramTotal} />
              {vramTotal > 0 && <Meter label="Graphics memory" used={vramUsed} total={vramTotal} />}
              <p className="home-hint">Only one large model runs at a time, so memory stays free for generating.</p>
            </section>

            <section className="home-card" aria-labelledby="home-loaded">
              <div className="home-card-head">
                <h2 id="home-loaded">Loaded now</h2>
                <button type="button" className="home-link" onClick={() => setActiveTab("models")}><Box size={14} aria-hidden="true" /> Models</button>
              </div>
              {loadedList.length === 0 ? (
                <p className="home-muted">Nothing is loaded. A model loads the first time you use it.</p>
              ) : (
                <ul className="home-loaded-list">
                  {loadedList.map((m) => (
                    <li key={m.kind}><span className="home-loaded-kind">{m.kind}</span><span className="home-loaded-name" title={m.name}>{m.name}</span></li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>

        {recentChats.length > 0 && (
          <section className="home-card home-chats" aria-labelledby="home-continue">
            <div className="home-card-head"><h2 id="home-continue">Pick up where you left off</h2></div>
            <ul className="home-chat-list">
              {recentChats.map((conv) => (
                <li key={conv.id}>
                  <button type="button" onClick={() => openChat(conv.id)}>
                    <MessageSquare size={16} aria-hidden="true" />
                    <span>{chatLabel(conv)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

export default memo(Home);
