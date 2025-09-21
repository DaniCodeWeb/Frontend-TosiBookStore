// src/types/global.d.ts
import type { Book } from '../data/bookData';

export interface Reservation {
  id: string;
  title: string;
  description?: string;
  date: string;
  time: string;
  location?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  qrCode?: string;
  reservationCode: string;
  customerName?: string;
  customerEmail?: string;
  price?: number;
  type?: string;
  duration?: string;
  notes?: string;
}

declare global {
  interface Window {
    openAuthModal?: (action: string) => void;
    openBookModal?: (book: Book) => void;
    openReservationModal?: (reservationData: Reservation) => void;
  }
}

export {};