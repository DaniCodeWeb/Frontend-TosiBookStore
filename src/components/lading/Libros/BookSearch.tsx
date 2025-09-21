"use client"

import type React from "react"
import { useState, useMemo } from "react"
import { useResponsiveDevice } from "../../../hooks/useResponsiveDevice" // ✅ Usar tu hook personalizado
import type { Book } from "../../../data/bookData"

import stylesMovil from "../../../styles/Landing/Libros/movil.module.css"
import stylesTablet from "../../../styles/Landing/Libros/tablet.module.css"
import stylesEscritorio from "../../../styles/Landing/Libros/desktop.module.css"

interface FilterOptions {
  filterBy: "all" | "title" | "author" | "genre"
  sortBy: "title" | "author" | "newest" | "oldest"
}

interface Props {
  books: Book[]
}

export default function BookSearch({ books }: Props) {
  const [filters, setFilters] = useState<FilterOptions>({
    filterBy: "all",
    sortBy: "title",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredBooks, setFilteredBooks] = useState<Book[]>(books)
  const [isSearching, setIsSearching] = useState(false)

  // ✅ Usar el hook personalizado que evita hydration mismatch
  const { getStyles, isClient } = useResponsiveDevice()
  
  // ✅ Selección de estilos usando el helper del hook
  const styles = getStyles(stylesMovil, stylesTablet, stylesEscritorio)

  // Filtrar y ordenar libros (complementario al BookSearchManager)
  const processedBooks = useMemo(() => {
    let filtered = [...books]

    // Aplicar búsqueda
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter((book) => {
        if (filters.filterBy !== "all") {
          switch (filters.filterBy) {
            case "title":
              return book.title.toLowerCase().includes(searchLower)
            case "author":
              return book.author?.toLowerCase().includes(searchLower) || false
            case "genre":
              return book.genre?.toLowerCase().includes(searchLower) || false
            default:
              return true
          }
        } else {
          // Búsqueda en todos los campos
          const searchableFields = [
            book.title.toLowerCase(),
            book.author?.toLowerCase() || "",
            book.description.toLowerCase(),
            book.genre?.toLowerCase() || "",
            ...(book.keywords?.map((k) => k.toLowerCase()) || []),
          ]
          return searchableFields.some((field) => field.includes(searchLower))
        }
      })
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "author":
          return (a.author || "").localeCompare(b.author || "")
        case "newest":
          return b.id - a.id
        case "oldest":
          return a.id - b.id
        default: // title
          return a.title.localeCompare(b.title)
      }
    })

    setFilteredBooks(filtered)
    setIsSearching(false)
    return filtered
  }, [books, filters, searchTerm])

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, filterBy: e.target.value as FilterOptions["filterBy"] }))
  }

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, sortBy: e.target.value as FilterOptions["sortBy"] }))
  }

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    setIsSearching(true)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // La búsqueda ya se maneja con useMemo
  }

  // ✅ Función para abrir el modal del libro
  const handleBookClick = (e: React.MouseEvent, book: Book) => {
    e.preventDefault()
    
    if (isClient && window.openBookModal) {
      window.openBookModal(book)
    }
  }

  // ✅ Renderizar con estilos consistentes - solo cambiarán después de la hidratación
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.title}>BUSCA TU LIBRO</h2>
          <p className={styles.description}>
            Busca por título, autor, género o palabra clave... ¡Tenemos miles de historias esperándote!
          </p>

          <form onSubmit={handleSearch} className={styles.searchContainer}>
            <div className={styles.searchInputContainer}>
              <input
                type="text"
                placeholder="Buscar..."
                value={searchTerm}
                onChange={handleSearchChange}
                className={styles.searchInput}
              />
              <button type="submit" className={styles.searchButton}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={styles.searchIcon}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>

            <div className={styles.filtersContainer}>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.filterIcon}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Filtrar por:
                </label>
                <select 
                  value={filters.filterBy} 
                  onChange={handleFilterChange} 
                  className={styles.filterSelect}
                >
                  <option value="all">Todo</option>
                  <option value="title">Título</option>
                  <option value="author">Autor</option>
                  <option value="genre">Género</option>
                </select>
              </div>

              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.filterIcon}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      d="M3 3a1 1 0 000 2h11a1 1 0 100-2H3zM3 7a1 1 0 000 2h5a1 1 0 000-2H3zM3 11a1 1 0 100 2h4a1 1 0 100-2H3zM15 8a1 1 0 10-2 0v5.586l-1.293-1.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L15 13.586V8z"
                    />
                  </svg>
                  Ordenar por:
                </label>
                <select 
                  value={filters.sortBy} 
                  onChange={handleSortChange} 
                  className={styles.filterSelect}
                >
                  <option value="title">Título (A-Z)</option>
                  <option value="author">Autor (A-Z)</option>
                  <option value="newest">Más reciente</option>
                  <option value="oldest">Más antiguo</option>
                </select>
              </div>
            </div>
          </form>
        </div>

        <div className={`${styles.booksGrid} books-grid`}>
          {isSearching ? (
            <div className={styles.loadingAnimation}>
              <div className={styles.spinner}></div>
              <p>Buscando libros...</p>
            </div>
          ) : processedBooks.length > 0 ? (
            processedBooks.map((book) => (
              <div
                key={book.id}
                className={`${styles.bookCard} ${book.highlighted ? styles.bookCardHighlighted : ""}`}
                data-book-id={book.id}
              >
                {/* ✅ Wrapper clickeable para el modal */}
                <div 
                  className={styles.bookClickable}
                  onClick={(e) => handleBookClick(e, book)}
                >
                  <img
                    src={book.cover || "/placeholder.svg?height=300&width=200"}
                    alt={book.title}
                    className={styles.bookImage}
                  />

                   <div className={styles.bookContent}>
                     <h3 className={styles.bookTitle}>{book.title}</h3>
                     {book.author && <p className={styles.bookAuthor}>por {book.author}</p>}
                     <p className={styles.bookDescription}>{book.description}</p>
                     <div className={styles.bookButton}>Ver más</div>
                   </div>
                   
                </div>
                
                {/* ✅ Link original como fallback (opcional) */}
                   <div className={styles.bookContent}>
                    <div className={styles.bookButton}>
                    <a 
                      href={book.url} 
                      className={styles.bookLinkFallback}
                      aria-label={`Ver página completa de ${book.title}`}
                    >
                      <span className="sr-only">Ir a la página de Libros</span>
                    </a>
                   </div>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.noResults}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={styles.noResultsIcon}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3>No se encontraron libros</h3>
              <p>Intenta con otros términos de búsqueda</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}


