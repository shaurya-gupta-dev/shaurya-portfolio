import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bot,
  Check,
  Cpu,
  Database,
  Layers,
  MapPin,
  Play,
  RotateCw,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type PlaygroundType =
  | "buywise"
  | "llm-router"
  | "aegis-llm"
  | "ira"
  | "atlas"
  | "semantic-memory";

export interface ProjectPlaygroundProps {
  type: PlaygroundType;
  compact?: boolean;
}

/* -------------------------------------------------------------------------- */
/* 1. TRUTHBUY SIMULATOR                                                      */
/* -------------------------------------------------------------------------- */

interface TruthBuyPreset {
  id: string;
  label: string;
  url: string;
  score: number;
  verdict: "BUY" | "WAIT FOR DROP" | "COMPARE";
  noiseFiltered: string;
  priceSignal: string;
  pros: string[];
  caveat: string;
}

const TRUTHBUY_PRESETS: TruthBuyPreset[] = [
  {
    id: "keyboard",
    label: "Keychron K2 Pro",
    url: "https://store.example/keychron-k2-pro-qmk",
    score: 91,
    verdict: "BUY",
    noiseFiltered: "18% promo/bot reviews removed",
    priceSignal: "6% below 90-day median",
    pros: ["QMK/VIA firmware verified", "Hot-swap PCB & PBT keycaps"],
    caveat: "Tall front chin without wrist rest",
  },
  {
    id: "headphones",
    label: "Sony WH-1000XM5",
    url: "https://store.example/sony-wh1000xm5-anc",
    score: 84,
    verdict: "WAIT FOR DROP",
    noiseFiltered: "24% incentive reviews filtered",
    priceSignal: "11% above historical sale floor",
    pros: ["Class-leading mid-band ANC", "Multipoint + 30h real battery"],
    caveat: "Non-folding hinge & higher current price",
  },
  {
    id: "monitor",
    label: "LG 27\" 240Hz OLED",
    url: "https://store.example/lg-ultragear-27gs95qe",
    score: 88,
    verdict: "COMPARE",
    noiseFiltered: "14% duplicate listings merged",
    priceSignal: "Fair market pricing",
    pros: ["0.03ms GtG & true infinite contrast", "240Hz calibrated sRGB mode"],
    caveat: "Subpixel text fringing for pure IDE work",
  },
];

const TRUTHBUY_STEPS = [
  "Extracting specs & price delta",
  "De-noising review sentiment",
  "Scoring verdict & signal",
];

