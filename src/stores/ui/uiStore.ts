// stores/uiStore.ts
import { atom } from 'nanostores';
import type { Product } from '../../types/index'; // Adjust the import path as needed

export const $sidebarOpen = atom(false);
export const $currentModal = atom<'create' | 'edit' | 'view' | 'delete' | null>(null);
export const $selectedProduct = atom<Product | null>(null);