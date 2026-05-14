'use client';

// Minimal version of the shadcn toast hook
import * as React from 'react';
import type { ToastProps } from '@/components/ui/toast';

type ToastInstance = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

type ToastState = { toasts: ToastInstance[] };

const listeners: Array<(state: ToastState) => void> = [];
let memoryState: ToastState = { toasts: [] };

function emit() { listeners.forEach(l => l(memoryState)); }

let count = 0;
function id() { count = (count + 1) % Number.MAX_SAFE_INTEGER; return String(count); }

export function toast(opts: Omit<ToastInstance, 'id'>) {
  const tid = id();
  memoryState = { toasts: [{ id: tid, ...opts }, ...memoryState.toasts].slice(0, 4) };
  emit();
  setTimeout(() => {
    memoryState = { toasts: memoryState.toasts.filter(t => t.id !== tid) };
    emit();
  }, 4000);
  return { id: tid };
}

export function useToast() {
  const [state, setState] = React.useState<ToastState>(memoryState);
  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const idx = listeners.indexOf(setState);
      if (idx > -1) listeners.splice(idx, 1);
    };
  }, []);
  return { ...state, toast };
}
