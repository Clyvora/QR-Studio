import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  Check,
  ChevronDown,
  Copy,
  FileUp,
  Folder,
  Image,
  Layers,
  Plus,
  Redo2,
  Save,
  ScanLine,
  SlidersHorizontal,
  Undo2,
} from "lucide-react";
import { ContentForm } from "./ContentForm.jsx";
import { DesignPanel } from "./DesignPanel.jsx";
import { Stage, StyleTile } from "./Stage.jsx";
import { ThemeToggle } from "./ThemeToggle.jsx";
import { ColorField, Switch } from "../ui/controls.jsx";
import { Dialog } from "../ui/overlay.jsx";
import { QR_TYPE_DEFS } from "../../lib/qrTypes.js";
import { MONO_STYLES, applyMonoStyle } from "../../lib/monoStyles.js";
import "../../styles/mono-studio.css";

const HEADLINE = ["Make", "a", "QR", "code", "that", "looks", "like", "yours."];
const COLLECTIONS = ["all", "clean", "dots", "frames", "captions"];

function PatternChoice({ value, active, onClick, label, corner = false }) {
  return (
    <button type="button" className="shape-option" aria-pressed={active} onClick={onClick}>
      <span aria-hidden="true" className={(corner ? "shape-corner " : "shape-pattern ") + value}>
        {corner ? (
          <i />
        ) : (
          <>
            <i />
            <i />
            <i />
            <i />
          </>
        )}
      </span>
      <span>{label}</span>
    </button>
  );
}

function Brand({ onClick }) {
  return (
    <button type="button" className="studio-brand" onClick={onClick} aria-label="QR Studio home">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <rect width="44" height="44" rx="12" className="brand-tile" />
        <g fill="none" stroke="#fff" strokeWidth="3">
          <rect x="10.5" y="10.5" width="9" height="9" rx="2.5" />
          <rect x="24.5" y="10.5" width="9" height="9" rx="2.5" />
          <rect x="10.5" y="24.5" width="9" height="9" rx="2.5" />
        </g>
        <g fill="#fff" className="brand-dots">
          <rect x="23" y="23" width="5" height="5" rx="1.4" />
          <rect x="30" y="23" width="5" height="5" rx="1.4" />
          <rect x="23" y="30" width="5" height="5" rx="1.4" />
          <rect x="30" y="30" width="5" height="5" rx="1.4" />
        </g>
      </svg>
      <span>QR Studio</span>
    </button>
  );
}

