import type { Book } from "../../../data/bookData"

export class BookSearchManager {
  private books: Book[] = []
  private filteredBooks: Book[] = []
  private searchInput: HTMLInputElement | null = null
  private booksContainer: HTMLElement | null = null
  private onSearchCallback?: (filteredBooks: Book[]) => void
  private debounceTimer?: number

  constructor(books: Book[]) {
    this.books = books
    this.filteredBooks = [...books]
  }

  init(searchInputSelector: string, booksContainerSelector?: string) {
    this.searchInput = document.querySelector(searchInputSelector)
    this.booksContainer = document.querySelector(booksContainerSelector || "")

    if (this.searchInput) {
      this.bindEvents()
    }
  }

  private bindEvents() {
    if (!this.searchInput) return

    // Búsqueda en tiempo real con debounce
    this.searchInput.addEventListener("input", (e) => {
      const target = e.target as HTMLInputElement

      // Limpiar timer anterior
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer)
      }

      // Establecer nuevo timer
      this.debounceTimer = window.setTimeout(() => {
        this.performSearch(target.value)
      }, 300) // 300ms de debounce
    })

    // Limpiar con Escape
    this.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.clearSearch()
      }
    })
  }

  private performSearch(query: string) {
    const searchTerm = query.toLowerCase().trim()

    if (searchTerm === "") {
      this.filteredBooks = [...this.books]
    } else {
      this.filteredBooks = this.books.filter((book) => this.matchesSearch(book, searchTerm))
    }

    this.onSearchCallback?.(this.filteredBooks)
    this.updateBooksDisplay()
  }

  private matchesSearch(book: Book, searchTerm: string): boolean {
    const searchableFields = [
      book.title.toLowerCase(),
      book.author?.toLowerCase() || "",
      book.description.toLowerCase(),
      book.genre?.toLowerCase() || "",
      ...(book.keywords?.map((k) => k.toLowerCase()) || []),
    ]

    return searchableFields.some((field) => field.includes(searchTerm))
  }

  private updateBooksDisplay() {
    if (!this.booksContainer) return

    // Ocultar/mostrar libros basado en la búsqueda
    const bookElements = this.booksContainer.querySelectorAll("[data-book-id]")

    bookElements.forEach((element) => {
      const bookId = Number.parseInt((element as HTMLElement).dataset.bookId || "0")
      const isVisible = this.filteredBooks.some((book) => book.id === bookId)
      ;(element as HTMLElement).style.display = isVisible ? "block" : "none"
    })

    // Mostrar mensaje si no hay resultados
    this.showNoResultsMessage(this.filteredBooks.length === 0)
  }

  private showNoResultsMessage(show: boolean) {
    if (!this.booksContainer) return

    let noResultsElement = this.booksContainer.querySelector(".no-results-message")

    if (show && !noResultsElement) {
      noResultsElement = document.createElement("div")
      noResultsElement.className = "no-results-message col-span-full text-center py-8"
      noResultsElement.innerHTML = `
        <div class="text-gray-500">
          <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 class="text-lg font-medium mb-2">No se encontraron libros</h3>
          <p class="text-sm">Intenta con otros términos de búsqueda</p>
        </div>
      `
      this.booksContainer.appendChild(noResultsElement)
    } else if (!show && noResultsElement) {
      noResultsElement.remove()
    }
  }

  private clearSearch() {
    if (this.searchInput) {
      this.searchInput.value = ""
      this.performSearch("")
    }
  }

  // Método público para callbacks externos
  onSearch(callback: (filteredBooks: Book[]) => void) {
    this.onSearchCallback = callback
  }

  // Métodos públicos para obtener datos
  getFilteredBooks(): Book[] {
    return [...this.filteredBooks]
  }

  getAllBooks(): Book[] {
    return [...this.books]
  }

  // Método para limpiar recursos
  destroy() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer)
    }
  }
}

// Función de utilidad para inicializar la búsqueda
export function initBookSearch(books: Book[], searchInputSelector: string, booksContainerSelector?: string) {
  const searchManager = new BookSearchManager(books)

  // Inicializar cuando el DOM esté listo
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      searchManager.init(searchInputSelector, booksContainerSelector)
    })
  } else {
    searchManager.init(searchInputSelector, booksContainerSelector)
  }

  return searchManager
}
