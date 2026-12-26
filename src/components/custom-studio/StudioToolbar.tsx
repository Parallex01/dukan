"use client";

import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Ruler,
  Maximize,
  Minimize,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type {
  StudioView,
} from "@/types/customization";

interface StudioToolbarProps {
  view: StudioView;
  zoom: number;
  showGuides: boolean;
  fullscreen: boolean;

  onViewChange: (view: StudioView) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  onToggleGuides: () => void;
  onToggleFullscreen: () => void;
  onPan: (x: number, y: number) => void;
}

export default function StudioToolbar({
  view,
  zoom,
  showGuides,
  fullscreen,
  onViewChange,
  onZoomIn,
  onZoomOut,
  onReset,
  onToggleGuides,
  onToggleFullscreen,
  onPan,
}: StudioToolbarProps) {
  const buttonClass = `
    flex size-10 shrink-0
    items-center justify-center
    border border-white/20
    text-white/80
    transition-colors duration-200
    hover:border-field-brass
    hover:text-field-brass
    disabled:pointer-events-none
    disabled:opacity-30
    sm:size-11
  `;

  return (
    <>
      {/* Top toolbar */}

      <div
        className="
          absolute inset-x-0 top-0 z-20
          flex flex-wrap items-center
          justify-between gap-3
          border-b border-white/10
          bg-black/20
          px-3 py-3
          sm:px-5
        "
      >
        <div className="flex">
          {(["front", "side"] as const).map(
            (item) => (
              <button
                key={item}
                type="button"
                aria-pressed={view === item}
                onClick={() =>
                  onViewChange(item)
                }
                className={cn(
                  `
                    min-h-10 border
                    px-4 font-interface
                    text-sm capitalize
                    transition-colors
                    sm:px-5
                  `,
                  view === item
                    ? "border-field-brass bg-field-brass text-field-green"
                    : "border-white/20 text-white/70 hover:text-white"
                )}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            title="Toggle measurements"
            aria-label="Toggle measurements"
            aria-pressed={showGuides}
            onClick={onToggleGuides}
            className={cn(
              buttonClass,
              showGuides &&
                "border-field-brass text-field-brass"
            )}
          >
            <Ruler size={18} strokeWidth={1.5} />
          </button>

          <button
            type="button"
            title={
              fullscreen
                ? "Exit fullscreen"
                : "Fullscreen"
            }
            aria-label={
              fullscreen
                ? "Exit fullscreen"
                : "Enter fullscreen"
            }
            onClick={onToggleFullscreen}
            className={buttonClass}
          >
            {fullscreen ? (
              <Minimize size={18} />
            ) : (
              <Maximize size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Zoom controls */}

      <div
        className="
          absolute bottom-5 left-4 z-20
          flex items-center gap-2
          sm:left-5
        "
      >
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          disabled={zoom <= 1}
          onClick={onZoomOut}
          className={buttonClass}
        >
          <ZoomOut size={19} strokeWidth={1.5} />
        </button>

        <span
          className="
            min-w-[52px] text-center
            font-mono text-xs
            text-field-brass
          "
        >
          {Math.round(zoom * 100)}%
        </span>

        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          disabled={zoom >= 3}
          onClick={onZoomIn}
          className={buttonClass}
        >
          <ZoomIn size={19} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          aria-label="Reset viewport"
          title="Reset viewport"
          onClick={onReset}
          className={buttonClass}
        >
          <RotateCcw size={18} strokeWidth={1.5} />
        </button>
      </div>

      {/* Directional movement */}

      <div
        className="
          absolute bottom-5 right-5 z-20
          hidden grid-cols-3 gap-1
          sm:grid
        "
      >
        <div />

        <button
          type="button"
          aria-label="Move up"
          disabled={zoom <= 1}
          onClick={() => onPan(0, -45)}
          className={buttonClass}
        >
          <ChevronUp size={19} />
        </button>

        <div />

        <button
          type="button"
          aria-label="Move left"
          disabled={zoom <= 1}
          onClick={() => onPan(-45, 0)}
          className={buttonClass}
        >
          <ChevronLeft size={19} />
        </button>

        <button
          type="button"
          aria-label="Move down"
          disabled={zoom <= 1}
          onClick={() => onPan(0, 45)}
          className={buttonClass}
        >
          <ChevronDown size={19} />
        </button>

        <button
          type="button"
          aria-label="Move right"
          disabled={zoom <= 1}
          onClick={() => onPan(45, 0)}
          className={buttonClass}
        >
          <ChevronRight size={19} />
        </button>
      </div>
    </>
  );
}