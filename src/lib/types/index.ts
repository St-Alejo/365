export type Currency = 'COP' | 'USD';

export type TripCategory =
  | 'beach' | 'mountain' | 'cultural' | 'adventure'
  | 'urban' | 'eco' | 'romantic' | 'family';

export type Destination = {
  id: string;
  city: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  imageUrl: string;
  /** Mapeo mes (1-12) → relevancia 0-1 */
  seasonalRelevance: Record<number, number>;
  /** Eventos asociados ("Carnaval de Negros y Blancos", "Feria de Cali"...) */
  events: { name: string; month: number; description: string }[];
};

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
  meals: ('breakfast' | 'lunch' | 'dinner')[];
};

export type AvailableDate = {
  id: string;
  from: string;       // ISO
  to: string;         // ISO
  seatsLeft: number;
  priceModifier: number; // 1.0 = base, 1.2 = +20% temporada alta
};

export type Promotion = {
  id: string;
  code: string;
  discountPct: number;
  validFrom: string;
  validTo: string;
  appliesToTripIds?: string[];
  appliesToDestinationIds?: string[];
};

export type Trip = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  destination: Destination;
  category: TripCategory;
  durationDays: number;
  durationNights: number;
  basePricePerPerson: number;
  currency: Currency;
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  images: string[];
  rating: number;            // 0-5
  reviewsCount: number;
  availableDates: AvailableDate[];
  promotion?: Promotion;
  assignedAdvisorIds: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AdvisorStatus = 'online' | 'busy' | 'offline';

export type Advisor = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  whatsappNumber: string;    // +57...
  status: AdvisorStatus;
  activeChatsCount: number;
  maxConcurrentChats: number;
  stats: {
    salesThisMonth: number;
    conversionRate: number;
    avgResponseTimeSec: number;
  };
};

export type ChatRole = 'customer' | 'bot' | 'advisor' | 'system';

export type ChatIntent = 'info' | 'ready_to_buy' | 'complaint' | 'greeting' | 'other';

export type ChatMessage = {
  id: string;
  conversationId: string;
  sender: ChatRole;
  text: string;
  timestamp: string;
  metadata?: { intent?: ChatIntent; confidence?: number };
};

export type ConversationState =
  | 'bot' | 'escalating' | 'with_advisor' | 'moved_to_whatsapp' | 'closed';

export type ChatConversation = {
  id: string;
  customerName?: string;
  customerEmail?: string;
  tripContextId?: string;
  state: ConversationState;
  assignedAdvisorId?: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
};

export type BookingStatus = 'pending' | 'paid' | 'cancelled' | 'refunded';

export type Booking = {
  id: string;
  tripId: string;
  selectedDateId: string;
  travelers: number;
  totalAmount: number;
  currency: Currency;
  customer: { name: string; email: string; phone: string; document: string };
  status: BookingStatus;
  createdAt: string;
};

export type UserRole = 'customer' | 'advisor' | 'admin';

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
};

export type RecommendedDestination = {
  destinationId: string;
  destination: Destination;
  score: number;             // 0-1
  reason: string;            // explicación humana
  monthRelevance: number;
};

export type KPI = {
  label: string;
  value: number | string;
  delta?: number;            // % vs período anterior
  format?: 'currency' | 'number' | 'percent';
};

export type TripFilters = {
  destinationId?: string;
  minPrice?: number;
  maxPrice?: number;
  minDuration?: number;
  maxDuration?: number;
  categories?: TripCategory[];
  query?: string;
  sort?: 'popularity' | 'price_asc' | 'price_desc' | 'rating';
};

export type TripInput = Omit<Trip, 'id' | 'slug' | 'createdAt' | 'updatedAt' | 'destination'> & {
  destinationId: string;
};

export type CartItem = {
  tripId: string;
  trip: Trip;
  selectedDateId: string;
  travelers: number;
  unitPrice: number;
  subtotal: number;
};
