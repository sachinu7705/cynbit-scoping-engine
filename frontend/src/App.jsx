import { useEffect, useState, useRef } from "react";
import {
  ReactFlow,
  ReactFlowProvider,
  Background,
  Handle,
  Position,
  MarkerType,
  useNodesState,
  useEdgesState,
  useNodesInitialized,
  useReactFlow
} from "@xyflow/react";

import {
  Monitor, Server, ShieldCheck, BrainCircuit,
  Database, Network, Cpu, Layers, Lock,
  Activity, Download, Share2, 
  CheckCircle2, Hexagon, X
} from "lucide-react";

import "@xyflow/react/dist/style.css";
import "./App.css";

const API = import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:5050";

const tracks = [
  {
    id: "ai_agent",
    title: "AI Automation & Agentic Workflows"
  },
  {
    id: "saas",
    title: "Full-Stack SaaS Platform"
  },
  {
    id: "cloud_zero_trust",
    title: "Cloud Migration & Zero-Trust"
  }
];

const scales = [
  { id: "mvp", title: "MVP / Startup" },
  { id: "growth", title: "Growth" },
  { id: "enterprise", title: "Enterprise" }
];

const complianceOptions = [
  "RBAC & Audit Logs",
  "SOC 2 Readiness",
  "Encryption at Rest"
];

const icons = {
  monitor: Monitor,
  server: Server,
  shield: ShieldCheck,
  brain: BrainCircuit,
  database: Database,
  network: Network,
  cpu: Cpu,
  layers: Layers,
  lock: Lock,
  activity: Activity
};

