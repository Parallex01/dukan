"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  type PointerEvent,
} from "react";

import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  X,
} from "lucide-react";

import CampaignImage from
  "@/components/shared/CampaignImage";

import type { Product } from "@/types/product";

import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  product: Product;
}

interface Position {
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export default function ProductGallery({
  product,
}: ProductGalleryProps) {
  const availableImages = product.imageReady
    ? product.images.filter(Boolean)
    : [];

  const [activeIndex, setActiveIndex] =
    useState(0);

  const [zoom, setZoom] = useState(1);

  const [position, setPosition] =
    useState<Position>({
      x: 0,
      y: 0,
    });

  const [fullscreen, setFullscreen] =
    useState(false);

  const [dragging, setDragging] =
    useState(false);

  const viewportRef =
    useRef<HTMLDivElement>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const fullscreenButtonRef =
    useRef<HTMLButtonElement>(null);

  const dragRef = useRef<{
    x: number;
    y: number;
    startX: number;
    startY: number;
  } | null>(null);

  const activeImage =
    availableImages[activeIndex] ?? "";

  const constrain = useCallback(
    (
      nextPosition: Position,
      nextZoom: number
    ): Position => {
      const viewport = viewportRef.current;

      if (!viewport || nextZoom <= 1) {
        return { x: 0, y: 0 };
      }

      const maxX =
        (viewport.clientWidth *
          (nextZoom - 1)) /
        2;

      const maxY =
        (viewport.clientHeight *
          (nextZoom - 1)) /
        2;

      return {
        x: Math.min(
          maxX,
          Math.max(-maxX, nextPosition.x)
        ),

        y: Math.min(
          maxY,
          Math.max(-maxY, nextPosition.y)
        ),
      };
    },
    []
  );

  function resetView() {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  }

  function changeZoom(value: number) {
    const nextZoom = Math.min(
      MAX_ZOOM,
      Math.max(MIN_ZOOM, value)
    );

    setZoom(nextZoom);

    setPosition((previous) =>
      constrain(previous, nextZoom)
    );
  }

  function move(x: number, y: number) {
    setPosition((previous) =>
      constrain(
        {
          x: previous.x + x,
          y: previous.y + y,
        },
        zoom
      )
    );
  }

  function selectImage(index: number) {
    if (!availableImages.length) return;

    setActiveIndex(
      (
        index +
        availableImages.length
      ) % availableImages.length
    );

    resetView();
  }

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (zoom <= 1 || !activeImage) return;

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    event.currentTarget.setPointerCapture(
      event.pointerId
    );

    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      startX: position.x,
      startY: position.y,
    };

