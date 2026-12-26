"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type KeyboardEvent,
} from "react";

import CustomBat from "./drawings/CustomBat";
import CustomHelmet from "./drawings/CustomHelmet";
import CustomRacket from "./drawings/CustomRacket";
import CustomBackpack from "./drawings/CustomBackpack";

import StudioToolbar from "./StudioToolbar";

import { cn } from "@/lib/utils";

import type {
  EquipmentConfiguration,
  EquipmentDefinition,
  StudioView,
} from "@/types/customization";

interface StudioViewportProps {
  equipment: EquipmentDefinition;
  configuration: EquipmentConfiguration;
}

interface Position {
  x: number;
  y: number;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

const equipmentDrawings = {
  "cricket-bat": CustomBat,
  "cricket-helmet": CustomHelmet,
  "tennis-racket": CustomRacket,
  backpack: CustomBackpack,
};

export default function StudioViewport({
  equipment,
  configuration,
}: StudioViewportProps) {
  const [view, setView] =
    useState<StudioView>("front");

  const [zoom, setZoom] = useState(1);

  const [position, setPosition] =
    useState<Position>({
      x: 0,
      y: 0,
    });

  const [showGuides, setShowGuides] =
    useState(true);

  const [fullscreen, setFullscreen] =
    useState(false);

  const [dragging, setDragging] =
    useState(false);

  const rootRef =
    useRef<HTMLDivElement>(null);

  const viewportRef =
    useRef<HTMLDivElement>(null);

  const Drawing =
    equipmentDrawings[equipment.slug];

  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const constrainPosition = useCallback(
    (
      next: Position,
      currentZoom: number
    ): Position => {
      const viewport = viewportRef.current;

      if (!viewport || currentZoom <= 1) {
        return { x: 0, y: 0 };
      }

      const maxX =
        (viewport.clientWidth *
          (currentZoom - 1)) /
        2;

      const maxY =
        (viewport.clientHeight *
          (currentZoom - 1)) /
        2;

      return {
        x: Math.max(
          -maxX,
          Math.min(maxX, next.x)
        ),

        y: Math.max(
          -maxY,
          Math.min(maxY, next.y)
        ),
      };
    },
    []
  );

  const changeZoom = useCallback(
    (nextZoom: number) => {
      const clamped = Math.max(
        MIN_ZOOM,
        Math.min(MAX_ZOOM, nextZoom)
      );

      setZoom(clamped);

      setPosition((current) =>
        constrainPosition(
          current,
          clamped
        )
      );
    },
    [constrainPosition]
  );

  function resetViewport() {
    setZoom(1);

    setPosition({
      x: 0,
      y: 0,
    });
  }

  function panBy(x: number, y: number) {
    setPosition((current) =>
      constrainPosition(
        {
          x: current.x + x,
          y: current.y + y,
        },
        zoom
      )
    );
  }

  function changeView(next: StudioView) {
    setView(next);
    resetViewport();
  }

  /* Mouse wheel zoom */

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      event.stopPropagation();

      const multiplier = Math.exp(
        -event.deltaY * 0.0015
      );

      changeZoom(zoom * multiplier);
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
  }, [zoom, changeZoom]);

  /* Responsive viewport bounds */

  useEffect(() => {
    const viewport = viewportRef.current;

    if (!viewport) return;

    const observer = new ResizeObserver(
      () => {
        setPosition((current) =>
          constrainPosition(current, zoom)
        );
      }
    );

    observer.observe(viewport);

    return () => observer.disconnect();
  }, [zoom, constrainPosition]);

  /* Fullscreen state */

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(
        document.fullscreenElement ===
          rootRef.current
      );
    }

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  async function toggleFullscreen() {
    try {
      if (
        document.fullscreenElement ===
        rootRef.current
      ) {
        await document.exitFullscreen();
        return;
      }

      if (rootRef.current?.requestFullscreen) {
        await rootRef.current.requestFullscreen();
      }
    } catch {
      // Normal viewport remains available.
    }
  }

  /* Pointer dragging */

  function handlePointerDown(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (zoom <= 1) return;

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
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
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      !dragging ||
      dragRef.current.pointerId !==
        event.pointerId
    ) {
      return;
    }

    const drag = dragRef.current;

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
    event: PointerEvent<HTMLDivElement>
  ) {
    if (
      dragRef.current.pointerId !==
      event.pointerId
    ) {
      return;
    }

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId
      );
    }

    dragRef.current.pointerId = -1;

    setDragging(false);
  }

  /* Keyboard controls */

  function handleKeyDown(
    event: KeyboardEvent<HTMLDivElement>
  ) {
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
        resetViewport();
        break;

      case "ArrowUp":
        event.preventDefault();
        panBy(0, -40);
        break;

      case "ArrowDown":
        event.preventDefault();
        panBy(0, 40);
        break;

      case "ArrowLeft":
        event.preventDefault();
        panBy(-40, 0);
        break;

      case "ArrowRight":
        event.preventDefault();
        panBy(40, 0);
        break;
    }
  }

  return (
    <div
      ref={rootRef}
      className={cn(
        `
          relative isolate
          overflow-hidden
          text-white
        `,
        fullscreen
          ? "h-dvh w-screen"
          : "h-[480px] sm:h-[620px] xl:h-[740px]"
      )}
      style={{
        backgroundColor:
          equipment.background,
      }}
    >
      <StudioToolbar
        view={view}
        zoom={zoom}
        showGuides={showGuides}
        fullscreen={fullscreen}
        onViewChange={changeView}
        onZoomIn={() =>
          changeZoom(zoom + 0.25)
        }
        onZoomOut={() =>
          changeZoom(zoom - 0.25)
        }
        onReset={resetViewport}
        onToggleGuides={() =>
          setShowGuides((current) => !current)
        }
        onToggleFullscreen={
          toggleFullscreen
        }
        onPan={panBy}
      />

      <div
        ref={viewportRef}
        tabIndex={0}
        aria-label={`${equipment.name} inspection viewport`}
        data-lenis-prevent
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={() => {
          dragRef.current.pointerId = -1;
          setDragging(false);
        }}
        className={cn(
          `
            absolute inset-x-0
            bottom-[85px] top-[75px]
            overflow-hidden
            outline-none
            select-none
            focus-visible:ring-1
            focus-visible:ring-inset
            focus-visible:ring-field-brass
          `,
          zoom > 1
            ? "touch-none cursor-grab"
            : "touch-pan-y cursor-default",

          dragging && "cursor-grabbing"
        )}
      >
        <div
          className={cn(
            `
              flex h-full w-full
              items-center justify-center
              will-change-transform
            `,
            !dragging &&
              "transition-transform duration-200 ease-out motion-reduce:transition-none"
          )}
          style={{
            transform: `
              translate3d(
                ${position.x}px,
                ${position.y}px,
                0
              )
              scale(${zoom})
            `,
          }}
        >
          <div
            className="
              pointer-events-none
              h-full w-full
              max-w-[850px]
            "
          >
            <Drawing
              configuration={configuration}
              view={view}
              showGuides={showGuides}
            />
          </div>
        </div>
      </div>

      <p
        className="
          pointer-events-none
          absolute bottom-[76px]
          left-4 z-10
          font-interface
          text-[11px]
          text-white/45
          sm:left-5
        "
      >
        {zoom > 1
          ? "Drag to inspect equipment"
          : "Scroll or use controls to zoom"}
      </p>
    </div>
  );
}