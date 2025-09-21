// Importar los tipos desde tu archivo de datos existente
export type { Book } from "../data/bookData"

export interface FilterOptions {
  searchTerm: string
  filterBy: "all" | "title" | "author" | "genre"
  sortBy: "title" | "author" | "newest" | "oldest"
}

export interface SearchManagerConfig {
  searchInputSelector: string
  booksContainerSelector?: string
  enableVoiceSearch?: boolean
  debounceMs?: number
}