    setDragging(true);
  }

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (!dragRef.current) return;

    const drag = dragRef.current;

    setPosition(
      constrain(
        {
          x:
            drag.startX +
            event.clientX -
            drag.x,

          y:
            drag.startY +
            event.clientY -
            drag.y,
        },
        zoom
      )
    );
  }

  function stopDragging() {
    dragRef.current = null;
    setDragging(false);
  }

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport || !activeImage) return;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      event.stopPropagation();

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? viewport!.clientHeight
            : 1;

      const nextZoom = Math.min(
        MAX_ZOOM,
        Math.max(
          MIN_ZOOM,
          zoom *
            Math.exp(
              -event.deltaY *
                multiplier *
                0.002
            )
        )
      );

      const bounds =
        viewport!.getBoundingClientRect();

      const pointerX =
        event.clientX -
        bounds.left -
        bounds.width / 2;

      const pointerY =
        event.clientY -
        bounds.top -
        bounds.height / 2;

      const ratio = nextZoom / zoom;

      setZoom(nextZoom);

      setPosition((previous) =>
        constrain(
          {
            x:
              pointerX -
              (pointerX - previous.x) *
                ratio,

            y:
              pointerY -
              (pointerY - previous.y) *
                ratio,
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
  }, [
    zoom,
    constrain,
    fullscreen,
    activeImage,
  ]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !fullscreen) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [fullscreen]);

  function closeFullscreen() {
    setFullscreen(false);
    resetView();

    requestAnimationFrame(() => {
      fullscreenButtonRef.current?.focus();
    });
  }

  const controlClass = `
    flex h-10 w-10 shrink-0
    items-center justify-center
    border border-field-border
    bg-white text-field-green
    transition-colors
    hover:bg-field-green hover:text-white
    disabled:pointer-events-none
    disabled:opacity-30
  `;

  function renderGallery(expanded: boolean) {
    return (
      <div className="min-w-0">
        <div
          className="
            relative overflow-hidden
            bg-field-silver
          "
        >
          <div
            ref={viewportRef}
            tabIndex={0}
            aria-label="Interactive product image. Use plus and minus to zoom, arrow keys to move."
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onLostPointerCapture={stopDragging}
            onKeyDown={(event) => {
              if (!activeImage) return;

              switch (event.key) {
                case "+":
                case "=":
                  event.preventDefault();
                  changeZoom(zoom + 0.25);
                  break;

                case "-":
                  event.preventDefault();
                  changeZoom(zoom - 0.25);
                  break;

                case "0":
                  event.preventDefault();
                  resetView();
                  break;

                case "ArrowLeft":
                  event.preventDefault();
                  move(-30, 0);
                  break;

                case "ArrowRight":
                  event.preventDefault();
                  move(30, 0);
                  break;

                case "ArrowUp":
                  event.preventDefault();
                  move(0, -30);
                  break;

                case "ArrowDown":
                  event.preventDefault();
                  move(0, 30);
                  break;
              }
            }}
            className={cn(
              "relative isolate overflow-hidden select-none outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-field-brass",
              expanded
                ? "h-[min(65dvh,760px)]"
                : "aspect-[4/4.5] lg:aspect-[4/5]",
              zoom > 1
                ? dragging
                  ? "cursor-grabbing"
                  : "cursor-grab"
                : activeImage
                  ? "cursor-zoom-in"
                  : ""
            )}
            style={{
              touchAction:
                zoom > 1 ? "none" : "pan-y",
            }}
          >
            {activeImage ? (
              <div
                className="
                  pointer-events-none
                  absolute inset-0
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
                  transformOrigin: "center",
                }}
              >
                <CampaignImage
                  src={activeImage}
                  alt={product.name}
                  background="transparent"
                  fit="contain"
                  priority
                  sizes={
                    expanded
                      ? "90vw"
                      : "(max-width: 1024px) 100vw, 55vw"
                  }
                  className="h-full w-full"
                  imageClassName="p-8 md:p-12"
                  placeholderLabel={product.name}
                />
              </div>
            ) : (
              <div
                className="
                  absolute inset-0
                  flex flex-col
                  items-center justify-center
                  px-8 text-center
                "
              >
                <span
                  className="
                    font-interface
                    text-sm tracking-[0.2em]
                    text-field-muted
                  "
                >
                  FIELDWORK
                </span>

                <span
                  className="
                    mt-5 max-w-[320px]
                    font-display
                    text-3xl text-field-green
                    md:text-4xl
                  "
                >
                  {product.name}
                </span>

                <span
                  className="
                    mt-4 text-xs
                    text-field-muted
                  "
                >
                  Product photography pending
                </span>
              </div>
            )}
          </div>

          {availableImages.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  selectImage(activeIndex - 1)
                }
                className={cn(
                  controlClass,
                  "absolute left-3 top-1/2 -translate-y-1/2"
                )}
              >
                <ChevronLeft size={19} />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  selectImage(activeIndex + 1)
                }
                className={cn(
                  controlClass,
                  "absolute right-3 top-1/2 -translate-y-1/2"
                )}
              >
                <ChevronRight size={19} />
              </button>
            </>
          )}

          <div
            className="
              absolute bottom-4 left-4
              bg-white/90 px-3 py-2
              font-mono text-xs
              text-field-green
            "
          >
            {Math.round(zoom * 100)}%
          </div>

          <button
            ref={
              expanded
                ? undefined
                : fullscreenButtonRef
            }
            type="button"
            aria-label={
              expanded
                ? "Exit fullscreen"
                : "Open fullscreen gallery"
            }
            disabled={!activeImage}
            onClick={() => {
              if (expanded) {
                closeFullscreen();
              } else {
                resetView();
                setFullscreen(true);
              }
            }}
            className={cn(
              controlClass,
              "absolute bottom-4 right-4"
            )}
          >
            {expanded ? (
              <Minimize size={18} />
            ) : (
              <Maximize size={18} />
            )}
          </button>
        </div>

        {/* Image controls */}

        <div
          className="
            flex flex-wrap
            items-center justify-between
            gap-3 border-x border-b
            border-field-border p-3
          "
        >
          <div className="flex gap-1.5">
            <button
              type="button"
              aria-label="Zoom out"
              disabled={zoom <= MIN_ZOOM}
              onClick={() =>
                changeZoom(zoom - 0.25)
              }
              className={controlClass}
            >
              <ZoomOut size={18} />
            </button>

            <button
              type="button"
              aria-label="Zoom in"
              disabled={
                zoom >= MAX_ZOOM ||
                !activeImage
              }
              onClick={() =>
                changeZoom(zoom + 0.25)
              }
              className={controlClass}
            >
              <ZoomIn size={18} />
            </button>

            <button
              type="button"
              aria-label="Reset image view"
              disabled={zoom === 1}
              onClick={resetView}
              className={controlClass}
            >
              <RotateCcw size={17} />
            </button>
          </div>

          <div className="flex gap-1">
            {[
              {
                Icon: ChevronLeft,
                label: "Move left",
                x: -35,
                y: 0,
              },
              {
                Icon: ChevronUp,
                label: "Move up",
                x: 0,
                y: -35,
              },
              {
                Icon: ChevronDown,
                label: "Move down",
                x: 0,
                y: 35,
              },
              {
                Icon: ChevronRight,
                label: "Move right",
                x: 35,
                y: 0,
              },
            ].map(
              ({ Icon, label, x, y }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  disabled={zoom <= 1}
                  onClick={() => move(x, y)}
                  className={controlClass}
                >
                  <Icon size={17} />
                </button>
              )
            )}
          </div>
        </div>

        {/* Thumbnails */}

        {availableImages.length > 1 && (
          <div
            className="
              mt-4 flex gap-3
              overflow-x-auto
            "
          >
            {availableImages.map(
              (image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={
                    activeIndex === index
                  }
                  onClick={() =>
                    selectImage(index)
                  }
                  className={cn(
                    "relative h-20 w-20 shrink-0 overflow-hidden border bg-field-silver md:h-24 md:w-24",
                    activeIndex === index
                      ? "border-field-green"
                      : "border-field-border"
                  )}
                >
                  <CampaignImage
                    src={image}
                    alt={`${product.name}, view ${index + 1}`}
                    fit="contain"
                    background="transparent"
                    sizes="100px"
                    className="h-full w-full"
                    imageClassName="p-2"
                  />
                </button>
              )
            )}
          </div>
        )}

        {activeImage && (
          <p
            className="
              mt-3 font-interface
              text-xs text-field-muted
            "
          >
            Scroll over the image to zoom.
            Drag to inspect details when zoomed in.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      {fullscreen ? (
        <div
          aria-hidden="true"
          className="
            aspect-[4/4.5]
            bg-field-silver
            lg:aspect-[4/5]
          "
        />
      ) : (
        renderGallery(false)
      )}

      <dialog
        ref={dialogRef}
        aria-label="Fullscreen product gallery"
        onCancel={(event) => {
          event.preventDefault();
          closeFullscreen();
        }}
        className="
          fixed inset-0 m-auto
          max-h-[96dvh] w-[min(1100px,96vw)]
          max-w-none overflow-y-auto
          border border-field-border
          bg-white p-4
          backdrop:bg-black/85
          md:p-7
        "
      >
        {fullscreen && (
          <>
            <div
              className="
                mb-4 flex items-center
                justify-between gap-4
              "
            >
              <h2
                className="
                  font-display
                  text-2xl text-field-green
                "
              >
                {product.name}
              </h2>

              <button
                type="button"
                aria-label="Close gallery"
                onClick={closeFullscreen}
                className={controlClass}
              >
                <X size={20} />
              </button>
            </div>

            {renderGallery(true)}
          </>
        )}
      </dialog>
    </>
  );
}