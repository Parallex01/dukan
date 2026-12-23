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

import HelmetTechnicalDrawing from
  "@/components/engineering/HelmetTechnicalDrawing";

import {
  helmetParts,
  helmetViews,
  type HelmetPartId,
  type HelmetView,
} from "@/data/engineering/helmet-study";

import { cn } from "@/lib/utils";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

interface Point {
  x: number;
  y: number;
}

interface Camera {
  zoom: number;
  position: Point;
}

interface DragState {
  pointerId: number;
  start: Point;
  origin: Point;
}

const INITIAL_CAMERA: Camera = {
  zoom: 1,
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

export default function HelmetExperience() {
  const [view, setView] =
    useState<HelmetView>("exterior");

  const [selectedPart, setSelectedPart] =
    useState<HelmetPartId>("shell");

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
    helmetParts.find(
      (part) => part.id === selectedPart
    ) ?? helmetParts[0];

  /* Constrain drawing movement */

  const constrainPosition = useCallback(
    (
      point: Point,
      scale: number
    ): Point => {
      const viewport =
        viewportRef.current;

      if (
        !viewport ||
        scale <= MIN_ZOOM
      ) {
        return { x: 0, y: 0 };
      }

      const maxX =
        viewport.clientWidth *
        (scale - 1) / 2;

      const maxY =
        viewport.clientHeight *
        (scale - 1) / 2;

      return {
        x: clamp(
          point.x,
          -maxX,
          maxX
        ),

        y: clamp(
          point.y,
          -maxY,
          maxY
        ),
      };
    },
    []
  );

  /* Atomic camera updates */

  const changeZoom = useCallback(
    (
      calculate: (current: number) => number,
      anchor: Point = { x: 0, y: 0 }
    ) => {
      setCamera((previous) => {
        const nextZoom = clamp(
          calculate(previous.zoom),
          MIN_ZOOM,
          MAX_ZOOM
        );

        if (
          nextZoom === previous.zoom
        ) {
          return previous;
        }

        const ratio =
          nextZoom / previous.zoom;

        return {
          zoom: nextZoom,

          position: constrainPosition(
            {
              x:
                anchor.x -
                (
                  anchor.x -
                  previous.position.x
                ) * ratio,

              y:
                anchor.y -
                (
                  anchor.y -
                  previous.position.y
                ) * ratio,
            },
            nextZoom
          ),
        };
      });
    },
    [constrainPosition]
  );

  /* Native localized wheel zoom */

  useEffect(() => {
    const viewport =
      viewportRef.current;

    if (!viewport) return;

    function handleWheel(event: WheelEvent) {
      if (!viewport) return;

      event.preventDefault();
      event.stopPropagation();

      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport.clientHeight
            : 1;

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

      const multiplier = Math.exp(
        -event.deltaY * unit * 0.0025
      );

      changeZoom(
        (current) =>
          current * multiplier,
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

  /* Keep the camera valid after resizing */

  useEffect(() => {
    const viewport =
      viewportRef.current;

    if (!viewport) return;

    const observer =
      new ResizeObserver(() => {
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

  function zoomIn() {
    changeZoom(
      (current) => current + ZOOM_STEP
    );
  }

  function zoomOut() {
    changeZoom(
      (current) => current - ZOOM_STEP
    );
  }

  function resetView() {
    setCamera({
      zoom: MIN_ZOOM,
      position: { x: 0, y: 0 },
    });
  }

  function changeView(nextView: HelmetView) {
    setView(nextView);

    if (
      nextView === "exterior" &&
      selectedPart === "padding"
    ) {
      setSelectedPart("shell");
    }

    resetView();
  }

  function selectPart(part: HelmetPartId) {
    setSelectedPart(part);

    if (
      part === "padding" &&
      view === "exterior"
    ) {
      setView("section");
      resetView();
    }
  }

  /* Dragging */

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

      start: {
        x: event.clientX,
        y: event.clientY,
      },

      origin: {
        ...position,
      },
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

    setCamera((previous) => ({
      ...previous,

      position: constrainPosition(
        {
          x:
            drag.origin.x +
            event.clientX -
            drag.start.x,

          y:
            drag.origin.y +
            event.clientY -
            drag.start.y,
        },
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

  /* Keyboard controls */

  function handleKeyboard(
    event: ReactKeyboardEvent<HTMLDivElement>
  ) {
    const key = event.key;

    const zoomKeys = [
      "+",
      "=",
      "-",
      "0",
    ];

    if (
      zoomKeys.includes(key) &&
      (
        event.target === event.currentTarget ||
        event.ctrlKey ||
        event.metaKey
      )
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
      event.target !== event.currentTarget ||
      zoom <= MIN_ZOOM
    ) {
      return;
    }

    const movement: Record<string, Point> = {
      ArrowLeft: { x: -30, y: 0 },
      ArrowRight: { x: 30, y: 0 },
      ArrowUp: { x: 0, y: -30 },
      ArrowDown: { x: 0, y: 30 },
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

  const zoomButtonClass = `
    flex
    size-10
    shrink-0
    items-center
    justify-center
    text-white/80
    transition-colors
    hover:bg-white/10
    hover:text-white
    disabled:cursor-not-allowed
    disabled:opacity-25
  `;

  return (
    <div
      className="
        w-full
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
          lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]
        "
      >
        {/* Drawing studio */}

        <div
          className="
            flex
            min-w-0
            flex-col
            overflow-hidden
            border-b
            border-white/20
            lg:border-b-0
            lg:border-r
          "
        >
          {/* View toolbar */}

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
                max-w-full
                flex-wrap
                border
                border-white/20
              "
            >
              {helmetViews.map((item) => (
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
                      px-3
                      font-interface
                      text-[13px]
                      transition-colors
                      duration-300
                      sm:px-4
                      sm:text-sm
                    `,
                    view === item.id
                      ? "bg-white text-field-black"
                      : "text-white/70 hover:bg-white/10"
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
                text-white/75
              "
            >
              <input
                type="checkbox"
                checked={showMeasurements}
                disabled={
                  view === "exploded"
                }
                onChange={(event) =>
                  setShowMeasurements(
                    event.target.checked
                  )
                }
                className="
                  size-4
                  accent-field-brass
                  disabled:opacity-30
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
            aria-label="Helmet drawing. Scroll to zoom, drag to pan, or use keyboard controls."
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
                bg-[#101410]
                focus-visible:outline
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

              contain: "layout paint",

              overscrollBehavior: "contain",

              touchAction:
                zoom > MIN_ZOOM
                  ? "none"
                  : "pan-y",
            }}
          >
            {/* Technical grid */}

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
                top-4
                z-10
              "
            >
              <p
                className="
                  font-mono
                  text-[10px]
                  tracking-[0.1em]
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
                {
                  helmetViews.find(
                    (item) => item.id === view
                  )?.label
                }
              </p>
            </div>

            {/* Only the drawing transforms */}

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
                  pb-12
                  pt-10
                  sm:px-5
                "
              >
                <HelmetTechnicalDrawing
                  view={view}
                  selectedPart={selectedPart}
                  showMeasurements={
                    showMeasurements
                  }
                  onSelectPart={selectPart}
                />
              </div>
            </div>

            {/* Fixed camera controls */}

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
                bg-field-black
              "
            >
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= MIN_ZOOM}
                onClick={zoomOut}
                className={zoomButtonClass}
              >
                <Minus
                  size={17}
                  strokeWidth={1.5}
                />
              </button>

              <span
                aria-live="polite"
                className="
                  min-w-[60px]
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
                onClick={zoomIn}
                className={zoomButtonClass}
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
                  zoomButtonClass,
                  "border-l border-white/20"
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
                left-5
                hidden
                items-center
                gap-2
                text-white/50
                sm:flex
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
          <h2
            className="
              font-display
              text-3xl
              leading-tight
            "
          >
            Explore the construction.
          </h2>

          <p
            className="
              mt-3
              max-w-sm
              text-sm
              leading-[1.8]
              text-white/65
            "
          >
            Examine the individual components
            that form a cricket helmet.
          </p>

          <div
            className="
              mt-5
              border-t
              border-white/20
            "
          >
            {helmetParts.map((part) => {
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
                        shrink-0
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

          {/* Selected material details */}

          <div
            aria-live="polite"
            className="mt-6 min-h-[155px]"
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
                mt-2
                font-display
                text-3xl
                leading-tight
              "
            >
              {activePart.name}
            </h3>

            <p
              className="
                mt-3
                text-sm
                leading-[1.85]
                text-white/70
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
          py-3
          font-mono
          text-[10px]
          text-white/45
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