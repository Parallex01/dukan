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

import BatTechnicalDrawing from
  "@/components/engineering/BatTechnicalDrawing";

import {
  batParts,
  type BatPartId,
  type BatView,
} from "@/data/engineering/cricket-bat";

import { cn } from "@/lib/utils";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

interface Position {
  x: number;
  y: number;
}

interface Camera {
  zoom: number;
  position: Position;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  originX: number;
  originY: number;
}

const INITIAL_CAMERA: Camera = {
  zoom: MIN_ZOOM,
  position: {
    x: 0,
    y: 0,
  },
};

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

export default function BatExperience() {
  const [view, setView] =
    useState<BatView>("front");

  const [selectedPart, setSelectedPart] =
    useState<BatPartId>("blade");

  const [
    showMeasurements,
    setShowMeasurements,
  ] = useState(true);

  const [camera, setCamera] =
    useState<Camera>(INITIAL_CAMERA);

  const [dragging, setDragging] =
    useState(false);

  const viewportRef =
    useRef<HTMLDivElement>(null);

  const dragRef =
    useRef<DragState | null>(null);

  const { zoom, position } = camera;

  const activePart =
    batParts.find(
      (part) => part.id === selectedPart
    ) ?? batParts[2];

  /* Restrict movement to the drawing viewport */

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
        return {
          x: 0,
          y: 0,
        };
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

  /* Update camera without affecting the page */

  const changeZoom = useCallback(
    (
      multiplier: number,
      anchor?: Position
    ) => {
      setCamera((previous) => {
        const nextZoom = clamp(
          previous.zoom * multiplier,
          MIN_ZOOM,
          MAX_ZOOM
        );

        if (nextZoom === previous.zoom) {
          return previous;
        }

        const ratio =
          nextZoom / previous.zoom;

        const point = anchor ?? {
          x: 0,
          y: 0,
        };

        const nextPosition = {
          x:
            point.x -
            (
              point.x -
              previous.position.x
            ) * ratio,

          y:
            point.y -
            (
              point.y -
              previous.position.y
            ) * ratio,
        };

        return {
          zoom: nextZoom,

          position: constrainPosition(
            nextPosition,
            nextZoom
          ),
        };
      });
    },
    [constrainPosition]
  );

  /* Native wheel handler prevents browser zoom */

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    function handleWheel(event: WheelEvent) {
      if (!viewport) return;

      event.preventDefault();
      event.stopPropagation();

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport.clientHeight
            : 1;

      const delta =
        event.deltaY * multiplier;

      const rect =
        viewport.getBoundingClientRect();

      const anchor = {
        x:
          event.clientX -
          rect.left -
          rect.width / 2,

        y:
          event.clientY -
          rect.top -
          rect.height / 2,
      };

      changeZoom(
        Math.exp(-delta * 0.0025),
        anchor
      );
    }

    viewport.addEventListener(
      "wheel",
      handleWheel,
      {
        passive: false,
        capture: true,
      }
    );

    return () => {
      viewport.removeEventListener(
        "wheel",
        handleWheel,
        true
      );
    };
  }, [changeZoom]);

  /* Maintain valid position on viewport resize */

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const observer = new ResizeObserver(() => {
      setCamera((previous) => ({
        ...previous,

        position: constrainPosition(
          previous.position,
          previous.zoom
        ),
      }));
    });

    observer.observe(viewport);

    return () => observer.disconnect();
  }, [constrainPosition]);

  /* Zoom buttons */

  function updateZoom(nextZoom: number) {
    const safeZoom = clamp(
      nextZoom,
      MIN_ZOOM,
      MAX_ZOOM
    );

    changeZoom(safeZoom / zoom);
  }

  function zoomIn() {
    updateZoom(zoom + ZOOM_STEP);
  }

  function zoomOut() {
    updateZoom(zoom - ZOOM_STEP);
  }

  function resetView() {
    setCamera({
      zoom: MIN_ZOOM,

      position: {
        x: 0,
        y: 0,
      },
    });
  }

  function changeView(nextView: BatView) {
    setView(nextView);
    resetView();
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

    const nextPosition = {
      x:
        drag.originX +
        event.clientX -
        drag.startX,

      y:
        drag.originY +
        event.clientY -
        drag.startY,
    };

    setCamera((previous) => ({
      ...previous,

      position: constrainPosition(
        nextPosition,
        previous.zoom
      ),
    }));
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

  /* Local keyboard controls */

  function handleKeyboard(
    event: ReactKeyboardEvent<HTMLDivElement>
  ) {
    const key = event.key;

    if (
      (event.ctrlKey || event.metaKey) &&
      ["+", "=", "-", "0"].includes(key)
    ) {
      event.preventDefault();
      event.stopPropagation();

      if (key === "0") {
        resetView();
      } else if (key === "-") {
        zoomOut();
      } else {
        zoomIn();
      }

      return;
    }

    if (
      event.target !== event.currentTarget
    ) {
      return;
    }

    if (key === "+" || key === "=") {
      event.preventDefault();
      zoomIn();
      return;
    }

    if (key === "-") {
      event.preventDefault();
      zoomOut();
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
      ArrowLeft: {
        x: -30,
        y: 0,
      },

      ArrowRight: {
        x: 30,
        y: 0,
      },

      ArrowUp: {
        x: 0,
        y: -30,
      },

      ArrowDown: {
        x: 0,
        y: 30,
      },
    };

    const delta = movement[key];

    if (!delta) return;

    event.preventDefault();

    setCamera((previous) => ({
      ...previous,

      position: constrainPosition(
        {
          x:
            previous.position.x +
            delta.x,

          y:
            previous.position.y +
            delta.y,
        },
        previous.zoom
      ),
    }));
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
    disabled:hover:bg-transparent
  `;

  return (
    <div
      className="
        w-full
        min-w-0
        overflow-hidden
        border
        border-white/15
      "
    >
      <div
        className="
          grid
          min-w-0
          grid-cols-1
          lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]
        "
      >

        {/* Interactive drawing studio */}

        <div
          className="
            flex
            min-w-0
            flex-col
            overflow-hidden
            border-b
            border-white/15
            lg:border-b-0
            lg:border-r
          "
        >

          {/* Main toolbar */}

          <div
            className="
              flex
              shrink-0
              flex-wrap
              items-center
              justify-between
              gap-3
              border-b
              border-white/15
              px-4
              py-3
              sm:px-6
            "
          >

            {/* View selector */}

            <div
              className="
                flex
                items-center
                border
                border-white/20
              "
            >
              {(
                [
                  {
                    id: "front",
                    label: "Front view",
                  },
                  {
                    id: "side",
                    label: "Side profile",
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
                      ? "bg-white text-field-green"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Measurement toggle */}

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
                  cursor-pointer
                  accent-field-brass
                "
              />

              Measurements
            </label>
          </div>

          {/* Isolated drawing viewport */}

          <div
            ref={viewportRef}
            tabIndex={0}
            role="region"
            aria-label="Cricket bat drawing. Scroll to zoom, drag to pan, and press zero to reset."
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
                w-full
                min-w-0
                select-none
                overflow-hidden
                bg-[#11251C]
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
                "clamp(300px, 52svh, 480px)",

              minHeight:
                "clamp(300px, 52svh, 480px)",

              maxHeight: "480px",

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
                    rgba(255,255,255,0.025) 1px,
                    transparent 1px
                  ),
                  linear-gradient(
                    to bottom,
                    rgba(255,255,255,0.025) 1px,
                    transparent 1px
                  )
                `,

                backgroundSize:
                  "36px 36px",
              }}
            />

            {/* Fixed studio title */}

            <div
              className="
                pointer-events-none
                absolute
                left-4
                top-4
                z-10
                sm:left-6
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
                  text-white/50
                "
              >
                {view === "front"
                  ? "Front elevation"
                  : "Side elevation"}
              </p>
            </div>

            {/* Only this layer scales */}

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
                  px-2
                  pb-9
                  pt-8
                  sm:px-6
                "
              >
                <BatTechnicalDrawing
                  view={view}
                  selectedPart={selectedPart}
                  showMeasurements={
                    showMeasurements
                  }
                  onSelectPart={
                    setSelectedPart
                  }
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
                border-white/20
                bg-field-green
                sm:right-6
              "
            >
              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out"
                onClick={zoomOut}
                disabled={
                  zoom <= MIN_ZOOM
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
                  border-white/15
                  px-2
                  text-center
                  font-mono
                  text-xs
                  tabular-nums
                  text-white/80
                "
              >
                {Math.round(zoom * 100)}%
              </span>

              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in"
                onClick={zoomIn}
                disabled={
                  zoom >= MAX_ZOOM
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
                aria-label="Reset zoom and position"
                title="Reset view"
                onClick={resetView}
                className={cn(
                  zoomButtonStyles,
                  "border-l border-white/15"
                )}
              >
                <RotateCcw
                  size={16}
                  strokeWidth={1.5}
                />
              </button>
            </div>

            {/* Interaction hint */}

            <div
              className="
                pointer-events-none
                absolute
                bottom-6
                left-4
                z-10
                hidden
                items-center
                gap-2
                text-white/50
                sm:flex
                sm:left-6
              "
            >
              <Move
                size={14}
                strokeWidth={1.5}
              />

              <span
                className="
                  font-interface
                  text-xs
                "
              >
                {zoom > MIN_ZOOM
                  ? "Drag to pan"
                  : "Scroll to zoom"}
              </span>
            </div>
          </div>
        </div>

        {/* Construction inspector */}

        <div
          className="
            flex
            min-w-0
            flex-col
            justify-center
            p-5
            sm:p-7
            xl:p-9
          "
        >
          <div>
            <h3
              className="
                font-display
                text-2xl
                leading-tight
                sm:text-3xl
              "
            >
              Explore the construction.
            </h3>

            <p
              className="
                mt-3
                max-w-sm
                text-sm
                leading-relaxed
                text-white/70
              "
            >
              Select a region of the bat
              to examine its materials
              and construction.
            </p>
          </div>

          {/* Construction selector */}

          <div
            className="
              mt-5
              border-t
              border-white/20
            "
          >
            {batParts.map((part) => {
              const active =
                selectedPart === part.id;

              return (
                <button
                  key={part.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    setSelectedPart(part.id)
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
                      py-3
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
                      `
                        transition-transform
                        duration-300
                        ease-luxury
                      `,
                      active
                        ? "translate-x-1"
                        : "translate-x-0"
                    )}
                  >
                    {part.name}
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      `
                        h-px
                        shrink-0
                        bg-field-brass
                        transition-all
                        duration-300
                      `,
                      active
                        ? "w-7"
                        : "w-0"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Material information */}

          <div
            aria-live="polite"
            className="
              mt-5
              min-h-[145px]
            "
          >
            <p
              className="
                font-mono
                text-[11px]
                tracking-wide
                text-field-brass
              "
            >
              {activePart.material}
            </p>

            <h4
              className="
                mt-2
                font-display
                text-2xl
                leading-tight
                sm:text-3xl
              "
            >
              {activePart.name}
            </h4>

            <p
              className="
                mt-3
                max-w-md
                text-sm
                leading-[1.8]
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
          items-center
          justify-between
          gap-3
          border-t
          border-white/15
          px-4
          py-3
          font-mono
          text-[10px]
          text-white/50
          sm:px-6
        "
      >
        <span>
          FIELDWORK ENGINEERING STUDIO
        </span>

        <span>
          Illustrative construction study
          / Not to scale
        </span>
      </div>
    </div>
  );
}