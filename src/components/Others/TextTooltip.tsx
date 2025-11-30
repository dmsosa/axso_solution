import React, { useId, useState, useRef, useEffect } from "react";

type Placement = "top" | "right" | "bottom" | "left";

interface TooltipProps {
  children: React.ReactNode;           // Element, über dem Tooltip erscheinen soll
  content: string;            // Tooltip-Text / Inhalt
  placement?: Placement;               // Position des Tooltips
  delay?: number;                      // show delay in ms
  className?: string;                  // additional classes for trigger wrapper
  tooltipClassName?: string;           // additional classes for tooltip box
}

export function Tooltip({
  children,
  content,
  placement = "top",
  delay = 200,
  className = "",
  tooltipClassName = ""
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const showTimeout = useRef<number | null>(null);
  const hideTimeout = useRef<number | null>(null);
  const id = useId();
  const triggerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (showTimeout.current) window.clearTimeout(showTimeout.current);
      if (hideTimeout.current) window.clearTimeout(hideTimeout.current);
    };
  }, []);

  const show = () => {
    if (hideTimeout.current) {
      window.clearTimeout(hideTimeout.current);
      hideTimeout.current = null;
    }
    showTimeout.current = window.setTimeout(() => setOpen(true), delay);
  };

  const hide = () => {
    if (showTimeout.current) {
      window.clearTimeout(showTimeout.current);
      showTimeout.current = null;
    }
    // small delay to allow pointer movements
    hideTimeout.current = window.setTimeout(() => setOpen(false), (delay / 2));
  };

  // keyboard: close on Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // position classes for Tailwind
  const posClasses: Record<Placement, string> = {
    top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
    left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
    right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
  };

  // arrow orientation classes
  const arrowClasses: Record<Placement, string> = {
    top: "top-full left-1/2 -translate-x-1/2 translate-y-[20%]",
    bottom: "bottom-full left-1/2 -translate-x-1/2 -translate-y-[150%]",
    left: "left-full top-1/2 -translate-y-1/2 translate-x-1",
    right: "right-full top-1/2 -translate-y-1/2 -translate-x-1",
  };

  return (
    <div
      className={`relative ${className}`}
      ref={triggerRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      tabIndex={0} // make focusable if children not focusable
      aria-describedby={open ? `tooltip-${id}` : undefined}
    >
      {children}
      {/* Tooltip box */}
      <span
        id={`tooltip-${id}`}
        role="tooltip"
        aria-hidden={!open}
        className={`
          pointer-events-none
          absolute z-99999
          ${posClasses[placement]}
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}
          transition-opacity duration-150
        `}
      >
        <span
          className={`
            px-3 py-1.5 text-xs rounded-md shadow-lg
            bg-gray-800 text-white
            ${tooltipClassName}
          `}
        >
          {content}
        </span>

        {/* Arrow */}
        <span
          className={`
            absolute w-2 h-2 rotate-45 bg-gray-800
            ${arrowClasses[placement]}
          `}
          aria-hidden="true"
        />
      </span>
    </div>
  );
}
