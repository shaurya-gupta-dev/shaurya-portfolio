import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: "input" | "core" | "data" | "output";
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ArchitectureDiagramProps {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  title?: string;
  compact?: boolean;
}

type LayerKey = ArchitectureNode["layer"];

const LAYER_ORDER: LayerKey[] = ["input", "core", "data", "output"];

const LAYER_META: Record<
  LayerKey,
  { label: string; tagClass: string; accentBorder: string; glowClass: string }
> = {
  input: {
    label: "Input",
    tagClass: "text-zinc-300 border-white/15 bg-white/[0.04]",
    accentBorder: "border-zinc-400/40",
    glowClass: "text-zinc-200",
  },
  core: {
    label: "Core",
    tagClass: "text-amber-300 border-amber-500/35 bg-amber-500/10",
    accentBorder: "border-amber-500/50",
    glowClass: "text-amber-300",
  },
  data: {
    label: "Data",
    tagClass: "text-[#f3efe6] border-amber-400/25 bg-[#f3efe6]/[0.05]",
    accentBorder: "border-amber-400/40",
    glowClass: "text-[#f3efe6]",
  },
  output: {
    label: "Output",
    tagClass: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    accentBorder: "border-emerald-500/40",
    glowClass: "text-emerald-300",
  },
};

interface EdgeGeometry {
  key: string;
  from: string;
  to: string;
  label?: string;
  path: string;
  midX: number;
  midY: number;
}

