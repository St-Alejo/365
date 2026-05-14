'use client';

import { create } from 'zustand';

type ChatUIState = {
  open: boolean;
  conversationId: string | null;
  tripContextId: string | null;
  setOpen: (open: boolean) => void;
  setConversationId: (id: string | null) => void;
  setTripContext: (tripId: string | null) => void;
  openWithTrip: (tripId?: string) => void;
};

export const useChatStore = create<ChatUIState>((set) => ({
  open: false,
  conversationId: null,
  tripContextId: null,
  setOpen: (open) => set({ open }),
  setConversationId: (id) => set({ conversationId: id }),
  setTripContext: (tripId) => set({ tripContextId: tripId }),
  openWithTrip: (tripId) => set({ open: true, tripContextId: tripId ?? null }),
}));
