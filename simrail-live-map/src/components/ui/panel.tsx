'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * A push-layout side panel: slides in from the right and, because it's a
 * normal flex sibling rather than a fixed-position overlay, the map container
 * next to it shrinks to make room instead of being covered. There is
 * deliberately no backdrop — the map stays fully interactive while a panel is
 * open, which is the point of a panel over a modal.
 *
 * Replaces the earlier Radix-Dialog-based `Sheet`: that rendered as a fixed
 * overlay with a dimming backdrop, which blocked map interaction until
 * dismissed. `PanelHeader`/`PanelTitle`/`PanelDescription` below are plain
 * elements (not Radix `Dialog.Title`/`Description`) since those require a
 * `Dialog.Root` ancestor to avoid throwing — this panel intentionally has none.
 */

interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** aria-label for the close button and the panel's accessible name. */
  label: string;
}

export function SidePanel({ open, onClose, children, label }: SidePanelProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 'var(--panel-width)', opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full shrink-0 overflow-hidden border-l border-border bg-card"
          style={{ ['--panel-width' as string]: 'min(27rem, 100vw)' }}
          aria-label={label}
        >
          <div className="flex h-full w-[min(27rem,100vw)] flex-col">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-md p-1.5 text-muted-foreground opacity-70 transition-all hover:bg-accent hover:opacity-100 focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <X className="h-4 w-4" />
            </button>
            {children}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function PanelHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5', className)} {...props} />;
}

export function PanelTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2
      className={cn('text-lg font-semibold tracking-tight text-foreground', className)}
      {...props}
    />
  );
}

export function PanelDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}