function ArchitectureNode({ data }) {
  const Icon = icons[data.icon] || Server;

  return (
    <div className={`architecture-node node-${data.id}`}>
      {data.id !== "client" && (
        <Handle type="target" position={Position.Left} />
      )}

      <div className="iso-platform">
        <div className="iso-device">
          <Icon size={58} strokeWidth={1.6} />
        </div>
      </div>

      <div className="node-caption">
        <h4>{data.title}</h4>
        <p>{data.subtitle}</p>
      </div>

      <span className="node-status">
        <span /> Planned component
      </span>

      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = {
  architecture: ArchitectureNode
};

function buildNodes(graph) {
  return graph.nodes.map(node => ({
    id: node.id,
    type: "architecture",
    position: node.position,
    data: node
  }));
}

function buildEdges(graph) {
  return graph.edges.map(edge => ({
    ...edge,
    type: "smoothstep",
    style: {
      stroke: "#8055d9",
      strokeWidth: 2
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: "#8055d9"
    }
  }));
}

function Blueprint({ graph, exportJson }) {
  const [nodes, , onNodesChange] =
    useNodesState(buildNodes(graph));

  const [edges, , onEdgesChange] =
    useEdgesState(buildEdges(graph));

  const simulate = true;

  const flow = useReactFlow();
  const canvasRef = useRef(null);
  const nodesReady = useNodesInitialized();

  useEffect(() => {
    if (!nodesReady || !canvasRef.current) return;

    const fit = () => {
      flow.fitView({
        padding: 0.1,
        duration: 0
      });
    };

    const observer = new ResizeObserver(fit);
    observer.observe(canvasRef.current);

    const frame = requestAnimationFrame(fit);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [flow, nodesReady]);


  return (
    <section className="panel canvas-panel">

      <div className="panel-header canvas-header">
        <h3>SYSTEM ARCHITECTURE BLUEPRINT</h3>

        <div className="toolbar">

          

          

          

          <button onClick={exportJson}>
            <Download size={15} /> Export JSON
          </button>

          

        </div>
      </div>

      <div className="flow-area" ref={canvasRef}>

        <ReactFlow
          nodes={nodes}
          edges={edges.map(edge => ({
            ...edge,
            animated: simulate
          }))}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          
          panOnDrag={false}
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          nodesDraggable={false}
          nodesConnectable={false}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          minZoom={0.2}
          maxZoom={2}
          proOptions={{ hideAttribution: false }}
        >
          <Background
            color="#ded9eb"
            gap={22}
            size={1}
          />
        </ReactFlow>

        {simulate && (
          <div className="simulation-label">
            <span className="status-dot" />
            Simulated data flow
          </div>
        )}

      </div>
    </section>
  );
}

function readSharedConfig() {
  const params = new URLSearchParams(window.location.search);

  const defaults = {
    track: "ai_agent",
    scale: "enterprise",
    compliance: [
      "RBAC & Audit Logs",
      "SOC 2 Readiness"
    ]
  };

  if (params.get("blueprint") !== "1") {
    return defaults;
  }

  const track = params.get("track");
  const scale = params.get("scale");

  return {
    track: tracks.some(item => item.id === track)
      ? track : defaults.track,

    scale: scales.some(item => item.id === scale)
      ? scale : defaults.scale,

    compliance: [...new Set(
      params.getAll("compliance")
        .filter(item => complianceOptions.includes(item))
    )]
  };
}

export default function App() {
  const [step, setStep] = useState(1);
  const [track, setTrack] = useState(() => readSharedConfig().track);
  const [scale, setScale] = useState(() => readSharedConfig().scale);

  const [compliance, setCompliance] =
    useState(() => readSharedConfig().compliance);

  const [estimate, setEstimate] = useState(null);
  const [error, setError] = useState("");
  const [modal, setModal] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [message, setMessage] = useState("");

  const [lead, setLead] = useState({
    name: "",
    email: ""
  });

  const configKey = JSON.stringify({
    track, scale, compliance
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API}/api/estimate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: configKey,
      signal: controller.signal
    })
      .then(async response => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "API error");
        }

        return data;
      })
      .then(data => {
        setEstimate({ ...data, configKey });
        setError("");
      })
      .catch(err => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, [configKey]);

  const currentEstimate =
    estimate?.configKey === configKey ? estimate : null;

  const toggleCompliance = item => {
    setCompliance(previous =>
      previous.includes(item)
        ? previous.filter(value => value !== item)
        : [...previous, item]
    );
  };

  const exportJson = () => {
    if (!currentEstimate) return;

    const data = { ...currentEstimate };
    delete data.configKey;

    const blob = new Blob(
      [JSON.stringify({ track, scale, compliance, estimate: data }, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "cynbit-architecture-blueprint.json";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyShareLink = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Blueprint link copied successfully.");
    } catch {
      setMessage("Select and copy the link manually.");
    }
  };

  const shareBlueprint = () => {
    const url = new URL(window.location.href);

    url.search = "";
    url.hash = "";

    url.searchParams.set("blueprint", "1");
    url.searchParams.set("track", track);
    url.searchParams.set("scale", scale);

    compliance.forEach(item => {
      url.searchParams.append("compliance", item);
    });

    setShareUrl(url.toString());
    setMessage("");
    setModal("share");
  };

  const exportPdf = async () => {
    if (!currentEstimate) return;

    const e = currentEstimate;
    let jsPDF;

    try {
      ({ jsPDF } = await import("jspdf"));
    } catch {
      setError("Unable to load PDF generator.");
      return;
    }

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4"
    });

    const purple = [101, 56, 187];
    const dark = [24, 27, 44];
    const muted = [100, 103, 122];
    const lavender = [243, 238, 252];

    const money = number =>
      number.toLocaleString("en-IN");

    const write = (
      value, x, y, size = 10,
      color = dark, bold = false
    ) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(...color);
      doc.text(String(value), x, y);
    };

    // Header
    doc.setFillColor(81, 38, 140);
    doc.rect(0, 0, 297, 27, "F");

    write("CYNBIT", 14, 13, 23, [255,255,255], true);

    write(
      "TECHNICAL ARCHITECTURE BLUEPRINT",
      14, 21, 10, [235,225,255], true
    );

    write(
      "INDEPENDENT ASSESSMENT PROTOTYPE",
      213, 11, 8, [235,225,255]
    );

    write(
      new Date().toLocaleDateString("en-IN"),
      255, 19, 9, [255,255,255]
    );

    // Project information
    write(e.trackLabel, 13, 39, 18, dark, true);

    write(
      `${scale.toUpperCase()}  |  ${
        compliance.join(" / ") || "No additional compliance"
      }`,
      13, 46, 9, muted
    );

    // Summary cards
    const card = (x, label, value, sub) => {
      doc.setFillColor(...lavender);
      doc.setDrawColor(222, 213, 242);

      doc.roundedRect(
        x, 52, 87, 27, 3, 3, "FD"
      );

      write(label, x + 5, 59, 9, muted, true);
      write(value, x + 5, 68, 15, purple, true);
      write(sub, x + 5, 74, 8, muted);
    };

    card(
      13,
      "ESTIMATED BUDGET",
      `INR ${money(e.budget.minInr)} - ${money(e.budget.maxInr)}`,
      `USD ${money(e.budget.minUsd)} - ${money(e.budget.maxUsd)}`
    );

    card(
      105,
      "ESTIMATED TIMELINE",
      `${e.timeline.minWeeks} - ${e.timeline.maxWeeks} weeks`,
      e.timeline.sprints
    );

    card(
      197,
      "PROJECT SCALE",
      scale.charAt(0).toUpperCase() + scale.slice(1),
      "Proposed implementation"
    );

    // Architecture section
    write(
      "SYSTEM ARCHITECTURE BLUEPRINT",
      13, 91, 12, dark, true
    );

    doc.setDrawColor(225, 220, 235);

    doc.roundedRect(
      13, 96, 271, 64, 3, 3, "S"
    );

    const positions = {};

    e.architecture.nodes.forEach(node => {
      positions[node.id] = {
        x: 17 + (node.position.x / 920) * 219,
        y: 102 + ((node.position.y - 35) / 250) * 36
      };
    });

    // Draw actual architecture connections
    doc.setDrawColor(137, 92, 209);
    doc.setLineWidth(0.65);

    e.architecture.edges.forEach(edge => {
      const source = positions[edge.source];
      const target = positions[edge.target];

      if (!source || !target) return;

      const sx = source.x + 43;
      const sy = source.y + 9;
      const tx = target.x;
      const ty = target.y + 9;
      const middle = (sx + tx) / 2;

      doc.line(sx, sy, middle, sy);
      doc.line(middle, sy, middle, ty);
      doc.line(middle, ty, tx, ty);

      doc.line(tx - 2, ty - 1.4, tx, ty);
      doc.line(tx - 2, ty + 1.4, tx, ty);
    });

    // Draw architecture nodes
    e.architecture.nodes.forEach(node => {
      const pos = positions[node.id];

      doc.setFillColor(245, 240, 253);
      doc.setDrawColor(187, 163, 230);

      doc.roundedRect(
        pos.x, pos.y, 43, 18, 2, 2, "FD"
      );

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...purple);

      const titleLines = doc.splitTextToSize(
        node.title, 39
      );

      doc.text(
        titleLines,
        pos.x + 21.5,
        pos.y + 5,
        { align: "center" }
      );

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(...muted);

      const subtitleLines = doc.splitTextToSize(
        node.subtitle, 39
      );

      doc.text(
        subtitleLines,
        pos.x + 21.5,
        pos.y + 13,
        { align: "center" }
      );
    });

    // Technology stack badges
    write(
      "RECOMMENDED TECHNOLOGY STACK",
      13, 170, 11, dark, true
    );

    let chipX = 13;
    let chipY = 175;

    e.stack.forEach(item => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);

      const width = doc.getTextWidth(item) + 9;

      if (chipX + width > 284) {
        chipX = 13;
        chipY += 9;
      }

      doc.setFillColor(237, 229, 250);

      doc.roundedRect(
        chipX, chipY, width, 7,
        3, 3, "F"
      );

      write(item, chipX + 4.5, chipY + 4.8, 9, purple);

      chipX += width + 3;
    });

    // Footer
    doc.setDrawColor(220, 214, 232);
    doc.line(13, 194, 284, 194);

    write(
      "Illustrative estimates, not official Cynbit pricing. USD uses a fixed demo exchange rate.",
      13, 199, 8, muted
    );

    write(
      "Proposed architecture only; security and deployment have not been independently verified.",
      13, 204, 8, muted
    );

    write("01", 278, 204, 9, purple, true);

    doc.setProperties({
      title: "Cynbit Technical Architecture Blueprint",
      subject: e.trackLabel,
      creator: "Cynbit Scoping Engine"
    });

    doc.save(`Cynbit-Technical-Blueprint-${track}.pdf`);
  };

  const submitLead = async event => {
    event.preventDefault();
    setMessage("Saving demo inquiry...");

    try {
      const response = await fetch(`${API}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead, track, scale, compliance
        })
      });

      const data = await response.json();

      setMessage(
        response.ok
          ? `Demo inquiry saved. Reference: ${data.leadId}`
          : data.error
      );
    } catch {
      setMessage("Unable to connect to the backend.");
    }
  };

  const trackLabel =
    tracks.find(item => item.id === track)?.title;

  const scaleLabel =
    scales.find(item => item.id === scale)?.title;

  return (
    <div className="dashboard">

      <header className="topbar">

        <div className="brand">
          <Hexagon size={48} strokeWidth={2} />
          <div>
            <h1>CYNBIT</h1>
            <p>PROJECT SCOPING & ARCHITECTURE BLUEPRINT ENGINE</p>
            <small>v2.0 // Interactive Prototype</small>
          </div>
        </div>

        <div className="track-tabs">
          {[
            ["ai_agent", "AI Agentic Workflows"],
            ["saas", "Full-Stack SaaS"],
            ["cloud_zero_trust", "Zero-Trust Cloud"]
          ].map(([id, label]) => (
            <button
              key={id}
              className={track === id ? "active" : ""}
              onClick={() => setTrack(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="header-actions">

          <span className="sandbox">
            Dev Environment: Sandbox
          </span>

          <button onClick={shareBlueprint}>
            <Share2 size={16} /> Share Blueprint
          </button>

          <button onClick={() => setModal("docs")}>
            API Docs
          </button>

        </div>
      </header>

      <main className="dashboard-grid">

        <aside className="panel wizard">

          <div className="panel-header">
            <h3>PROJECT SCOPING WIZARD</h3>
            <span>Step {step} of 2</span>
          </div>

          <div className="wizard-body">

            {[
              ["Project Track", trackLabel],
              ["Scale & Compliance", scaleLabel]
            ].map(([title, description], index) => (

              <div key={title}>

                <button
                  className={`wizard-step ${
                    step === index + 1 ? "selected" : step > index + 1 ? "completed" : ""
                  }`}
                  onClick={() => setStep(index + 1)}
                >
                  {step > index + 1
                    ? <CheckCircle2 size={18} />
                    : <span className="step-circle" />}

                  <div>
                    <strong>{index + 1}. {title}</strong>
                    <p>{description}</p>
                    {step > index + 1 &&
                      <small>Configured</small>}
                  </div>
                </button>

                

                {step === 2 && index === 1 && (
                  <div className="options">

                    {scales.map(item => (
                      <button
                        key={item.id}
                        className={scale === item.id ? "active" : ""}
                        onClick={() => setScale(item.id)}
                      >
                        {item.title}
                      </button>
                    ))}

                    {complianceOptions.map(item => (
                      <label key={item}>
                        <input
                          type="checkbox"
                          checked={compliance.includes(item)}
                          onChange={() => toggleCompliance(item)}
                        />
                        {item}
                      </label>
                    ))}

                  </div>
                )}

              </div>
            ))}

            <div className={`blueprint-status-card ${
              currentEstimate ? "ready" : ""
            }`} role="status">

              <CheckCircle2 size={20} />

              <div>
                <strong>Architecture Status</strong>
                <p>
                  {currentEstimate
                    ? "Blueprint Generated"
                    : error
                      ? "Unable to generate blueprint"
                      : "Generating Blueprint..."}
                </p>
              </div>

            </div>

            <div className="active-config">
              <strong>Active Configuration</strong>
              <p>{scaleLabel} | {compliance.join(" | ") || "No additional compliance"}</p>
            </div>

          </div>
        </aside>

        <ReactFlowProvider>
          {estimate ? (
            <Blueprint
              key={estimate.trackLabel}
              graph={estimate.architecture}
              exportJson={exportJson}
            />
          ) : (
            <section className="panel loading">
              {error || "Connecting to architecture API..."}
            </section>
          )}
        </ReactFlowProvider>

        <aside className="panel estimator">

          <div className="panel-header">
            <h3>PROJECT ESTIMATION ENGINE</h3>
          </div>

          <div className="estimator-body">

            <div className="estimation-card">
              <label>ESTIMATED BUDGET</label>

              <h2 className="cyan">
                {currentEstimate
                  ? `₹${currentEstimate.budget.minInr.toLocaleString("en-IN")} - ₹${currentEstimate.budget.maxInr.toLocaleString("en-IN")}`
                  : "Calculating..."}
              </h2>

              <p>
                {currentEstimate &&
                  `$${currentEstimate.budget.minUsd.toLocaleString()} - $${currentEstimate.budget.maxUsd.toLocaleString()} USD`}
              </p>

              <small>Illustrative budget and fixed USD conversion</small>
            </div>

            <div className="estimation-card">

              <label>ESTIMATED TIMELINE</label>

              <h2 className="blue">
                {currentEstimate
                  ? `${currentEstimate.timeline.minWeeks} - ${currentEstimate.timeline.maxWeeks} WEEKS`
                  : "—"}
              </h2>

              <p>{currentEstimate?.timeline.sprints}</p>

              <div className="timeline-flow">
                <span>Architecture</span>
                <span>Development</span>
                <span>Integration</span>
              </div>

              <small>
                Architecture & Auth · Development · Testing & Handover
              </small>

            </div>

            <div className="estimation-card">

              <label>RECOMMENDED STACK</label>

              <div className="stack-list">

                {currentEstimate?.stack.map(item => (
                  <span key={item}>{item}</span>
                ))}

              </div>

            </div>

            {error && <p className="error">{error}</p>}

            </div>

<div className="estimator-actions estimator-footer">

              <button
                className="primary-button"
                disabled={!currentEstimate}
                onClick={exportPdf}
              >
                <Download size={17} />
                Export Technical PDF Brief
              </button>

              <button
                className="secondary-button"
                onClick={() => {
                  setMessage("");
                  setModal("lead");
                }}
              >
                Request Demo Engineering Review
              </button>

            </div>
</aside>

      </main>

      {modal && (
        <div className="modal-overlay">

          <div className="modal">

            <button
              className="close-button"
              onClick={() => setModal("")}
            >
              <X size={20} />
            </button>

            {modal === "share" ? (
              <>
                <h2>Share Blueprint</h2>

                <p>
                  Anyone opening this link on an accessible deployment
                  can restore your selected project configuration.
                </p>

                <input
                  className="share-input"
                  aria-label="Shareable blueprint link"
                  value={shareUrl}
                  readOnly
                  onClick={event => event.target.select()}
                />

                <button
                  className="primary-button share-copy"
                  onClick={() => copyShareLink(shareUrl)}
                >
                  <Share2 size={16} /> Copy Blueprint Link
                </button>

                <p role="status">{message}</p>
              </>
            ) : modal === "docs" ? (
              <>
                <h2>API Documentation</h2>
                <p>GET /api/health</p>
                <p>POST /api/estimate</p>
                <p>POST /api/leads</p>
                <p>Backend: {API}</p>
              </>
            ) : (
              <>
                <h2>Engineering Review</h2>

                <p>Demo inquiry only. Use fictional information.</p>

                <form onSubmit={submitLead}>

                  <input
                    placeholder="Demo Name"
                    required
                    value={lead.name}
                    onChange={event => setLead({
                      ...lead, name: event.target.value
                    })}
                  />

                  <input
                    type="email"
                    placeholder="demo@example.com"
                    required
                    value={lead.email}
                    onChange={event => setLead({
                      ...lead, email: event.target.value
                    })}
                  />

                  <button className="primary-button">
                    Save Demo Inquiry
                  </button>

                </form>

                <p role="status">{message}</p>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