function TruthBuySimulator({ compact }: { compact?: boolean }) {
  const [presetId, setPresetId] = useState<string>(TRUTHBUY_PRESETS[0].id);
  const [urlInput, setUrlInput] = useState<string>(TRUTHBUY_PRESETS[0].url);
  const [step, setStep] = useState<number>(3);
  const [running, setRunning] = useState<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const activePreset = useMemo(() => {
    const byId = TRUTHBUY_PRESETS.find((p) => p.id === presetId);
    if (byId) return byId;
    return TRUTHBUY_PRESETS[0];
  }, [presetId]);

  const runAnalysis = (targetPreset?: TruthBuyPreset) => {
    clearTimers();
    if (targetPreset) {
      setPresetId(targetPreset.id);
      setUrlInput(targetPreset.url);
    }
    setRunning(true);
    setStep(0);

    timersRef.current.push(
      window.setTimeout(() => setStep(1), 320),
      window.setTimeout(() => setStep(2), 680),
      window.setTimeout(() => {
        setStep(3);
        setRunning(false);
      }, 1050)
    );
  };

  return (
    <div className="space-y-3.5">
      {/* Preset Pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {TRUTHBUY_PRESETS.map((preset) => {
            const active = preset.id === presetId;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => runAnalysis(preset)}
                className={cn(
                  "mono rounded-md border px-2.5 py-1 text-[11px] transition-colors",
                  active
                    ? "border-white/50 bg-white/10 text-white"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
        <span className="mono text-[10px] uppercase tracking-wider text-zinc-500">
          BuyWise Pipeline
        </span>
      </div>

      {/* URL + Analyze Action */}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          aria-label="Product URL to analyze"
          className="mono flex-1 rounded-lg border border-white/[0.09] bg-black px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:border-white/50 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => runAnalysis()}
          disabled={running}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/45 bg-white/10 px-3.5 py-2 mono text-xs font-medium text-white hover:bg-white/20 disabled:opacity-60 transition-colors shrink-0"
        >
          {running ? (
            <>
              <RotateCw className="h-3.5 w-3.5 animate-spin" />
              Analyzing
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Analyze
            </>
          )}
        </button>
      </div>

      {/* Multi-step pipeline progress */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {TRUTHBUY_STEPS.map((label, idx) => {
          const done = step > idx;
          const active = running && step === idx;
          return (
            <div
              key={label}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[11px] transition-colors",
                done
                  ? "border-white/30 bg-white/[0.06] text-white"
                  : active
                    ? "border-white/50 bg-zinc-900 text-white"
                    : "border-white/[0.06] bg-[#0a0b0f] text-zinc-500"
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border mono text-[9px]",
                  done
                    ? "border-white bg-white/15 text-white"
                    : active
                      ? "border-white text-white"
                      : "border-white/15 text-zinc-500"
                )}
              >
                {done ? <Check className="h-2.5 w-2.5" /> : idx + 1}
              </span>
              <span className="truncate">{label}</span>
            </div>
          );
        })}
      </div>

      {/* Result Verdict Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activePreset.id}-${step === 3 ? "ready" : "loading"}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg border border-white/[0.08] bg-[#090a0f] p-3.5"
        >
          {step < 3 ? (
            <div className="flex items-center justify-between py-3 mono text-xs text-zinc-400">
              <span>Running {TRUTHBUY_STEPS[step]?.toLowerCase()}...</span>
              <span className="text-white">{Math.round(((step + 1) / 3) * 100)}%</span>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="mono text-lg font-semibold text-white">
                    {activePreset.score}
                    <span className="text-xs text-zinc-500">/100</span>
                  </span>
                  <span
                    className={cn(
                      "mono rounded border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      activePreset.verdict === "BUY"
                        ? "border-white/30 bg-white/[0.08] text-zinc-200"
                        : activePreset.verdict === "WAIT FOR DROP"
                          ? "border-white/40 bg-white/10 text-white"
                          : "border-white/20 bg-white/[0.06] text-white"
                    )}
                  >
                    Verdict: {activePreset.verdict}
                  </span>
                </div>
                <span className="mono text-[10.5px] text-zinc-400">
                  {activePreset.noiseFiltered}
                </span>
              </div>

              {!compact && (
                <div className="mono text-[11px] text-zinc-200">
                  Price telemetry: {activePreset.priceSignal}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-zinc-300">
                  <span className="mono text-[10px] uppercase tracking-wider text-white block mb-0.5">
                    Verified Signal
                  </span>
                  {activePreset.pros[0]}
                </div>
                <div className="rounded border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-zinc-400">
                  <span className="mono text-[10px] uppercase tracking-wider text-white block mb-0.5">
                    Watch-out
                  </span>
                  {activePreset.caveat}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. LLM ROUTER SIMULATOR                                                    */
/* -------------------------------------------------------------------------- */

type RouterPriority = "latency" | "reasoning" | "cost";

interface ProviderRoute {
  id: "deepseek" | "openai" | "local-hf";
  name: string;
  model: string;
  ttftMs: number;
  costPer1k: string;
  tier: string;
}

const PROVIDERS: ProviderRoute[] = [
  {
    id: "local-hf",
    name: "Local HF",
    model: "Llama-3.1-8B-Instruct",
    ttftMs: 74,
    costPer1k: "$0.000",
    tier: "Edge / Fast",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    model: "DeepSeek-R1",
    ttftMs: 215,
    costPer1k: "$0.0014",
    tier: "Deep Reasoning",
  },
  {
    id: "openai",
    name: "OpenAI",
    model: "GPT-4o",
    ttftMs: 148,
    costPer1k: "$0.0050",
    tier: "Balanced Tools",
  },
];

const ROUTER_POLICIES: {
  id: RouterPriority;
  label: string;
  winnerId: ProviderRoute["id"];
  fallbackId: ProviderRoute["id"];
  reason: string;
}[] = [
  {
    id: "latency",
    label: "Low Latency",
    winnerId: "local-hf",
    fallbackId: "openai",
    reason: "Sub-80ms local GPU inference satisfies strict TTFT budget (<100ms).",
  },
  {
    id: "reasoning",
    label: "Reasoning",
    winnerId: "deepseek",
    fallbackId: "openai",
    reason: "Multi-step chain-of-thought required; routing to DeepSeek-R1.",
  },
  {
    id: "cost",
    label: "Cost Saver",
    winnerId: "local-hf",
    fallbackId: "deepseek",
    reason: "Zero-marginal-cost local weights preferred before external API.",
  },
];

const SAMPLE_PROMPTS = [
  "Trace race condition in FAISS index lock",
  "Summarize 40-line Kubernetes crash log",
  "Plan multi-tool agent verification step",
];

function LLMRouterSimulator({ compact }: { compact?: boolean }) {
  const instanceId = useId();
  const [priority, setPriority] = useState<RouterPriority>("reasoning");
  const [promptIdx, setPromptIdx] = useState<number>(0);
  const [dispatchCount, setDispatchCount] = useState<number>(1);
  const [dispatching, setDispatching] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const policy = useMemo(
    () => ROUTER_POLICIES.find((p) => p.id === priority) ?? ROUTER_POLICIES[0],
    [priority]
  );

  const handleDispatch = (nextPriority?: RouterPriority) => {
    if (nextPriority) setPriority(nextPriority);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setDispatching(true);
    timerRef.current = window.setTimeout(() => {
      setDispatching(false);
      setDispatchCount((c) => c + 1);
    }, 420);
  };

  const winner = PROVIDERS.find((p) => p.id === policy.winnerId)!;
  const fallback = PROVIDERS.find((p) => p.id === policy.fallbackId)!;

  return (
    <div className="space-y-3.5">
      {/* Priority Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-white/[0.08] bg-black p-1">
          {ROUTER_POLICIES.map((item) => {
            const active = item.id === priority;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleDispatch(item.id)}
                className={cn(
                  "relative rounded-md px-2.5 py-1 mono text-[11px] transition-colors",
                  active ? "text-black font-semibold" : "text-zinc-400 hover:text-zinc-200"
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`llm-router-policy-pill-${instanceId}`}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-white"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setPromptIdx((i) => (i + 1) % SAMPLE_PROMPTS.length);
            handleDispatch();
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/40 bg-white/10 px-3 py-1.5 mono text-[11px] font-medium text-white hover:bg-white/20 transition-colors"
        >
          <Play className="h-3 w-3" />
          Dispatch Prompt
        </button>
      </div>

      {/* Prompt Preview */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-black px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal className="h-3.5 w-3.5 text-white shrink-0" />
          <span className="mono text-[11px] text-zinc-300 truncate">
            &quot;{SAMPLE_PROMPTS[promptIdx]}&quot;
          </span>
        </div>
        <span className="mono text-[10px] text-zinc-500 shrink-0">req #{dispatchCount}</span>
      </div>

      {/* Provider Targets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {PROVIDERS.map((prov) => {
          const isWinner = prov.id === policy.winnerId;
          const isFallback = prov.id === policy.fallbackId;
          return (
            <div
              key={prov.id}
              className={cn(
                "rounded-lg border p-2.5 transition-all duration-200",
                isWinner
                  ? "border-white/60 bg-white/[0.08] "
                  : isFallback
                    ? "border-white/[0.12] bg-[#0c0d13]"
                    : "border-white/[0.06] bg-[#08090d] opacity-60"
              )}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-medium text-white">{prov.name}</span>
                <span
                  className={cn(
                    "mono rounded px-1.5 py-0.5 text-[9px] uppercase tracking-wider",
                    isWinner
                      ? "bg-white text-black font-semibold"
                      : isFallback
                        ? "bg-white/[0.06] text-zinc-300"
                        : "text-zinc-500"
                  )}
                >
                  {isWinner ? "Primary" : isFallback ? "Fallback" : "Standby"}
                </span>
              </div>
              <div className="mt-1 mono text-[10px] text-zinc-400 truncate">{prov.model}</div>
              <div className="mt-2 flex items-center justify-between mono text-[10px] text-zinc-300">
                <span>{prov.ttftMs}ms</span>
                <span className="text-zinc-200">{prov.costPer1k}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Simulated Route Log */}
      <div className="rounded-lg border border-white/[0.07] bg-black px-3 py-2.5 mono text-[11px] leading-relaxed">
        <div className="flex items-center justify-between text-zinc-400">
          <span>
            <span className="text-white">[ROUTE]</span>{" "}
            {dispatching ? "Evaluating policy..." : `${winner.name} (${winner.model})`}
          </span>
          <span className="text-white">
            {dispatching ? "..." : `200 OK · ${winner.ttftMs}ms`}
          </span>
        </div>
        {!compact && (
          <div className="mt-1 text-zinc-500">
            {policy.reason} Fallback armed: {fallback.model}.
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ATLAS GIS DISASTER SIMULATOR                                            */
/* -------------------------------------------------------------------------- */

type AtlasLayerId = "ndem" | "bhuvan" | "ndma";

interface AtlasMarker {
  id: string;
  layer: AtlasLayerId;
  title: string;
  agency: string;
  status: string;
  coords: string;
  detail: string;
  x: number;
  y: number;
}

const ATLAS_LAYERS: { id: AtlasLayerId; label: string; tag: string }[] = [
  { id: "ndem", label: "NDEM Flood Zones", tag: "Hydrology" },
  { id: "bhuvan", label: "Bhuvan Satellite", tag: "EO Swath" },
  { id: "ndma", label: "NDMA Shelters", tag: "Relief" },
];

const ATLAS_MARKERS: AtlasMarker[] = [
  {
    id: "m-ndem-1",
    layer: "ndem",
    title: "Lower Basin Overflow Alert",
    agency: "NDEM Feed",
    status: "Level 3 · Rising (+1.4m)",
    coords: "26.14°N, 91.73°E",
    detail: "Embankment sector B4 flagged for pre-emptive evacuation routing.",
    x: 118,
    y: 84,
  },
  {
    id: "m-bhuvan-1",
    layer: "bhuvan",
    title: "SAR Water Mask Anomaly",
    agency: "ISRO Bhuvan",
    status: "Swath Pass 04:12 IST",
    coords: "26.19°N, 91.81°E",
    detail: "Cloud-penetrating SAR pass detected 12.4 km² newly inundated terrain.",
    x: 196,
    y: 66,
  },
  {
    id: "m-ndma-1",
    layer: "ndma",
    title: "Relief Camp Alpha-07",
    agency: "NDMA Shelter",
    status: "Active · 340 / 500 cap",
    coords: "26.11°N, 91.68°E",
    detail: "High-ground staging hub with medical kit + clean corridor access.",
    x: 248,
    y: 118,
  },
  {
    id: "m-ndma-2",
    layer: "ndma",
    title: "Staging Hub Bravo-02",
    agency: "NDMA Shelter",
    status: "Standby · 0 / 280 cap",
    coords: "26.08°N, 91.76°E",
    detail: "Clear road ingress verified for rapid supply convoy dispatch.",
    x: 76,
    y: 126,
  },
];

function AtlasGisSimulator({ compact }: { compact?: boolean }) {
  const [activeLayer, setActiveLayer] = useState<AtlasLayerId>("ndem");
  const [selectedMarkerId, setSelectedMarkerId] = useState<string>("m-ndem-1");

  const handleLayerSelect = (layer: AtlasLayerId) => {
    setActiveLayer(layer);
    const firstInLayer = ATLAS_MARKERS.find((m) => m.layer === layer);
    if (firstInLayer) setSelectedMarkerId(firstInLayer.id);
  };

  const selectedMarker =
    ATLAS_MARKERS.find((m) => m.id === selectedMarkerId) ?? ATLAS_MARKERS[0];

  return (
    <div className="space-y-3">
      {/* Layer Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {ATLAS_LAYERS.map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => handleLayerSelect(layer.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 mono text-[11px] transition-colors",
                  active
                    ? "border-white/55 bg-white/10 text-white"
                    : "border-white/[0.08] bg-[#08090d] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                )}
              >
                <Layers className="h-3 w-3" />
                {layer.label}
              </button>
            );
          })}
        </div>
        <span className="mono text-[10px] uppercase tracking-wider text-zinc-500">
          SIH 2026 · OR-Tools &amp; GIS
        </span>
      </div>

      {/* Topographic Vector Map */}
      <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-black">
        <svg
          viewBox="0 0 320 160"
          className={cn("w-full block", compact ? "h-36" : "h-48")}
          role="img"
          aria-label="ATLAS GIS topographic disaster layer visualization"
        >
          {/* Topographic Elevation Contours (NO grid lines) */}
          <path
            d="M -10 38 C 60 22, 115 56, 185 34 C 245 16, 285 42, 330 28"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <path
            d="M -10 132 C 70 112, 140 144, 210 120 C 260 104, 295 130, 330 118"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
          <path
            d="M 28 156 C 72 95, 130 112, 178 72 C 222 36, 272 60, 315 24"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />

          {/* NDEM Flood Inundation Polygon */}
          <path
            d="M 65 92 C 95 62, 160 66, 198 84 C 220 94, 206 116, 164 114 C 120 112, 82 118, 65 92 Z"
            fill={
              activeLayer === "ndem"
                ? "rgba(245, 158, 11, 0.22)"
                : "rgba(245, 158, 11, 0.08)"
            }
            stroke={
              activeLayer === "ndem"
                ? "rgba(245, 158, 11, 0.7)"
                : "rgba(245, 158, 11, 0.22)"
            }
            strokeWidth="1.2"
          />

          {/* River Basin Channel */}
          <path
            d="M 0 102 C 64 88, 128 98, 188 78 C 238 62, 282 78, 320 66"
            fill="none"
            stroke="rgba(243, 239, 230, 0.26)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Bhuvan Satellite Swath Corridor */}
          <polygon
            points="145,0 245,0 210,160 110,160"
            fill={
              activeLayer === "bhuvan"
                ? "rgba(251, 191, 36, 0.14)"
                : "rgba(255, 255, 255, 0.02)"
            }
            stroke={
              activeLayer === "bhuvan"
                ? "rgba(251, 191, 36, 0.55)"
                : "rgba(255, 255, 255, 0.07)"
            }
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {/* Evacuation Corridor Vector when NDMA active */}
          <path
            d="M 118 84 Q 182 104 248 118"
            fill="none"
            stroke={
              activeLayer === "ndma"
                ? "rgba(52, 211, 153, 0.65)"
                : "rgba(255, 255, 255, 0.1)"
            }
            strokeDasharray="3 4"
            strokeWidth="1.25"
          />

          {/* Selectable Telemetry Markers */}
          {ATLAS_MARKERS.map((marker) => {
            const isSelected = marker.id === selectedMarker.id;
            const isLayerMatch = marker.layer === activeLayer;
            const fill =
              marker.layer === "ndma"
                ? "#34d399"
                : marker.layer === "bhuvan"
                  ? "#e4e4e7"
                  : "#ffffff";

            return (
              <g
                key={marker.id}
                transform={`translate(${marker.x}, ${marker.y})`}
                onClick={() => {
                  setSelectedMarkerId(marker.id);
                  setActiveLayer(marker.layer);
                }}
                className="cursor-pointer"
              >
                <circle
                  r={isSelected ? 12 : 9}
                  fill="transparent"
                />
                <circle
                  r={isSelected ? 7.5 : 5.5}
                  fill={isSelected ? "rgba(245,158,11,0.18)" : "rgba(7,7,9,0.7)"}
                  stroke={fill}
                  strokeOpacity={isSelected ? 1 : isLayerMatch ? 0.85 : 0.4}
                  strokeWidth={isSelected ? 1.8 : 1.1}
                />
                <circle
                  r={2.5}
                  fill={fill}
                  fillOpacity={isSelected || isLayerMatch ? 1 : 0.55}
                />
              </g>
            );
          })}
        </svg>

        <div className="pointer-events-none absolute top-2 right-2.5 rounded border border-white/[0.08] bg-black/85 px-2 py-0.5 mono text-[9.5px] text-zinc-400">
          {selectedMarker.coords}
        </div>
      </div>

      {/* Selected Marker Inspector */}
      <div className="rounded-lg border border-white/[0.08] bg-[#090a0f] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {selectedMarker.layer === "ndma" ? (
              <MapPin className="h-3.5 w-3.5 text-white" />
            ) : (
              <ShieldAlert className="h-3.5 w-3.5 text-white" />
            )}
            <span className="text-xs font-medium text-white">{selectedMarker.title}</span>
          </div>
          <span className="mono text-[10.5px] text-white">{selectedMarker.status}</span>
        </div>
        <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
          <span className="mono text-[10px] uppercase text-zinc-500 mr-1.5">
            [{selectedMarker.agency}]
          </span>
          {selectedMarker.detail}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. SEMANTIC MEMORY ENGINE (FAISS) SIMULATOR                                */
/* -------------------------------------------------------------------------- */

interface MemoryChunk {
  id: string;
  source: string;
  text: string;
  keywords: string[];
}

const MEMORY_CHUNKS: MemoryChunk[] = [
  {
    id: "mem-01",
    source: "faiss_index.py",
    text: "IndexFlatIP with L2-normalized 384d embeddings keeps sub-12ms cosine retrieval latency up to 100k chunks.",
    keywords: ["vector", "retrieval", "latency", "faiss", "cosine", "embeddings", "index", "search", "speed"],
  },
  {
    id: "mem-02",
    source: "memory_pool.c",
    text: "Explicit arena ownership prevents dangling pointer dereferences and double-free bugs across request lifetimes.",
    keywords: ["pointer", "safety", "c", "memory", "arena", "ownership", "dangling", "leak", "systems"],
  },
  {
    id: "mem-03",
    source: "eon_episodic.json",
    text: "Session episodic recall compacts tool outputs into timestamped vector nodes before writing long-term context.",
    keywords: ["agent", "episodic", "recall", "eon", "memory", "context", "session", "tool", "llm"],
  },
  {
    id: "mem-04",
    source: "voice_pipeline.py",
    text: "Porcupine wake-word detection gates Whisper STT transcription so idle audio never hits inference workers.",
    keywords: ["whisper", "speech", "voice", "porcupine", "audio", "tts", "wake", "latency"],
  },
  {
    id: "mem-05",
    source: "truthbuy_ranker.py",
    text: "Dense product spec vectors are re-ranked against verified buyer complaints to filter promotional review noise.",
    keywords: ["truthbuy", "reviews", "ranking", "embeddings", "product", "sentiment", "filter"],
  },
];

const MEMORY_QUERIES = [
  "vector retrieval latency",
  "pointer safety",
  "agent episodic recall",
];

function scoreSimilarity(query: string, chunk: MemoryChunk): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0.25;
  const tokens = q.split(/\s+/).filter(Boolean);
  const haystack = `${chunk.text} ${chunk.keywords.join(" ")} ${chunk.source}`.toLowerCase();

  let hits = 0;
  let partial = 0;
  for (const tok of tokens) {
    if (chunk.keywords.some((k) => k === tok)) {
      hits += 1.35;
    } else if (haystack.includes(tok)) {
      hits += 0.9;
    } else if (tok.length >= 3) {
      const prefix = tok.slice(0, 3);
      if (haystack.includes(prefix)) partial += 0.35;
    }
  }

  const raw = (hits + partial) / Math.max(1, tokens.length * 1.25);
  const clamped = Math.min(0.97, Math.max(0.14, 0.16 + raw * 0.78));
  return Number(clamped.toFixed(2));
}

function SemanticMemorySimulator({ compact }: { compact?: boolean }) {
  const [query, setQuery] = useState<string>(MEMORY_QUERIES[0]);

  const ranked = useMemo(() => {
    return MEMORY_CHUNKS.map((chunk) => ({
      chunk,
      score: scoreSimilarity(query, chunk),
    }))
      .sort((a, b) => b.score - a.score)
      .slice(0, compact ? 3 : 4);
  }, [query, compact]);

  return (
    <div className="space-y-3">
      {/* Query Bar */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAISS vector memory..."
          aria-label="Semantic memory search query"
          className="mono w-full rounded-lg border border-white/[0.09] bg-black py-2 pl-9 pr-24 text-xs text-white placeholder:text-zinc-600 focus:border-white/50 focus:outline-none"
        />
        <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 mono text-[10px] text-zinc-500">
          IndexFlatIP · 384d
        </span>
      </div>

      {/* Quick Query Chips */}
      <div className="flex flex-wrap gap-1.5">
        {MEMORY_QUERIES.map((q) => {
          const active = query.toLowerCase() === q.toLowerCase();
          return (
            <button
              key={q}
              type="button"
              onClick={() => setQuery(q)}
              className={cn(
                "mono rounded-md border px-2 py-0.5 text-[10.5px] transition-colors",
                active
                  ? "border-white/50 bg-white/10 text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
              )}
            >
              {q}
            </button>
          );
        })}
      </div>

      {/* Ranked Memory Chunks */}
      <div className="space-y-2">
        {ranked.map(({ chunk, score }, idx) => {
          const pct = Math.round(score * 100);
          const isTop = idx === 0;
          return (
            <motion.div
              layout
              key={chunk.id}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className={cn(
                "rounded-lg border px-3 py-2.5 transition-colors",
                isTop
                  ? "border-white/45 bg-white/[0.06]"
                  : "border-white/[0.07] bg-[#090a0f]"
              )}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <Database
                    className={cn("h-3 w-3 shrink-0", isTop ? "text-white" : "text-zinc-500")}
                  />
                  <span className="mono text-[10.5px] text-zinc-400 truncate">
                    {chunk.source}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-white transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span
                    className={cn(
                      "mono text-[11px] font-medium tabular-nums",
                      isTop ? "text-white" : "text-zinc-400"
                    )}
                  >
                    {score.toFixed(2)}
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                {chunk.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. EON AGENT LOOP INSPECTOR                                                */
/* -------------------------------------------------------------------------- */

interface EonTask {
  id: string;
  label: string;
  stages: {
    stage: "Supervisor" | "Worker Nodes" | "Vision / UI / Browser" | "Reflect + 3-Tier Mem";
    summary: string;
    payload: string;
  }[];
}

const EON_TASKS: EonTask[] = [
  {
    id: "pc-workflow",
    label: "Automate Research + UI",
    stages: [
      {
        stage: "Supervisor",
        summary: "LangGraph Supervisor classified multi-domain desktop goal",
        payload: '{ route: ["Research", "Vision", "Browser", "UI"], graph_nodes: 9 }',
      },
      {
        stage: "Worker Nodes",
        summary: "Research & System nodes pulled workspace state + docs",
        payload: '{ research: "synthesized_brief", system: "target_window_ready" }',
      },
      {
        stage: "Vision / UI / Browser",
        summary: "mss + Gemini grounded screen UI; Playwright & PyAutoGUI acted",
        payload: '{ vision: "mss+gemini", browser: "playwright", ui: "pyautogui" }',
      },
      {
        stage: "Reflect + 3-Tier Mem",
        summary: "Reflection verified state & committed to 3-tier memory",
        payload: '{ reflection: "PASS", memory_tiers: ["working", "episodic", "semantic"] }',
      },
    ],
  },
  {
    id: "personal-ops",
    label: "Personal Node + Memory",
    stages: [
      {
        stage: "Supervisor",
        summary: "Routed personal workflow across Personal & System nodes",
        payload: '{ route: ["Personal", "System", "Reflection"], mode: "stateful" }',
      },
      {
        stage: "Worker Nodes",
        summary: "Fetched user preferences + contextual history from tier-2 store",
        payload: '{ personal_ctx: "loaded", system_checks: "clean" }',
      },
      {
        stage: "Vision / UI / Browser",
        summary: "Executed headless Playwright check + confirmed screen state",
        payload: '{ browser_step: "verified", mss_snapshot: "clean" }',
      },
      {
        stage: "Reflect + 3-Tier Mem",
        summary: "Reflection loop approved response & updated episodic memory",
        payload: '{ reflection: "PASS", persisted_tier: "3-tier-hybrid" }',
      },
    ],
  },
];

function EonAgentSimulator({ compact }: { compact?: boolean }) {
  const [taskIdx, setTaskIdx] = useState<number>(0);
  const [stageIdx, setStageIdx] = useState<number>(0);
  const [autoRunning, setAutoRunning] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const task = EON_TASKS[taskIdx];
  const currentStage = task.stages[stageIdx];

  const handleRunCycle = (nextTaskIdx?: number) => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (typeof nextTaskIdx === "number") setTaskIdx(nextTaskIdx);
    setStageIdx(0);
    setAutoRunning(true);

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= 4) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setAutoRunning(false);
      } else {
        setStageIdx(step);
      }
    }, 520);
  };

  return (
    <div className="space-y-3">
      {/* Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {EON_TASKS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleRunCycle(idx)}
              className={cn(
                "mono rounded-md border px-2.5 py-1 text-[11px] transition-colors",
                taskIdx === idx
                  ? "border-white/50 bg-white/10 text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="mono rounded border border-white/30 bg-white/[0.08] px-2 py-0.5 text-[10px] uppercase tracking-wider text-white">
            Active Architecture
          </span>
          <button
            type="button"
            onClick={() => handleRunCycle()}
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 mono text-[11px] text-white hover:border-white/40 transition-colors"
          >
            <Activity className="h-3 w-3 text-white" />
            {autoRunning ? "Running..." : "Run Cycle"}
          </button>
        </div>
      </div>

      {/* 4-Stage Orchestration Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {task.stages.map((st, idx) => {
          const isCurrent = idx === stageIdx;
          const isPast = idx < stageIdx;
          return (
            <button
              key={st.stage}
              type="button"
              onClick={() => {
                if (timerRef.current) window.clearInterval(timerRef.current);
                setAutoRunning(false);
                setStageIdx(idx);
              }}
              className={cn(
                "text-left rounded-lg border p-2.5 transition-all",
                isCurrent
                  ? "border-white/70 bg-white/10 text-white"
                  : isPast
                    ? "border-white/25 bg-zinc-950 text-zinc-300"
                    : "border-white/[0.07] bg-[#08090d] text-zinc-500 hover:border-white/15"
              )}
            >
              <div className="flex items-center justify-between mono text-[10px]">
                <span className={isCurrent ? "text-white" : "text-zinc-500"}>
                  0{idx + 1}
                </span>
                <Bot className={cn("h-3 w-3", isCurrent ? "text-white" : "text-zinc-600")} />
              </div>
              <div className="mt-1 text-xs font-medium">{st.stage}</div>
            </button>
          );
        })}
      </div>

      {/* State Trace Inspector */}
      <div className="rounded-lg border border-white/[0.08] bg-black p-3">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-white">
            <Cpu className="h-3.5 w-3.5 text-white" />
            <span>
              [{currentStage.stage}] {currentStage.summary}
            </span>
          </div>
          {!compact && (
            <button
              type="button"
              onClick={() => setStageIdx((s) => (s + 1) % task.stages.length)}
              className="inline-flex items-center gap-1 mono text-[10.5px] text-white hover:text-zinc-200"
            >
              Step
              <ArrowUpRight className="h-3 w-3" />
            </button>
          )}
        </div>
        <pre className="mono overflow-x-auto text-[10.5px] text-zinc-300 leading-relaxed">
          {currentStage.payload}
        </pre>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. AEGISLLM ZERO-TRUST FIREWALL SIMULATOR                                  */
/* -------------------------------------------------------------------------- */

interface AegisSample {
  id: string;
  surface: "Quill · Gemini" | "ProseMirror · Claude";
  label: string;
  rawPrompt: string;
  findingLabel: string;
  detector: string;
  tokenValue: string;
  placeholder: string;
}

const AEGIS_SAMPLES: AegisSample[] = [
  {
    id: "anthropic-key",
    surface: "Quill · Gemini",
    label: "API Key Leak",
    rawPrompt: "Debug this proxy init: const client = new SDK({ apiKey: \"sk-ant-api03-99xK7vQp2Lm\" });",
    findingLabel: "Anthropic Secret Key",
    detector: "Regex + Shannon Entropy (4.62 bits)",
    tokenValue: "sk-ant-api03-99xK7vQp2Lm",
    placeholder: "<AEGIS_ANTHROPIC_KEY_1>",
  },
  {
    id: "stripe-luhn",
    surface: "ProseMirror · Claude",
    label: "AWS + Payment Token",
    rawPrompt: "Verify fixture card 4532015112830366 against AWS_KEY=AKIAIOSFODNN7EXAMPLE in staging.",
    findingLabel: "AWS Key + Luhn Card",
    detector: "Regex + Luhn Checksum PASS",
    tokenValue: "AKIAIOSFODNN7EXAMPLE",
    placeholder: "<AEGIS_AWS_ACCESS_KEY_1>",
  },
];

function AegisLlmSimulator({ compact }: { compact?: boolean }) {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [decision, setDecision] = useState<"pending" | "redacted" | "bypassed">("redacted");
  const sample = AEGIS_SAMPLES[sampleIdx];

  const redactedPrompt = useMemo(() => {
    let text = sample.rawPrompt.replace(sample.tokenValue, sample.placeholder);
    if (sample.id === "stripe-luhn") {
      text = text.replace("4532015112830366", "<AEGIS_CARD_LUHN_1>");
    }
    return text;
  }, [sample]);

  const wirePayload = decision === "bypassed" ? sample.rawPrompt : redactedPrompt;

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {AEGIS_SAMPLES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSampleIdx(idx);
                setDecision("redacted");
              }}
              className={cn(
                "mono rounded-md border px-2.5 py-1 text-[11px] transition-colors",
                sampleIdx === idx
                  ? "border-white/50 bg-white/10 text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:text-zinc-200"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <span className="mono text-[10px] uppercase tracking-wider text-zinc-400">
          {sample.surface} · 150ms Scan
        </span>
      </div>

      {/* Shadow DOM Pill Simulation */}
      <div className="rounded-lg border border-white/[0.1] bg-black p-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-3.5 w-3.5 text-white" />
            <span className="mono text-[11px] text-white font-medium">
              #aegis-privacy-root · {sample.findingLabel}
            </span>
          </div>
          <span className="mono text-[10px] text-zinc-400">{sample.detector}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => setDecision("redacted")}
            className={cn(
              "mono rounded px-2.5 py-1 text-[11px] border transition-colors",
              decision === "redacted"
                ? "border-white bg-white text-black font-semibold"
                : "border-white/15 text-zinc-300 hover:border-white/35"
            )}
          >
            [Redact All]
          </button>
          <button
            type="button"
            onClick={() => setDecision("bypassed")}
            className={cn(
              "mono rounded px-2.5 py-1 text-[11px] border transition-colors",
              decision === "bypassed"
                ? "border-white/50 bg-white/10 text-white"
                : "border-white/15 text-zinc-400 hover:text-zinc-200"
            )}
          >
            [Leave as is]
          </button>
        </div>
      </div>

      {/* Outgoing MAIN-world Wire Payload */}
      <div className="rounded-lg border border-white/[0.08] bg-[#06070a] p-3">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
            MAIN-World fetch / batchexecute Wire Body
          </span>
          <span
            className={cn(
              "mono text-[10px] uppercase px-2 py-0.5 rounded border",
              decision === "bypassed"
                ? "border-white/20 text-zinc-400"
                : "border-white/40 bg-white/10 text-white"
            )}
          >
            {decision === "bypassed" ? "Passthrough" : "Secret Scrubbed"}
          </span>
        </div>
        <p className={cn("mono text-zinc-300 break-all leading-relaxed", compact ? "text-[11px]" : "text-xs")}>
          {wirePayload}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MAIN EXPORT                                                                */
/* -------------------------------------------------------------------------- */

export function ProjectPlayground({ type, compact = false }: ProjectPlaygroundProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-white/[0.08] bg-[#0a0b10]/90",
        compact ? "p-3.5" : "p-5"
      )}
    >
      {type === "buywise" && <TruthBuySimulator compact={compact} />}
      {type === "llm-router" && <LLMRouterSimulator compact={compact} />}
      {type === "aegis-llm" && <AegisLlmSimulator compact={compact} />}
      {type === "ira" && <EonAgentSimulator compact={compact} />}
      {type === "atlas" && <AtlasGisSimulator compact={compact} />}
      {type === "semantic-memory" && <SemanticMemorySimulator compact={compact} />}
    </div>
  );
}
