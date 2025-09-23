// src/components/lading/ModalReservas/ReservationModalManager.tsx
import React, { useState, useEffect } from 'react';
import ReservationModal from './ReservationModal';
import type { Reservation } from '../../../types/global';

export default function ReservationModalManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    console.log('🔧 Inicializando ReservationModalManager...');
    
    // Función global para abrir el modal de reservas
    window.openReservationModal = (reservationData: Reservation) => {
      console.log('📅 Abriendo modal de reservas:', reservationData);
      setSelectedReservation(reservationData);
      setIsModalOpen(true);
    };

    console.log('✅ ReservationModalManager inicializado correctamente');

    // Listener para el evento personalizado (mantener compatibilidad)
    const handleCustomEvent = (event: CustomEvent) => {
      console.log('📧 Evento personalizado recibido:', event.detail);
      
      // Convertir datos del evento personalizado al formato de Reservation si es necesario
      const eventData = event.detail;
      
      // Si los datos no están en el formato correcto, crear una reserva básica
      if (eventData && !eventData.id) {
        const basicReservation: Reservation = {
          id: `custom-${Date.now()}`,
          title: eventData.titulo || 'Reserva',
          description: `Reserva para: ${eventData.titulo || 'Producto'}`,
          date: new Date().toLocaleDateString(),
          time: new Date().toLocaleTimeString(),
          status: 'pending' as const,
          reservationCode: `CUSTOM-${Date.now().toString(36).toUpperCase()}`,
          price: parseFloat(eventData.precio?.replace('Bs', '').replace('.', '') || '0'),
          notes: `Título: ${eventData.titulo}\nAutor: ${eventData.autor}\nPrecio: ${eventData.precio}`
        };
        
        window.openReservationModal?.(basicReservation);
      }
    };

    // Escuchar eventos personalizados
    document.addEventListener('abrir-reserva-modal', handleCustomEvent as EventListener);

    // Cleanup al desmontar
    return () => {
      console.log('🧹 Limpiando ReservationModalManager...');
      delete window.openReservationModal;
      document.removeEventListener('abrir-reserva-modal', handleCustomEvent as EventListener);
    };
  }, []);

  const handleCloseModal = () => {
    console.log('❌ Cerrando modal de reservas');
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedReservation(null);
    }, 300); // Esperar a que termine la animación de cierre
  };

  // Log para debugging
  useEffect(() => {
    console.log('🔄 Estado del modal:', { isModalOpen, hasReservation: !!selectedReservation });
  }, [isModalOpen, selectedReservation]);

  return (
    <ReservationModal
      isOpen={isModalOpen}
      reservation={selectedReservation}
      onClose={handleCloseModal}
    />
  );
}