// src/components/books/bookModal/BookModalManager.tsx
import React, { useState, useEffect } from 'react';
import BookModal from './BookModal';
import type { Book } from '../../../../data/bookData';

export default function BookModalManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    // Función global para abrir el modal de libros
    window.openBookModal = (bookData: Book) => {
      setSelectedBook(bookData);
      setIsModalOpen(true);
    };

    // Cleanup al desmontar
    return () => {
      delete window.openBookModal;
    };
  }, []);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedBook(null);
    }, 300); // Esperar a que termine la animación de cierre
  };

  return (
    <BookModal
      isOpen={isModalOpen}
      book={selectedBook}
      onClose={handleCloseModal}
    />
  );
}