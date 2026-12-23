"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import {
  Minus,
  Plus,
  RotateCcw,
  Move,
} from "lucide-react";

import BallTechnicalDrawing from
  "@/components/engineering/BallTechnicalDrawing";

import {
  ballParts,
  type BallPartId,
  type BallView,
} from "@/data/engineering/ball-study";

import { cn } from "@/lib/utils";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

interface Position {
  x: number;
  y: number;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
}

function clamp(
  value: number,
  min: number,
  max: number
) {
  return Math.min(
    Math.max(value, min),
    max
  );
}

export default function BallExperience() {
  const [view, setView] =
    useState<BallView>("front");

  const [selectedPart, setSelectedPart] =
    useState<BallPartId>("leather");

  const [showMeasurements, setShowMeasurements] =
    useState(true);

  const [zoom, setZoom] =
    useState(MIN_ZOOM);

  const [position, setPosition] =
    useState<Position>({
      x: 0,
      y: 0,
    });

  const [dragging, setDragging] =
    useState(false);

  const viewportRef =
    useRef<HTMLDivElement>(null);

  const dragRef =
    useRef<DragState | null>(null);

  const activePart =
    ballParts.find(
      (part) => part.id === selectedPart
    ) ?? ballParts[0];

  const constrainPosition = useCallback(
    (
      nextPosition: Position,
      currentZoom: number
    ): Position => {
      const viewport = viewportRef.current;

      if (
        !viewport ||
        currentZoom <= MIN_ZOOM
      ) {
        return { x: 0, y: 0 };
      }

      const maxX =
        viewport.clientWidth *
        (currentZoom - 1) / 2;

      const maxY =
        viewport.clientHeight *
        (currentZoom - 1) / 2;

      return {
        x: clamp(
          nextPosition.x,
          -maxX,
          maxX
        ),

        y: clamp(
          nextPosition.y,
          -maxY,
          maxY
        ),
      };
    },
    []
  );

  /* Localized wheel zoom */

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      event.stopPropagation();

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport!.clientHeight
            : 1;

      const nextZoom = clamp(
        zoom *
          Math.exp(
            -event.deltaY * multiplier * 0.0025
          ),
        MIN_ZOOM,
        MAX_ZOOM
      );

      const rect =
        viewport!.getBoundingClientRect();

      const x =
        event.clientX -
        rect.left -
        rect.width / 2;

      const y =
        event.clientY -
        rect.top -
        rect.height / 2;

      const ratio = nextZoom / zoom;

      setZoom(nextZoom);

      setPosition((previous) =>
        constrainPosition(
          {
            x: x - (x - previous.x) * ratio,
            y: y - (y - previous.y) * ratio,
          },
          nextZoom
        )
      );
    }

    viewport.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    );

    return () => {
      viewport.removeEventListener(
        "wheel",
        handleWheel
      );
    };
  }, [zoom, constrainPosition]);

  function updateZoom(nextZoom: number) {
    const safeZoom = clamp(
      nextZoom,
      MIN_ZOOM,
      MAX_ZOOM
    );

    setZoom(safeZoom);

    setPosition((previous) =>
      constrainPosition(
        previous,
        safeZoom
      )
    );
  }

  function resetView() {
    setZoom(MIN_ZOOM);

    setPosition({
      x: 0,
      y: 0,
    });
  }

  function changeView(nextView: BallView) {
    setView(nextView);

    if (
      nextView === "front" &&
      (
        selectedPart === "yarn" ||
        selectedPart === "core"
      )
    ) {
      setSelectedPart("leather");
    }

    resetView();
  }

  function selectPart(part: BallPartId) {
    setSelectedPart(part);

    if (
      view === "front" &&
      (
        part === "yarn" ||
        part === "core"
      )
    ) {
      setView("side");
      resetView();
    }
  }

  /* Pointer dragging */

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    if (zoom <= MIN_ZOOM) return;

    if (!event.isPrimary) return;

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    if (
      event.target instanceof Element &&
      event.target.closest(
        "[data-annotation],button,input"
      )
    ) {
      return;
    }

    dragRef.current = {
      pointerId: event.pointerId,

      startX: event.clientX,
      startY: event.clientY,

      originX: position.x,
      originY: position.y,
    };

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    setDragging(true);
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    const drag = dragRef.current;

    if (
      !drag ||
      drag.pointerId !== event.pointerId
    ) {
      return;
    }

    setPosition(
      constrainPosition(
        {
          x:
            drag.originX +
            event.clientX -
            drag.startX,

          y:
            drag.originY +
            event.clientY -
            drag.startY,
        },
        zoom
      )
    );
  }

  function handlePointerEnd(
    event: ReactPointerEvent<HTMLDivElement>
  ) {
    if (
      dragRef.current?.pointerId !==
      event.pointerId
    ) {
      return;
    }

    dragRef.current = null;

    setDragging(false);

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }
  }

  /* Keyboard interaction */

  function handleKeyboard(
    event: ReactKeyboardEvent<HTMLDivElement>
  ) {
    if (
      event.target !== event.currentTarget
    ) {
      return;
    }

    const key = event.key;

    if (
      key === "+" ||
      key === "="
    ) {
      event.preventDefault();
      updateZoom(zoom + ZOOM_STEP);
      return;
    }

    if (key === "-") {
      event.preventDefault();
      updateZoom(zoom - ZOOM_STEP);
      return;
    }

    if (key === "0") {
      event.preventDefault();
      resetView();
      return;
    }

    if (zoom <= MIN_ZOOM) return;

    const movement: Record<
      string,
      Position
    > = {
      ArrowLeft: { x: -30, y: 0 },
      ArrowRight: { x: 30, y: 0 },
      ArrowUp: { x: 0, y: -30 },
      ArrowDown: { x: 0, y: 30 },
    };

    const delta = movement[key];

    if (!delta) return;

    event.preventDefault();

    setPosition((previous) =>
      constrainPosition(
        {
          x: previous.x + delta.x,
          y: previous.y + delta.y,
        },
        zoom
      )
    );
  }

  const zoomButtonStyles = `
    flex
    size-10
    shrink-0
    items-center
    justify-center
    text-white/80
    transition-colors
    duration-200
    hover:bg-white/10
    hover:text-white
    disabled:cursor-not-allowed
    disabled:opacity-25
  `;

  return (
    <div
      className="
        min-w-0
        overflow-hidden
        border
        border-white/20
      "
    >
      <div
        className="
          grid
          min-w-0
          grid-cols-1
          lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]
        "
      >
        {/* Drawing studio */}

        <div
          className="
            min-w-0
            overflow-hidden
            border-b
            border-white/20
            lg:border-b-0
            lg:border-r
          "
        >
          {/* Main toolbar */}

          <div
            className="
              flex
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-white/20
              px-4
              py-3
              sm:px-6
            "
          >
            <div
              className="
                flex
                border
                border-white/25
              "
            >
              {(
                [
                  {
                    id: "front",
                    label: "Exterior",
                  },

                  {
                    id: "side",
                    label: "Cross-section",
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={
                    view === item.id
                  }
                  onClick={() =>
                    changeView(item.id)
                  }
                  className={cn(
                    `
                      min-h-10
                      px-4
                      font-interface
                      text-sm
                      transition-colors
                      duration-300
                    `,
                    view === item.id
                      ? "bg-white text-field-burgundy"
                      : "text-white/75 hover:bg-white/10"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <label
              className="
                flex
                cursor-pointer
                items-center
                gap-2
                font-interface
                text-sm
                text-white/80
              "
            >
              <input
                type="checkbox"
                checked={showMeasurements}
                onChange={(event) =>
                  setShowMeasurements(
                    event.target.checked
                  )
                }
                className="
                  size-4
                  accent-field-brass
                "
              />

              Measurements
            </label>
          </div>

          {/* Fixed-size viewport */}

          <div
            ref={viewportRef}
            tabIndex={0}
            role="region"
            aria-label="Cricket ball drawing. Scroll or use plus and minus to zoom. Drag or use arrow keys to pan. Press zero to reset."
            onKeyDown={handleKeyboard}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={() => {
              dragRef.current = null;
              setDragging(false);
            }}
            className={cn(
              `
                relative
                isolate
                min-w-0
                select-none
                overflow-hidden
                bg-[#34141d]
                focus-visible:outline
                focus-visible:outline-1
                focus-visible:outline-field-brass
              `,
              zoom > MIN_ZOOM
                ? dragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : "cursor-default"
            )}
            style={{
              height:
                "clamp(340px, 54svh, 520px)",

              contain: "layout paint",

              overscrollBehavior: "contain",

              touchAction:
                zoom > MIN_ZOOM
                  ? "none"
                  : "pan-y",
            }}
          >
            {/* Fixed technical grid */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-0
              "
              style={{
                backgroundImage: `
                  linear-gradient(
                    to right,
                    rgba(255,255,255,0.035) 1px,
                    transparent 1px
                  ),
                  linear-gradient(
                    to bottom,
                    rgba(255,255,255,0.035) 1px,
                    transparent 1px
                  )
                `,

                backgroundSize: "32px 32px",
              }}
            />

            {/* Fixed drawing title */}

            <div
              className="
                pointer-events-none
                absolute
                left-5
                top-5
                z-10
              "
            >
              <p
                className="
                  font-mono
                  text-[10px]
                  tracking-[0.12em]
                  text-field-brass
                "
              >
                CONSTRUCTION STUDY
              </p>

              <p
                className="
                  mt-1
                  font-interface
                  text-xs
                  text-white/55
                "
              >
                {view === "front"
                  ? "Exterior elevation"
                  : "Sectional elevation"}
              </p>
            </div>

            {/* Only this layer transforms */}

            <div
              className="
                absolute
                inset-0
                flex
                items-center
                justify-center
              "
              style={{
                transform: `
                  translate3d(
                    ${position.x}px,
                    ${position.y}px,
                    0
                  )
                  scale(${zoom})
                `,

                transformOrigin:
                  "center center",
              }}
            >
              <div
                className="
                  flex
                  h-full
                  w-full
                  items-center
                  justify-center
                  px-3
                  pb-12
                  pt-12
                  sm:px-6
                "
              >
                <BallTechnicalDrawing
                  view={view}
                  selectedPart={selectedPart}
                  showMeasurements={
                    showMeasurements
                  }
                  onSelectPart={selectPart}
                />
              </div>
            </div>

            {/* Fixed zoom toolbar */}

            <div
              onPointerDown={(event) =>
                event.stopPropagation()
              }
              className="
                absolute
                bottom-4
                right-4
                z-20
                flex
                items-center
                border
                border-white/25
                bg-field-burgundy
              "
            >
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= MIN_ZOOM}
                onClick={() =>
                  updateZoom(zoom - ZOOM_STEP)
                }
                className={zoomButtonStyles}
              >
                <Minus
                  size={17}
                  strokeWidth={1.5}
                />
              </button>

              <span
                aria-live="polite"
                className="
                  min-w-[58px]
                  border-x
                  border-white/20
                  px-2
                  text-center
                  font-mono
                  text-xs
                  tabular-nums
                "
              >
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= MAX_ZOOM}
                onClick={() =>
                  updateZoom(zoom + ZOOM_STEP)
                }
                className={zoomButtonStyles}
              >
                <Plus
                  size={17}
                  strokeWidth={1.5}
                />
              </button>

              <button
                type="button"
                aria-label="Reset drawing"
                onClick={resetView}
                className={cn(
                  zoomButtonStyles,
                  "border-l border-white/20"
                )}
              >
                <RotateCcw
                  size={16}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            <div
              className="
                pointer-events-none
                absolute
                bottom-6
                left-5
                hidden
                items-center
                gap-2
                text-white/50
                sm:flex
              "
            >
              <Move size={14} />

              <span className="font-interface text-xs">
                {zoom > MIN_ZOOM
                  ? "Drag to pan"
                  : "Scroll to zoom"}
              </span>
            </div>
          </div>
        </div>

        {/* Material inspector */}

        <div
          className="
            flex
            min-w-0
            flex-col
            justify-center
            p-6
            sm:p-8
            xl:p-10
          "
        >
          <h2
            className="
              font-display
              text-3xl
              leading-tight
              xl:text-4xl
            "
          >
            Explore the construction.
          </h2>

          <p
            className="
              mt-4
              max-w-sm
              text-sm
              leading-[1.8]
              text-white/70
            "
          >
            Select a material to examine the
            construction beneath the surface.
          </p>

          <div
            className="
              mt-7
              border-t
              border-white/20
            "
          >
            {ballParts.map((part) => {
              const active =
                selectedPart === part.id;

              return (
                <button
                  key={part.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    selectPart(part.id)
                  }
                  className={cn(
                    `
                      flex
                      w-full
                      items-center
                      justify-between
                      gap-3
                      border-b
                      border-white/20
                      py-4
                      text-left
                      font-interface
                      text-[16px]
                      transition-colors
                      duration-300
                    `,
                    active
                      ? "text-field-brass"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  <span
                    className={cn(
                      "transition-transform duration-300",
                      active && "translate-x-1"
                    )}
                  >
                    {part.name}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      `
                        h-px
                        bg-field-brass
                        transition-all
                        duration-300
                      `,
                      active ? "w-7" : "w-0"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="
              mt-7
              min-h-[170px]
            "
          >
            <p
              className="
                font-mono
                text-[11px]
                text-field-brass
              "
            >
              {activePart.material}
            </p>

            <h3
              className="
                mt-3
                font-display
                text-[32px]
                leading-tight
              "
            >
              {activePart.name}
            </h3>

            <p
              className="
                mt-4
                text-sm
                leading-[1.9]
                text-white/75
              "
            >
              {activePart.description}
            </p>
          </div>
        </div>
      </div>

      {/* Studio footer */}

      <div
        className="
          flex
          flex-wrap
          justify-between
          gap-3
          border-t
          border-white/20
          px-5
          py-4
          font-mono
          text-[10px]
          text-white/45
          sm:px-6
        "
      >
        <span>
          FIELDWORK ENGINEERING STUDIO
        </span>

        <span>
          Illustrative construction study
        </span>
      </div>
    </div>
  );
}