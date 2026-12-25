import { QRCode } from "@qrcode/react";
import { ScanLine } from "lucide-react";
import { designToOptions } from "../../lib/design.js";
import { MONO_STYLES } from "../../lib/monoStyles.js";

export const COLOR_PAIRS = [
  { name: "Black", foreground: "#000000", background: "#ffffff" },
  { name: "Teal", foreground: "#12636a", background: "#ffffff" },
  { name: "Violet", foreground: "#4f3f93", background: "#ffffff" },
  { name: "Red", foreground: "#a33a25", background: "#ffffff" },
  { name: "Green", foreground: "#17694b", background: "#e9f4ec" },
  { name: "Black on yellow", foreground: "#252622", background: "#f3e27a" },
];

const TILES = Array.from({ length: 64 }, (_, index) => (index % 8) + Math.floor(index / 8));

export function StyleTile({ style, design, active, onClick }) {
  const options = designToOptions({
    ...style.design,
    foreground: design.foreground,
    background: design.background,
    cornerColor: design.cornerColor,
    frameColor: design.frameColor,
  });
  return (
    <button type="button" className="style-tile" aria-pressed={active} onClick={onClick}>
      <span className="style-tile-code" style={{ background: design.background }}>
        <QRCode value="https://clyvora.tech" {...options} size={180} aria-hidden="true" />
      </span>
      <span>{style.name}</span>
    </button>
  );
}

function Paper({ state: s }) {
  const { type, design } = s.project;
  const paper = design.frame === "banner" ? design.frameColor : design.background;
  // A new key restarts the build-up, so it plays when the shape of the code changes.
  const shape = [type, design.moduleStyle, design.cornerStyle, design.frame].join();
  return (
    <div
      className={
        "paper" + (s.ready ? "" : " is-waiting") + (design.transparent ? " checkerboard" : "")
      }
      style={design.transparent ? undefined : { background: paper }}
    >
      <QRCode
        {...s.options}
        value={s.payload || "https://example.com"}
        logo={s.ready ? s.options.logo : null}
        size={720}
        className="paper-code"
        title={s.ready ? "Your QR code" : "Example QR code"}
      />
      {!design.transparent && (
        <span className="paper-tiles" key={shape} aria-hidden="true">
          {TILES.map((step, index) => (
            <i key={index} style={{ "--step": step, background: paper }} />
          ))}
        </span>
      )}
    </div>
  );
}

function ScanView({ image, busy, found }) {
  return (
    <div className="scan-view">
      <div className={"scan-frame" + (found ? " is-found" : "")}>
        {image ? (
          <img src={image} alt="The image you chose" />
        ) : (
          <ScanLine size={72} strokeWidth={1.2} />
        )}
        {(busy || image) && <span key={image} className="scan-beam" aria-hidden="true" />}
        <b />
        <b />
        <b />
        <b />
      </div>
      {!image && <p>Your image appears here.</p>}
    </div>
  );
}

/** The coloured half of the screen. It always shows the code you are working on. */
export function Stage({ state: s, view, onDesign, onStyle, onAllStyles }) {
  const { design } = s.project;
  if (view === "scan")
    return (
      <aside className="stage" aria-label="Chosen image">
        <ScanView image={s.scanImage} busy={s.scanBusy} found={Boolean(s.scanResult)} />
      </aside>
    );
  return (
    <aside className={"stage stage-" + view} aria-label="Preview">
      <div className="paper-stack">
        {view === "batch" && (
          <>
            <span className="paper-back" style={{ background: design.background }} />
            <span className="paper-back" style={{ background: design.background }} />
          </>
        )}
        <Paper state={s} />
      </div>
      <div className="stage-controls">
        <div className="swatches" role="group" aria-label="Colors">
          {COLOR_PAIRS.map((pair) => (
            <button
              key={pair.name}
              type="button"
              className="swatch"
              title={pair.name}
              aria-label={pair.name}
              aria-pressed={
                !design.transparent &&
                design.foreground === pair.foreground &&
                design.background === pair.background
              }
              style={{ "--fg": pair.foreground, "--bg": pair.background }}
              onClick={() =>
                onDesign({
                  foreground: pair.foreground,
                  background: pair.background,
                  frameColor: pair.foreground,
                  cornerColor: "",
                  transparent: false,
                })
              }
            />
          ))}
        </div>
        <div className="style-row" role="group" aria-label="Styles">
          {MONO_STYLES.slice(0, 5).map((style) => (
            <StyleTile
              key={style.id}
              style={style}
              design={design}
              active={design.preset === style.id}
              onClick={() => onStyle(style)}
            />
          ))}
        </div>
        <button type="button" className="stage-link" onClick={onAllStyles}>
          See all {MONO_STYLES.length} styles
        </button>
      </div>
    </aside>
  );
}