export default function MonoStudio({ state: s, actions: a }) {
  const [customizing, setCustomizing] = useState(false);
  const [tab, setTab] = useState("style");
  const [stylesOpen, setStylesOpen] = useState(false);
  const [styleSearch, setStyleSearch] = useState("");
  const [collection, setCollection] = useState("all");
  const customizeRef = useRef(null);
  const doneRef = useRef(null);
  const pendingFocus = useRef(null);
  // Move focus as soon as the new screen mounts, not on a later frame that
  // could steal focus from someone who already started editing a field.
  useLayoutEffect(() => {
    if (pendingFocus.current === "done") doneRef.current?.focus();
    if (pendingFocus.current === "customize") customizeRef.current?.focus();
    pendingFocus.current = null;
  }, [customizing]);
  const { ready, reliability, mode, history, format, busy } = s;
  const { type, values, design, name } = s.project;
  const view = customizing ? "design" : mode;

  const setDesign = (patch) => a.change({ design: { ...design, preset: "custom", ...patch } });
  const setColors = (patch) => a.change({ design: { ...design, ...patch } });
  const selectStyle = (style) => a.change({ design: applyMonoStyle(design, style) });
  const enterCustomize = () => {
    pendingFocus.current = "done";
    setCustomizing(true);
    setTab("style");
  };
  const leaveCustomize = () => {
    pendingFocus.current = "customize";
    setCustomizing(false);
  };
  const go = (next) => {
    setCustomizing(false);
    a.setMode(next);
  };

  const visibleStyles = MONO_STYLES.filter(
    (style) =>
      (collection === "all" || style.category === collection) &&
      style.name.toLowerCase().includes(styleSearch.trim().toLowerCase()),
  );

  const formats = (
    <div className="format-row">
      <div className="format-tabs" role="group" aria-label="File type">
        {["png", "svg", "pdf"].map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={format === item}
            onClick={() => a.setFormat(item)}
          >
            {item.toUpperCase()}
          </button>
        ))}
      </div>
      <select
        aria-label="Size"
        value={s.size}
        onChange={(event) => a.setSize(Number(event.target.value))}
      >
        {[256, 512, 1200, 2048, 4096].map((value) => (
          <option key={value} value={value}>
            {value} px
          </option>
        ))}
      </select>
    </div>
  );

  const status = (
    <p className={"studio-status" + (ready ? " is-ready" : "")} aria-live="polite">
      {ready && reliability?.level === "good" && <Check size={16} aria-hidden="true" />}
      <span>
        {!ready
          ? s.shownError?.message || s.renderError?.message || "Fill this in to make your code."
          : reliability?.level !== "good"
            ? "Review your design before sharing."
            : "Your code is ready."}
      </span>
    </p>
  );

  const historyButtons = (
    <div className="studio-history">
      <button
        type="button"
        className="studio-round"
        onClick={a.undo}
        disabled={!history.past.length}
        aria-label="Undo"
        title="Undo"
      >
        <Undo2 size={18} />
      </button>
      <button
        type="button"
        className="studio-round"
        onClick={a.redo}
        disabled={!history.future.length}
        aria-label="Redo"
        title="Redo"
      >
        <Redo2 size={18} />
      </button>
    </div>
  );

  const create = (
    <>
      <h1 className="studio-title" aria-label={HEADLINE.join(" ")}>
        {HEADLINE.map((word, index) => (
          <span key={word} aria-hidden="true">
            <span className="word">
              <span style={{ animationDelay: index * 55 + "ms" }}>{word}</span>
            </span>{" "}
          </span>
        ))}
      </h1>
      <div className="type-picker" role="group" aria-label="What the code opens">
        {QR_TYPE_DEFS.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            aria-pressed={type === id}
            onClick={() => type !== id && a.switchType(id)}
          >
            <Icon size={17} aria-hidden="true" />
            {id === "url" ? "Link" : label}
          </button>
        ))}
      </div>
      <div className="studio-form" key={type}>
        <ContentForm
          type={type}
          values={values}
          onChange={(next) => a.change({ values: next })}
          error={s.shownError}
          touched={s.touched}
          onBlur={a.touch}
        />
      </div>
      <div className="status-row">
        {status}
        {historyButtons}
      </div>
      <div className="studio-actions">
        <button
          type="button"
          className="studio-button is-primary"
          disabled={!ready || busy}
          onClick={a.exportCode}
        >
          <ArrowDownToLine size={19} aria-hidden="true" />
          {busy ? "Preparing…" : "Download " + format.toUpperCase()}
        </button>
        <button type="button" ref={customizeRef} className="studio-button" onClick={enterCustomize}>
          <SlidersHorizontal size={18} aria-hidden="true" />
          Customize
        </button>
        {formats}
      </div>
      <div className="studio-more">
        <button type="button" onClick={a.openSave}>
          <Save size={17} aria-hidden="true" />
          Save to my codes
        </button>
        <button type="button" disabled={!ready} onClick={() => a.copy(true)}>
          <Image size={17} aria-hidden="true" />
          Copy image
        </button>
        <button type="button" disabled={!ready} onClick={() => a.copy(false)}>
          <Copy size={17} aria-hidden="true" />
          Copy SVG
        </button>
        <button type="button" onClick={a.downloadProject}>
          <ArrowDownToLine size={17} aria-hidden="true" />
          Save project file
        </button>
        <button type="button" onClick={a.openImport}>
          <FileUp size={17} aria-hidden="true" />
          Open project file
        </button>
      </div>
    </>
  );

  const customize = (
    <>
      <div className="design-head">
        <h1 className="studio-title is-small">Customize your code</h1>
        <button
          type="button"
          ref={doneRef}
          className="studio-button is-primary"
          onClick={leaveCustomize}
        >
          Done customizing
        </button>
      </div>
      <div className="design-bar">
        <label htmlFor="studio-name">File name</label>
        <input
          id="studio-name"
          value={name}
          maxLength={80}
          onChange={(event) => a.change({ name: event.target.value })}
        />
        {historyButtons}
      </div>
      <div className="design-tabs" role="group" aria-label="Design sections">
        {[
          ["style", "Shape and color"],
          ["logo", "Logo"],
          ["frame", "Frame"],
        ].map(([value, label]) => (
          <button
            type="button"
            key={value}
            aria-pressed={tab === value}
            onClick={() => setTab(value)}
          >
            {label}
          </button>
        ))}
      </div>
      {(!ready || reliability?.warnings?.length > 0) && (
        <div className="design-warnings">
          {status}
          {reliability?.warnings?.map((item) => (
            <p key={item.code}>{item.message}</p>
          ))}
        </div>
      )}
      <div className="design-body" key={tab}>
        {tab === "style" ? (
          <>
            <section>
              <h2>Pattern</h2>
              <div className="shape-options" role="group" aria-label="Pattern">
                {[
                  ["square", "Square"],
                  ["soft", "Soft"],
                  ["rounded", "Rounded"],
                  ["dots", "Dots"],
                ].map(([value, label]) => (
                  <PatternChoice
                    key={value}
                    value={value}
                    label={label}
                    active={design.moduleStyle === value}
                    onClick={() => setDesign({ moduleStyle: value })}
                  />
                ))}
              </div>
            </section>
            <section>
              <h2>Corners</h2>
              <div className="shape-options is-three" role="group" aria-label="Corners">
                {[
                  ["square", "Square"],
                  ["rounded", "Rounded"],
                  ["circle", "Circle"],
                ].map(([value, label]) => (
                  <PatternChoice
                    key={value}
                    value={value}
                    label={label}
                    corner
                    active={design.cornerStyle === value && design.cornerDotStyle === value}
                    onClick={() => setDesign({ cornerStyle: value, cornerDotStyle: value })}
                  />
                ))}
              </div>
            </section>
            <section>
              <h2>Color</h2>
              <div className="color-pair">
                <ColorField
                  label="Code color"
                  value={design.foreground}
                  onChange={(value) => setColors({ foreground: value })}
                />
                <ColorField
                  label="Background"
                  value={design.background}
                  onChange={(value) => setColors({ background: value, transparent: false })}
                />
              </div>
              <p className="studio-hint">
                Phones read a dark code on a light background most easily.
              </p>
              <Switch
                label="Transparent background"
                checked={design.transparent}
                onChange={(value) => setColors({ transparent: value })}
              />
            </section>
            <details className="design-advanced">
              <summary>
                Margin and scan settings
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <DesignPanel
                sections={["Corners", "Advanced"]}
                design={design}
                onChange={(next) => a.change({ design: next })}
                onNotice={a.notice}
              />
            </details>
          </>
        ) : (
          <DesignPanel
            sections={tab === "logo" ? ["Logo"] : ["Frame & label"]}
            design={design}
            onChange={(next) => a.change({ design: next })}
            onNotice={a.notice}
          />
        )}
      </div>
    </>
  );

  const batch = (
    <>
      <h1 className="studio-title is-small">Make up to 100 codes at once</h1>
      <p className="studio-lead">
        Put one link or one text on each line. Every code gets the design you see here.
      </p>
      <div className="tool-form">
        <label>
          What are you adding?
          <select value={s.batchType} onChange={(event) => a.setBatchType(event.target.value)}>
            <option value="url">Links</option>
            <option value="text">Text</option>
          </select>
        </label>
        <label>
          One per line
          <textarea
            rows={8}
            maxLength={300000}
            spellCheck={false}
            value={s.batch}
            onChange={(event) => a.setBatch(event.target.value)}
          />
        </label>
        <label className="studio-button file-button">
          <FileUp size={18} aria-hidden="true" />
          Import a CSV or text file
          <input
            type="file"
            accept=".csv,.txt,text/plain,text/csv"
            onChange={(event) => {
              a.importBatch(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        <div className="studio-actions">
          <button
            type="button"
            className="studio-button is-primary"
            disabled={busy || !s.batch.trim()}
            onClick={a.batchCodes}
          >
            <ArrowDownToLine size={19} aria-hidden="true" />
            {s.batchProgress || "Download as ZIP"}
          </button>
          <button
            type="button"
            className="studio-button"
            onClick={() => {
              a.setMode("create");
              enterCustomize();
            }}
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
            Customize
          </button>
          {formats}
        </div>
        <p className="studio-hint">PNG files in a ZIP are at most 2048 px wide.</p>
      </div>
    </>
  );

  const scan = (
    <>
      <h1 className="studio-title is-small">See what’s in a QR code</h1>
      <p className="studio-lead">
        Choose a photo or screenshot with a code in it. QR Studio reads it on your device and never
        opens a link by itself.
      </p>
      <div className="tool-form">
        <label className="scan-drop">
          <ScanLine size={30} aria-hidden="true" />
          <strong>{s.scanBusy ? "Reading your image…" : "Choose an image or drop it here"}</strong>
          <span>PNG, JPEG or WebP, up to 10 MB</span>
          <input
            type="file"
            aria-label="Choose an image with a QR code"
            disabled={s.scanBusy}
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => {
              a.scan(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>
        {s.scanError && (
          <p role="alert" className="scan-error">
            {s.scanError}
          </p>
        )}
        {s.scanResult && (
          <div className="scan-result">
            <label>
              This is in the code
              <textarea readOnly value={s.scanResult} rows={4} />
            </label>
            <div className="studio-actions">
              <button
                type="button"
                className="studio-button is-primary"
                onClick={() => {
                  a.change({ type: "text", values: { text: s.scanResult } });
                  go("create");
                }}
              >
                <Plus size={19} aria-hidden="true" />
                Make a code from this
              </button>
              <button type="button" className="studio-button" onClick={a.copyScan}>
                {s.scanCopy ? <Check size={18} /> : <Copy size={18} />}
                {s.scanCopy ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      <header className="studio-header">
        <Brand onClick={() => go("create")} />
        <nav aria-label="Main">
          {[
            ["create", "Make one", Plus],
            ["batch", "Make several", Layers],
            ["scan", "Scan", ScanLine],
          ].map(([value, label, Icon]) => (
            <button
              type="button"
              key={value}
              aria-current={mode === value ? "page" : undefined}
              onClick={() => go(value)}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
          <button type="button" onClick={a.openLibrary}>
            <Folder size={18} aria-hidden="true" />
            My codes
            {s.saved.length > 0 && <small>{s.saved.length}</small>}
          </button>
        </nav>
        <ThemeToggle />
      </header>

      <div className={"studio-workspace is-" + view}>
        <section className="studio-side" key={view}>
          {view === "design"
            ? customize
            : view === "batch"
              ? batch
              : view === "scan"
                ? scan
                : create}
        </section>
        <Stage
          state={s}
          view={view}
          onDesign={setColors}
          onStyle={selectStyle}
          onAllStyles={() => setStylesOpen(true)}
        />
      </div>

      <footer className="studio-footer">
        <p>What you put in a code stays on your device.</p>
        <a href="https://www.clyvora.tech/">More from Clyvora</a>
        <a href="https://github.com/Clyvora/QR-Studio" target="_blank" rel="noreferrer">
          Source code
        </a>
      </footer>

      <Dialog
        open={stylesOpen}
        onClose={() => setStylesOpen(false)}
        title="Pick a style"
        description="A style changes the shapes and the frame. Your colors and logo stay."
        size="lg"
      >
        <input
          type="search"
          className="style-search"
          aria-label="Search styles"
          placeholder="Search by name"
          value={styleSearch}
          onChange={(event) => setStyleSearch(event.target.value)}
        />
        <div className="style-filters" role="group" aria-label="Kind of style">
          {COLLECTIONS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={collection === category}
              onClick={() => setCollection(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        <div className="style-library">
          {visibleStyles.map((style) => (
            <StyleTile
              key={style.id}
              style={style}
              design={design}
              active={design.preset === style.id}
              onClick={() => {
                selectStyle(style);
                setStylesOpen(false);
              }}
            />
          ))}
        </div>
        {visibleStyles.length === 0 && (
          <p className="style-none">No style with that name. Try another word.</p>
        )}
      </Dialog>
    </>
  );
}