export function ArchitectureDiagram({
  nodes,
  edges,
  title = "System Architecture",
  compact = false,
}: ArchitectureDiagramProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const prefersReducedMotion = useReducedMotion();

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [edgeGeometries, setEdgeGeometries] = useState<EdgeGeometry[]>([]);
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  const activeId = hoveredId ?? selectedId;

  const layers = useMemo(() => {
    const grouped: Record<LayerKey, ArchitectureNode[]> = {
      input: [],
      core: [],
      data: [],
      output: [],
    };
    for (const node of nodes) {
      grouped[node.layer].push(node);
    }
    return LAYER_ORDER.filter((layer) => grouped[layer].length > 0).map((layer) => ({
      layer,
      nodes: grouped[layer],
    }));
  }, [nodes]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchitectureNode>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const connectedNodeIds = useMemo(() => {
    if (!activeId) return new Set<string>();
    const set = new Set<string>([activeId]);
    for (const edge of edges) {
      if (edge.from === activeId) set.add(edge.to);
      if (edge.to === activeId) set.add(edge.from);
    }
    return set;
  }, [activeId, edges]);

  const activeNode = activeId ? nodeMap.get(activeId) ?? null : null;

  const activeUpstream = useMemo(() => {
    if (!activeId) return [];
    return edges.flatMap((e) => {
      if (e.to !== activeId) return [];
      const node = nodeMap.get(e.from);
      return node ? [{ node, label: e.label }] : [];
    });
  }, [activeId, edges, nodeMap]);

  const activeDownstream = useMemo(() => {
    if (!activeId) return [];
    return edges.flatMap((e) => {
      if (e.from !== activeId) return [];
      const node = nodeMap.get(e.to);
      return node ? [{ node, label: e.label }] : [];
    });
  }, [activeId, edges, nodeMap]);

  const measureEdges = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    if (containerRect.width === 0 || containerRect.height === 0) return;

    setCanvasSize({
      width: containerRect.width,
      height: containerRect.height,
    });

    const nextGeometries: EdgeGeometry[] = [];

    edges.forEach((edge, idx) => {
      const fromEl = nodeRefs.current[edge.from];
      const toEl = nodeRefs.current[edge.to];
      if (!fromEl || !toEl) return;

      const fr = fromEl.getBoundingClientRect();
      const tr = toEl.getBoundingClientRect();

      const fromLeft = fr.left - containerRect.left;
      const fromTop = fr.top - containerRect.top;
      const toLeft = tr.left - containerRect.left;
      const toTop = tr.top - containerRect.top;

      const isHorizontal = toLeft >= fromLeft + fr.width * 0.45;

      let x1: number;
      let y1: number;
      let x2: number;
      let y2: number;
      let path: string;

      if (isHorizontal) {
        x1 = fromLeft + fr.width;
        y1 = fromTop + fr.height / 2;
        x2 = toLeft;
        y2 = toTop + tr.height / 2;
        const dx = Math.max(28, (x2 - x1) * 0.5);
        path = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      } else if (toTop >= fromTop + fr.height * 0.45) {
        x1 = fromLeft + fr.width / 2;
        y1 = fromTop + fr.height;
        x2 = toLeft + tr.width / 2;
        y2 = toTop;
        const dy = Math.max(24, (y2 - y1) * 0.5);
        path = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
      } else {
        // Fallback reverse/same-column loop
        x1 = fromLeft + fr.width / 2;
        y1 = fromTop;
        x2 = toLeft + tr.width / 2;
        y2 = toTop + tr.height;
        const dy = Math.max(28, Math.abs(y1 - y2) * 0.45);
        path = `M ${x1} ${y1} C ${x1} ${y1 - dy}, ${x2} ${y2 + dy}, ${x2} ${y2}`;
      }

      nextGeometries.push({
        key: `${edge.from}->${edge.to}-${idx}`,
        from: edge.from,
        to: edge.to,
        label: edge.label,
        path,
        midX: (x1 + x2) / 2,
        midY: (y1 + y2) / 2,
      });
    });

    setEdgeGeometries(nextGeometries);
  }, [edges]);

  useLayoutEffect(() => {
    measureEdges();
  }, [measureEdges, nodes, compact]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measureEdges()) : null;
    ro?.observe(container);
    window.addEventListener("resize", measureEdges, { passive: true });

    // Re-measure once fonts/layout settle
    const timer = window.setTimeout(measureEdges, 80);

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureEdges);
      window.clearTimeout(timer);
    };
  }, [measureEdges]);

  return (
    <div
      className={cn(
        "rounded-xl lab-surface bg-[#08090d]/95 overflow-hidden",
        compact ? "p-4" : "p-5 md:p-6"
      )}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5 mb-5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 text-amber-400">
            <Layers className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
              Pipeline Topology
            </div>
            <h3 className="text-sm md:text-base font-medium text-[#f3efe6]">{title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="mono text-[11px] text-zinc-400">
            {nodes.length} nodes · {edges.length} edges
          </span>
          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="mono rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-amber-300 hover:bg-amber-500/20 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Pipeline Canvas */}
      <div ref={containerRef} className="relative">
        {/* SVG Edges Layer */}
        {canvasSize.width > 0 && canvasSize.height > 0 && (
          <svg
            aria-hidden="true"
            width={canvasSize.width}
            height={canvasSize.height}
            viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
            className="pointer-events-none absolute inset-0 z-0 overflow-visible"
          >
            <defs>
              <marker
                id="arch-arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(255,255,255,0.28)" />
              </marker>
              <marker
                id="arch-arrow-amber"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#f59e0b" />
              </marker>
            </defs>

            {edgeGeometries.map((edge) => {
              const isHighlighted =
                activeId !== null && (edge.from === activeId || edge.to === activeId);
              const isDimmed = activeId !== null && !isHighlighted;

              return (
                <g key={edge.key}>
                  {/* Base structural connector */}
                  <path
                    d={edge.path}
                    fill="none"
                    stroke={
                      isHighlighted
                        ? "rgba(245, 158, 11, 0.5)"
                        : isDimmed
                          ? "rgba(255, 255, 255, 0.05)"
                          : "rgba(255, 255, 255, 0.14)"
                    }
                    strokeWidth={isHighlighted ? 2 : 1.35}
                    markerEnd={
                      isHighlighted ? "url(#arch-arrow-amber)" : "url(#arch-arrow-muted)"
                    }
                  />

                  {/* Animated data flow dashes */}
                  {!prefersReducedMotion && !isDimmed && (
                    <motion.path
                      d={edge.path}
                      fill="none"
                      stroke={isHighlighted ? "#fbbf24" : "rgba(245, 158, 11, 0.45)"}
                      strokeWidth={isHighlighted ? 2 : 1.25}
                      strokeDasharray="5 9"
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: 28 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{
                        duration: isHighlighted ? 0.9 : 1.7,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        )}

        {/* Edge Labels Overlay */}
        {!compact &&
          edgeGeometries.map((edge) => {
            if (!edge.label) return null;
            const isHighlighted =
              activeId !== null && (edge.from === activeId || edge.to === activeId);
            const isDimmed = activeId !== null && !isHighlighted;

            return (
              <div
                key={`lbl-${edge.key}`}
                style={{
                  left: edge.midX,
                  top: edge.midY,
                }}
                className={cn(
                  "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded border px-1.5 py-0.5 mono text-[9.5px] tracking-wide transition-all duration-200 whitespace-nowrap",
                  isHighlighted
                    ? "border-amber-500/45 bg-[#0c0d12] text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
                    : isDimmed
                      ? "border-white/[0.04] bg-[#090a0e]/85 text-zinc-600 opacity-50"
                      : "border-white/[0.08] bg-[#0a0b10]/95 text-zinc-400"
                )}
              >
                {edge.label}
              </div>
            );
          })}

        {/* Responsive Columns by Layer */}
        <div
          className={cn(
            "relative z-10 grid gap-6 md:gap-8",
            layers.length === 1 && "grid-cols-1",
            layers.length === 2 && "grid-cols-1 md:grid-cols-2",
            layers.length === 3 && "grid-cols-1 md:grid-cols-3",
            layers.length >= 4 && "grid-cols-1 md:grid-cols-4"
          )}
        >
          {layers.map((group) => {
            const meta = LAYER_META[group.layer];
            return (
              <div key={group.layer} className="flex flex-col gap-3">
                <div className="flex items-center justify-between px-0.5">
                  <span
                    className={cn(
                      "mono inline-flex items-center rounded border px-2 py-0.5 text-[10px] uppercase tracking-[0.16em]",
                      meta.tagClass
                    )}
                  >
                    {meta.label}
                  </span>
                  <span className="mono text-[10px] text-zinc-500">
                    {group.nodes.length}
                  </span>
                </div>

                <div className="flex flex-col justify-center gap-3.5 flex-1">
                  {group.nodes.map((node) => {
                    const isActive = activeId === node.id;
                    const isConnected = connectedNodeIds.has(node.id);
                    const isDimmed = activeId !== null && !isConnected;

                    return (
                      <button
                        key={node.id}
                        ref={(el) => {
                          nodeRefs.current[node.id] = el;
                        }}
                        type="button"
                        onMouseEnter={() => setHoveredId(node.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(node.id)}
                        onBlur={() => setHoveredId(null)}
                        onClick={() =>
                          setSelectedId((prev) => (prev === node.id ? null : node.id))
                        }
                        className={cn(
                          "group/node relative w-full text-left rounded-lg border transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400",
                          compact ? "p-3" : "p-3.5",
                          isActive
                            ? "border-amber-500/70 bg-[#12141c] shadow-[0_0_24px_-6px_rgba(245,158,11,0.35)]"
                            : isConnected
                              ? "border-amber-500/35 bg-[#0e1017]"
                              : isDimmed
                                ? "border-white/[0.05] bg-[#0a0b0f]/60 opacity-45"
                                : "border-white/[0.08] bg-[#0c0d13] hover:border-amber-500/40 hover:bg-[#101219]"
                        )}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div
                              className={cn(
                                "font-medium tracking-tight leading-snug",
                                compact ? "text-xs" : "text-sm",
                                isActive ? "text-amber-300" : "text-[#f3efe6]"
                              )}
                            >
                              {node.label}
                            </div>
                            {node.sublabel && (
                              <div className="mt-1 mono text-[10.5px] text-zinc-400 leading-relaxed">
                                {node.sublabel}
                              </div>
                            )}
                          </div>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-1 h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                              isActive
                                ? "bg-amber-400"
                                : isConnected
                                  ? "bg-amber-500/70"
                                  : "bg-zinc-600 group-hover/node:bg-amber-400/70"
                            )}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Node Inspector Footer */}
      <div className="mt-5 pt-3.5 border-t border-white/[0.08] flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        {activeNode ? (
          <>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={cn(
                  "mono rounded border px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
                  LAYER_META[activeNode.layer].tagClass
                )}
              >
                {LAYER_META[activeNode.layer].label}
              </span>
              <span className="font-medium text-[#f3efe6]">{activeNode.label}</span>
              {activeNode.sublabel && (
                <span className="text-zinc-400">— {activeNode.sublabel}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 mono text-[11px] text-zinc-400">
              <span>
                In:{" "}
                <span className="text-zinc-200">
                  {activeUpstream.length > 0
                    ? activeUpstream.map((u) => u.node.label).join(", ")
                    : "Source"}
                </span>
              </span>
              <ArrowRight className="h-3 w-3 text-amber-400/70 hidden sm:inline" />
              <span>
                Out:{" "}
                <span className="text-amber-300">
                  {activeDownstream.length > 0
                    ? activeDownstream.map((d) => d.node.label).join(", ")
                    : "Sink"}
                </span>
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between w-full text-xs text-zinc-400">
            <span className="mono text-[11px]">
              Hover or click any node to inspect upstream &amp; downstream data flow.
            </span>
            <span className="hidden sm:inline mono text-[10px] uppercase tracking-widest text-amber-400/80">
              Interactive Graph
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
